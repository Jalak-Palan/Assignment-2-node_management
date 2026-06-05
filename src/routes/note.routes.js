const express = require("express");
const router = express.Router();
const {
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
  getNoteSummary
} = require("../controllers/note.controller");

// ─── BULK ROUTES (must come before /:id) ───────────────────────────────────
router.post("/bulk", createBulkNotes);
router.delete("/bulk", deleteBulkNotes);

// ─── SECTION 2: ROUTE PARAMETERS ───────────────────────────────────────────
router.get("/category/:category", getNotesByCategory);      // 9
router.get("/status/:isPinned", getNotesByStatus);          // 10

// ─── SECTION 1: CRUD ───────────────────────────────────────────────────────
router.post("/", createNote);                               // 1
router.get("/", getAllNotes);                               // 3
router.get("/:id/summary", getNoteSummary);                 // 11
router.get("/:id", getNoteById);                            // 4
router.put("/:id", replaceNote);                            // 5
router.patch("/:id", updateNote);                           // 6
router.delete("/:id", deleteNote);                          // 7

module.exports = router;
