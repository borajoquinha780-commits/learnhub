const express = require("express");

const router = express.Router();

const EnrollmentController = require("../controllers/EnrollmentController");

router.post("/", EnrollmentController.createEnrollment);

module.exports = router;