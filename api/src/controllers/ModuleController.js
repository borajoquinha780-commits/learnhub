const Module = require("../models/Module");
const Course = require("../models/Course");

const createModule = async (req, res) => {
  try {
    const { title } = req.body;
    const { id } = req.params;

    const course = await Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        error: "Curso não encontrado",
      });
    }

    const moduleCreated = await Module.create({
      title,
      courseId: id,
    });

    return res.status(201).json(moduleCreated);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const listModules = async (req, res) => {
  try {
    if (!await Course.findByPk(req.params.id)) return res.status(404).json({ error: "Curso não encontrado." });
    res.json(await Module.findAll({ where: { courseId: req.params.id }, order: [["id", "ASC"]] }));
  } catch {
    res.status(500).json({ error: "Não foi possível obter os módulos." });
  }
};
module.exports = { createModule, listModules };