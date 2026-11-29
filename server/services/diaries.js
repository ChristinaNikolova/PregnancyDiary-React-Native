const Diary = require("../models/Diary");
const Week = require("../models/Week");
const Baby = require("../models/Baby");
const Moment = require("../models/Moment");
const {
  Types: { ObjectId },
} = require("mongoose");
const { getTrimesterName, isDueDateValid } = require("../utils/parser");
const {
  diaryViewModel,
  diaryDetailsViewModel,
  diaryHomeViewModel,
} = require("../utils/mapper/diary");
const { weekDetailsViewModel } = require("../utils/mapper/week");
const { errors } = require("../utils/constants/global");
const { momentViewModel } = require("../utils/mapper/moment");
const {
  subTitle,
  text,
  babySize,
  averageBabyWeight,
  averageBabyHeight,
} = require("../utils/constants/week");

async function create(title, description, dueDate, gender, userId) {
  const isDateValid = isDueDateValid(dueDate);
  if (!isDateValid) {
    throw new Error(errors.INVALID_DATE);
  }
  const weeks = await getWeeks();
  await Diary.updateMany(
    { creator: userId, isActive: true },
    { isActive: false },
  );
  const diary = new Diary({
    title,
    description,
    dueDate,
    gender,
    creator: userId,
    weeks,
  });
  await diary.save();
  return diary;
}

async function all(userId) {
  return (
    await Diary.find({ creator: new ObjectId(userId) }).sort({
      isActive: -1,
      createdAt: -1,
    })
  ).map(diaryViewModel);
}

async function setActiveDiary(userId, diaryId) {
  const creatorId = new ObjectId(userId);
  const targetDiary = await Diary.findOne({
    _id: diaryId,
    creator: creatorId,
  });
  await Diary.updateMany(
    {
      creator: creatorId,
      _id: { $ne: targetDiary._id },
    },
    { isActive: false },
  );
  await Diary.updateOne({ _id: targetDiary._id }, { isActive: true });
  return all(userId);
}

async function getActive(userId) {
  const diary = await Diary.findOne({
    creator: new ObjectId(userId),
    isActive: true,
  }).populate("baby");
  return diary ? diaryHomeViewModel(diary) : null;
}

async function deleteById(id) {
  const diary = await getById(id);
  await Promise.all([
    ...diary.weeks.map((weekId) => Week.findByIdAndDelete(weekId)),
    ...diary.moments.map((momentId) => Moment.findByIdAndDelete(momentId)),
  ]);
  if (diary.isBabyBorn) {
    await Baby.findByIdAndDelete(diary.baby);
  }
  await Diary.findByIdAndDelete(id);
  if (diary.isActive) {
    const nextDiary = await Diary.findOne({
      creator: diary.creator,
      _id: { $ne: diary._id },
    }).sort({ createdAt: -1 });
    if (nextDiary) {
      nextDiary.isActive = true;
      await nextDiary.save();
    }
  }
}

async function getById(id, hasToMap = false) {
  if (hasToMap) {
    return diaryDetailsViewModel(
      await Diary.findById(id).populate("weeks").populate("baby"),
    );
  }
  return await Diary.findById(id);
}

async function getWeeksById(id) {
  const diary = await Diary.findById(id).populate("weeks");
  return diary.weeks.map(weekDetailsViewModel);
}

async function getMomentsById(id) {
  const diary = await Diary.findById(id).populate({
    path: "moments",
    populate: {
      path: "picture",
    },
  });
  return diary.moments
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(momentViewModel);
}

async function getWeekByDiaryId(diaryId, weekTitle) {
  const diary = await Diary.findById(diaryId).populate("weeks");
  const week = diary.weeks.find((w) => w.title === weekTitle);
  return week._id;
}

async function update(id, title, description, dueDate, gender) {
  const isDateValid = isDueDateValid(dueDate);
  if (!isDateValid) {
    throw new Error(errors.INVALID_DATE);
  }
  const diary = await getById(id);
  diary.title = title;
  diary.description = description;
  diary.dueDate = dueDate;
  diary.gender = gender;
  await diary.save();
  return diary;
}

async function getWeeks() {
  let weeks = [];
  for (let i = 0; i < 40; i++) {
    const weekNumber = i + 1;
    const weekTitle = weekNumber.toString();
    const week = new Week({
      title: weekNumber,
      subTitle: subTitle[weekTitle],
      text: text[weekTitle],
      babySize: babySize[weekTitle],
      babyAverageWeight: averageBabyWeight[weekTitle],
      babyAverageHeight: averageBabyHeight[weekTitle],
      trimester: getTrimesterName(weekNumber),
    });
    weeks.push(week);
    await week.save();
  }
  return weeks;
}

module.exports = {
  create,
  getActive,
  all,
  deleteById,
  getById,
  update,
  getWeeksById,
  getWeekByDiaryId,
  setActiveDiary,
  getMomentsById,
};
