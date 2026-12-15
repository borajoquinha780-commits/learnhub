const express = require("express");

const router = express.Router();

const ModuleController = require("../controllers/ModuleController");

router.get("/courses/:id/modules", ModuleController.listModules);
router.post("/courses/:id/modules", ModuleController.createModule);

module.exports = router;