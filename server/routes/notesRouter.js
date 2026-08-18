const express = require('express');
const {getNotes, getSingleNote, postNotes, updateNote, deleteNote} = require('../controllers/notescontroller');

const router = express.Router();

router.get('/', getNotes);
router.post('/', postNotes);
router.get('/:id', getSingleNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;