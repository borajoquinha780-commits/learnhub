const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = require("./User");
const Course = require("./Course");

const Enrollment = sequelize.define("Enrollment", {});

Enrollment.belongsTo(User, {
  foreignKey: "userId",
});

Enrollment.belongsTo(Course, {
  foreignKey: "courseId",
});

module.exports = Enrollment;