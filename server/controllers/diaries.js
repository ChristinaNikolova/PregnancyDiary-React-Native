const router = require("express").Router();
const { hasUser } = require("../middlewares/guards");
const {
  create,
  all,
  deleteById,
  getById,
  update,
  getActive,
  getWeeksById,
  getWeekByDiaryId,
  getMomentsById,
  setActiveDiary,
} = require("../services/diaries");
const { mapErrors } = require("../utils/parser");

router.post("/", hasUser(), async (req, res) => {
  try {
    const userId = req.user._id;
    const diary = await create(
      req.body.title,
      req.body.description,
      req.body.dueDate,
      req.body.gender,
      userId,
    );
    res.json(diary);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.get("/", hasUser(), async (req, res) => {
  try {
    const userId = req.user._id;
    const diaries = await all(userId);
    res.json(diaries);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.get("/active", hasUser(), async (req, res) => {
  try {
    const userId = req.user._id;
    const diary = await getActive(userId);
    res.json(diary);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.get("/:diaryId/weeks", hasUser(), async (req, res) => {
  try {
    const id = req.params.diaryId;
    const weeks = await getWeeksById(id);
    res.json(weeks);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.get("/:diaryId/moments", hasUser(), async (req, res) => {
  try {
    const id = req.params.diaryId;
    const moments = await getMomentsById(id);
    res.json(moments);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.get("/:id/:currentWeek", hasUser(), async (req, res) => {
  try {
    const diaryId = req.params.id;
    const weekTitle = Number(req.params.currentWeek);
    const weekId = await getWeekByDiaryId(diaryId, weekTitle);
    res.json(weekId);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.delete("/:id", hasUser(), async (req, res) => {
  try {
    const id = req.params.id;
    await deleteById(id);
    res.status(204).end();
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

// todo test this
// router.get("/:id", hasUser(), async (req, res) => {
//   try {
//     const id = req.params.id;
//     const diary = await getById(id, true);
//     res.json(diary);
//   } catch (error) {
//     const message = mapErrors(error);
//     res.status(400).json({ message });
//   }
// });

router.put("/:id", hasUser(), async (req, res) => {
  try {
    const id = req.params.id;
    const diary = await update(
      id,
      req.body.title,
      req.body.description,
      req.body.dueDate,
      req.body.gender,
    );
    res.json(diary);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.put("/:id/setActive", hasUser(), async (req, res) => {
  try {
    const diaryId = req.params.id;
    const userId = req.user._id;
    const diaries = await setActiveDiary(userId, diaryId);
    res.json(diaries);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

module.exports = router;
