const Category = require("../models/Category");
const { categoryListViewModel } = require("../utils/mapper/category");

async function all() {
  return (await Category.find({}).sort({ name: 1 })).map(categoryListViewModel);
}

module.exports = {
  all,
};
