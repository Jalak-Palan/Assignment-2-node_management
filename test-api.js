const BASE_URL = "http://127.0.0.1:5000/api/notes";

const testEndpoint1 = async () => {
  console.log("\n--- Testing Endpoint 1: POST /api/notes (Create Note) ---");
  
  // Test validation error
  const invalidRes = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category: "work" }) // missing title and content
  });
  const invalidData = await invalidRes.json();
  console.log("Validation test status:", invalidRes.status);
  console.log("Validation test response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Validation test failed for Endpoint 1");
  }

  // Test successful creation
  const noteData = {
    title: "Team standup agenda",
    content: "Discuss sprint blockers and deployment plan",
    category: "work",
    isPinned: true
  };
  const successRes = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(noteData)
  });
  const successData = await successRes.json();
  console.log("Success test status:", successRes.status);
  console.log("Success test response:", successData);
  if (successRes.status !== 201 || successData.success !== true || !successData.data._id) {
    throw new Error("Success test failed for Endpoint 1");
  }
  
  console.log("Endpoint 1 test passed!");
  return successData.data;
};

const testEndpoint2 = async () => {
  console.log("\n--- Testing Endpoint 2: POST /api/notes/bulk (Create Bulk) ---");

  // Test validation error
  const invalidRes = await fetch(`${BASE_URL}/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ notes: [] })
  });
  const invalidData = await invalidRes.json();
  console.log("Validation test status:", invalidRes.status);
  console.log("Validation test response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Validation test failed for Endpoint 2");
  }

  // Test successful creation
  const bulkData = {
    notes: [
      { title: "Note one",   content: "Content one",   category: "work"     },
      { title: "Note two",   content: "Content two",   category: "study"    },
      { title: "Note three", content: "Content three", category: "personal" }
    ]
  };
  const successRes = await fetch(`${BASE_URL}/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bulkData)
  });
  const successData = await successRes.json();
  console.log("Success test status:", successRes.status);
  console.log("Success test response:", successData);
  if (successRes.status !== 201 || successData.success !== true || successData.data.length !== 3) {
    throw new Error("Success test failed for Endpoint 2");
  }
  
  console.log("Endpoint 2 test passed!");
  return successData.data;
};

const testEndpoint3 = async () => {
  console.log("\n--- Testing Endpoint 3: GET /api/notes (Get All Notes) ---");

  const res = await fetch(BASE_URL);
  const data = await res.json();
  console.log("Status:", res.status);
  console.log("Response Count:", data.count);
  console.log("Response Success:", data.success);
  if (res.status !== 200 || data.success !== true || typeof data.count !== "number" || !Array.isArray(data.data)) {
    throw new Error("Success test failed for Endpoint 3");
  }
  
  console.log("Endpoint 3 test passed!");
  return data.data;
};

const testEndpoint4 = async () => {
  console.log("\n--- Testing Endpoint 4: GET /api/notes/:id (Get Note by ID) ---");

  // Fetch all notes to get a valid ID
  const allRes = await fetch(BASE_URL);
  const allData = await allRes.json();
  const validId = allData.data[0]._id;

  // Test invalid ID format (status 400)
  const invalidRes = await fetch(`${BASE_URL}/invalidid123`);
  const invalidData = await invalidRes.json();
  console.log("Invalid ID status:", invalidRes.status);
  console.log("Invalid ID response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false || invalidData.message !== "Invalid note ID") {
    throw new Error("Invalid ID test failed for Endpoint 4");
  }

  // Test not found (status 404)
  const nonExistentId = "600000000000000000000000";
  const notFoundRes = await fetch(`${BASE_URL}/${nonExistentId}`);
  const notFoundData = await notFoundRes.json();
  console.log("Not found status:", notFoundRes.status);
  console.log("Not found response:", notFoundData);
  if (notFoundRes.status !== 404 || notFoundData.success !== false || notFoundData.message !== "Note not found") {
    throw new Error("Not found test failed for Endpoint 4");
  }

  // Test successful fetch (status 200)
  const successRes = await fetch(`${BASE_URL}/${validId}`);
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success response:", successData);
  if (successRes.status !== 200 || successData.success !== true || successData.data._id !== validId) {
    throw new Error("Success test failed for Endpoint 4");
  }

  console.log("Endpoint 4 test passed!");
  return successData.data;
};

