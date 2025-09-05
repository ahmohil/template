# 🤖 LLM Development Instructions

**CRITICAL: This template provides a structured foundation for building full-stack applications. Follow these guidelines to maintain consistency and avoid breaking the build system.**

## 🚫 DO NOT MODIFY These Files

These files contain essential infrastructure that should **NEVER** be changed:

### Root Level
- `package.json` - Contains build scripts and deployment configuration
- `yarn.lock` / `package-lock.json` - Lock files for dependency versions
- `.gitignore` - Git ignore patterns
- `frontend/vite.config.js` - Build configuration (outputs to backend/public)
- `backend/server.js` - Core server setup and middleware registration

### Package.json Scripts (NEVER CHANGE)
```json
{
  "start": "npm run start:backend",
  "start:backend": "cd backend && npm start", 
  "start:frontend": "cd frontend && npm run dev",
  "dev": "concurrently \"npm run start:backend\" \"npm run start:frontend\"",
  "build": "cd frontend && npm run build:prod",
  "install:all": "npm install && cd frontend && npm install && cd ../backend && npm install"
}
```

## ✅ SAFE TO MODIFY

### Backend Structure (Extend Following These Patterns)

#### 1. Controllers (`/backend/controllers/`)
**Pattern**: Create `{entity}Controller.js` for each new entity
```javascript
// Example: /backend/controllers/productController.js
const productController = {
  getAllProducts: (req, res) => { /* implementation */ },
  getProductById: (req, res) => { /* implementation */ },
  createProduct: (req, res) => { /* implementation */ },
  updateProduct: (req, res) => { /* implementation */ },
  deleteProduct: (req, res) => { /* implementation */ }
};
module.exports = productController;
```

#### 2. Routes (`/backend/routes/`)
**Pattern**: Create `{entity}Routes.js` and register in `index.js`
```javascript
// Example: /backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
```

**REQUIRED**: Add to `/backend/routes/index.js`:
```javascript
const productRoutes = require('./productRoutes');
router.use('/products', productRoutes);
```

#### 3. Models (`/backend/models/`)
**Pattern**: Create `{Entity}.js` with validation
```javascript
// Example: /backend/models/Product.js
class Product {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.price = data.price;
    // ... other fields
  }

  static validate(data) {
    const errors = [];
    // Add validation logic
    return { isValid: errors.length === 0, errors };
  }

  toJSON() {
    return { /* sanitized object */ };
  }
}
module.exports = Product;
```

#### 4. Middleware (`/backend/middleware/`)
- Add custom middleware files as needed
- Follow existing patterns in `errorHandler.js` and `cors.js`

### Frontend Structure (Extend Following These Patterns)

#### 1. Services (`/frontend/src/services/`)
**Pattern**: Create `{entity}Service.js` for each backend entity
```javascript
// Example: /frontend/src/services/productService.js
import apiService from './api.js';

class ProductService {
  async getAllProducts() { return apiService.get('/products'); }
  async getProductById(id) { return apiService.get(`/products/${id}`); }
  async createProduct(data) { return apiService.post('/products', data); }
  async updateProduct(id, data) { return apiService.put(`/products/${id}`, data); }
  async deleteProduct(id) { return apiService.delete(`/products/${id}`); }
}

export default new ProductService();
```

#### 2. Hooks (`/frontend/src/hooks/`)
**Pattern**: Create custom hooks following `useUsers` pattern
```javascript
// Example: /frontend/src/hooks/useProducts.js
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (productService) => {
    // Implementation following useUsers pattern
  }, []);

  // Other CRUD operations...
  return { products, loading, error, fetchProducts, addProduct, updateProduct, deleteProduct };
}
```

#### 3. Components (`/frontend/src/components/`)
**Pattern**: Create components following `UserManager.jsx` pattern
- Use custom hooks for data management
- Follow the same styling patterns
- Include proper error handling and loading states

## 📐 Response Format Standards

All API responses must follow this format:

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional success message",
  "count": 10  // For list endpoints
}
```

### Error Response  
```json
{
  "success": false,
  "error": "Error description"
}
```

## 🔧 Development Workflow

### Adding New Features
1. **Backend First**:
   - Create model in `/backend/models/`
   - Create controller in `/backend/controllers/`
   - Create routes in `/backend/routes/`
   - Register routes in `/backend/routes/index.js`

2. **Frontend Second**:
   - Create service in `/frontend/src/services/`
   - Create custom hook in `/frontend/src/hooks/`
   - Create component in `/frontend/src/components/`
   - Import component in `App.jsx`

3. **Testing**:
   - Use `npm run dev` for development
   - Use `npm run build && npm start` for production testing

### Environment Configuration
- **Development**: Frontend proxy handles API calls to backend
- **Production**: Backend serves frontend from `/backend/public/`

## 🚀 Deployment Notes

1. The build process (`npm run build`) compiles frontend into `/backend/public/`
2. In production, only the backend server runs (serves both API and frontend)
3. Always test production build before deployment
4. Environment variables should be set in deployment platform

## ❌ Common Mistakes to Avoid

1. **DON'T** modify build scripts in any package.json
2. **DON'T** change vite.config.js output directory
3. **DON'T** move or rename core files (server.js, etc.)
4. **DON'T** add routes directly to server.js (use routes/index.js)
5. **DON'T** hardcode API URLs in frontend (use relative paths)
6. **DON'T** skip error handling in controllers
7. **DON'T** forget to register new routes in routes/index.js

## 🔍 File Tree Reference

```
├── frontend/                   # React app
│   ├── src/
│   │   ├── components/         # ✅ Add new components here
│   │   ├── hooks/             # ✅ Add custom hooks here  
│   │   ├── services/          # ✅ Add API services here
│   │   ├── App.jsx            # ✅ Import new components
│   │   └── ...                # ✅ Other React files
│   ├── vite.config.js         # 🚫 DO NOT MODIFY
│   └── package.json           # 🚫 DO NOT MODIFY
├── backend/                   # Express server
│   ├── controllers/           # ✅ Add new controllers here
│   ├── routes/               # ✅ Add new routes here
│   │   └── index.js          # ✅ Register routes here
│   ├── middleware/           # ✅ Add custom middleware here
│   ├── models/               # ✅ Add data models here
│   ├── public/               # 🚫 AUTO-GENERATED (build output)
│   ├── server.js             # 🚫 DO NOT MODIFY
│   └── package.json          # 🚫 DO NOT MODIFY scripts
├── package.json              # 🚫 DO NOT MODIFY scripts
└── README.md                 # ✅ Update for project-specific info
```

## 💡 Need Help?

- Follow existing patterns in userController.js and UserManager.jsx
- Check the API documentation tab in the running application
- Test all changes with both `npm run dev` and production build
- Maintain consistent error handling and response formats
