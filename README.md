# 🍽️ FoodieHub — Food Ordering & Delivery Platform

A full-stack food ordering and delivery application built using the **MERN Stack (MongoDB, Express.js, React.js and Node.js)**.

FoodieHub brings customers, administrators and delivery partners together through a single platform. Customers can explore food categories, discover meals and place orders, while administrators and delivery partners can manage the ordering and delivery process.

> Developed as part of the SWYNEX Technologies Full Stack Developer Internship.

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [User Roles](#-user-roles)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [Database Design](#-database-design)
- [API Documentation](#-api-documentation)
- [Application Screens](#-application-screens)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [Security](#-security-considerations)
- [Development Progress](#-development-progress)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 🌟 About the Project

FoodieHub is designed to provide a convenient and interactive online food ordering experience.

The application offers multiple food categories, including:

- 🇮🇳 Indian
- 🇮🇹 Italian
- 🥗 Healthy
- 🍰 Desserts

The platform follows a modular architecture with separate frontend, backend and database layers.

It is designed around three user roles:

- Customer
- Admin
- Delivery Partner

The project focuses on implementing practical full-stack development concepts, including REST APIs, authentication, database modelling, role-based authorization and frontend-backend integration.

## ✨ Key Features

### 👤 Authentication and User Management

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Form validation and error handling.
- Forgot password and OTP-based password recovery.
- Role-based access control.

### 🍕 Food Browsing

- Multiple food categories.
- Food listings and product details.
- Food search and category filtering.
- Food availability management.

### 🛒 Cart Management

- Add food items to cart.
- Update item quantities.
- Remove items.
- Automatic cart total calculation.

### 📦 Order Management

- Place food orders.
- View order history.
- Track order status.
- Manage delivery information.

### 🛠️ Admin Dashboard

- Manage food items.
- Manage customer accounts.
- View and manage orders.
- Assign delivery partners.

### 🚚 Delivery Management

- View assigned orders.
- Update delivery status.
- Manage delivery availability.
- Delivery verification.

*Features are implemented incrementally. Refer to Development Progress for their current implementation status.*

---

## 👥 User Roles

| Role             | Responsibilities                                              |
| ---------------- | ------------------------------------------------------------- |
| Customer         | Browse food, manage cart, place orders and view order history |
| Admin            | Manage food, users, orders and delivery assignments           |
| Delivery Partner | View assigned deliveries and update delivery status           |

---

## 💻 Technology Stack

### Frontend

| Technology       | Purpose                           |
| ---------------- | --------------------------------- |
| React.js         | Component-based UI development    |
| JavaScript       | Application logic                 |
| HTML5            | Page structure                    |
| CSS3             | Styling and responsive layouts    |
| React Router DOM | Client-side routing               |
| Axios            | HTTP requests and API integration |

### Backend

| Technology     | Purpose                         |
| -------------- | ------------------------------- |
| Node.js        | JavaScript runtime              |
| Express.js     | Backend framework and REST APIs |
| Mongoose       | MongoDB object modelling        |
| bcryptjs       | Password hashing                |
| JSON Web Token | Authentication                  |
| Nodemailer     | OTP email delivery              |
| dotenv         | Environment configuration       |
| cors           | Cross-origin request handling   |

### Database and Tools

| Technology | Purpose                 |
| ---------- | ----------------------- |
| MongoDB    | NoSQL database          |
| Git        | Version control         |
| GitHub     | Source code management  |
| Postman    | API testing             |
| VS Code    | Development environment |

---

## 🏗️ Application Architecture

FoodieHub follows a three-layer architecture.

```mermaid
flowchart TD
    A["React Frontend"] -->|"Axios / HTTP Requests"| B["Express REST API"]
    B --> C["Middleware"]
    C --> D["Controllers"]
    D --> E["Mongoose Models"]
    E --> F[("MongoDB")]
    D --> G["Email Service"]
```

### 1. Presentation Layer

The frontend is developed using React.js.

Responsibilities:

- Render application pages and reusable components.
- Handle user interactions.
- Validate forms.
- Manage navigation using React Router.
- Communicate with backend APIs through Axios.

### 2. Application Layer

The backend uses Node.js and Express.js.

Responsibilities:

- Handle incoming HTTP requests.
- Validate incoming data.
- Implement business logic.
- Authenticate users using JWT.
- Apply role-based authorization.
- Process food, cart and order operations.

### 3. Database Layer

MongoDB stores application data, while Mongoose provides schema modelling and database interaction.

Responsibilities:

- Store user accounts.
- Manage food information.
- Store carts and orders.
- Maintain delivery information.
- Store temporary OTP records.

---

## 🗄️ Database Design

The application is designed around the following collections:

| Collection      | Purpose                                          |
| --------------- | ------------------------------------------------ |
| User            | Customer, admin and delivery partner accounts    |
| Food            | Food items, categories, prices and availability  |
| Cart            | Customer cart information                        |
| Order           | Customer orders and order status                 |
| DeliveryPartner | Delivery partner information                     |
| OTP             | Temporary password recovery verification records |

### Important Relationships

- One customer can place multiple orders.
- One customer can have an active cart.
- A cart can contain multiple food items.
- An order can contain multiple food items.
- One delivery partner can handle multiple assigned orders.
- OTP records are associated with password recovery requests.

### Authentication Flow

1. **Registration:** User submits account information.
2. **Validation:** Backend validates input and checks email uniqueness.
3. **Password Hashing:** bcrypt hashes the password before storage.
4. **Login:** Backend verifies the submitted password.
5. **Token Generation:** A JWT is issued after successful authentication.
6. **Protected Requests:** Authentication middleware verifies the token before allowing access to protected resources.
7. **Password Recovery:** The backend generates and verifies OTPs for password reset requests.

---

## 🔌 API Documentation

All backend API endpoints use the `/api` prefix.

### Authentication APIs

| Method | Endpoint                    | Description               |
| ------ | --------------------------- | ------------------------- |
| POST   | `/api/auth/signup`          | Register a new account    |
| POST   | `/api/auth/login`           | Authenticate a user       |
| POST   | `/api/auth/forgot-password` | Request password recovery |
| POST   | `/api/auth/verify-otp`      | Verify recovery OTP       |
| POST   | `/api/auth/reset-password`  | Reset account password    |

### Food APIs

| Method | Endpoint         | Description           |
| ------ | ---------------- | --------------------- |
| GET    | `/api/foods`     | Retrieve food items   |
| GET    | `/api/foods/:id` | Retrieve food details |
| POST   | `/api/foods`     | Add a food item       |
| PATCH  | `/api/foods/:id` | Update a food item    |
| DELETE | `/api/foods/:id` | Delete a food item    |

### Cart APIs

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/cart`         | Retrieve customer cart |
| POST   | `/api/cart`         | Add an item            |
| PATCH  | `/api/cart/:itemId` | Update item quantity   |
| DELETE | `/api/cart/:itemId` | Remove an item         |

### Order APIs

| Method | Endpoint                 | Description              |
| ------ | ------------------------ | ------------------------ |
| POST   | `/api/orders`            | Place an order           |
| GET    | `/api/orders`            | Retrieve customer orders |
| GET    | `/api/orders/:id`        | Retrieve order details   |
| PATCH  | `/api/orders/:id/status` | Update order status      |
| PATCH  | `/api/orders/:id/assign` | Assign delivery partner  |

### Delivery APIs

| Method | Endpoint                   | Description                  |
| ------ | -------------------------- | ---------------------------- |
| GET    | `/api/delivery/orders`     | Retrieve assigned deliveries |
| PATCH  | `/api/delivery/orders/:id` | Update delivery information  |

### Admin APIs

| Method | Endpoint               | Description             |
| ------ | ---------------------- | ----------------------- |
| GET    | `/api/admin/users`     | Retrieve users          |
| PATCH  | `/api/admin/users/:id` | Update user information |
| GET    | `/api/admin/orders`    | Retrieve all orders     |

**Note:** The API tables describe the planned API design. Endpoints should only be marked implemented after they have been developed and tested.

---

## 📸 Application Screens

Screenshots of the application will be added here as development progresses.

| Screen             | Preview     |
| ------------------ | ----------- |
| Welcome Page       | Coming Soon |
| Signup Page        | Coming Soon |
| Login Page         | Coming Soon |
| Forgot Password    | Coming Soon |
| Food Menu          | Coming Soon |
| Customer Dashboard | Coming Soon |

---

## 📁 Project Structure

```text
SWYNEX-Foodiee/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── WelcomeImages/
│   │   ├── component/
│   │   ├── Pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

*The structure above represents the main project directories. Add additional files and folders as they are implemented.*

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Deepanshi940666/SWYNEX-Foodiee.git
```

### 2. Navigate to the Project

```bash
cd SWYNEX-Foodiee
```

### 3. Setup Backend

```bash
cd Backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Start the backend:

```bash
npx nodemon server.js
```

### 4. Setup Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

### 5. Open the Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:3000
```

*The commands assume the corresponding npm scripts and default development ports are configured in the project.*

---

## 🔐 Environment Variables

Create a `.env` file inside the Backend directory.

Example:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Configure additional email-related environment variables if OTP email delivery is enabled.

**Important:** Never commit actual `.env` files, database credentials, JWT secrets or email passwords to GitHub.

---

## 🛡️ Security Considerations

FoodieHub incorporates the following security practices into its design:

- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization for protected operations.
- Server-side input validation.
- Unique email validation.
- OTP expiry and hashed OTP storage.
- Environment variables for sensitive configuration.
- Restricted CORS configuration.
- Generic authentication error messages.

Security controls should be tested before deployment.

---

## 📊 Development Progress

FoodieHub is being developed incrementally.

| Module                      | Development Status |
| --------------------------- | ------------------ |
| Project architecture        | Completed          |
| Frontend setup and routing  | Completed          |
| Welcome page and navigation | Completed          |
| Signup interface            | Completed          |
| Signup backend              | Implemented        |
| Login interface             | Implemented        |
| Login backend integration   | In progress        |
| Forgot password interface   | Implemented        |
| OTP verification backend    | In progress        |
| Food browsing               | Planned            |
| Cart management             | Planned            |
| Order management            | Planned            |
| Admin dashboard             | Planned            |
| Delivery dashboard          | Planned            |
| Deployment                  | Planned            |

*Update this table whenever implementation or testing status changes.*

---

## 🚀 Future Enhancements

- Online payment gateway integration.
- Live order tracking.
- OTP-based delivery verification.
- Search autocomplete.
- Food recommendations.
- Seasonal food collections and promotional offers.
- Improved mobile responsiveness.
- Production deployment.

---

## 👩‍💻 Author

**Deepanshi Gupta**

B.Tech Computer Science and Engineering

- GitHub: [Deepanshi940666](https://github.com/Deepanshi940666)
- Project: [SWYNEX-Foodiee](https://github.com/Deepanshi940666/SWYNEX-Foodiee)

---

## 📄 License

This project is developed as part of the SWYNEX Technologies Full Stack Developer Internship.

