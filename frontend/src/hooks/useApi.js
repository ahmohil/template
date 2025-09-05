// Custom React Hook for API calls with loading states and error handling
// This demonstrates modern React patterns for API integration

import { useState, useEffect, useCallback } from 'react';
import { ApiError } from '../services/api.js';

// Generic hook for any API call
export function useApi(apiCall, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const executeCall = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    executeCall();
  }, [executeCall]);

  const retry = () => {
    executeCall();
  };

  return { data, loading, error, retry };
}

// Hook for API calls that need manual triggering (like form submissions)
export function useAsyncApi() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (apiCall) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
      return result;
    } catch (err) {
      setError(err);
      throw err; // Re-throw so components can handle it
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  return { data, loading, error, execute, reset };
}

// Hook specifically for user operations
export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async (userService) => {
    try {
      setLoading(true);
      setError(null);
      const response = await userService.getAllUsers();
      setUsers(response.data || []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addUser = useCallback(async (userService, userData) => {
    try {
      const response = await userService.createUser(userData);
      setUsers(prev => [...prev, response.data]);
      return response;
    } catch (err) {
      setError(err);
      throw err;
    }
  }, []);

  const updateUser = useCallback(async (userService, id, userData) => {
    try {
      const response = await userService.updateUser(id, userData);
      setUsers(prev => prev.map(user => user.id === id ? response.data : user));
      return response;
    } catch (err) {
      setError(err);
      throw err;
    }
  }, []);

  const deleteUser = useCallback(async (userService, id) => {
    try {
      await userService.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      setError(err);
      throw err;
    }
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser,
    setError
  };
}
