const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Quiz = require("./Quiz");
const User = require("./User");

const QuizSubmission = sequelize.define(
  "QuizSubmission",
  {
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    passed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  }
);

QuizSubmission.belongsTo(Quiz, {
  foreignKey: "quizId",
});

QuizSubmission.belongsTo(User, {
  foreignKey: "userId",
});

module.exports = QuizSubmission;