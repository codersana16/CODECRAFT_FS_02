# Employee Management System

A comprehensive, full-stack web application designed for administrators to perform Create, Read, Update, and Delete (CRUD) operations on employee records. Built with an Express/SQLite backend and a Vite+React frontend, featuring a beautiful, modern Glassmorphism UI crafted entirely with Vanilla CSS.

## 🌟 Key Features

*   **Complete CRUD Functionality**: Easily add, view, edit, and remove employee profiles.
*   **Secure Authentication**: Role-based access control protected by JSON Web Tokens (JWT) and Bcrypt password hashing.
*   **Data Validation**: Robust backend input parsing and schema validation using Zod to ensure database integrity.
*   **Premium Aesthetic**: Stunning, responsive UI leveraging modern web design principles including glass panels, color gradients, and micro-animations.
*   **Embedded Database**: Lightweight and highly portable SQLite database integration out-of-the-box.

---

## 🛠️ Technology Stack

### Backend
*   **Node.js & Express**: Fast, unopinionated web framework.
*   **SQLite3**: Serverless, zero-configuration SQL database engine.
*   **JWT (jsonwebtoken)**: Secure stateless authentication protocol.
*   **Bcrypt.js**: Cryptographic password hashing algorithm.
*   **Zod**: TypeScript-first schema declaration and data validation library.

### Frontend
*   **React 18**: Component-based UI library.
*   **Vite**: Next-generation, lightning-fast frontend tooling.
*   **React Router v6**: Declarative routing for React web applications.
*   **Axios**: Promise-based HTTP client for the browser and node.js.
*   **Vanilla CSS**: Custom styling architecture without heavy CSS frameworks.
*   **Lucide React**: Beautiful & consistent open-source icons.

---

## 🚀 Getting Started

Follow these steps to get your development environment set up locally.

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16.x or higher recommended)
*   [npm](https://www.npmjs.com/) (comes out-of-the-box with Node.js)

### 1. Clone the Repository
```bash
git clone https://github.com/codersana16/CODECRAFT_FS_02.git
cd CODECRAFT_FS_02
```

### 2. Backend Setup
Navigate to the backend directory, install the required packages, and start the development server.
```bash
cd backend
npm install
npm run dev
```
> The API server will start on `http://localhost:5000`. The SQLite `database.sqlite` file and the necessary structure (Admin and Employee tables) will be initialized automatically in the `backend/` directory upon the first run.

### 3. Frontend Setup
In a new terminal window, navigate from the root project directory into the frontend, install dependencies, and start the Vite dev server.
```bash
cd frontend
npm install
npm run dev
```
> The React application will start, typically on `http://localhost:5173`. Open this URL in your browser.

---

## 📖 Usage Guide

1. **Initial Access**: Navigate to the frontend URL. You will be redirected to the `/login` page by default if you are unauthenticated.
2. **Registration**: Click "Register here" at the bottom of the login card and create your Admin username and secure password.
3. **Authentication**: After successful registration, log in with your new credentials. This stores a secure JWT token in your `localStorage`.
4. **Dashboard**: You will be redirected to the main dashboard. Here you can:
    *   Click "Add New Employee" to open the creation modal.
    *   Use the "Edit" (pencil) icon next to an employee row to update their details.
    *   Use the "Delete" (trash can) icon to remove an individual from the system.
5. **Logout**: Click the "Logout" button in the top navigation bar to destroy the session token and return to the login screen.

---

## 🗄️ Database Schema Representation

### `admins`
| Column | Type | Attributes |
| :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT |
| `username` | TEXT | UNIQUE, NOT NULL |
| `password` | TEXT | NOT NULL (Hashed) |

### `employees`
| Column | Type | Attributes |
| :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT |
| `first_name` | TEXT | NOT NULL |
| `last_name` | TEXT | NOT NULL |
| `email` | TEXT | UNIQUE, NOT NULL |
| `position` | TEXT | NOT NULL |
| `department` | TEXT | NOT NULL |
| `salary` | REAL | NOT NULL |
| `date_of_joining` | TEXT | NOT NULL |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/codersana16/CODECRAFT_FS_02/issues).

## 📝 License

This project is licensed under the MIT License.
