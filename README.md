# Task Management Backend

A **Node.js + Express + MySQL backend** for managing tasks with **user authentication, role-based access control, and task CRUD operations**.

---

## **Features**

- **User Authentication**
  - Signup and login
  - Passwords securely hashed with `bcryptjs`
  - JWT authentication for API protection

- **Role-Based Access**
  - `admin` and `user` roles
  - Admin can view all users and all tasks
  - Users can access only their own tasks

- **Task Management**
  - Create, read, update, delete tasks
  - Tasks include `title`, `description`, `status`, `due date`, and assigned user
  - Users can see only their tasks, admins can see all tasks

- **Security**
  - `helmet` middleware for basic security headers
  - JWT verification for protected routes

---

## **API Endpoints**

**Authentication**

POST /api/auth/signup → Register a new user

POST /api/auth/login → Login and get JWT token

**Users**

GET /api/users → Get all users (Admin only)

GET /api/users/:id → Get user by ID (Authenticated)

**Tasks**

POST /api/tasks → Create a task (Authenticated)

GET /api/tasks → Get all tasks (Admin sees all, users see own)

GET /api/tasks/:id → Get task by ID

PUT /api/tasks/:id → Update task by ID

DELETE /api/tasks/:id → Delete task by ID

**This project is created by Watchapon Wongapinya for Back-End Development project.**