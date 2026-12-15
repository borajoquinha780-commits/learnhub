const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Module = require("./Module");

const Lesson = sequelize.define("Lesson", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  type: {
    type: DataTypes.ENUM("video", "text", "quiz"),
    allowNull: false,
  },

  content: {
    type: DataTypes.TEXT,
    allowNull: true,
  },

  order: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

Lesson.belongsTo(Module, {
  foreignKey: "moduleId",
});

module.exports = Lesson;