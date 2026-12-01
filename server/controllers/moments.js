const router = require("express").Router();
const { hasUser } = require("../middlewares/guards");
const upload = require("../middlewares/upload");
const { validatePicture } = require("../middlewares/validatePicture");
const {
  create,
  deleteById,
  getById,
  update,
  updatePicture,
} = require("../services/moments");
const { uploadImage } = require("../utils/helpers/cloudinary");
const { mapErrors } = require("../utils/parser");

router.post("/", hasUser(), async (req, res) => {
  try {
    const userId = req.user._id;
    const moment = await create(
      userId,
      req.body.title,
      req.body.content,
      req.body.date,
    );
    res.json(moment);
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

router.get("/:id", hasUser(), async (req, res) => {
  try {
    const id = req.params.id;
    const moment = await getById(id, true);
    res.json(moment);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.put("/:id", hasUser(), async (req, res) => {
  try {
    const id = req.params.id;
    const moment = await update(
      id,
      req.body.date,
      req.body.title,
      req.body.content,
      req.body.removePicture,
    );
    res.json(moment);
  } catch (error) {
    const message = mapErrors(error);
    res.status(400).json({ message });
  }
});

router.put(
  "/:id/picture",
  hasUser(),
  upload.single("picture"),
  validatePicture,
  async (req, res) => {
    try {
      const result = await uploadImage(
        req.file.buffer,
        "pregnancy-diary/moment-pictures",
      );
      const moment = await updatePicture(
        req.params.id,
        result.secure_url,
        result.public_id,
      );
      res.json(moment);
    } catch (error) {
      const message = mapErrors(error);
      res.status(400).json({ message });
    }
  },
);

module.exports = router;
