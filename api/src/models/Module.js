const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Course = require("./Course");

const Module = sequelize.define("Module", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

Module.belongsTo(Course, {
  foreignKey: "courseId",
});

module.exports = Module;