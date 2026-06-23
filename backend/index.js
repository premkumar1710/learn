const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: "Buy groceries", status: "pending" },
  { id: 2, title: "Study React", status: "completed" }
];

// GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST new task
app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    status: "pending"
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.listen(5000, () => console.log('Server running on port 5000'));