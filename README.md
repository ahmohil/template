# Full-Stack React + Express Template

A production-ready full-stack web application template with React frontend and Express backend. The backend serves the built frontend files in production, creating a unified deployment experience.

> **For LLM Development**: See `LLM_INSTRUCTIONS.md` for detailed development guidelines and architectural patterns.

## Project Structure

```
├── frontend/                    # React frontend (Vite + React)
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── hooks/              # Custom React hooks for API integration
│   │   ├── services/           # API service layer
│   │   ├── App.jsx
│   │   └── ...
│   ├── vite.config.js
│   └── package.json
├── backend/                     # Express backend (MVC architecture)
│   ├── controllers/            # Business logic
│   ├── routes/                 # API route definitions
│   ├── middleware/             # Custom middleware
│   ├── models/                 # Data models and validation
│   ├── public/                 # Built frontend files (auto-generated)
│   ├── server.js              # Express server setup
│   └── package.json
├── LLM_INSTRUCTIONS.md         # Development guidelines for LLMs
└── package.json               # Root package.json with unified scripts
```

## How It Works

1. **Development Mode**: Frontend runs on port 3000, backend on port 3001 with API proxy
2. **Production Mode**: Backend serves the built frontend files from `/backend/public/`
3. **Build Process**: `npm run build` builds frontend into `/backend/public/` directory

## Getting Started

1. **Install all dependencies**:
   ```bash
   npm run install:all
   ```

2. **Development mode** (runs both frontend and backend):
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

3. **Production build**:
   ```bash
   npm run build
   npm start
   ```
   - Full app served at: http://localhost:3001

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install dependencies for root, frontend, and backend |
| `npm run dev` | Start both frontend and backend in development mode |
| `npm run build` | Build frontend for production |
| `npm start` | Start production server (backend serves frontend build) |
| `npm run start:frontend` | Start only frontend development server |
| `npm run start:backend` | Start only backend server |

## Architecture Highlights

### Backend (MVC Pattern)
- **Controllers**: Business logic separated from routes
- **Routes**: Clean API endpoint definitions
- **Middleware**: Reusable middleware components
- **Models**: Data validation and structure
- **Modular Design**: Easy to extend with new features

### Frontend (Modern React)
- **Service Layer**: Centralized API communication
- **Custom Hooks**: Reusable state management
- **Component Architecture**: Modular and maintainable
- **Error Handling**: Comprehensive error states
- **Development Proxy**: Seamless API integration

## API Integration

### How Frontend Calls Backend APIs

The template provides multiple layers for API integration:

#### 1. Service Layer (`/frontend/src/services/`)
- **`api.js`**: Generic API client with error handling
- **`userService.js`**: Domain-specific service (example for users)

```javascript
// Example: Using the service layer
import userService from './services/userService.js';

const users = await userService.getAllUsers();
const newUser = await userService.createUser({ name: 'John', email: 'john@example.com' });
```

#### 2. Custom Hooks (`/frontend/src/hooks/useApi.js`)
- **`useApi`**: For loading data on component mount
- **`useAsyncApi`**: For user-triggered actions (forms, buttons)
- **`useUsers`**: Domain-specific hook with state management

```javascript
// Example: Using custom hooks
import { useUsers } from './hooks/useApi.js';
import userService from './services/userService.js';

function MyComponent() {
  const { users, loading, addUser, updateUser, deleteUser } = useUsers();
  
  useEffect(() => {
    fetchUsers(userService);
  }, []);
}
```

#### 3. Environment Configuration
- **Development**: API calls proxy from frontend (port 3000) to backend (port 3001)
- **Production**: All requests go to same server (port 3001) that serves both frontend and API

## API Endpoints

### Basic Endpoints
- `GET /api/hello` - Health check endpoint

### User Management (Full CRUD Example)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID  
- `POST /api/users` - Create user (requires: name, email)
- `PUT /api/users/:id` - Update user (requires: name, email)
- `DELETE /api/users/:id` - Delete user
- `GET /api/search/users?q=query&limit=10` - Search users

### Response Format
All API responses follow this structure:
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional success message",
  "count": 10  // For list endpoints
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error description"
}
```

## Features Included

### 🔧 Backend Features
- **RESTful API**: Complete CRUD operations with proper HTTP methods
- **MVC Architecture**: Organized controllers, routes, middleware, and models
- **Error Handling**: Centralized error management with proper status codes
- **CORS Configuration**: Development and production CORS settings
- **Static File Serving**: Serves React build files in production

### ⚛️ Frontend Features
- **Modern React**: Hooks, functional components, and modern patterns
- **API Integration**: Service layer with custom hooks for data management
- **Error Handling**: User-friendly error states and loading indicators
- **Responsive Design**: Mobile-first responsive layouts
- **Development Proxy**: Seamless API integration during development

### 🚀 Production Ready
- **Unified Build**: Single build command creates production-ready app
- **Single Server**: Backend serves both API and frontend in production
- **Environment Aware**: Different configurations for development and production
- **Error Boundaries**: Comprehensive error handling at all levels

## Live Demo

The template includes a working user management system demonstrating:
- User creation, editing, and deletion
- Search functionality with query parameters
- Real-time API communication
- Error handling and loading states
- Responsive design patterns

## Deployment

### Render API Deployment (Tested & Working)
```javascript
import renderApi from '@api/render-api';

renderApi.auth('your-api-key');
renderApi.createService({
  type: 'web_service',
  autoDeploy: 'yes',
  serviceDetails: {
    pullRequestPreviewsEnabled: 'no',
    previews: {generation: 'off'},
    runtime: 'node',
    envSpecificDetails: {
      buildCommand: 'npm run build:production', 
      startCommand: 'npm start'
    }
  },
  name: 'your-service-name',
  ownerId: 'your-owner-id',
  repo: 'https://github.com/your-username/your-repo'
})
```

### Platform Deployment (Render, Heroku, etc.)
1. **Build Command**: `npm run build:production`
2. **Start Command**: `npm start`
3. **Port**: Uses `process.env.PORT` (automatically detected)

### Manual Deployment
1. Clone the repository
2. Run `npm run install:all` to install all dependencies
3. Run `npm run build` to create production build
4. Run `npm start` to start the production server
5. Access your app at the specified port

### Environment Variables
- `NODE_ENV`: Set to 'production' for production deployment
- `PORT`: Server port (defaults to 3001)
- `FRONTEND_URL`: Frontend URL for CORS (production only)

## Development

### Adding New Features
1. **Backend**: Create controller → Create routes → Register in routes/index.js
2. **Frontend**: Create service → Create hook → Create component → Import in App.jsx
3. **Testing**: Use `npm run dev` for development, `npm run build && npm start` for production testing

### ⚠️ CRITICAL: DO NOT MODIFY EXISTING SCRIPTS
**Never modify these package.json scripts as they control the build and deployment process:**

**Root package.json scripts:**
- `start`, `start:backend`, `start:frontend`, `dev`, `build`, `build:production`, `install:all`

**Frontend package.json scripts:**
- `dev`, `build`, `build:prod`, `preview`

**Backend package.json scripts:**
- `start`, `dev`

### Project Patterns
- Follow the existing user management patterns for consistency
- Use the service layer for all API calls
- Implement proper error handling at all levels
- Maintain the MVC structure in the backend

## Support

- Check `LLM_INSTRUCTIONS.md` for detailed development patterns
- Follow existing code examples (User model, UserManager component)
- Use the built-in API documentation tab in the running application
