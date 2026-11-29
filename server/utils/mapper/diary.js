const { babyViewModel } = require("./baby");
const { weekListViewModel } = require("./week");

// todo cleanup
function diaryHomeViewModel(diary) {
  return {
    id: diary._id,
    title: diary.title,
    dueDate: diary.dueDate,
    gender: diary.gender,
    isBabyBorn: diary.isBabyBorn,
    babyId: diary.baby && diary.baby._id,
  };
}

function diaryViewModel(diary) {
  return {
    id: diary._id,
    title: diary.title,
    description: diary.description,
    dueDate: diary.dueDate,
    gender: diary.gender,
    isActive: diary.isActive,
  };
}

function diaryDetailsViewModel(diary) {
  return {
    id: diary._id,
    title: diary.title,
    description: diary.description,
    dueDate: diary.dueDate,
    gender: diary.gender,
    isBabyBorn: diary.isBabyBorn,
    weeks: diary.weeks.map(weekListViewModel).sort((a, b) => a.title - b.title),
    baby: diary.baby && babyViewModel(diary.baby),
  };
}

module.exports = {
  diaryHomeViewModel,
  diaryViewModel,
  diaryDetailsViewModel,
};
