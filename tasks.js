const { getDB } = require('./database');

// Create task
const createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (!title || !description || !dueDate) {
      return res.status(400).json({ error: 'Title, description, and due date required' });
    }

    const [result] = await getDB().query(
      'INSERT INTO tasks (title, description, status, assigned_to, due_date) VALUES (?, ?, ?, ?, ?)',
      [title, description, status || 'pending', req.user.id, dueDate]
    );

    const [tasks] = await getDB().query(
      'SELECT t.*, u.name as user_name, u.email as user_email FROM tasks t JOIN users u ON t.assigned_to = u.id WHERE t.id = ?',
      [result.insertId]
    );

    res.status(201).json(tasks[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all tasks
const getTasks = async (req, res) => {
  try {
    const query = req.user.role === 'admin'
      ? 'SELECT t.*, u.name as user_name, u.email as user_email FROM tasks t JOIN users u ON t.assigned_to = u.id'
      : 'SELECT t.*, u.name as user_name, u.email as user_email FROM tasks t JOIN users u ON t.assigned_to = u.id WHERE t.assigned_to = ?';

    const params = req.user.role === 'admin' ? [] : [req.user.id];
    const [tasks] = await getDB().query(query, params);

    res.json({ count: tasks.length, tasks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get task by ID
const getTaskById = async (req, res) => {
  try {
    const [tasks] = await getDB().query(
      'SELECT t.*, u.name as user_name, u.email as user_email FROM tasks t JOIN users u ON t.assigned_to = u.id WHERE t.id = ?',
      [req.params.id]
    );

    if (!tasks[0]) return res.status(404).json({ error: 'Task not found' });
    if (tasks[0].assigned_to !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    res.json(tasks[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const [existing] = await getDB().query('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: 'Task not found' });
    if (existing[0].assigned_to !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const { title, description, status, dueDate } = req.body;
    const updates = [];
    const values = [];

    if (title) { updates.push('title = ?'); values.push(title); }
    if (description) { updates.push('description = ?'); values.push(description); }
    if (status) { updates.push('status = ?'); values.push(status); }
    if (dueDate) { updates.push('due_date = ?'); values.push(dueDate); }

    if (updates.length > 0) {
      values.push(req.params.id);
      await getDB().query(`UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`, values);
    }

    const [tasks] = await getDB().query(
      'SELECT t.*, u.name as user_name, u.email as user_email FROM tasks t JOIN users u ON t.assigned_to = u.id WHERE t.id = ?',
      [req.params.id]
    );

    res.json(tasks[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    const [existing] = await getDB().query('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: 'Task not found' });
    if (existing[0].assigned_to !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await getDB().query('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };