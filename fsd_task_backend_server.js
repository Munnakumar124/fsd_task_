// fsd-task-backend-server.js
// Simple Express backend implementing tasks from fsd-task.pdf
// Run:
// 1) npm init -y
// 2) npm install express cors
// 3) node fsd-task-backend-server.js

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// -----------------------------
// TASK 1 — Student Record Manager
// -----------------------------
let students = [
  { id: 1, name: 'Amit', marks: 85 }
];
let nextStudentId = 2;

// GET /students → Return all students
app.get('/students', (req, res) => {
  res.json(students);
});

// POST /students → Add a new student
// Body: { name: "Rahul", marks: 92 }
app.post('/students', (req, res) => {
  const { name, marks } = req.body;
  if (!name || typeof marks !== 'number') {
    return res.status(400).json({ error: 'Invalid payload. Provide name (string) and marks (number).' });
  }
  const student = { id: nextStudentId++, name, marks };
  students.push(student);
  res.status(201).json(student);
});

// GET /students/:id → Return student by ID
app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
});

// -----------------------------
// TASK 2 — To-Do List API (Basic CRUD)
// -----------------------------
let todos = [
  { id: 1, task: 'Learn Node', done: false }
];
let nextTodoId = 2;

// GET /todos → List all tasks
app.get('/todos', (req, res) => {
  res.json(todos);
});

// POST /todos → Add a new task
// Body: { task: "Practice Express" }
app.post('/todos', (req, res) => {
  const { task } = req.body;
  if (!task || typeof task !== 'string') return res.status(400).json({ error: 'Invalid payload. Provide task (string).' });
  const todo = { id: nextTodoId++, task, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH /todos/:id → Update done to true
app.patch('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  todo.done = true;
  res.json({ message: 'Task updated', todo });
});

// -----------------------------
// TASK 3 — Simple Login Simulation
// -----------------------------
const user = {
  username: 'admin',
  password: '1234'
};

// POST /login
// Body: { username: 'admin', password: '1234' }
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === user.username && password === user.password) {
    return res.json({ success: true, message: 'Login successful!' });
  }
  res.json({ success: false, message: 'Invalid credentials' });
});

// -----------------------------
// TASK 4 — Cart Price Calculator
// -----------------------------
// POST /cart/total
// Body: { items: [ { name: 'Pen', price: 10, qty: 3 }, ... ] }
app.post('/cart/total', (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items)) return res.status(400).json({ error: 'Invalid payload. Provide items array.' });
  let total = 0;
  for (const it of items) {
    if (typeof it.price !== 'number' || typeof it.qty !== 'number') {
      return res.status(400).json({ error: 'Each item must have numeric price and qty.' });
    }
    total += it.price * it.qty;
  }
  res.json({ total });
});

// -----------------------------
// TASK 5 — Simple Movie Search API
// -----------------------------
let movies = [
  { id: 1, title: 'Inception', rating: 9 },
  { id: 2, title: 'Interstellar', rating: 8.5 },
  { id: 3, title: 'Dangal', rating: 8.4 }
];

// GET /movies/search?title=inc
app.get('/movies/search', (req, res) => {
  const q = req.query.title;
  if (!q) return res.status(400).json({ error: 'Provide title query parameter.' });
  const qlower = q.toLowerCase();
  const matched = movies.filter(m => m.title.toLowerCase().includes(qlower));
  res.json(matched);
});

// -----------------------------
// Server start
// -----------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

/*
Example curl commands:

# Students
curl http://localhost:3000/students
curl -X POST -H "Content-Type: application/json" -d '{"name":"Rahul","marks":92}' http://localhost:3000/students
curl http://localhost:3000/students/2

# Todos
curl http://localhost:3000/todos
curl -X POST -H "Content-Type: application/json" -d '{"task":"Practice Express"}' http://localhost:3000/todos
curl -X PATCH http://localhost:3000/todos/1

# Login
curl -X POST -H "Content-Type: application/json" -d '{"username":"admin","password":"1234"}' http://localhost:3000/login

# Cart total
curl -X POST -H "Content-Type: application/json" -d '{"items":[{"name":"Pen","price":10,"qty":3},{"name":"Notebook","price":40,"qty":2}]}' http://localhost:3000/cart/total

# Movies search
curl "http://localhost:3000/movies/search?title=stel"
*/