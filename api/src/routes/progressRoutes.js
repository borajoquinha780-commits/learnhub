const express = require("express");

const router = express.Router();

const ProgressController =
  require("../controllers/ProgressController");

router.get(
  "/courses/:id/progress",
  ProgressController.getProgress
);

module.exports = router;