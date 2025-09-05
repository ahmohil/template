// User Service - Specific API calls for user management
// This demonstrates how to create service modules for different entities

import apiService from './api.js';

class UserService {
  // Get all users
  async getAllUsers() {
    return apiService.get('/users');
  }

  // Get user by ID
  async getUserById(id) {
    return apiService.get(`/users/${id}`);
  }

  // Create new user
  async createUser(userData) {
    const { name, email } = userData;
    return apiService.post('/users', { name, email });
  }

  // Update user
  async updateUser(id, userData) {
    const { name, email } = userData;
    return apiService.put(`/users/${id}`, { name, email });
  }

  // Delete user
  async deleteUser(id) {
    return apiService.delete(`/users/${id}`);
  }

  // Search users
  async searchUsers(query, limit = 10) {
    return apiService.get('/search/users', { q: query, limit });
  }

  // Basic health check
  async getHello() {
    return apiService.get('/hello');
  }
}

// Export singleton instance
export default new UserService();
