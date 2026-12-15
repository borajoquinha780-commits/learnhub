const express = require("express");

const router = express.Router();

const QuizController = require("../controllers/QuizController");

router.post("/quizzes", QuizController.createQuiz);

router.post("/quizzes/:id/submit", QuizController.submitQuiz);

module.exports = router;