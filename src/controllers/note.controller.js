const Note = require("../models/note.model");

// @desc    Create a single note
// @route   POST /api/notes
// @access  Public
const createNote = async (req, res, next) => {
  try {
    const { title, content, category, isPinned } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
        data: null
      });
    }

    const newNote = await Note.create({
      title,
      content,
      category,
      isPinned
    });

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: newNote
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create bulk notes
// @route   POST /api/notes/bulk
// @access  Public
const createBulkNotes = async (req, res, next) => {
  try {
    const { notes } = req.body;

    if (!notes || !Array.isArray(notes) || notes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "notes array is required and cannot be empty",
        data: null
      });
    }

    // Validate that each note has title and content
    for (const note of notes) {
      if (!note.title || !note.content) {
        return res.status(400).json({
          success: false,
          message: "Title and content are required for all notes in the array",
          data: null
        });
      }
    }

    const createdNotes = await Note.insertMany(notes);

    return res.status(201).json({
      success: true,
      message: `${createdNotes.length} notes created successfully`,
      data: createdNotes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all notes
// @route   GET /api/notes
// @access  Public
const getAllNotes = async (req, res, next) => {
  try {
    const notes = await Note.find();

    return res.status(200).json({
      success: true,
      message: "Notes fetched successfully",
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createNote,
  createBulkNotes,
  getAllNotes
};
