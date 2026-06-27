# 🌾 FarmShare

### Empowering Farmers Through Smart Agricultural Resource Sharing

**HTML • CSS • JavaScript • Node.js • Express.js • MySQL • JWT Authentication**

---

# 📖 About FarmShare

FarmShare is a full-stack web application that enables farmers to share, rent, and manage agricultural equipment efficiently. The platform connects resource owners with farmers in need of farming machinery, reducing equipment costs and encouraging collaborative farming.

Users can register, browse available resources, request rentals, receive notifications, and manage their rental activities. Resource owners can accept or reject rental requests, manage shared equipment, and track the complete rental lifecycle through an intuitive dashboard.

---

# ✨ Features

## 👤 User Module

* Secure User Registration
* User Login & Logout
* JWT Authentication
* Profile Management
* Search Available Resources
* Request Agricultural Equipment
* View Rental History
* Receive Rental Notifications

---

## 🚜 Resource Owner Module

* Add Agricultural Resources
* Upload Resource Images
* Edit Resource Details
* Delete Resources
* Accept / Reject Rental Requests
* View Shared Resources
* Mark Resources as Taken
* Mark Resources as Returned
* Track Rental Status

---

## 🔔 Notification System

* Rental Request Notifications
* Rental Acceptance Notifications
* Rental Rejection Notifications
* Backend-managed Notification Storage
* Dynamic Notification Updates using REST APIs

---

## 🔐 Authentication & Security

* JWT Authentication
* Password Hashing using bcrypt
* Protected API Routes
* Secure REST APIs
* Token-Based Authorization

---

# 🛠️ Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript
* Font Awesome

---

## Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication
* bcrypt

---

## Database

* MySQL

---

## Development Tools

* Visual Studio Code
* Git
* GitHub
* MySQL Workbench
* Postman

---

# 🏗️ System Architecture

```
                    ┌─────────────────────────────┐
                    │        Frontend             │
                    │ HTML • CSS • JavaScript     │
                    └──────────────┬──────────────┘
                                   │
                            REST API Requests
                                   │
                    ┌──────────────▼──────────────┐
                    │      Express Backend        │
                    │         Node.js API         │
                    └──────────────┬──────────────┘
                                   │
                   ┌───────────────┴───────────────┐
                   │                               │
                   ▼                               ▼
             MySQL Database                 JWT Authentication
          Users • Resources • Rentals       Secure Authorization
             Notifications
```

---

# 📂 Project Structure

```
FarmShare/

├── frontend/
│   ├── css/
│   ├── images/
│   ├── js/
│   ├── dashboard.html
│   ├── resources.html
│   ├── profile.html
│   ├── notifications.html
│   ├── settings.html
│   ├── select.html
│   └── index.html
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
│
├── package.json
├── package-lock.json
└── README.md
```

---

# 🗄️ Database Design

The application uses **MySQL** to manage all platform data.

### Main Tables

* Users
* User Profiles
* Resources
* Rentals
* Notifications

These tables are connected using foreign key relationships to maintain data integrity throughout the rental process.

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/AkshayaShanam/Agricultural-Resource-Sharing-Platform.git

cd Agricultural-Resource-Sharing-Platform
```

---

## Install Dependencies

### Backend

```bash
cd backend

npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** directory and add the following:

```env
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=FarmShare  
JWT_SECRET=your_jwt_secret
```

> **Note:** Replace `your_mysql_password` and `your_jwt_secret` with your own values before running the project.
---

# ▶️ Running the Project

## Start Backend

```bash
cd backend

node server.js
```

or

```bash
npm start
```

---

## Start Frontend

Open

```
frontend/index.html
```

using **Live Server** in Visual Studio Code.

---

# 🔄 Project Workflow

1. User registers and logs in.
2. Resource owner uploads farming equipment.
3. Farmers browse available resources.
4. Farmer sends a rental request.
5. Vendor receives the request notification.
6. Vendor accepts or rejects the request.
7. Farmer receives the response notification.
8. Vendor marks the resource as taken.
9. Vendor marks the resource as returned.
10. Rental history is updated for both users.

---

# 🎯 Key Highlights

* 🌾 Agricultural Resource Sharing Platform
* 🔐 JWT Authentication
* 🛡️ Secure REST APIs
* 🗄️ MySQL Database Integration
* 📢 Dynamic Notification System
* 📷 Image Upload Support
* 🚜 Resource Rental Management
* 📊 Rental History Tracking
* 📱 Responsive User Interface
* ⚡ Scalable Backend Architecture

---

# 🚀 Future Enhancements

* 📍 Nearby Resource Search using Maps
* 💬 Farmer-to-Farmer Chat
* 📱 Android & iOS Mobile Application
* 🔔 Real-Time Notifications
* ⭐ Resource Ratings & Reviews
* 💳 Online Payment Integration
* 🤖 AI-Based Resource Recommendation

---

# 📚 Learning Outcomes

This project strengthened practical experience in:

* Full Stack Web Development
* Node.js & Express.js
* MySQL Database Design
* REST API Development
* JWT Authentication
* Backend Architecture
* CRUD Operations
* Git & GitHub
* MVC Architecture
* Deployment Workflow

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/NewFeature
```

3. Commit your changes.

```bash
git commit -m "Added new feature"
```

4. Push your branch.

```bash
git push origin feature/NewFeature
```

5. Create a Pull Request.

---


# 👩‍💻 Author

**Shanam Akshaya**

🎓 B.Tech – Computer Science & Engineering (Data Science)

📧 Email: 23211a67b1@bvrit.ac.in

🔗 GitHub: https://github.com/AkshayaShanam

🔗 LinkedIn: https://www.linkedin.com/in/akshaya-shanam/

---

## ⭐ If you found this project helpful, please consider giving it a Star!

Thank you for visiting **FarmShare – Agricultural Resource Sharing Platform** 🌾
