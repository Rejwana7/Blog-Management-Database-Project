# Blog Management System

A console-based **Blog Management System** developed using **Node.js, JavaScript, MySQL, and Sequelize ORM**.

The system allows users to register, login, create and manage their own blogs. Administrators can manage users and blogs, while readers can view all available blogs without logging in.

---

## 📌 Project Description

The project demonstrates:

* User registration and login
* Role-based access control
* Blog creation, viewing, updating and deletion
* Blog search by ID or title
* Admin user management
* User activation/deactivation
* One-to-many relationship between users and blogs
* MySQL database operations using Sequelize

---

## 🛠️ Technology Stack

* Node.js
* JavaScript
* MySQL
* Sequelize ORM
* bcrypt
* dotenv

---

## ✨ Features

### 👤 User

A normal user can:

1. Register
2. Login
3. View their own blogs
4. Search blogs by ID or title
5. Create a blog
6. Update their own blog
7. Delete their own blog
8. Logout

If the user has no blogs, the system displays:

`No blogs are found`

### 📖 Reader

Readers do not need to login.

They can:

* View all available blogs
* See blog title
* See blog content
* See category
* See author information

### 👑 Admin

An administrator can:

1. View all users
2. View all blogs
3. Search any blog by ID or title
4. Activate or deactivate users
5. Delete any user
6. Delete any blog
7. Logout

If a user's `isActive` value is `false`, that user cannot login and the system displays:

`User is deactivated`

---

## 🗄️ Database

### Database Name

`blogdb`

### Tables

The project contains two tables:

* `users`
* `blogs`

### Users Table

| Column    | Description           |
| --------- | --------------------- |
| id        | Primary key           |
| firstname | User first name       |
| lastname  | User last name        |
| email     | User email            |
| password  | Hashed password       |
| isActive  | Account status        |
| role      | `user` or `admin`     |
| createAt  | Account creation time |
| updateAt  | Last update time      |

Default values:

* `isActive = true`
* `role = user`

To create an admin, manually change the user's role to:

`admin`

### Blogs Table

| Column    | Description               |
| --------- | ------------------------- |
| id        | Primary key               |
| userId    | User who created the blog |
| blogTitle | Blog title                |
| blog      | Blog content              |
| category  | Blog category             |
| createAt  | Blog creation time        |
| updateAt  | Last update time          |

---

## 🔗 Database Relationship

The relationship between `users` and `blogs` is **one-to-many**.

* One user can create multiple blogs.
* Each blog belongs to one user.

---

## 📁 Project Structure

```text
Blog Management Crud Assignment/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── user.js
│   │   ├── blog.js
│   │   └── associations.js
│   │
│   ├── services/
│   │   ├── userservice.js
│   │   ├── blogservice.js
│   │   └── adminservice.js
│   │
│   └── index.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

> `.env` and `node_modules` must not be pushed to GitHub.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Go to the project folder

```bash
cd "Blog Management Crud Assignment"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create MySQL database

```sql
CREATE DATABASE blogdb;
```

### 5. Create `.env`

Add your MySQL information:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=blogdb
DB_DIALECT=mysql
```

### 6. Run the application

```bash
node src/index.js
```

---

## 🖥️ Application Menu

When the application starts:

```text
BLOG MANAGEMENT

1. View All Blogs
2. Login
3. Register
```

### User Menu

```text
USER MENU

1. View Your Blogs
2. Search Blog by ID/Title
3. Create Blog
4. Update Blog
5. Delete Blog
```

### Admin Menu

```text
ADMIN MENU

1. View All Users
2. View All Blogs
3. Search Blog by ID/Title
4. Update User
5. Delete User
6. Delete Blog
```

---

## 🔐 Password Security

User passwords are stored using **bcrypt hashing** instead of plain text passwords.

---

## 🧹 Git Ignore

The `.gitignore` file should contain:

```gitignore
node_modules/
.env
```

---

## 🎥 Project Demonstration Video

A complete project demonstration with voice explanation is available here:

**Video Link:**
`https://drive.google.com/file/d/1_6DTIZsUBlYR5e88r-M7ne6v1DSvSvtb/view?usp=drive_link`

The video demonstrates:

* Project introduction
* Database and tables
* User registration
* User login
* Blog creation
* Blog search
* Blog update
* Blog deletion
* Admin login
* User activation/deactivation
* User deletion
* Blog management
* Logout

---

## 👩‍💻 Author

**Rejwana Tabassum**

**Database Project — Blog Management System**
