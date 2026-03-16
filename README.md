# Student Course Registration Web Application (FSD)

A complete full-stack student course registration system where students can:

- Register and log in
- View available courses
- Enroll in and drop courses online
- See enrollment status dynamically

Admins can:

- Create and delete courses
- Manage student records through backend CRUD APIs
- View all enrollments

## 1. Tech Stack

- Frontend: HTML5, CSS3, JavaScript (DOM API + Fetch API + JSON)
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Tools: Git, VS Code, Browser DevTools

## 2. Project Structure

```
Student_registration_form/
├─ backend/
│  ├─ config/
│  │  └─ db.js
│  ├─ controllers/
│  │  ├─ authController.js
│  │  ├─ courseController.js
│  │  ├─ enrollmentController.js
│  │  └─ studentController.js
│  ├─ middleware/
│  │  └─ auth.js
│  ├─ models/
│  │  ├─ User.js
│  │  ├─ Course.js
│  │  └─ Enrollment.js
│  ├─ routes/
│  │  ├─ authRoutes.js
│  │  ├─ courseRoutes.js
│  │  ├─ enrollmentRoutes.js
│  │  └─ studentRoutes.js
│  ├─ scripts/
│  │  ├─ seedCourses.js
│  │  └─ createAdmin.js
│  ├─ .env.example
│  ├─ package.json
│  └─ server.js
├─ frontend/
│  ├─ css/
│  │  └─ styles.css
│  ├─ js/
│  │  ├─ api.js
│  │  ├─ register.js
│  │  ├─ login.js
│  │  └─ dashboard.js
│  ├─ index.html
│  ├─ register.html
│  ├─ login.html
│  └─ dashboard.html
├─ .gitignore
└─ README.md
```

## 3. Step-by-Step Setup Guide

### 3.1 Prerequisites

Install these tools:

- Node.js LTS (v18+ recommended)
- MongoDB Community Server (or MongoDB Atlas)
- Git
- VS Code

### 3.2 Open in VS Code

1. Open folder `Student_registration_form` in VS Code.
2. Open integrated terminal.
3. Move into backend:

```bash
cd backend
```

### 3.3 Install Dependencies

```bash
npm install
```

### 3.4 Configure Environment Variables

1. In `backend`, create `.env`.
2. Copy values from `.env.example` and update secrets:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_course_registration
JWT_SECRET=your_very_strong_secret_here
```

### 3.5 Start MongoDB

- Local MongoDB service: ensure it is running.
- Atlas: put Atlas connection string in `MONGO_URI`.

### 3.6 Seed Initial Courses

```bash
npm run seed
```

### 3.7 (Optional) Create Admin User

```bash
node scripts/createAdmin.js "Admin User" "admin@example.com" "ADM001" "Administration" "admin123"
```

### 3.8 Run the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Open browser:

- `http://localhost:5000`

Because Express serves frontend static files, one backend command runs full app.

## 4. Feature Checklist

### Student Features

- Register account with form validation
- Login with email/password
- View profile and available courses
- Enroll in course
- Drop enrolled course

### Admin Features

- Create course
- Delete course
- CRUD APIs for student management
- View all enrollments API

## 5. API Endpoints (JSON)

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (token required)

### Courses

- `GET /api/courses` (public)
- `POST /api/courses` (admin)
- `PUT /api/courses/:id` (admin)
- `DELETE /api/courses/:id` (admin)

### Enrollments

- `GET /api/enrollments/my` (student/admin)
- `POST /api/enrollments` (student/admin)
- `DELETE /api/enrollments/:id` (student own or admin)
- `GET /api/enrollments` (admin)

### Students (Admin CRUD)

- `GET /api/students`
- `GET /api/students/:id`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

## 6. Sample JSON Requests

Register:

```json
{
  "fullName": "Ayesha Khan",
  "email": "ayesha@example.com",
  "studentId": "STU2026001",
  "department": "Computer Science",
  "password": "secret123"
}
```

Enroll:

```json
{
  "courseId": "66f0b0d955f3f4d21098d1ab"
}
```

## 7. DOM + Fetch + Validation Implementation Notes

- Forms in `register.html` and `login.html` use JavaScript validation before submit.
- `frontend/js/api.js` centralizes Fetch API calls with JSON headers and JWT bearer token handling.
- `frontend/js/dashboard.js` updates tables and profile data dynamically through DOM rendering.
- All backend responses are JSON for easy integration.

## 8. Debugging with Browser DevTools

In Chrome/Edge DevTools:

1. Open **Network** tab to inspect API calls (`/api/...`).
2. Open **Console** to view frontend JS errors.
3. Check **Application > Local Storage** for `token` and `user` state.

## 9. Git Version Control Workflow

Initialize and push project:

```bash
git init
git add .
git commit -m "Initial full-stack student course registration app"
```

Create feature branch example:

```bash
git checkout -b feature/course-update
```

After changes:

```bash
git add .
git commit -m "Add course update UI"
git checkout main
git merge feature/course-update
```

## 10. Suggested Next Enhancements

- Add pagination and search filters for courses
- Add forgot-password flow
- Add admin UI for full student CRUD + enrollment analytics
- Add unit/integration tests (Jest + Supertest)
- Deploy backend (Render/Railway) and MongoDB Atlas in production

---

If you want, the next step can be adding test cases and Docker support so this project is fully deployment-ready.
