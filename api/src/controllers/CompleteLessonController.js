const Lesson = require("../models/Lesson");
const LessonCompletion = require("../models/LessonCompletion");

const completeLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    const lesson = await Lesson.findByPk(id);

    if (!lesson) {
      return res.status(404).json({
        error: "Lição não encontrada",
      });
    }

    // Verifica se existe lição anterior
    const previousLesson = await Lesson.findOne({
      where: {
        moduleId: lesson.moduleId,
        order: lesson.order - 1,
      },
    });

    if (previousLesson) {
      const previousCompleted =
        await LessonCompletion.findOne({
          where: {
            userId,
            lessonId: previousLesson.id,
          },
        });

      if (!previousCompleted) {
        return res.status(400).json({
          error:
            "Conclua primeiro a lição anterior",
        });
      }
    }

    const completion =
      await LessonCompletion.create({
        userId,
        lessonId: lesson.id,
      });

    return res.status(201).json(completion);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  completeLesson,
};