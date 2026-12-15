const express = require("express");

const router = express.Router();

const CourseController = require("../controllers/CourseController");

router.get("/", CourseController.listCourses);
router.get("/:id", CourseController.getCourse);
router.post("/", CourseController.createCourse);

module.exports = router;