const { getDB } = require('./database');

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const [users] = await getDB().query(
      'SELECT id, name, email, role, created_at FROM users'
    );
    res.json({ count: users.length, users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const [users] = await getDB().query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [req.params.id]
    );

    if (!users[0]) return res.status(404).json({ error: 'User not found' });

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAllUsers, getUserById };