const testEndpoint5 = async () => {
  console.log("\n--- Testing Endpoint 5: PUT /api/notes/:id (Replace Note) ---");

  // Fetch all notes to get a valid ID
  const allRes = await fetch(BASE_URL);
  const allData = await allRes.json();
  const validId = allData.data[0]._id;

  // Test validation error (missing title or content)
  const invalidRes = await fetch(`${BASE_URL}/${validId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category: "study" })
  });
  const invalidData = await invalidRes.json();
  console.log("Validation test status:", invalidRes.status);
  console.log("Validation test response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Validation test failed for Endpoint 5");
  }

  // Test successful replace
  const replaceData = {
    title: "Completely new title",
    content: "Completely new content",
    category: "personal",
    isPinned: false
  };
  const successRes = await fetch(`${BASE_URL}/${validId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(replaceData)
  });
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success response:", successData);
  if (successRes.status !== 200 || successData.success !== true || successData.data.title !== "Completely new title" || successData.data.isPinned !== false) {
    throw new Error("Success test failed for Endpoint 5");
  }

  console.log("Endpoint 5 test passed!");
  return successData.data;
};

const testEndpoint6 = async () => {
  console.log("\n--- Testing Endpoint 6: PATCH /api/notes/:id (Update Note Partially) ---");

  // Fetch all notes to get a valid ID
  const allRes = await fetch(BASE_URL);
  const allData = await allRes.json();
  const validId = allData.data[0]._id;

  // Test validation error (empty body)
  const invalidRes = await fetch(`${BASE_URL}/${validId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({})
  });
  const invalidData = await invalidRes.json();
  console.log("Validation test status:", invalidRes.status);
  console.log("Validation test response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false || invalidData.message !== "No fields provided to update") {
    throw new Error("Validation test failed for Endpoint 6");
  }

  // Test successful update (e.g. toggle isPinned to true)
  const patchData = {
    isPinned: true
  };
  const successRes = await fetch(`${BASE_URL}/${validId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patchData)
  });
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success response:", successData);
  if (successRes.status !== 200 || successData.success !== true || successData.data.isPinned !== true) {
    throw new Error("Success test failed for Endpoint 6");
  }

  console.log("Endpoint 6 test passed!");
  return successData.data;
};

const testEndpoint7 = async () => {
  console.log("\n--- Testing Endpoint 7: DELETE /api/notes/:id (Delete Note) ---");

  // Fetch all notes to get a valid ID (we will delete the first one)
  const allRes = await fetch(BASE_URL);
  const allData = await allRes.json();
  const validId = allData.data[0]._id;

  // Test invalid ID format (status 400)
  const invalidRes = await fetch(`${BASE_URL}/invalidid123`, { method: "DELETE" });
  const invalidData = await invalidRes.json();
  console.log("Invalid ID status:", invalidRes.status);
  console.log("Invalid ID response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid ID test failed for Endpoint 7");
  }

  // Test not found (status 404)
  const nonExistentId = "600000000000000000000000";
  const notFoundRes = await fetch(`${BASE_URL}/${nonExistentId}`, { method: "DELETE" });
  const notFoundData = await notFoundRes.json();
  console.log("Not found status:", notFoundRes.status);
  console.log("Not found response:", notFoundData);
  if (notFoundRes.status !== 404 || notFoundData.success !== false) {
    throw new Error("Not found test failed for Endpoint 7");
  }

  // Test successful delete (status 200)
  const successRes = await fetch(`${BASE_URL}/${validId}`, { method: "DELETE" });
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success response:", successData);
  if (successRes.status !== 200 || successData.success !== true || successData.data !== null) {
    throw new Error("Success test failed for Endpoint 7");
  }

  // Verify it is actually deleted
  const verifyRes = await fetch(`${BASE_URL}/${validId}`);
  console.log("Verification fetch status (should be 404):", verifyRes.status);
  if (verifyRes.status !== 404) {
    throw new Error("Verification of deletion failed for Endpoint 7");
  }

  console.log("Endpoint 7 test passed!");
};

