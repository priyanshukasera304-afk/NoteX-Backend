const express = require("express");
const router = express.Router();

const notesController = require("../controllers/notes.controller")

router.get("/all", notesController.getAllNotes);
router.post('/create', notesController.CreateNote)

module.exports = router;