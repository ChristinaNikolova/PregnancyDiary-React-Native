const Week = require("../models/Week");
const { weekViewModel } = require("../utils/mapper/week");

async function getById(id, hasToMap = false) {
  if (hasToMap) {
    return weekViewModel(await Week.findById(id));
  }
  return await Week.findById(id);
}

async function update(id, myWeight, myBellySize) {
  const week = await getById(id);
  week.myWeight = myWeight;
  week.myBellySize = myBellySize;
  await week.save();
  return week;
}

module.exports = {
  getById,
  update,
};
