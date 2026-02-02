# Project 1: JSON Server + CRUD + Roles

## 📌 Project Overview

This project is a simple web application built to demonstrate the use of **JSON Server** as a fake REST API, implementing a **full CRUD** (Create, Read, Update, Delete) of users, along with **role-based behavior** handled entirely on the frontend.

The application is developed using **HTML, CSS, JavaScript**, and **Tailwind CSS**, focusing on frontend logic, asynchronous programming, and RESTful concepts.

---

## 🎯 Objectives

* Use **JSON Server** as a mock REST API
* Implement full **CRUD operations**
* Simulate **role management** (admin / user)
* Practice **async/await** and **Promises**
* Understand and apply **HTTP methods**
* Implement **basic validations**
* Add **search and pagination** functionality

---

## ⚙️ Features

* List users from the API
* Create new users
* Edit existing users
* Delete users (only allowed when role is `admin`)
* Simulated role selector that controls UI behavior
* Search users by **name or email**
* Paginate user results
* Informational section explaining HTTP methods used

---

## 🧠 How It Works

* **JSON Server** exposes REST endpoints at:

  ```
  http://localhost:3000
  ```
* The frontend is served from the `public` folder
* The app consumes the `/users` endpoint using `fetch`
* All requests are handled using **async/await**
* The active role is selected from a dropdown and controls permissions
* Search is implemented using:

  ```
  ?q=searchText
  ```
* Pagination is implemented using:

  ```
  _page=number&_limit=number
  ```

---

## 🌐 HTTP Methods Used

| Method | Description                 |
| ------ | --------------------------- |
| GET    | Retrieve users from the API |
| POST   | Create a new user           |
| PUT    | Update a full user object   |
| PATCH  | Update partial user data    |
| DELETE | Remove a user (admin only)  |

---

## ✅ Validations

* Name is required
* Email is required and must be valid
* Role must be selected (`admin` or `user`)
* Email must be **unique** (no duplicates allowed)

---

## 🗂 Project Structure

```
project-root/
│── db.json
│── package.json
│── public/
│   ├── index.html
│   └── app.js
```

### File Description

* **db.json** → Stores user data
* **public/index.html** → UI built with Tailwind CSS
* **public/app.js** → CRUD logic, async/await, fetch, roles, search, pagination

---

## 🧪 Requirements

* Node.js **18+** (recommended)
* npm

---

## 🚀 How to Run the Project

1. Install dependencies:

   ```bash
   npm install
   ```
2. Start JSON Server:

   ```bash
   npm run start
   ```
3. Open the browser at:

   ```
   http://localhost:3000
   ```

---

## 📝 Notes

* Authentication is **not real**; roles are simulated on the frontend
* You can manually edit `db.json` to add initial users
* For pagination testing, add multiple users to `db.json`

---

## 📚 Purpose

This project was developed as part of an **exam delivery**, focused on demonstrating frontend skills, REST API consumption, and understanding of asynchronous JavaScript