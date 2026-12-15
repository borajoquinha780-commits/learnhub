const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = require("./User");
const Course = require("./Course");

const Certificate = sequelize.define("Certificate", {
  issuedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
});

Certificate.belongsTo(User, {
  foreignKey: "userId",
});

Certificate.belongsTo(Course, {
  foreignKey: "courseId",
});

module.exports = Certificate;