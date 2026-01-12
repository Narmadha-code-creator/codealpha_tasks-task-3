// server.js
const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory data
let projects = [];

// Get all projects
app.get("/projects", (req, res) => {
  res.json(projects);
});

// Create a new project
app.post("/projects", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Project name required" });
  }

  const project = { id: projects.length + 1, name, tasks: [] };
  projects.push(project);

  res.json({ message: "Project created", project });
});

// Add task to a project
app.post("/projects/:id/tasks", (req, res) => {
  const { task } = req.body;
  const project = projects.find(p => p.id == req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  project.tasks.push(task);
  res.json({ message: "Task added" });
});

// Start server
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Project Management App running on http://localhost:${PORT}`);
});// server.js
const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory data
let projects = [];

// Get all projects
app.get("/projects", (req, res) => {
  res.json(projects);
});

// Create a new project
app.post("/projects", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Project name required" });
  }

  const project = { id: projects.length + 1, name, tasks: [] };
  projects.push(project);

  res.json({ message: "Project created", project });
});

// Add task to a project
app.post("/projects/:id/tasks", (req, res) => {
  const { task } = req.body;
  const project = projects.find(p => p.id == req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  project.tasks.push(task);
  res.json({ message: "Task added" });
});

// Start server
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Project Management App running on http://localhost:${PORT}`);
});