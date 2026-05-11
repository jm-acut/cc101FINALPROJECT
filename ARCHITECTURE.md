# EcoBITE Architecture Diagrams

## BEFORE Integration - Original Architecture

The original EcoBITE system was a frontend-only e-commerce application using HTML, CSS, and JavaScript with localStorage for data persistence.

```mermaid
graph TD
    A["User Browser"] -->|HTML/CSS/JS| B["Frontend Application"]
    B -->|Read/Write| C["LocalStorage"]
    C -->|Stores| D["Users & Accounts"]
    C -->|Stores| E["Shopping Cart"]
    C -->|Stores| F["Orders"]
    C -->|Stores| G["Products"]
    
    B -->|Display| H["Login Page"]
    B -->|Display| I["Product Pages"]
    B -->|Display| J["Shopping Cart Page"]
    B -->|Display| K["Checkout Page"]
    B -->|Display| L["Admin Dashboard"]
    
    style B fill:#87CEEB
    style C fill:#FFB6C1
    style A fill:#90EE90
```

**Limitations of Original System:**
- ❌ No persistent backend storage (data lost on refresh)
- ❌ No real authentication or security
- ❌ No server-side validation
- ❌ No scalability
- ❌ No real order management system
- ❌ All logic exposed on client-side
- ❌ No external service integrations

---

## AFTER Integration - Microservices Architecture

The enhanced EcoBITE system now includes a separate Node.js/Express backend service with MongoDB, providing true persistent storage, authentication, and scalable API endpoints.

```mermaid
graph TB
    subgraph Client["Client Layer"]
        A["User Browser"]
        B["Frontend Application<br/>HTML/CSS/JavaScript"]
    end
    
    subgraph API["API Gateway Layer"]
        C["REST API<br/>Port 5000"]
    end
    
    subgraph Backend["Backend Services"]
        D["User Service<br/>Register/Login"]
        E["Product Service<br/>Catalog"]
        F["Cart Service<br/>Cart Management"]
        G["Order Service<br/>Order Processing"]
    end
    
    subgraph Database["Data Layer"]
        H["MongoDB Database<br/>Cloud"]
        I["User Collection"]
        J["Product Collection"]
        K["Cart Collection"]
        L["Order Collection"]
    end
    
    A -->|HTTP Requests| B
    B -->|API Calls<br/>JSON| C
    
    C -->|Route| D
    C -->|Route| E
    C -->|Route| F
    C -->|Route| G
    
    D -->|CRUD Operations| H
    E -->|CRUD Operations| H
    F -->|CRUD Operations| H
    G -->|CRUD Operations| H
    
    H -->|Stores| I
    H -->|Stores| J
    H -->|Stores| K
    H -->|Stores| L
    
    style A fill:#90EE90
    style B fill:#87CEEB
    style C fill:#FFD700
    style D fill:#DDA0DD
    style E fill:#DDA0DD
    style F fill:#DDA0DD
    style G fill:#DDA0DD
    style H fill:#FFB6C1
```

**Key Improvements:**
- ✅ Persistent MongoDB database storage
- ✅ Proper user authentication with JWT tokens
- ✅ REST API endpoints for all operations
- ✅ Server-side validation and security
- ✅ Real order management system
- ✅ Scalable microservice architecture
- ✅ Separation of concerns (frontend/backend)
- ✅ Ready for deployment and scaling
- ✅ Real-time data synchronization

---

## Data Flow Comparison

### BEFORE: Synchronous Local Storage
```mermaid
sequenceDiagram
    participant Browser
    participant DOM as JavaScript/DOM
    participant LS as LocalStorage
    
    Browser->>DOM: User Action
    DOM->>LS: Read/Write Data
    LS-->>DOM: Return Data
    DOM->>Browser: Update Display
```

### AFTER: Asynchronous API Communication
```mermaid
sequenceDiagram
    participant Browser
    participant Frontend as Frontend JS
    participant Backend as Express API
    participant DB as MongoDB
    
    Browser->>Frontend: User Action
    Frontend->>Backend: HTTP Request (JSON)
    Backend->>Backend: Validate Request
    Backend->>DB: Database Query
    DB-->>Backend: Query Result
    Backend-->>Frontend: HTTP Response (JSON)
    Frontend->>Browser: Update Display
```

---

## Service Interaction Flow

```mermaid
graph LR
    A["User Login"] -->|Email/Password| B["User Service"]
    B -->|JWT Token| C["Frontend Storage"]
    
    D["Add to Cart"] -->|ProductID,Qty| E["Cart Service"]
    E -->|Cart Data| F["Frontend Display"]
    
    G["Place Order"] -->|Cart Items| H["Order Service"]
    H -->|Order Number| I["Order Confirmation"]
    
    J["View Products"] -->|GET Request| K["Product Service"]
    K -->|Product List| L["Product Display"]
    
    style B fill:#DDA0DD
    style E fill:#DDA0DD
    style H fill:#DDA0DD
    style K fill:#DDA0DD
```

---

## Technology Stack

### Frontend (Existing)
- HTML5
- CSS3
- Vanilla JavaScript
- CORS-enabled requests

### Backend (New)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Cloud)
- **Authentication**: JWT (JSON Web Tokens)
- **Additional**: CORS, Mongoose ODM

### Deployment
- **Frontend**: Static hosting (current directory)
- **Backend**: Render.com (Cloud Platform)
- **Database**: MongoDB Atlas (Cloud)

---

## API Endpoints Summary

| Service | Method | Endpoint | Purpose |
|---------|--------|----------|---------|
| **Users** | POST | `/api/users/register` | Register new account |
| | POST | `/api/users/login` | Login user |
| | GET | `/api/users/profile` | Get user profile |
| **Products** | GET | `/api/products` | Get all products |
| | GET | `/api/products/:id` | Get single product |
| | POST | `/api/products` | Create product (admin) |
| | PUT | `/api/products/:id` | Update product (admin) |
| | DELETE | `/api/products/:id` | Delete product (admin) |
| **Carts** | GET | `/api/carts/:userId` | Get user cart |
| | POST | `/api/carts/:userId/items` | Add to cart |
| | DELETE | `/api/carts/:userId/items/:productId` | Remove from cart |
| | DELETE | `/api/carts/:userId` | Clear cart |
| | PATCH | `/api/carts/:userId/items/:productId` | Update quantity |
| **Orders** | POST | `/api/orders` | Create order |
| | GET | `/api/orders` | Get all orders (admin) |
| | GET | `/api/orders/:orderNumber` | Get order details |
| | GET | `/api/orders/user/:userId` | Get user orders |
| | PATCH | `/api/orders/:orderNumber/status` | Update order status |
| | DELETE | `/api/orders/:orderNumber` | Delete order (admin) |
