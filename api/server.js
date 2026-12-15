require("dotenv").config();

const express = require("express");
const sequelize = require("./src/config/database");
const User = require("./src/models/User");
const Course = require("./src/models/Course");
const Module = require("./src/models/Module");
const Lesson = require("./src/models/Lesson");
const LessonCompletion = require("./src/models/LessonCompletion");
const Enrollment = require("./src/models/Enrollment");
const Quiz = require("./src/models/Quiz");
const QuizSubmission = require("./src/models/QuizSubmission");
const Certificate = require("./src/models/Certificate");

const progressRoutes = require("./src/routes/progressRoutes");
const completionRoutes = require("./src/routes/completionRoutes");
const enrollmentRoutes = require("./src/routes/enrollmentRoutes");
const userRoutes = require("./src/routes/userRoutes");
const courseRoutes = require("./src/routes/courseRoutes");
const moduleRoutes = require("./src/routes/moduleRoutes");
const lessonRoutes = require("./src/routes/lessonRoutes");
const quizRoutes = require("./src/routes/quizRoutes");
const certificateRoutes =  require("./src/routes/certificateRoutes");



const app = express();
const cors = require("cors");
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" }));

app.use(express.json());
if (process.env.RENDER === "true") {
  app.use((req, res, next) => {
    const allowed = /^\/(courses(\/\d+(\/modules)?)?|modules\/\d+\/lessons)?$/;
    if (req.method === "GET" && allowed.test(req.path)) {
      return next();
    }
    res.status(403).json({ error: "Operação indisponível nesta demonstração." });
  });
}

app.use("/users", userRoutes);
app.use("/courses", courseRoutes);
app.use("/enrollments", enrollmentRoutes);

app.use("/", progressRoutes);
app.use("/", completionRoutes);
app.use("/", moduleRoutes);
app.use("/", lessonRoutes);
app.use("/", quizRoutes);
app.use("/", certificateRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API LMS funcionando!",
  });
});

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log("Ligação ao PostgreSQL realizada com sucesso!");

    app.listen(process.env.PORT || 3000, () => {
      console.log(`Servidor iniciado na porta ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Erro ao ligar à base de dados:");
    console.error(error);
  }
}

startServer();
