const express = require("express");

const router = express.Router();

const LessonController = require("../controllers/LessonController");

router.get("/modules/:id/lessons", LessonController.listLessons);
router.post("/modules/:id/lessons", LessonController.createLesson);

module.exports = router;