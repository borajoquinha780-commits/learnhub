const Lesson = require("../models/Lesson");
const Module = require("../models/Module");

const createLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, content, order } = req.body;

    const moduleFound = await Module.findByPk(id);

    if (!moduleFound) {
      return res.status(404).json({
        error: "Módulo não encontrado",
      });
    }

    const lesson = await Lesson.create({
      title,
      type,
      content,
      order,
      moduleId: id,
    });

    return res.status(201).json(lesson);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

const listLessons = async (req, res) => {
  try {
    if (!await Module.findByPk(req.params.id)) return res.status(404).json({ error: "Módulo não encontrado." });
    res.json(await Lesson.findAll({ where: { moduleId: req.params.id }, order: [["order", "ASC"]] }));
  } catch {
    res.status(500).json({ error: "Não foi possível obter as aulas." });
  }
};
module.exports = { createLesson, listLessons };