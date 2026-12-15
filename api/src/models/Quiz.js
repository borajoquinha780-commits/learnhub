const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Lesson = require("./Lesson");

const Quiz = sequelize.define("Quiz", {
  passingScore: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

Quiz.belongsTo(Lesson, {
  foreignKey: "lessonId",
});

module.exports = Quiz;