const Enrollment = require("../models/Enrollment");
const User = require("../models/User");
const Course = require("../models/Course");

const createEnrollment = async (req, res) => {
  try {
    const { userId, courseId } = req.body;

    const user = await User.findByPk(userId);
    const course = await Course.findByPk(courseId);

    if (!user) {
      return res.status(404).json({
        error: "Utilizador não encontrado",
      });
    }

    if (!course) {
      return res.status(404).json({
        error: "Curso não encontrado",
      });
    }

    // Regra do enunciado
    if (course.instructorId === userId) {
      return res.status(400).json({
        error: "Um instrutor não pode inscrever-se no próprio curso",
      });
    }

    const enrollment = await Enrollment.create({
      userId,
      courseId,
    });

    return res.status(201).json(enrollment);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  createEnrollment,
};