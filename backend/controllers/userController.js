// User Controller - Business logic for user operations
// LLMs should create similar controllers for new entities

// In-memory data store (replace with database in production)
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];
let nextUserId = 3;

const userController = {
  // GET /api/users - Get all users
  getAllUsers: (req, res) => {
    res.json({ 
      success: true,
      data: users,
      count: users.length
    });
  },

  // GET /api/users/:id - Get user by ID
  getUserById: (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  },

  // POST /api/users - Create new user
  createUser: (req, res) => {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
    }
    
    const newUser = {
      id: nextUserId++,
      name,
      email
    };
    
    users.push(newUser);
    
    res.status(201).json({
      success: true,
      data: newUser,
      message: 'User created successfully'
    });
  },

  // PUT /api/users/:id - Update user
  updateUser: (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
    }
    
    users[userIndex] = { id, name, email };
    
    res.json({
      success: true,
      data: users[userIndex],
      message: 'User updated successfully'
    });
  },

  // DELETE /api/users/:id - Delete user
  deleteUser: (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    users.splice(userIndex, 1);
    
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  },

  // GET /api/search/users - Search users with query parameters
  searchUsers: (req, res) => {
    const { q, limit = 10 } = req.query;
    
    let results = users;
    
    if (q) {
      results = users.filter(user => 
        user.name.toLowerCase().includes(q.toLowerCase()) ||
        user.email.toLowerCase().includes(q.toLowerCase())
      );
    }
    
    results = results.slice(0, parseInt(limit));
    
    res.json({
      success: true,
      data: results,
      query: q,
      count: results.length
    });
  }
};

module.exports = userController;
