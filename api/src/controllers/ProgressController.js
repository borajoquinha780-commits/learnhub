const Course = require("../models/Course");
const Module = require("../models/Module");
const Lesson = require("../models/Lesson");
const LessonCompletion = require("../models/LessonCompletion");

const getProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.query;

    const course = await Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        error: "Curso não encontrado",
      });
    }

    const modules = await Module.findAll({
      where: {
        courseId: id,
      },
    });

    const moduleIds = modules.map(
      (module) => module.id
    );

    const lessons = await Lesson.findAll({
      where: {
        moduleId: moduleIds,
      },
    });

    const lessonIds = lessons.map(
      (lesson) => lesson.id
    );

    const completions =
      await LessonCompletion.findAll({
        where: {
          userId,
          lessonId: lessonIds,
        },
      });

    const totalLessons = lessons.length;
    const completedLessons =
      completions.length;

    const progress =
      totalLessons === 0
        ? 0
        : (
            (completedLessons /
              totalLessons) *
            100
          ).toFixed(2);

    return res.json({
      totalLessons,
      completedLessons,
      progress: `${progress}%`,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getProgress,
};