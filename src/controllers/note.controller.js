const mongoose = require("mongoose");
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

    const newNote = await Note.create({ title, content, category, isPinned });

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

// @desc    Get a single note by ID
// @route   GET /api/notes/:id
// @access  Public
const getNoteById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
        data: null
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note fetched successfully",
      data: note
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Replace a single note completely
// @route   PUT /api/notes/:id
// @access  Public
const replaceNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
        data: null
      });
    }

    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
        data: null
      });
    }

    const replacedNote = await Note.findOneAndReplace(
      { _id: id },
      {
        title,
        content,
        category: req.body.category || "personal",
        isPinned: req.body.isPinned !== undefined ? req.body.isPinned : false
      },
      { new: true, runValidators: true }
    );

    if (!replacedNote) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note replaced successfully",
      data: replacedNote
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a note partially
// @route   PATCH /api/notes/:id
// @access  Public
const updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
        data: null
      });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update",
        data: null
      });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedNote) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      data: updatedNote
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a single note by ID
// @route   DELETE /api/notes/:id
// @access  Public
const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
        data: null
      });
    }

    const note = await Note.findByIdAndDelete(id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
      data: null
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete bulk notes
// @route   DELETE /api/notes/bulk
// @access  Public
const deleteBulkNotes = async (req, res, next) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "ids array is required and cannot be empty",
        data: null
      });
    }

    for (const id of ids) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "All IDs in the array must be valid note IDs",
          data: null
        });
      }
    }

    const deleteResult = await Note.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: `${deleteResult.deletedCount} notes deleted successfully`,
      data: null
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get notes by category
// @route   GET /api/notes/category/:category
// @access  Public
const getNotesByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const allowedCategories = ["work", "personal", "study"];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category. Allowed: work, personal, study",
        data: null
      });
    }

    const notes = await Note.find({ category });

    if (notes.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No notes found for category: ${category}`,
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: `Notes fetched for category: ${category}`,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get notes by pinned status
// @route   GET /api/notes/status/:isPinned
// @access  Public
const getNotesByStatus = async (req, res, next) => {
  try {
    const { isPinned } = req.params;

    if (isPinned !== "true" && isPinned !== "false") {
      return res.status(400).json({
        success: false,
        message: "isPinned must be true or false",
        data: null
      });
    }

    const pinned = isPinned === "true";
    const notes = await Note.find({ isPinned: pinned });

    return res.status(200).json({
      success: true,
      message: pinned ? "Fetched all pinned notes" : "Fetched all unpinned notes",
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a summary of a single note (title + excerpt + meta)
// @route   GET /api/notes/:id/summary
// @access  Public
const getNoteSummary = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID",
        data: null
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
        data: null
      });
    }

    const excerpt =
      note.content.length > 100
        ? note.content.substring(0, 100) + "..."
        : note.content;

    return res.status(200).json({
      success: true,
      message: "Note summary fetched successfully",
      data: {
        id: note._id,
        title: note.title,
        excerpt,
        category: note.category,
        isPinned: note.isPinned,
        createdAt: note.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// SECTION 3: QUERY PARAMETERS
// ─────────────────────────────────────────────

// @desc    Filter notes by any query param (title, content, category, isPinned)
// @route   GET /api/notes/filter?title=&category=&isPinned=&content=
// @access  Public
const filterNotes = async (req, res, next) => {
  try {
    const { title, content, category, isPinned } = req.query;
    const filter = {};

    if (title) filter.title = { $regex: title, $options: "i" };
    if (content) filter.content = { $regex: content, $options: "i" };
    if (category) filter.category = category;
    if (isPinned !== undefined) filter.isPinned = isPinned === "true";

    const notes = await Note.find(filter);

    return res.status(200).json({
      success: true,
      message: "Filtered notes fetched successfully",
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all pinned notes
// @route   GET /api/notes/filter/pinned
// @access  Public
const getPinnedNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ isPinned: true });

    return res.status(200).json({
      success: true,
      message: "Pinned notes fetched successfully",
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Filter notes by category via query param
// @route   GET /api/notes/filter/category?category=work
// @access  Public
const filterByCategory = async (req, res, next) => {
  try {
    const { category } = req.query;
    const allowedCategories = ["work", "personal", "study"];

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "category query parameter is required",
        data: null
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category. Allowed: work, personal, study",
        data: null
      });
    }

    const notes = await Note.find({ category });

    return res.status(200).json({
      success: true,
      message: `Notes filtered by category: ${category}`,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Filter notes by date range
// @route   GET /api/notes/filter/date-range?startDate=&endDate=
// @access  Public
const filterByDateRange = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Both startDate and endDate query parameters are required",
        data: null
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format. Use ISO 8601 (e.g. 2024-01-01)",
        data: null
      });
    }

    if (start > end) {
      return res.status(400).json({
        success: false,
        message: "startDate must be before or equal to endDate",
        data: null
      });
    }

    end.setHours(23, 59, 59, 999);

    const notes = await Note.find({ createdAt: { $gte: start, $lte: end } });

    return res.status(200).json({
      success: true,
      message: "Notes filtered by date range",
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────
// SECTION 4: PAGINATION
// ─────────────────────────────────────────────

// @desc    Get all notes with pagination
// @route   GET /api/notes/paginate?page=1&limit=10
// @access  Public
const paginateNotes = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const [notes, total] = await Promise.all([
      Note.find().skip(skip).limit(limit),
      Note.countDocuments()
    ]);

    const totalPages = Math.ceil(total / limit);

    return res.status(200).json({
      success: true,
      message: "Notes paginated successfully",
      data: notes,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get notes by category with pagination
// @route   GET /api/notes/paginate/category/:category?page=1&limit=10
// @access  Public
const paginateByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const allowedCategories = ["work", "personal", "study"];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category. Allowed: work, personal, study",
        data: null
      });
    }

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const [notes, total] = await Promise.all([
      Note.find({ category }).skip(skip).limit(limit),
      Note.countDocuments({ category })
    ]);

    const totalPages = Math.ceil(total / limit);

    return res.status(200).json({
      success: true,
      message: `Notes in category '${category}' paginated successfully`,
      data: notes,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createNote,
  createBulkNotes,
  getAllNotes,
  getNoteById,
  replaceNote,
  updateNote,
  deleteNote,
  deleteBulkNotes,
  getNotesByCategory,
  getNotesByStatus,
  getNoteSummary,
  filterNotes,
  getPinnedNotes,
  filterByCategory,
  filterByDateRange,
  paginateNotes,
  paginateByCategory
};

// @desc    Get all notes sorted by a field
// @route   GET /api/notes/sort?sortBy=createdAt&order=desc
// @access  Public
const sortNotes = async (req, res, next) => {
  try {
    const allowedFields = ["title", "createdAt", "updatedAt", "category"];
    const sortBy = allowedFields.includes(req.query.sortBy)
      ? req.query.sortBy
      : "createdAt";
    const order = req.query.order === "asc" ? 1 : -1;

    const notes = await Note.find().sort({ [sortBy]: order });

    return res.status(200).json({
      success: true,
      message: `Notes sorted by '${sortBy}' in '${order === 1 ? "asc" : "desc"}' order`,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get pinned notes sorted by a field
// @route   GET /api/notes/sort/pinned?sortBy=createdAt&order=desc
// @access  Public
const sortPinnedNotes = async (req, res, next) => {
  try {
    const allowedFields = ["title", "createdAt", "updatedAt", "category"];
    const sortBy = allowedFields.includes(req.query.sortBy)
      ? req.query.sortBy
      : "createdAt";
    const order = req.query.order === "asc" ? 1 : -1;

    const notes = await Note.find({ isPinned: true }).sort({ [sortBy]: order });

    return res.status(200).json({
      success: true,
      message: `Pinned notes sorted by '${sortBy}' in '${order === 1 ? "asc" : "desc"}' order`,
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
  getAllNotes,
  getNoteById,
  replaceNote,
  updateNote,
  deleteNote,
  deleteBulkNotes,
  getNotesByCategory,
  getNotesByStatus,
  getNoteSummary,
  filterNotes,
  getPinnedNotes,
  filterByCategory,
  filterByDateRange,
  paginateNotes,
  paginateByCategory,
  sortNotes,
  sortPinnedNotes
};
