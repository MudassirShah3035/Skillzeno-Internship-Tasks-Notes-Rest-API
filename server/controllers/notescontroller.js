const Note = require("../models/Notes.js");

exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (error) {
    console.log(error);
  }
};

exports.getSingleNote = async (req, res) => {
  try {
    const notes = await Note.findById(req.params.id);
    res.json(notes);
  } catch (error) {
    console.log(error);
  }
};

exports.postNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({
      title,
      content,
    });
    const saveNote = await note.save();
    console.log("Saved");
    res.json(saveNote);
  } catch (error) {
    console.log(error);
  }
};

exports.updateNote = async (req, res) => {
  try {
    const {title, content } = req.body;
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.title = title || note.title;
    note.content = content || note.content;

    const updatedNote = await note.save();
    res.json(updatedNote);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    await note.deleteOne();

    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.log(error);
  }
};
