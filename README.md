# FoodieHub
## Full Stack Application: Project Architecture

| | |
|---|---|
| **Internship** | SWYNEX Technologies, Full Stack Developer Internship |
| **Intern** | Deepanshi Gupta |
| **Intern ID** | SWX-2026-004652 |
| **Technology Stack** | MERN (MongoDB, Express.js, React.js, Node.js) |
| **Project Category** | Food Ordering and Delivery Platform |
| **Project Status** | Architecture planning and initial development (see Section 10) |

---

## 1. Project Overview

FoodieHub is a MERN-stack food ordering and delivery web application. It allows users to explore multiple cuisines (Indian, Italian, Healthy and Desserts), order food online and track their orders.

The application supports three user roles: **Customer**, **Admin** and **Delivery Partner**.

React.js is used for the frontend. Node.js and Express.js handle the backend, and MongoDB stores the application data.

### Project Objectives

- Provide an interactive food browsing experience.
- Allow users to register, log in securely and recover forgotten passwords.
- Provide food search and category filtering.
- Enable customers to manage a shopping cart.
- Allow customers to place and track orders.
- Provide administrative controls for managing food, orders and users.
- Support delivery management and verification.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Frontend development |
| React Router DOM | Client-side navigation |
| Axios | API communication |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modelling |
| bcryptjs | Password hashing |
| JSON Web Token (JWT) | Authentication |
| Nodemailer | Sending OTP emails (planned) |
| dotenv | Environment configuration |
| cors | Cross-origin request handling |
| Git and GitHub | Version control |

---

## 3. System Architecture

FoodieHub follows a three-layer architecture.

```mermaid
flowchart TD
    A[React Frontend<br/>Pages, Components, Router] -->|Axios HTTP requests| B[Express.js REST API<br/>Routes]
    B --> C[Middleware<br/>JWT verification, role check]
    C --> D[Controllers<br/>Business logic]
    D --> E[Mongoose Models]
    E --> F[(MongoDB Database)]
    D -->|OTP emails| G[Nodemailer]
```

### A. Presentation Layer (Frontend)

Built with React.js. Responsibilities:

- Render pages and manage user interaction.
- Perform client-side form validation.
- Display food categories and products.
- Manage cart interactions.
- Communicate with the backend through Axios.
- Store the authentication token in the browser after login.

### B. Application Layer (Backend)

Built with Node.js and Express.js. Responsibilities:

- Handle HTTP requests and responses.
- Validate incoming data on the server.
- Authenticate users and verify JWT tokens.
- Enforce role-based authorization.
- Generate, hash and verify one-time passwords (OTP).
- Process food, cart and order operations.

### C. Database Layer

Built with MongoDB and Mongoose. Responsibilities:

- Store user accounts and credentials (hashed).
- Store food products, carts and orders.
- Store temporary OTP records with automatic expiry.
- Store delivery partner information.

### Authentication Flow

1. **Signup:** the user submits name, email and password. The server validates the data, checks that the email is unique, hashes the password with bcrypt and saves the account.
2. **Login:** the server finds the user, compares the password using `bcrypt.compare` and returns a signed JWT (valid for 7 days) with basic user details.
3. **Protected requests:** the frontend sends the token with each request. Middleware verifies it before the controller runs.
4. **Password recovery:** the server generates the OTP, stores it hashed with an expiry time and emails it. The OTP is never generated or stored on the client.

---

## 4. Database Design: Data Models

### A. User

Stores account information for all roles.

| Field | Type | Notes |
|---|---|---|
| name | String | Required |
| email | String | Required, unique, lowercase |
| password | String | Required, stored as a bcrypt hash |
| role | String | `customer`, `admin` or `delivery` (default: `customer`) |
| phone | String | Optional |
| address | String | Optional |
| createdAt, updatedAt | Date | Added automatically |

### B. Food

| Field | Type | Notes |
|---|---|---|
| name | String | Required |
| description | String | |
| price | Number | Required |
| category | String | `Indian`, `Italian`, `Healthy` or `Desserts` |
| image | String | Image URL |
| isAvailable | Boolean | Default: true |
| createdAt | Date | |

### C. Cart

| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | Reference to User |
| items | Array | Each item: `foodId`, `quantity`, `price` |
| totalAmount | Number | |
| updatedAt | Date | |

### D. Order

| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | Reference to User |
| items | Array | Each item: `foodId`, `quantity`, `price` |
| deliveryAddress | String | |
| totalAmount | Number | |
| paymentStatus | String | `Pending`, `Paid` or `Failed` |
| orderStatus | String | `Placed`, `Confirmed`, `Preparing`, `Out for Delivery`, `Delivered` or `Cancelled` |
| deliveryPartnerId | ObjectId | Reference to DeliveryPartner |
| createdAt | Date | |

