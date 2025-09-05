import { useState, useEffect } from 'react'
import './App.css'
import './components/UserManager.css'
import UserManager from './components/UserManager.jsx'
import userService from './services/userService.js'
import { useApi } from './hooks/useApi.js'

function App() {
  const [activeTab, setActiveTab] = useState('overview')
  
  // Demonstrate simple API call with custom hook
  const { data: helloData, loading: helloLoading, error: helloError } = useApi(
    () => userService.getHello(),
    []
  )

  return (
    <div className="App">
      <header className="App-header">
        <h1>Full-Stack React + Express Template</h1>
        <p>Complete API integration examples for building scalable applications</p>
        
        {/* API Status Indicator */}
        <div className="api-status">
          {helloLoading ? (
            <span className="status loading">🔄 Connecting to API...</span>
          ) : helloError ? (
            <span className="status error">❌ API Connection Failed</span>
          ) : (
            <span className="status success">✅ API Connected: {helloData?.message}</span>
          )}
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="tab-navigation">
        <button 
          className={activeTab === 'overview' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={activeTab === 'user-demo' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('user-demo')}
        >
          User Management Demo
        </button>
        <button 
          className={activeTab === 'api-docs' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('api-docs')}
        >
          API Documentation
        </button>
      </nav>

      {/* Tab Content */}
      <main className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <h2>Template Overview</h2>
            <div className="features-grid">
              <div className="feature-card">
                <h3>🏗️ Full-Stack Architecture</h3>
                <p>Separate frontend and backend with unified development experience</p>
              </div>
              <div className="feature-card">
                <h3>🔌 API Integration</h3>
                <p>Complete REST API with CRUD operations, error handling, and type safety</p>
              </div>
              <div className="feature-card">
                <h3>⚛️ Modern React Patterns</h3>
                <p>Custom hooks, service layers, and component composition</p>
              </div>
              <div className="feature-card">
                <h3>🚀 Production Ready</h3>
                <p>Build system that serves frontend from backend in production</p>
              </div>
            </div>
            
            <h3>How API Integration Works</h3>
            <div className="integration-explanation">
              <div className="step">
                <strong>Development:</strong> Frontend dev server (port 3000) proxies API calls to backend (port 3001)
              </div>
              <div className="step">
                <strong>Production:</strong> Backend serves frontend build files and API from single port (3001)
              </div>
              <div className="step">
                <strong>Service Layer:</strong> Centralized API calls with error handling and response formatting
              </div>
              <div className="step">
                <strong>Custom Hooks:</strong> React hooks for managing API state, loading, and errors
              </div>
            </div>
          </div>
        )}

        {activeTab === 'user-demo' && (
          <UserManager />
        )}

        {activeTab === 'api-docs' && (
          <div className="api-docs-tab">
            <h2>API Documentation</h2>
            <p>Available endpoints for integration:</p>
            
            <div className="endpoint-list">
              <div className="endpoint">
                <div className="method get">GET</div>
                <div className="path">/api/hello</div>
                <div className="description">Basic health check endpoint</div>
              </div>
              
              <div className="endpoint">
                <div className="method get">GET</div>
                <div className="path">/api/users</div>
                <div className="description">Get all users</div>
              </div>
              
              <div className="endpoint">
                <div className="method get">GET</div>
                <div className="path">/api/users/:id</div>
                <div className="description">Get user by ID</div>
              </div>
              
              <div className="endpoint">
                <div className="method post">POST</div>
                <div className="path">/api/users</div>
                <div className="description">Create new user (requires: name, email)</div>
              </div>
              
              <div className="endpoint">
                <div className="method put">PUT</div>
                <div className="path">/api/users/:id</div>
                <div className="description">Update user (requires: name, email)</div>
              </div>
              
              <div className="endpoint">
                <div className="method delete">DELETE</div>
                <div className="path">/api/users/:id</div>
                <div className="description">Delete user</div>
              </div>
              
              <div className="endpoint">
                <div className="method get">GET</div>
                <div className="path">/api/search/users?q=query&limit=10</div>
                <div className="description">Search users by name or email</div>
              </div>
            </div>

            <h3>Usage Examples</h3>
            <pre className="code-example">
{`// Using the service layer
import userService from './services/userService.js';

// Get all users
const users = await userService.getAllUsers();

// Create user
const newUser = await userService.createUser({
  name: 'John Doe',
  email: 'john@example.com'
});

// Using custom hooks
import { useApi, useUsers } from './hooks/useApi.js';

function MyComponent() {
  const { users, loading, addUser } = useUsers();
  
  const handleAddUser = async (userData) => {
    try {
      await addUser(userService, userData);
      // User automatically added to state
    } catch (error) {
      console.error('Failed to add user:', error);
    }
  };
}`}
            </pre>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
