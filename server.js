require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const { connectDB } = require('./database');
const { protect, isAdmin, signup, login } = require('./auth');
const { getAllUsers, getUserById } = require('./users');
const { createTask, getTasks, getTaskById, updateTask, deleteTask } = require('./tasks');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());
app.use(helmet()); // Security headers

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Auth routes
app.post('/api/auth/signup', signup);
app.post('/api/auth/login', login);

// User routes
app.get('/api/users', protect, isAdmin, getAllUsers);
app.get('/api/users/:id', protect, getUserById);

// Task routes
app.post('/api/tasks', protect, createTask);
app.get('/api/tasks', protect, getTasks);
app.get('/api/tasks/:id', protect, getTaskById);
app.put('/api/tasks/:id', protect, updateTask);
app.delete('/api/tasks/:id', protect, deleteTask);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
});