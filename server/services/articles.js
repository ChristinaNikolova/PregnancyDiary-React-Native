const Article = require("../models/Article");
const {
  articleListViewModel,
  articleDetailsViewModel,
} = require("../utils/mapper/article");

async function all(limit) {
  return (
    await Article.find({}).sort({ createdAt: -1, title: 1 }).limit(limit)
  ).map(articleListViewModel);
}

async function getById(id) {
  const article = await Article.findById(id).populate("category", "name");
  return articleDetailsViewModel(article);
}

async function like(id, userId) {
  const article = await Article.findById(id);

  if (article.likes.includes(userId)) {
    const index = article.likes.indexOf(userId);
    article.likes.splice(index, 1);
  } else {
    article.likes.push(userId);
  }

  return article.save();
}

module.exports = {
  all,
  getById,
  like,
};
