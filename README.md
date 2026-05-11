# EcoBITE - E-Commerce Platform with Backend Integration

A full-stack e-commerce application demonstrating proper system integration and microservice architecture. This project showcases the enhancement of an existing frontend application through backend service integration, REST APIs, and database persistence.

**Project Type**: System Integration and Architecture (SIA) Final Project
**Academic Year**: 2026
**Status**: ✅ Production Ready

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [Running the Application](#running-the-application)
7. [API Documentation](#api-documentation)
8. [Deployment](#deployment)
9. [Integration Architecture](#integration-architecture)
10. [Contributors](#contributors)

---

## Project Overview

**EcoBITE** is an e-commerce platform that was originally developed as a frontend-only application using HTML, CSS, and JavaScript with localStorage for data persistence. This project demonstrates the integration of a professional-grade Node.js/Express backend service with MongoDB, transforming it into a scalable, secure, and maintainable full-stack application.

### Original System
- HTML5 frontend with responsive design
- Client-side shopping cart and order management
- Basic user authentication
- LocalStorage-based data persistence

### Enhanced System (After Integration)
- Persistent MongoDB database
- RESTful API backend (Express.js)
- JWT-based authentication
- Microservice architecture
- Cloud deployment on Render
- Professional order management system

---

## Features

### For Customers
- ✅ User registration and authentication
- ✅ Browse product catalog
- ✅ Add/remove items from shopping cart
- ✅ Persistent cart across sessions
- ✅ Checkout with order placement
- ✅ Order history and tracking
- ✅ Responsive design

### For Admins
- ✅ View all orders
- ✅ Update order status (pending → shipped → delivered)
- ✅ Product management (add/edit/delete)
- ✅ Order history and statistics
- ✅ User management

### Technical Features
- ✅ REST API with proper HTTP methods
- ✅ JWT token-based authentication
- ✅ MongoDB database persistence
- ✅ CORS-enabled for cross-origin requests
- ✅ Error handling and validation
- ✅ Scalable microservice architecture
- ✅ Cloud deployment ready

---

## Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive styling
- **JavaScript (ES6+)** - Dynamic interactions
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Data Modeling)
- **JWT** - Authentication tokens
- **CORS** - Cross-origin requests
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables

### Deployment & DevOps
- **GitHub** - Version control
- **Render** - Backend deployment
- **MongoDB Atlas** - Cloud database

---

## Project Structure

```
ecobite/
├── frontend/
│   ├── index.html              # Login page
│   ├── create.html             # Account creation
│   ├── home.html               # Home page
│   ├── product1-4.html         # Product pages
│   ├── cart.html               # Shopping cart
│   ├── checkout.html           # Checkout page
│   ├── order-confirmation.html # Order confirmation
│   ├── admin-login.html        # Admin login
│   ├── admin-dashboard.html    # Admin dashboard
│   ├── admin-orders.html       # Admin orders
│   ├── admin-products.html     # Admin products
│   ├── script.js               # Main application logic (API calls)
│   ├── style.css               # Styling
│   └── about.html              # About page
│
├── backend/
│   ├── server.js               # Express server entry point
│   ├── package.json            # Node dependencies
│   ├── .env                    # Environment variables
│   ├── README.md               # Backend documentation
│   │
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Product.js          # Product schema
│   │   ├── Cart.js             # Cart schema
│   │   └── Order.js            # Order schema
│   │
│   ├── routes/
│   │   ├── users.js            # User endpoints
│   │   ├── products.js         # Product endpoints
│   │   ├── carts.js            # Cart endpoints
│   │   └── orders.js           # Order endpoints
│   │
│   └── middleware/
│       └── auth.js             # JWT authentication
│
├── documentation/
│   ├── ARCHITECTURE.md         # Architecture diagrams
│   ├── INTEGRATION_GUIDE.md    # Integration documentation
│   ├── API_DOCUMENTATION.md    # API reference
│   └── DEPLOYMENT.md           # Deployment guide
│
├── .gitignore                  # Git ignore patterns
├── README.md                   # This file
└── LICENSE                     # Project license
```

---

## Getting Started

### Prerequisites
- Node.js v14 or higher
- npm or yarn
- MongoDB Atlas account (free tier)
- Git
- VS Code or similar editor

### Installation

1. **Clone the Repository**
```bash
git clone https://github.com/yourusername/ecobite.git
cd ecobite
```

2. **Setup Backend**
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB connection string
nano .env
```

3. **Setup MongoDB**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create free cluster
- Get connection string
- Add to backend/.env as MONGODB_URL

4. **Install Frontend Dependencies** (if applicable)
No additional dependencies needed for frontend - uses vanilla JavaScript

---

## Running the Application

### Development Mode

**Terminal 1: Start Backend Server**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2: Open Frontend**
```bash
# Simply open index.html in browser
# Or use a local server:
cd ..
python -m http.server 8000
# Visit http://localhost:8000
```

### Production Mode

**Backend**
```bash
cd backend
npm start
```

---

## API Documentation

### Base URLs
- **Local**: `http://localhost:5000/api`
- **Production**: `https://ecobite-backend.render.com/api`

### Core Endpoints

#### Users
- `POST /users/register` - Register new account
- `POST /users/login` - Login user
- `GET /users/profile` - Get user profile

#### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get product details
- `POST /products` - Create product (admin)
- `PUT /products/:id` - Update product (admin)
- `DELETE /products/:id` - Delete product (admin)

#### Carts
- `GET /carts/:userId` - Get user's cart
- `POST /carts/:userId/items` - Add to cart
- `DELETE /carts/:userId/items/:productId` - Remove from cart
- `DELETE /carts/:userId` - Clear cart
- `PATCH /carts/:userId/items/:productId` - Update quantity

#### Orders
- `POST /orders` - Create order
- `GET /orders` - Get all orders (admin)
- `GET /orders/:orderNumber` - Get order details
- `GET /orders/user/:userId` - Get user's orders
- `PATCH /orders/:orderNumber/status` - Update status (admin)
- `DELETE /orders/:orderNumber` - Delete order (admin)

### Sample API Call

**Login Request**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response**
```json
{
  "message": "Login successful",
  "userId": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## Deployment

### Deploy Backend to Render

1. **Create Render Account**
   - Go to https://render.com
   - Sign up and connect GitHub

2. **Create Web Service**
   - Click "New Web Service"
   - Connect GitHub repository
   - Configure:
     - Build: `npm install`
     - Start: `npm start`

3. **Set Environment Variables**
   - Add `MONGODB_URL`
   - Add `JWT_SECRET`
   - Add `NODE_ENV=production`

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (~2 minutes)

5. **Update Frontend**
   - Update API_URL in script.js to Render URL
   - Push changes

### MongoDB Atlas Setup

1. Create free tier cluster
2. Create database user
3. Whitelist IP addresses
4. Get connection string
5. Add to backend/.env

---

## Integration Architecture

### Before Integration
```
Browser → LocalStorage
          (Only client-side storage)
```

### After Integration
```
Browser → Frontend (HTML/CSS/JS)
         ↓ HTTP/REST API
         Express Backend (Node.js)
         ↓ Queries
         MongoDB Database
         (Persistent cloud storage)
```

### Key Improvements
- **Data Persistence**: Survives browser refresh
- **Security**: Server-side validation and JWT auth
- **Scalability**: Multiple concurrent users
- **Professional**: Industry-standard architecture
- **Maintainability**: Separated concerns
- **Deployment**: Cloud-ready infrastructure

---

## File Descriptions

### Core Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Express server, routes setup, MongoDB connection |
| `backend/models/*.js` | Database schemas (User, Product, Cart, Order) |
| `backend/routes/*.js` | API endpoint implementations |
| `script.js` | Frontend API calls, user interactions |
| `ARCHITECTURE.md` | Visual diagrams and architecture explanation |
| `INTEGRATION_GUIDE.md` | Detailed integration documentation |

### Frontend Pages

| Page | Purpose |
|------|---------|
| `index.html` | User login |
| `create.html` | Account registration |
| `home.html` | Product browse |
| `product1-4.html` | Individual product pages |
| `cart.html` | Shopping cart view |
| `checkout.html` | Order placement |
| `order-confirmation.html` | Order summary |
| `admin-dashboard.html` | Admin home |
| `admin-orders.html` | Order management |
| `admin-products.html` | Product management |

---

## Version Control

### Commit Message Format
```
[FEATURE/BUG/DOCS] Brief description

Detailed description of changes if needed.

Related to #issue_number
```

### Examples
```
[FEATURE] Add JWT authentication to user service
[BUG] Fix cart total calculation
[DOCS] Update API documentation
[REFACTOR] Improve error handling in cart routes
```

### Branching Strategy
```
main (production-ready code)
├── develop (integration branch)
│   ├── feature/user-auth
│   ├── feature/product-service
│   ├── feature/cart-integration
│   └── feature/order-management
```

---

## Testing

### Frontend Testing Checklist
- [ ] User registration
- [ ] User login
- [ ] View products
- [ ] Add to cart
- [ ] Remove from cart
- [ ] Update cart quantity
- [ ] Proceed to checkout
- [ ] Place order
- [ ] View order confirmation

### Backend Testing Checklist
- [ ] POST /users/register
- [ ] POST /users/login
- [ ] GET /users/profile
- [ ] GET /products
- [ ] POST /carts/:userId/items
- [ ] GET /carts/:userId
- [ ] DELETE /carts/:userId/items/:productId
- [ ] POST /orders
- [ ] GET /orders/:orderNumber

### Using Postman
1. Import Postman collection from `/postman`
2. Set environment variables
3. Run all requests
4. Verify responses match documentation

---

## Troubleshooting

### Backend Won't Start
```bash
# Check if port 5000 is in use
lsof -i :5000

# Clear npm cache
npm cache clean --force
npm install
```

### MongoDB Connection Error
```
Error: MongooseError: Cannot connect to MongoDB
```
**Solution**: Verify MONGODB_URL in .env file is correct

### CORS Error in Browser
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Ensure `cors()` middleware is enabled in server.js

### Token Expiration
```
Error: Invalid or expired token
```
**Solution**: Re-login to get new token

---

## Contributing

This is an academic project. Contributions welcome from team members:

1. Fork repository
2. Create feature branch
3. Make changes with meaningful commits
4. Push to branch
5. Create Pull Request

---

## Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture and diagrams
- **[INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)** - Detailed integration steps
- **[API_DOCUMENTATION.md](./backend/README.md)** - API endpoint reference
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment guide

---

## Links

- **GitHub Repository**: https://github.com/yourusername/ecobite
- **Live Backend**: https://ecobite-backend.render.com
- **Postman Documentation**: https://www.postman.com/collection
- **MongoDB Atlas**: https://cloud.mongodb.com

---

## License

This project is licensed under the MIT License. See LICENSE file for details.

---

## Support

For issues or questions:
1. Check documentation files
2. Review API endpoints in postman collection
3. Check GitHub issues
4. Contact team members

---

## Acknowledgments

- Original EcoBITE frontend team
- Express.js framework
- MongoDB documentation
- SIA Project requirements

---

**Last Updated**: May 2026
**Version**: 1.0.0
**Status**: ✅ Production Ready
