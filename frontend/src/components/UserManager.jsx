// UserManager Component - Demonstrates complete CRUD operations with API integration
// This serves as a template for LLMs to build similar data management interfaces

import React, { useState, useEffect } from 'react';
import userService from '../services/userService.js';
import { useUsers, useAsyncApi } from '../hooks/useApi.js';
import { ApiError } from '../services/api.js';

const UserManager = () => {
  const {
    users,
    loading: usersLoading,
    error: usersError,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser,
    setError
  } = useUsers();

  const { loading: actionLoading, execute } = useAsyncApi();

  // Form state
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [editingUser, setEditingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Load users on component mount
  useEffect(() => {
    fetchUsers(userService);
  }, [fetchUsers]);

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Please fill in all fields');
      return;
    }

    try {
      if (editingUser) {
        await execute(() => updateUser(userService, editingUser.id, formData));
        alert('User updated successfully!');
        setEditingUser(null);
      } else {
        await execute(() => addUser(userService, formData));
        alert('User created successfully!');
      }
      
      setFormData({ name: '', email: '' });
    } catch (error) {
      console.error('Form submission error:', error);
      alert(error.message || 'An error occurred');
    }
  };

  // Handle edit button click
  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
  };

  // Handle delete
  const handleDelete = async (user) => {
    if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      return;
    }

    try {
      await execute(() => deleteUser(userService, user.id));
      alert('User deleted successfully!');
    } catch (error) {
      console.error('Delete error:', error);
      alert(error.message || 'Failed to delete user');
    }
  };

  // Handle search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const response = await userService.searchUsers(searchQuery, 5);
      setSearchResults(response.data || []);
    } catch (error) {
      console.error('Search error:', error);
      alert('Search failed: ' + error.message);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '' });
  };

  // Error display component
  const ErrorDisplay = ({ error }) => {
    if (!error) return null;

    let errorMessage = 'An unexpected error occurred';
    
    if (error instanceof ApiError) {
      if (error.isNetworkError()) {
        errorMessage = 'Network error - please check your connection';
      } else if (error.isClientError()) {
        errorMessage = error.message || 'Client error occurred';
      } else if (error.isServerError()) {
        errorMessage = 'Server error - please try again later';
      } else {
        errorMessage = error.message;
      }
    }

    return (
      <div className="error-display">
        <p>❌ {errorMessage}</p>
        <button onClick={() => setError(null)}>Dismiss</button>
      </div>
    );
  };

  return (
    <div className="user-manager">
      <h2>User Management System</h2>
      <p>This demonstrates full CRUD operations with API integration</p>

      <ErrorDisplay error={usersError} />

      {/* User Form */}
      <div className="user-form-section">
        <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
        <form onSubmit={handleSubmit} className="user-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <div className="form-actions">
            <button 
              type="submit" 
              disabled={actionLoading}
              className="primary-btn"
            >
              {actionLoading ? 'Processing...' : (editingUser ? 'Update User' : 'Add User')}
            </button>
            {editingUser && (
              <button type="button" onClick={cancelEdit} className="secondary-btn">
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <h3>Search Users</h3>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        
        {searchResults.length > 0 && (
          <div className="search-results">
            <h4>Search Results:</h4>
            <ul>
              {searchResults.map(user => (
                <li key={user.id}>
                  {user.name} - {user.email}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Users List */}
      <div className="users-list-section">
        <h3>All Users ({users.length})</h3>
        
        {usersLoading ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p>No users found. Add some users above!</p>
        ) : (
          <div className="users-grid">
            {users.map(user => (
              <div key={user.id} className="user-card">
                <div className="user-info">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  <small>ID: {user.id}</small>
                </div>
                <div className="user-actions">
                  <button 
                    onClick={() => handleEdit(user)}
                    className="edit-btn"
                    disabled={actionLoading}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(user)}
                    className="delete-btn"
                    disabled={actionLoading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManager;
