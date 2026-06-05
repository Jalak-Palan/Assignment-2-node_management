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
  getNoteSummary,
  filterNotes,
  getPinnedNotes,
  filterByCategory,
  filterByDateRange,
  paginateNotes,
  paginateByCategory,
  sortNotes,
  sortPinnedNotes
} = require("../controllers/note.controller");

// ─── BULK ROUTES (must come before /:id) ───────────────────────────────────
router.post("/bulk", createBulkNotes);
router.delete("/bulk", deleteBulkNotes);

// ─── SECTION 3: QUERY PARAMETER FILTERS ────────────────────────────────────
router.get("/filter/pinned", getPinnedNotes);               // 13
router.get("/filter/category", filterByCategory);           // 14
router.get("/filter/date-range", filterByDateRange);        // 15
router.get("/filter", filterNotes);                         // 12

// ─── SECTION 4: PAGINATION ─────────────────────────────────────────────────
router.get("/paginate/category/:category", paginateByCategory); // 17
router.get("/paginate", paginateNotes);                     // 16

// ─── SECTION 5: SORTING ────────────────────────────────────────────────────
router.get("/sort/pinned", sortPinnedNotes);                // 19
router.get("/sort", sortNotes);                             // 18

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
