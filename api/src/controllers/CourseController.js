const Course = require("../models/Course");
const User = require("../models/User");

const createCourse = async (req, res) => {
  try {
    const { title, description, instructorId } = req.body;

    const instructor = await User.findByPk(instructorId);

    if (!instructor) {
      return res.status(404).json({
        error: "Instrutor não encontrado",
      });
    }

    if (instructor.role !== "instructor") {
      return res.status(400).json({
        error: "O utilizador não é um instrutor",
      });
    }

    const course = await Course.create({
      title,
      description,
      instructorId,
    });

    return res.status(201).json(course);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// P2: operações de leitura para a SPA.
const listCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      attributes: ["id", "title", "description", "instructorId"],
      order: [["id", "ASC"]]
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: "Não foi possível carregar os cursos." });
  }
};

const getCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id, {
      include: [{ model: User, attributes: ["id", "name"] }]
    });
    if (!course) return res.status(404).json({ error: "Curso não encontrado." });
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: "Não foi possível carregar o curso." });
  }
};

module.exports = { createCourse, listCourses, getCourse };