const testEndpoint8 = async () => {
  console.log("\n--- Testing Endpoint 8: DELETE /api/notes/bulk (Delete Bulk Notes) ---");

  // First create a few notes to delete
  const bulkData = {
    notes: [
      { title: "Delete Me 1", content: "Content 1" },
      { title: "Delete Me 2", content: "Content 2" }
    ]
  };
  const createRes = await fetch(`${BASE_URL}/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bulkData)
  });
  const createData = await createRes.json();
  const idsToDelete = createData.data.map(n => n._id);

  // Test validation error (empty ids array)
  const invalidRes = await fetch(`${BASE_URL}/bulk`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids: [] })
  });
  const invalidData = await invalidRes.json();
  console.log("Validation test status:", invalidRes.status);
  console.log("Validation test response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Validation test failed for Endpoint 8");
  }

  // Test successful delete (status 200)
  const successRes = await fetch(`${BASE_URL}/bulk`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids: idsToDelete })
  });
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success response:", successData);
  if (successRes.status !== 200 || successData.success !== true || !successData.message.includes("2 notes deleted")) {
    throw new Error("Success test failed for Endpoint 8");
  }

  console.log("Endpoint 8 test passed!");
};

const testEndpoint9 = async () => {
  console.log("\n--- Testing Endpoint 9: GET /api/notes/category/:category (Get by Category) ---");

  // Test invalid category (status 400)
  const invalidRes = await fetch(`${BASE_URL}/category/invalidcat`);
  const invalidData = await invalidRes.json();
  console.log("Invalid category status:", invalidRes.status);
  console.log("Invalid category response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid category test failed for Endpoint 9");
  }

  // Find and delete all study notes to ensure category "study" is empty
  const allRes2 = await fetch(BASE_URL);
  const allData2 = await allRes2.json();
  const studyNotes = allData2.data.filter(n => n.category === "study");
  for (const sn of studyNotes) {
    await fetch(`${BASE_URL}/${sn._id}`, { method: "DELETE" });
  }

  // Test not found (status 404) for empty category "study"
  const emptyRes = await fetch(`${BASE_URL}/category/study`);
  const emptyData = await emptyRes.json();
  console.log("Empty category status:", emptyRes.status);
  console.log("Empty category response:", emptyData);
  if (emptyRes.status !== 404 || emptyData.success !== false || emptyData.message !== "No notes found for category: study") {
    throw new Error("Empty category test failed for Endpoint 9");
  }

  // Test successful fetch (status 200) for "personal"
  const successRes = await fetch(`${BASE_URL}/category/personal`);
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success count:", successData.count);
  console.log("Success response:", successData);
  if (successRes.status !== 200 || successData.success !== true || successData.count < 1) {
    throw new Error("Success test failed for Endpoint 9");
  }

  console.log("Endpoint 9 test passed!");
};

const testEndpoint10 = async () => {
  console.log("\n--- Testing Endpoint 10: GET /api/notes/status/:isPinned (Get by Pinned Status) ---");

  // Fetch all notes and pin the first one to guarantee we have at least one pinned note
  const allRes = await fetch(BASE_URL);
  const allData = await allRes.json();
  if (allData.data.length === 0) {
    throw new Error("No notes in database to run Endpoint 10 test");
  }
  const validId = allData.data[0]._id;
  await fetch(`${BASE_URL}/${validId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isPinned: true })
  });

  // Test invalid status (status 400)
  const invalidRes = await fetch(`${BASE_URL}/status/invalidstatus`);
  const invalidData = await invalidRes.json();
  console.log("Invalid status test code:", invalidRes.status);
  console.log("Invalid status response:", invalidData);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid status test failed for Endpoint 10");
  }

  // Test success status false
  const falseRes = await fetch(`${BASE_URL}/status/false`);
  const falseData = await falseRes.json();
  console.log("Status false code:", falseRes.status);
  console.log("Status false count:", falseData.count);
  console.log("Status false response:", falseData);
  if (falseRes.status !== 200 || falseData.success !== true) {
    throw new Error("Status false test failed for Endpoint 10");
  }

  // Test success status true
  const trueRes = await fetch(`${BASE_URL}/status/true`);
  const trueData = await trueRes.json();
  console.log("Status true code:", trueRes.status);
  console.log("Status true count:", trueData.count);
  console.log("Status true response:", trueData);
  if (trueRes.status !== 200 || trueData.success !== true || trueData.count < 1) {
    throw new Error("Status true test failed for Endpoint 10");
  }

  console.log("Endpoint 10 test passed!");
};

