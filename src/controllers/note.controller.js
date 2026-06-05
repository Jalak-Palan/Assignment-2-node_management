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

module.exports = {
  createNote
};
