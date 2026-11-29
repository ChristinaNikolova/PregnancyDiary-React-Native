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
    dueDate: diary.dueDate,
    gender: diary.gender,
    description: diary.description,
    isActive: diary.isActive,
  };
}

module.exports = {
  diaryHomeViewModel,
  diaryViewModel,
};