const testEndpoint11 = async () => {
  console.log("\n--- Testing Endpoint 11: GET /api/notes/:id/summary (Get Note Summary) ---");

  const allRes = await fetch(BASE_URL);
  const allData = await allRes.json();
  const validId = allData.data[0]._id;

  // Test invalid ID (400)
  const invalidRes = await fetch(`${BASE_URL}/badid/summary`);
  const invalidData = await invalidRes.json();
  console.log("Invalid ID status:", invalidRes.status);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid ID test failed for Endpoint 11");
  }

  // Test not found (404)
  const notFoundRes = await fetch(`${BASE_URL}/600000000000000000000000/summary`);
  const notFoundData = await notFoundRes.json();
  console.log("Not found status:", notFoundRes.status);
  if (notFoundRes.status !== 404 || notFoundData.success !== false) {
    throw new Error("Not found test failed for Endpoint 11");
  }

  // Test successful summary (200)
  const successRes = await fetch(`${BASE_URL}/${validId}/summary`);
  const successData = await successRes.json();
  console.log("Success status:", successRes.status);
  console.log("Success response:", successData);
  if (
    successRes.status !== 200 ||
    successData.success !== true ||
    !successData.data.title ||
    !successData.data.excerpt
  ) {
    throw new Error("Success test failed for Endpoint 11");
  }

  console.log("Endpoint 11 test passed!");
};

const testEndpoint12 = async () => {
  console.log("\n--- Testing Endpoint 12: GET /api/notes/filter (General Filter) ---");

  // Filter by category
  const catRes = await fetch(`${BASE_URL}/filter?category=personal`);
  const catData = await catRes.json();
  console.log("Filter by category status:", catRes.status);
  console.log("Filter by category count:", catData.count);
  if (catRes.status !== 200 || catData.success !== true) {
    throw new Error("Category filter test failed for Endpoint 12");
  }

  // Filter by isPinned=true
  const pinRes = await fetch(`${BASE_URL}/filter?isPinned=true`);
  const pinData = await pinRes.json();
  console.log("Filter pinned status:", pinRes.status);
  console.log("Filter pinned count:", pinData.count);
  if (pinRes.status !== 200 || pinData.success !== true) {
    throw new Error("Pinned filter test failed for Endpoint 12");
  }

  // Filter by title keyword
  const titleRes = await fetch(`${BASE_URL}/filter?title=note`);
  const titleData = await titleRes.json();
  console.log("Filter by title status:", titleRes.status);
  console.log("Filter by title count:", titleData.count);
  if (titleRes.status !== 200 || titleData.success !== true) {
    throw new Error("Title filter test failed for Endpoint 12");
  }

  console.log("Endpoint 12 test passed!");
};

const testEndpoint13 = async () => {
  console.log("\n--- Testing Endpoint 13: GET /api/notes/filter/pinned (Get Pinned Notes) ---");

  const res = await fetch(`${BASE_URL}/filter/pinned`);
  const data = await res.json();
  console.log("Status:", res.status);
  console.log("Pinned count:", data.count);
  console.log("Response:", data);
  if (res.status !== 200 || data.success !== true || !Array.isArray(data.data)) {
    throw new Error("Test failed for Endpoint 13");
  }
  // All returned notes should have isPinned === true
  if (data.data.some(n => n.isPinned !== true)) {
    throw new Error("Some returned notes are not pinned - Endpoint 13");
  }

  console.log("Endpoint 13 test passed!");
};

const testEndpoint14 = async () => {
  console.log("\n--- Testing Endpoint 14: GET /api/notes/filter/category?category= (Filter by Category) ---");

  // Test missing category param (400)
  const missingRes = await fetch(`${BASE_URL}/filter/category`);
  const missingData = await missingRes.json();
  console.log("Missing category status:", missingRes.status);
  if (missingRes.status !== 400 || missingData.success !== false) {
    throw new Error("Missing category test failed for Endpoint 14");
  }

  // Test invalid category (400)
  const invalidRes = await fetch(`${BASE_URL}/filter/category?category=invalid`);
  const invalidData = await invalidRes.json();
  console.log("Invalid category status:", invalidRes.status);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid category test failed for Endpoint 14");
  }

  // Test valid category (200)
  const validRes = await fetch(`${BASE_URL}/filter/category?category=personal`);
  const validData = await validRes.json();
  console.log("Valid category status:", validRes.status);
  console.log("Valid category count:", validData.count);
  if (validRes.status !== 200 || validData.success !== true) {
    throw new Error("Valid category test failed for Endpoint 14");
  }

  console.log("Endpoint 14 test passed!");
};

