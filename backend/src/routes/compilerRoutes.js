
const express = require("express");
const { runCompiler } = require("../controllers/compilerController");

const router = express.Router();


router.post("/run", runCompiler);

module.exports = router;
