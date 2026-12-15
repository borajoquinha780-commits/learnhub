const express = require("express");

const router = express.Router();

const CompleteLessonController =
  require("../controllers/CompleteLessonController");

router.patch(
  "/lessons/:id/complete",
  CompleteLessonController.completeLesson
);

module.exports = router;