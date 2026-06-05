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
    } else {
      console.log("Specify a valid test number: e.g. node test-api.js 1");
    }
  } catch (err) {
    console.error("Test failed:", err.message);
    process.exit(1);
  }
};

run();
