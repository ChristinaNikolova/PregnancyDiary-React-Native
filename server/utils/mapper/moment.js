function momentViewModel(moment) {
  return {
    id: moment._id,
    date: moment.date,
    title: moment.title,
    content: moment.content,
    picture: moment.picture
      ? {
        url: moment.picture.url,
      }
      : null,
  };
}

module.exports = {
  momentViewModel,
};
