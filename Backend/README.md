# 🍬 Sweet Shop Management System – Backend

## 📌 Project Overview

The **Sweet Shop Management System** is a backend application designed to manage sweets inventory, users, and purchase operations for a sweet shop. The system provides **secure authentication**, **role-based access control**, **inventory management**, and a set of **RESTful APIs** built using modern backend development practices.

This project was developed following **Test-Driven Development (TDD)** principles, **clean architecture**, and uses a **real MongoDB database connection**. It is designed to be scalable, maintainable, and production-ready.

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration
- User login
- JWT-based authentication
- Role-based access control (**Admin & User**)

---

### 🍭 Sweet Management
- Add new sweets (**Admin only**)
- View all available sweets
- Search sweets by:
  - Name
  - Category
  - Price range
- Update sweet details (**Admin only**)
- Delete sweets (**Admin only**)

---

### 📦 Inventory Management
- Purchase sweets (automatically reduces stock)
- Restock sweets (**Admin only**)
- Stock validation to prevent negative inventory

---

## 🛠 Technology Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose ODM)  
- **Authentication:** JSON Web Tokens (JWT)  
- **Testing:** Jest, Supertest  
- **Environment Management:** dotenv  
- **Version Control:** Git  

---

## 📁 Project Structure

Backend/
├── src/
│ ├── app.js
│ ├── server.js
│ ├── config/
│ ├── controllers/
│ ├── services/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── utils/
│ └── tests/
├── .env
├── package.json
└── README.md


This structure follows **clean architecture**, separating routing, business logic, data access, and testing.

---

## 🧪 Testing Approach (TDD)

This project strictly follows **Test-Driven Development (TDD)**:

1. **RED** – Write failing tests  
2. **GREEN** – Implement minimal logic to pass tests  
3. **REFACTOR** – Improve code structure without breaking tests  

### ✔ Test Coverage Includes:
- Authentication (Register & Login)
- Sweet CRUD operations
- Inventory operations (Purchase & Restock)
- Middleware behavior tested indirectly via protected endpoints

---

## ⚙️ Setup & Run Locally

### 1️⃣ Clone Repository
```bash
git clone <repository-url>
cd SweetShop/Backend

2️⃣ Install Dependencies
npm install
3️⃣ Environment Variables
Create a .env file in the project root:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sweetshop
JWT_SECRET=your_secret_key
4️⃣ Run Tests
npm test
5️⃣ Start Server
npm run dev
Server will run at:

http://localhost:5000
🔗 API Endpoints (Summary)
🔐 Authentication
POST /api/auth/register

POST /api/auth/login

🍬 Sweets
POST /api/sweets (Admin only)

GET /api/sweets

GET /api/sweets/search

PUT /api/sweets/:id (Admin only)

DELETE /api/sweets/:id (Admin only)

📦 Inventory
POST /api/sweets/:id/purchase

POST /api/sweets/:id/restock (Admin only)

📸 Screenshots
Below are key screenshots highlighting the functionality and flow of the Sweet Shop Management System.

🔐 Authentication Screens
User Registration Page

User Login Page (with Register Now option)

🍬 User Dashboard
List of all available sweets

Purchase button with stock validation

Out-of-stock handling

🔍 Search & Filter
Search sweets by name

Filter by category

Filter by price range

👑 Admin Panel
Admin-only dashboard

Add new sweets

Update, delete, and restock sweets

🧪 Testing
Jest test execution showing all tests passing

Screenshots are stored inside the screenshots/ directory and referenced here for demonstration.

🤖 My AI Usage
🔧 AI Tools Used
ChatGPT (OpenAI)

🧠 How AI Was Used
Brainstorming API designs and folder structure

Generating initial boilerplate code

Assisting in writing test cases during TDD

Debugging errors and refactoring code

Improving documentation clarity and quality

✍️ Reflection on AI Usage
AI was used as a development assistant, not as a replacement for understanding. All logic, architectural decisions, and refinements were reviewed, adapted, and implemented manually.

Using AI helped speed up development while reinforcing learning and best practices.
AI co-authorship is transparently mentioned in Git commit messages wherever applicable.

🧾 Conclusion
This backend system demonstrates:

Clean and modular architecture

Secure authentication & authorization

Robust inventory management logic

Proper Test-Driven Development workflow

Professional Git and documentation practices

The system is production-ready and can be easily extended with a frontend interface or cloud deployment.