const testEndpoint15 = async () => {
  console.log("\n--- Testing Endpoint 15: GET /api/notes/filter/date-range (Filter by Date Range) ---");

  // Test missing params (400)
  const missingRes = await fetch(`${BASE_URL}/filter/date-range`);
  const missingData = await missingRes.json();
  console.log("Missing params status:", missingRes.status);
  if (missingRes.status !== 400 || missingData.success !== false) {
    throw new Error("Missing params test failed for Endpoint 15");
  }

  // Test invalid date (400)
  const invalidRes = await fetch(`${BASE_URL}/filter/date-range?startDate=notadate&endDate=2025-01-01`);
  const invalidData = await invalidRes.json();
  console.log("Invalid date status:", invalidRes.status);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid date test failed for Endpoint 15");
  }

  // Test valid date range - today's range should capture all notes just created
  const today = new Date().toISOString().split("T")[0];
  const validRes = await fetch(`${BASE_URL}/filter/date-range?startDate=2024-01-01&endDate=${today}`);
  const validData = await validRes.json();
  console.log("Valid range status:", validRes.status);
  console.log("Valid range count:", validData.count);
  if (validRes.status !== 200 || validData.success !== true) {
    throw new Error("Valid date range test failed for Endpoint 15");
  }

  console.log("Endpoint 15 test passed!");
};

const testEndpoint16 = async () => {
  console.log("\n--- Testing Endpoint 16: GET /api/notes/paginate (Paginate All Notes) ---");

  // Test default pagination
  const defaultRes = await fetch(`${BASE_URL}/paginate`);
  const defaultData = await defaultRes.json();
  console.log("Default pagination status:", defaultRes.status);
  console.log("Pagination meta:", defaultData.pagination);
  if (
    defaultRes.status !== 200 ||
    defaultData.success !== true ||
    !defaultData.pagination ||
    typeof defaultData.pagination.total !== "number" ||
    typeof defaultData.pagination.page !== "number"
  ) {
    throw new Error("Default pagination test failed for Endpoint 16");
  }

  // Test custom page + limit
  const pageRes = await fetch(`${BASE_URL}/paginate?page=1&limit=2`);
  const pageData = await pageRes.json();
  console.log("Custom page/limit status:", pageRes.status);
  console.log("Custom page/limit count:", pageData.data.length);
  if (pageRes.status !== 200 || pageData.data.length > 2) {
    throw new Error("Custom limit test failed for Endpoint 16");
  }

  console.log("Endpoint 16 test passed!");
};

const testEndpoint17 = async () => {
  console.log("\n--- Testing Endpoint 17: GET /api/notes/paginate/category/:category (Paginate by Category) ---");

  // Test invalid category (400)
  const invalidRes = await fetch(`${BASE_URL}/paginate/category/invalid`);
  const invalidData = await invalidRes.json();
  console.log("Invalid category status:", invalidRes.status);
  if (invalidRes.status !== 400 || invalidData.success !== false) {
    throw new Error("Invalid category test failed for Endpoint 17");
  }

  // Test valid category (200)
  const validRes = await fetch(`${BASE_URL}/paginate/category/personal?page=1&limit=5`);
  const validData = await validRes.json();
  console.log("Valid category status:", validRes.status);
  console.log("Valid category pagination:", validData.pagination);
  if (
    validRes.status !== 200 ||
    validData.success !== true ||
    !validData.pagination
  ) {
    throw new Error("Valid category pagination test failed for Endpoint 17");
  }

  console.log("Endpoint 17 test passed!");
};