### E. Delivery Partner

| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | Reference to User (role `delivery`) |
| isAvailable | Boolean | |
| assignedOrders | Array | References to Order |
| contactNumber | String | |

### F. OTP

Temporary records used for password recovery.

| Field | Type | Notes |
|---|---|---|
| email | String | Account requesting the reset |
| otpHash | String | OTP stored as a hash, never in plain text |
| expiresAt | Date | Record is deleted automatically after expiry (TTL index) |

### Relationships

- One customer can place many orders.
- One customer has one active cart.
- One cart and one order each contain many food items.
- One delivery partner can handle many assigned orders.

### Entity Relationship Diagram (ER Diagram)

```mermaid
erDiagram
    USER ||--o| CART : has
    USER ||--o{ ORDER : places
    USER ||--o| DELIVERY_PARTNER : associated_with
    DELIVERY_PARTNER ||--o{ ORDER : handles
    USER ||--o{ OTP : requests

    CART ||--|{ CART_ITEM : contains
    FOOD ||--o{ CART_ITEM : included_in

    ORDER ||--|{ ORDER_ITEM : contains
    FOOD ||--o{ ORDER_ITEM : ordered_in

    USER {
        ObjectId _id
        String name
        String email
        String password
        String role
    }

    FOOD {
        ObjectId _id
        String name
        Number price
        String category
        String image
    }

    CART {
        ObjectId _id
        ObjectId userId
        Number totalAmount
    }

    ORDER {
        ObjectId _id
        ObjectId userId
        ObjectId deliveryPartnerId
        Number totalAmount
        String orderStatus
        String paymentStatus
    }

    DELIVERY_PARTNER {
        ObjectId _id
        ObjectId userId
        Boolean isAvailable
    }

    OTP {
        ObjectId _id
        String email
        String otpHash
        Date expiresAt
    }
```

---

## 5. Backend API Routes

All routes are prefixed with `/api`. The backend currently runs on port 3000.

### A. Authentication

| Method | Endpoint | Purpose | Access | Status |
|---|---|---|---|---|
| POST | /api/auth/signup | Register a new user | Public | Built |
| POST | /api/auth/login | Authenticate and issue a JWT | Public | In progress |
| POST | /api/auth/forgot-password | Generate and email an OTP | Public | Planned |
| POST | /api/auth/verify-otp | Verify the OTP | Public | Planned |
| POST | /api/auth/reset-password | Set a new password | Public | Planned |

### B. Food

| Method | Endpoint | Purpose | Access | Status |
|---|---|---|---|---|
| GET | /api/foods | List foods. Supports `?search=` and `?category=` | Public | Planned |
| GET | /api/foods/:id | Get food details | Public | Planned |
| POST | /api/foods | Add a food item | Admin | Planned |
| PUT | /api/foods/:id | Update a food item | Admin | Planned |
| DELETE | /api/foods/:id | Delete a food item | Admin | Planned |

Example: `GET /api/foods?search=pasta&category=Italian`

### C. Cart

| Method | Endpoint | Purpose | Access | Status |
|---|---|---|---|---|
| GET | /api/cart | Get the customer's cart | Customer | Planned |
| POST | /api/cart | Add an item | Customer | Planned |
| PUT | /api/cart/:itemId | Update item quantity | Customer | Planned |
| DELETE | /api/cart/:itemId | Remove an item | Customer | Planned |

### D. Orders

| Method | Endpoint | Purpose | Access | Status |
|---|---|---|---|---|
| POST | /api/orders | Place an order | Customer | Planned |
| GET | /api/orders | List the customer's orders | Customer | Planned |
| GET | /api/orders/:id | Get order details | Customer, Admin | Planned |
| PUT | /api/orders/:id/status | Update order status | Admin, Delivery | Planned |
| PUT | /api/orders/:id/assign | Assign a delivery partner | Admin | Planned |

### E. Delivery

| Method | Endpoint | Purpose | Access | Status |
|---|---|---|---|---|
| GET | /api/delivery/orders | Get assigned deliveries | Delivery | Planned |
| PUT | /api/delivery/orders/:id | Update delivery status | Delivery | Planned |

### F. Admin

| Method | Endpoint | Purpose | Access | Status |
|---|---|---|---|---|
| GET | /api/admin/users | List all users | Admin | Planned |
| PUT | /api/admin/users/:id | Update a user's role or status | Admin | Planned |
| GET | /api/admin/orders | List all orders | Admin | Planned |

All protected routes require a valid JWT and the appropriate role.

### Middleware

