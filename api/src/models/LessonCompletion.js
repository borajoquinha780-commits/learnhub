const sequelize = require("../config/database");

const User = require("./User");
const Lesson = require("./Lesson");

const LessonCompletion = sequelize.define("LessonCompletion", {});

LessonCompletion.belongsTo(User, {
  foreignKey: "userId",
});

LessonCompletion.belongsTo(Lesson, {
  foreignKey: "lessonId",
});

module.exports = LessonCompletion;