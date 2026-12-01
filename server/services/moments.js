const Moment = require("../models/Moment");
const Picture = require("../models/Picture");
const Diary = require("../models/Diary");
const { momentViewModel } = require("../utils/mapper/moment");
const { deleteImage } = require("../utils/helpers/cloudinary");
const { errors } = require("../utils/constants/global");

async function create(userId, title, content, date) {
  const moment = new Moment({
    title,
    date,
    content,
  });
  const result = await moment.save();
  const diary = await Diary.findOne({
    creator: userId,
    isActive: true,
  });
  diary.moments.push(result._id);
  await diary.save();
  return { ...result.toObject(), diaryId: diary._id };
}

async function updatePicture(id, url, publicId) {
  const moment = await getById(id);
  await moment.populate("picture");
  const oldPicture = moment.picture;
  const picture = new Picture({
    url,
    publicId,
  });
  const result = await picture.save();
  moment.picture = result._id;
  await moment.save();
  await moment.populate("picture");
  if (oldPicture) {
    try {
      await deleteImage(oldPicture.publicId);
      await Picture.findByIdAndDelete(oldPicture._id);
    } catch (error) {
      console.error(errors.NO_PICTURE, error);
    }
  }
  return momentViewModel(moment);
}

async function deleteById(id) {
  const moment = await getById(id);
  await moment.populate("picture");
  if (moment.picture) {
    try {
      await deleteImage(moment.picture.publicId);
      await Picture.findByIdAndDelete(moment.picture._id);
    } catch (error) {
      console.error(errors.NO_PICTURE, error);
      throw error;
    }
  }
  return Moment.findByIdAndDelete(id);
}

async function getById(id, hasToMap = false) {
  if (hasToMap) {
    return momentViewModel(await Moment.findById(id).populate("picture"));
  }
  return await Moment.findById(id);
}

async function update(id, date, title, content, removePicture = false) {
  const moment = await getById(id);
  moment.date = date;
  moment.title = title;
  moment.content = content;
  if (removePicture && moment.picture) {
    await moment.populate("picture");
    const oldPicture = moment.picture;
    moment.picture = null;
    await moment.save();
    try {
      await deleteImage(oldPicture.publicId);
      await Picture.findByIdAndDelete(oldPicture._id);
    } catch (error) {
      console.error(errors.NO_PICTURE, error);
    }
  } else {
    await moment.save();
  }
  return moment;
}

module.exports = {
  create,
  deleteById,
  getById,
  update,
  updatePicture,
};