| File | Purpose |
|---|---|
| authMiddleware.js | Verifies the JWT and attaches the user to the request |
| roleMiddleware.js | Restricts a route to specific roles (admin, delivery) |

---

## 6. Frontend Screens

| # | Screen | Route | Main features | Status |
|---|---|---|---|---|
| 1 | Welcome | `/` | Branding, navigation, food category carousel, Explore Menu, Get Started | Built |
| 2 | Signup | `/signup` | Name, email, password, confirm password, visibility toggle, validation, server error messages | Built, connected to API |
| 3 | Login | `/login` | Email, password, visibility toggle, forgot password link | Built, API integration in progress |
| 4 | Forgot Password | `/forgot-password` | Three steps: email, OTP verification, new password | UI built, backend pending |
| 5 | Home | `/home` | Hero section, today's deals, customer favourites, browse by cuisine, reviews | Placeholder |
| 6 | Menu | `/menu` | Categories, food cards, search, filters, Add to Cart | Planned |
| 7 | Food Details | `/menu/:id` | Image, description, price, quantity, Add to Cart | Planned |
| 8 | Cart | `/cart` | Items, quantity management, remove, total, checkout | Planned |
| 9 | Checkout | `/checkout` | Delivery address, order summary, payment option, Place Order | Planned |
| 10 | Order History | `/orders` | Previous orders, details, status | Planned |
| 11 | Admin Dashboard | `/admin` | Manage food, orders, users and delivery assignment | Planned |
| 12 | Delivery Dashboard | `/delivery` | Assigned orders, customer details, status updates, verification | Planned |

---

## 7. Security Considerations

- Passwords are hashed with bcrypt and never stored or returned in plain text.
- JWT-based authentication with a 7-day expiry.
- Role-based authorization through middleware.
- Server-side input validation in addition to frontend validation.
- Unique email constraint at both the application and database level.
- OTPs are generated on the server, stored hashed and expire after a short time.
- Login errors are generic ("Invalid email or password") so that registered emails cannot be discovered.
- Secrets (database URI, JWT secret) are stored in environment variables and excluded from version control.
- CORS is restricted to the frontend origin.

---

## 8. Folder Structure

```text
Foodie/
├── Backend/
│   ├── src/
│   │   ├── app.js              # Express app, CORS, JSON parsing, route mounting
│   │   ├── db/
│   │   │   └── db.js           # MongoDB connection
│   │   ├── models/
│   │   │   ├── user.js
│   │   │   ├── food.js         (planned)
│   │   │   ├── cart.js         (planned)
│   │   │   ├── order.js        (planned)
│   │   │   ├── deliveryPartner.js (planned)
│   │   │   └── otp.js          (planned)
│   │   ├── controllers/
│   │   │   └── authController.js
│   │   ├── routes/
│   │   │   └── authRoutes.js
│   │   └── middleware/         (planned: authMiddleware.js, roleMiddleware.js)
│   ├── server.js               # Entry point: loads env, connects DB, starts server
│   ├── .env                    # Not committed
│   └── .env.example
│
├── Frontend/
│   └── src/
│       ├── assets/
│       ├── component/
│       ├── Pages/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── docs/
│   └── PROJECT_ARCHITECTURE.md
└── README.md
```

---

## 9. Setup and Running Locally

**Prerequisites:** Node.js and a MongoDB database (local or MongoDB Atlas).

**Backend**

```bash
cd Backend
npm install
# create a .env file (see .env.example):
#   PORT=3000
#   MONGO_URI=<your MongoDB connection string>
#   JWT_SECRET=<a long random string>
npm run dev
```

**Frontend**

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and the backend at `http://localhost:3000`.

---

## 10. Current Development Status

| Area | Status |
|---|---|
| Project structure, design system and React Router | Complete |
| Welcome page and navbar | Complete |
| Signup page and Signup API (validation, duplicate check, hashing) | Complete |
| Login page | UI complete, API integration in progress |
| Login API (bcrypt comparison, JWT) | In progress |
| Forgot password flow | Frontend UI built; backend OTP flow planned |
| Home page | Placeholder; design planned |
| Menu, cart, orders, admin and delivery modules | Planned |

---

## 11. Future Enhancements

- Online payment gateway integration.
- OTP-based delivery verification.
- Live order tracking.
- Food recommendations and search autocomplete.
- Promotional offers and seasonal categories.
- Improved mobile responsiveness.
- Deployment (frontend and backend) with environment-based configuration.

---

## 12. Conclusion

FoodieHub separates frontend presentation, backend business logic and database management, which supports maintainability and future scalability. Development proceeds incrementally: authentication first, followed by menu, cart and order APIs, then administrative and delivery features, testing and deployment.
