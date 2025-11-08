import express from "express";
import cors from "cors";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

let notes = [];
let nextId = 1;

// Health check - ДОЛЖЕН БЫТЬ ПЕРВЫМ!
app.get("/health", (req, res) => {
  console.log("✅ Health check received");
  res.json({ 
    status: "OK", 
    timestamp: new Date().toISOString(),
    notesCount: notes.length
  });
});

// Get all notes
app.get("/notes", (req, res) => {
  console.log("📝 GET /notes - Returning", notes.length, "notes");
  res.json(notes);
});

// Add new note
app.post("/notes", (req, res) => {
  console.log("➕ POST /notes - Body:", req.body);
  
  if (!req.body.content) {
    return res.status(400).json({ error: "Content is required" });
  }
  
  const newNote = {
    id: nextId++,
    content: req.body.content
  };
  
  notes.push(newNote);
  console.log("✅ Note added:", newNote);
  
  res.status(201).json(newNote);
});

// Delete note
app.delete("/notes/:id", (req, res) => {
  const noteId = parseInt(req.params.id);
  console.log("🗑️ DELETE /notes/" + noteId);
  
  const initialLength = notes.length;
  notes = notes.filter(note => note.id !== noteId);
  
  if (notes.length < initialLength) {
    console.log("✅ Note deleted");
    res.json({ message: "Note deleted" });
  } else {
    console.log("❌ Note not found");
    res.status(404).json({ error: "Note not found" });
  }
});

// Handle undefined routes
app.use((req, res) => {
  console.log("❌ Route not found:", req.method, req.url);
  res.status(404).json({ error: "Route not found" });
});

const port = process.env.PORT || 7071;

app.listen(port, '0.0.0.0', () => {
  console.log("=".repeat(50));
  console.log("🚀 Server STARTED successfully!");
  console.log(`📍 Running on: http://localhost:${port}`);
  console.log(`🌐 Also available: http://0.0.0.0:${port}`);
  console.log("=".repeat(50));
  console.log("📋 Available endpoints:");
  console.log(`   GET    http://localhost:${port}/health`);
  console.log(`   GET    http://localhost:${port}/notes`);
  console.log(`   POST   http://localhost:${port}/notes`);
  console.log(`   DELETE http://localhost:${port}/notes/:id`);
  console.log("=".repeat(50));
});

// Обработка ошибок
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});