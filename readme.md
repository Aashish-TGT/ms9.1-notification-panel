# 📢 TGT Notification Service

This microservice handles **push notifications** for the TGT POS ecosystem using **Azure Notification Hub**. It manages device registrations, templates, and sends notifications to users based on events like failures, expiry, etc.

---

## 🔧 Tech Stack

- **Node.js**
- **Express.js**
- **MySQL** (for logs & device tokens)
- **Azure Notification Hub SDK** (`@azure/notification-hubs`)
- **Sequelize ORM**

---

## 📌 Features

- 📲 Register user device token (with user ID & push settings)
- 🔔 Send push notifications via Azure Notification Hub
- 📄 Use notification templates for consistency
- 🗃️ Log all sent notifications in DB
- 🧪 Manual test routes for triggering test messages

---

## 📦 Project Structure

MS9.1-NOTIFICATION-PANEL/
│
├── config/ # Sequelize DB config
│ └── database.js
│
├── controllers/ # Controllers for handling routes
│ ├── notification.controller.js
│ └── notificationTemplateController.js
│
├── migrations/ # Sequelize DB migrations
│ └── xxx-create-notification-templates.js
│
├── models/ # Sequelize Models
│ ├── index.js
│ └── NotificationTemplate.js
│
├── routes/ # Express Routes
│ ├── notification.routes.js
│ ├── notificationTemplates.js
│ └── templateRoutes.js
│
├── seeders/ # Initial DB seeding
│ └── xxx-seed-notification-templates.js
│
├── services/ # Business logic layer
│ └── notification.service.js
│
├── utils/ # Utility functions (future use)
│
├── app.js # Express app entry point
├── package.json
├── package-lock.json
└── README.md


---

## 🚀 Features

- Send notifications for different events.
- Store and manage dynamic notification templates.
- Retrieve templates by `eventKey`.
- Sequelize-based migrations & seeders.
- Clean layered structure (routes → controllers → services).

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ms9.1-notification-panel.git
cd ms9.1-notification-panel

2. Install Dependencies
npm install

3. Configure .env

4. Run Migrations and Seeders
npx sequelize db:migrate
npx sequelize db:seed:all

5. Start the Server
npm start
Server will start on: http://localhost:5000API Endpoints
Templates
GET /templates — Get all templates

GET /templates/:eventKey — Get a template by event key

Notifications
POST /notifications — Send a notificationTest using Postman
Use the Postman collection Notification Service Collection to test all endpoints. Built With
Node.js

Express.js

Sequelize ORM

MySQL

dotenv

Author
Aashish 
Part of TGT POS Microservices Architecture
intern in TGT's