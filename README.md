# Student Management System

A full-stack Student Management System developed as part of the **BASDLI507 – AI-Assisted Software Development Lab** at Atria Institute of Technology.

The project replaces traditional Excel-based student record management with a centralized web application using a RESTful API, React, Express.js and MongoDB.

## 🌐 Live Demo

**Frontend:** https://student-management-system-drab-eight.vercel.app

**GitHub Repository:** https://github.com/bhavanamallemputi-jpg/student-management-system

## 📌 Project Overview

The Student Management System provides a centralized platform to manage student information efficiently.

Users can register and log in, manage student records, search for students, and perform essential record management operations through a user-friendly React interface.

The backend provides REST API endpoints and communicates with MongoDB to store and retrieve student information.

## 🎯 Objectives

- Replace manual Excel-based student record management.
- Develop a RESTful API using Node.js and Express.js.
- Integrate MongoDB for database management.
- Implement authentication using JSON Web Tokens (JWT).
- Perform CRUD operations on student records.
- Integrate the backend with a React frontend.
- Apply security middleware and input validation.
- Deploy the application online.

## ✨ Features

- User registration and login.
- JWT-based authentication.
- Add new student records.
- View student information.
- Update existing student details.
- Delete student records.
- Search student records.
- Pagination support.
- MongoDB database integration.
- Responsive web interface.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB Atlas

### Authentication and Security
- JSON Web Token (JWT)
- bcryptjs
- Helmet
- Express Rate Limit
- XSS protection

### Deployment
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## 🏗️ System Architecture

```text
             User
               |
               v
       React Frontend
          (Vercel)
               |
               v
        RESTful API
       (Express.js)
          (Render)
               |
               v
        Mongoose ODM
               |
               v
         MongoDB Atlas
```

## 📂 Project Structure

```text
student-management-system/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── models/
│   ├── Student.js
│   └── User.js
│
├── routes/
│   ├── studentRoutes.js
│   └── authRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

### Student APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve student records |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student record |
| PATCH | `/api/students/:id` | Partially update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/bhavanamallemputi-jpg/student-management-system.git
```

### 2. Navigate to the Project Folder

```bash
cd student-management-system
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=3001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own configuration.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the Backend

```bash
node server.js
```

The backend will run on:

```text
http://localhost:3001
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Configure Frontend API URL

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:3001
```

### 8. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 🩺 Health Check

The backend provides a health-check endpoint:

```text
GET /health
```

Example response:

```json
{
  "status": "ok",
  "message": "Server is running successfully"
}
```

## 🔐 Security

The application uses authentication and security-related middleware to improve API protection.

- Password hashing using bcryptjs.
- JWT authentication.
- Protected API routes.
- Helmet security headers.
- Rate limiting.
- Input validation and XSS protection.

## 🚀 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The live application can be accessed here:

https://student-management-system-drab-eight.vercel.app

## 🎓 Academic Information

**Course:** BASDLI507 – AI-Assisted Software Development Lab

**Institution:** Atria Institute of Technology

**Project:** Student Management System

## 👩‍💻 Conclusion

The Student Management System demonstrates the development and deployment of a full-stack web application using modern web technologies.

It provides a practical implementation of RESTful API development, database integration, authentication, CRUD operations and frontend-backend communication.

The project also demonstrates how AI-assisted development tools can support the software development process.
