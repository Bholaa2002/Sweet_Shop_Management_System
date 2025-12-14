Sweet Shop Management System – Backend
 Project Overview
The Sweet Shop Management System is a backend application designed to manage sweets inventory, users, and purchases for a sweet shop.
It provides secure authentication, role-based access control, inventory management, and RESTful APIs built using modern backend practices.

This project was developed using Test-Driven Development (TDD), clean architecture principles, and a real database connection.

 Features
 Authentication & Authorization
User Registration

User Login

JWT-based authentication

Role-based access control (Admin & User)

Sweet Management
Add new sweets (Admin only)

View all available sweets

Search sweets by name, category, or price range

Update sweet details (Admin only)

Delete sweets (Admin only)

Inventory Management
Purchase sweets (reduces stock)

Restock sweets (Admin only)

Stock validation (prevents negative inventory)

Technology Stack
Backend: Node.js, Express.js

Database: MongoDB (Mongoose ODM)

Authentication: JSON Web Tokens (JWT)

Testing: Jest, Supertest

Environment Management: dotenv

Version Control: Git

Project Structure
Backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── tests/
├── .env
├── package.json
└── README.md
 Testing Approach (TDD)
This project strictly follows Test-Driven Development:

RED – Write failing tests

GREEN – Implement minimal logic to pass tests

REFACTOR – Improve code structure without breaking tests

✔ Covered Tests
Authentication (Register & Login)

Sweet CRUD operations

Inventory operations (Purchase & Restock)

Middleware behavior is indirectly tested via protected endpoints.

Setup & Run Locally
1️⃣ Clone Repository
git clone <your-repo-url>
cd SweetShop/Backend
2️⃣ Install Dependencies
npm install
3️⃣ Environment Variables
Create a .env file:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sweetshop
JWT_SECRET=your_secret_key
4️⃣ Run Tests
npm test
5️⃣ Start Server
npm run dev
Server will run at:

http://localhost:5000
API Endpoints (Summary)
Auth
POST /api/auth/register

POST /api/auth/login

Sweets
POST /api/sweets (Admin)

GET /api/sweets

GET /api/sweets/search

PUT /api/sweets/:id (Admin)

DELETE /api/sweets/:id (Admin)

Inventory
POST /api/sweets/:id/purchase

POST /api/sweets/:id/restock (Admin)

My AI Usage
Tools Used
ChatGPT (OpenAI)

How AI Was Used
To brainstorm API designs and folder structure

To generate initial boilerplate code

To assist in writing test cases during TDD

To debug errors and refactor code for better readability

To improve documentation quality

Reflection
AI was used as a development assistant, not as a replacement for understanding.
All logic, decisions, and refinements were reviewed, adapted, and implemented manually.
Using AI helped speed up development while maintaining code quality and learning best practices.

AI co-authorship is transparently mentioned in Git commit messages wherever applicable.

Conclusion
This backend system demonstrates:

Clean architecture

Secure authentication

Robust inventory logic

Proper TDD workflow

Professional Git practices

It is production-ready and can be easily extended with a frontend or deployment.