const Quiz = require("../models/Quiz");
const QuizSubmission = require("../models/QuizSubmission");

const createQuiz = async (req, res) => {
  try {
    const { lessonId, passingScore } = req.body;

    const quiz = await Quiz.create({
      lessonId,
      passingScore,
    });

    return res.status(201).json(quiz);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const submitQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, score } = req.body;

    const quiz = await Quiz.findByPk(id);

    if (!quiz) {
      return res.status(404).json({
        error: "Quiz não encontrado",
      });
    }

    const passed = score >= quiz.passingScore;

    const submission = await QuizSubmission.create({
      quizId: id,
      userId,
      score,
      passed,
    });

    return res.status(201).json({
      ...submission.toJSON(),
      result: passed ? "Aprovado" : "Reprovado",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  createQuiz,
  submitQuiz,
};