const testEndpoint18 = async () => {
  console.log("\n--- Testing Endpoint 18: GET /api/notes/sort (Sort All Notes) ---");

  // Test default sort (createdAt desc)
  const defaultRes = await fetch(`${BASE_URL}/sort`);
  const defaultData = await defaultRes.json();
  console.log("Default sort status:", defaultRes.status);
  console.log("Default sort count:", defaultData.count);
  if (defaultRes.status !== 200 || defaultData.success !== true || !Array.isArray(defaultData.data)) {
    throw new Error("Default sort test failed for Endpoint 18");
  }

  // Test sort by title asc
  const titleAscRes = await fetch(`${BASE_URL}/sort?sortBy=title&order=asc`);
  const titleAscData = await titleAscRes.json();
  console.log("Sort by title asc status:", titleAscRes.status);
  console.log("Sort message:", titleAscData.message);
  if (titleAscRes.status !== 200 || titleAscData.success !== true) {
    throw new Error("Sort by title asc test failed for Endpoint 18");
  }
  // Verify ascending order
  const titles = titleAscData.data.map(n => n.title.toLowerCase());
  const sorted = [...titles].sort();
  if (JSON.stringify(titles) !== JSON.stringify(sorted)) {
    throw new Error("Notes are not sorted in ascending order by title - Endpoint 18");
  }

  console.log("Endpoint 18 test passed!");
};

const testEndpoint19 = async () => {
  console.log("\n--- Testing Endpoint 19: GET /api/notes/sort/pinned (Sort Pinned Notes) ---");

  // Test default (createdAt desc)
  const defaultRes = await fetch(`${BASE_URL}/sort/pinned`);
  const defaultData = await defaultRes.json();
  console.log("Sort pinned status:", defaultRes.status);
  console.log("Sort pinned count:", defaultData.count);
  if (defaultRes.status !== 200 || defaultData.success !== true || !Array.isArray(defaultData.data)) {
    throw new Error("Default sort pinned test failed for Endpoint 19");
  }
  // All returned notes must be pinned
  if (defaultData.data.some(n => n.isPinned !== true)) {
    throw new Error("Some returned notes are not pinned - Endpoint 19");
  }

  // Test sort by title desc
  const titleDescRes = await fetch(`${BASE_URL}/sort/pinned?sortBy=title&order=desc`);
  const titleDescData = await titleDescRes.json();
  console.log("Sort pinned by title desc status:", titleDescRes.status);
  if (titleDescRes.status !== 200 || titleDescData.success !== true) {
    throw new Error("Sort pinned by title desc test failed for Endpoint 19");
  }

  console.log("Endpoint 19 test passed!");
};

const run = async () => {
  const testNum = process.argv[2];
  try {
    if (testNum === "1") {
      await testEndpoint1();
    } else if (testNum === "2") {
      await testEndpoint2();
    } else if (testNum === "3") {
      await testEndpoint3();
    } else if (testNum === "4") {
      await testEndpoint4();
    } else if (testNum === "5") {
      await testEndpoint5();
    } else if (testNum === "6") {
      await testEndpoint6();
    } else if (testNum === "7") {
      await testEndpoint7();
    } else if (testNum === "8") {
      await testEndpoint8();
    } else if (testNum === "9") {
      await testEndpoint9();
    } else if (testNum === "10") {
      await testEndpoint10();
    } else if (testNum === "11") {
      await testEndpoint11();
    } else if (testNum === "12") {
      await testEndpoint12();
    } else if (testNum === "13") {
      await testEndpoint13();
    } else if (testNum === "14") {
      await testEndpoint14();
    } else if (testNum === "15") {
      await testEndpoint15();
    } else if (testNum === "16") {
      await testEndpoint16();
    } else if (testNum === "17") {
      await testEndpoint17();
    } else if (testNum === "18") {
      await testEndpoint18();
    } else if (testNum === "19") {
      await testEndpoint19();
    } else if (testNum === "all") {
      // Run all 19 in sequence
      const note = await testEndpoint1();
      await testEndpoint2();
      await testEndpoint3();
      await testEndpoint4();
      await testEndpoint5();
      await testEndpoint6();
      await testEndpoint7();
      await testEndpoint8();
      await testEndpoint9();
      await testEndpoint10();
      await testEndpoint11();
      await testEndpoint12();
      await testEndpoint13();
      await testEndpoint14();
      await testEndpoint15();
      await testEndpoint16();
      await testEndpoint17();
      await testEndpoint18();
      await testEndpoint19();
      console.log("\n✅ ALL 19 ENDPOINTS PASSED!");
    } else {
      console.log("Specify a valid test number (1-19) or 'all': e.g. node test-api.js 11");
    }
  } catch (err) {
    console.error("Test failed:", err.message);
    process.exit(1);
  }
};

run();

