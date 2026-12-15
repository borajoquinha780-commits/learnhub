const Certificate = require("../models/Certificate");
const Module = require("../models/Module");
const Lesson = require("../models/Lesson");
const LessonCompletion = require("../models/LessonCompletion");
const Quiz = require("../models/Quiz");
const QuizSubmission = require("../models/QuizSubmission");

const getCertificate = async (req, res) => {
  try {
    const { userId } = req.params;
    const { courseId } = req.query;

    // Verifica se já existe certificado
    const existingCertificate =
      await Certificate.findOne({
        where: {
          userId,
          courseId,
        },
      });

    if (existingCertificate) {
      return res.json(existingCertificate);
    }

    // Buscar módulos do curso
    const modules = await Module.findAll({
      where: {
        courseId,
      },
    });

    const moduleIds = modules.map(
      (module) => module.id
    );

    // Buscar lições
    const lessons = await Lesson.findAll({
      where: {
        moduleId: moduleIds,
      },
    });

    const lessonIds = lessons.map(
      (lesson) => lesson.id
    );

    // Progresso
    const completions =
      await LessonCompletion.findAll({
        where: {
          userId,
          lessonId: lessonIds,
        },
      });

    if (
      completions.length !== lessons.length
    ) {
      return res.status(400).json({
        error:
          "Curso ainda não concluído",
      });
    }

    // Quizzes do curso
    const quizzes = await Quiz.findAll({
      where: {
        lessonId: lessonIds,
      },
    });

    for (const quiz of quizzes) {
      const approved =
        await QuizSubmission.findOne({
          where: {
            quizId: quiz.id,
            userId,
            passed: true,
          },
        });

      if (!approved) {
        return res.status(400).json({
          error:
            "Existem quizzes por aprovar",
        });
      }
    }

    const certificate =
      await Certificate.create({
        userId,
        courseId,
      });

    return res.status(201).json(
      certificate
    );
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const listCertificates = async (req, res) => {
  try {
    const { userId } = req.params;

    const certificates =
      await Certificate.findAll({
        where: { userId },
      });

    return res.json(certificates);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getCertificate,
  listCertificates,
};