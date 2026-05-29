const express = require("express");
const app = express();
const PORT = 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
// Task 8: express.json() middleware so req.body works for POST/PUT
app.use(express.json());

// ─── In-memory Data Store ─────────────────────────────────────────────────────
// Task 2: Notes array (acts as temporary database)
let notes = [];
let nextId = 1; // auto-increment ID counter

// ─── Helper ───────────────────────────────────────────────────────────────────
const getTodayDate = () => new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"

// ─── Routes ───────────────────────────────────────────────────────────────────

// Task 3: GET /notes – Return all notes
app.get("/notes", (req, res) => {
  res.status(200).json(notes);
});

// Task 5: GET /notes/:id – Return a single note by ID
app.get("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json(note);
});

// Task 4: POST /notes – Create a new note
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  // Task 9: Validation – both fields are required
  if (!title || !content) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newNote = {
    id: nextId++,
    title,
    content,
    createdAt: getTodayDate(),
  };

  notes.push(newNote);
  res.status(201).json({ message: "Note created successfully", note: newNote });
});

// Task 6: PUT /notes/:id – Update an existing note
app.put("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  const { title, content } = req.body;

  // Task 9: Validation – at least one field should be provided
  if (!title && !content) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Update only the fields that were sent
  if (title) notes[noteIndex].title = title;
  if (content) notes[noteIndex].content = content;

  res.status(200).json({ message: "Note updated successfully", note: notes[noteIndex] });
});

// Task 7: DELETE /notes/:id – Delete a note
app.delete("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(noteIndex, 1);
  res.status(200).json({ message: "Note deleted successfully" });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
// Task 1: Run server on PORT 5000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
