
# 🗳️ SecurePoll – Online Polling System

**Your Voice. Your Vote. Your Choice.**

SecurePoll is a secure and user-friendly online polling platform that allows users to create polls, participate in voting, and view voting results. The system aims to provide a transparent, reliable, and secure digital voting experience through modern web technologies and security mechanisms.

## 🚀 Project Overview

SecurePoll is developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides an interactive platform where authenticated users can create polls, cast their votes, and monitor results.

The system focuses on preventing unauthorized access, maintaining vote integrity, and protecting user information.

## ✨ Key Features

- 🔐 **Secure Authentication** – JWT-based user authentication.
- 👤 **User Management** – User registration, login, and profile management.
- 📊 **Poll Creation** – Create and manage polls with multiple options.
- 🗳️ **Online Voting** – Allow authenticated users to participate in polls.
- 📈 **Live Results** – View voting results and statistics.
- 🚫 **Duplicate Vote Prevention** – Prevent users from voting multiple times in the same poll.
- 🛡️ **Role-Based Access Control** – Manage permissions for different user roles.
- 🤖 **Mathematical CAPTCHA** – Protect authentication forms against automated submissions.
- 📱 **Responsive Interface** – Accessible across desktop, tablet, and mobile devices.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend Development |
| Vite | Frontend Build Tool |
| Node.js | Backend Runtime |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | Database Object Modeling |
| JWT | Authentication |
| bcrypt | Password Hashing |
| CSS / Tailwind CSS | User Interface |

## 🔒 Security Features

Security is one of the primary considerations of SecurePoll.

- Password hashing to protect user credentials.
- JWT authentication using secure HTTP-only cookies.
- Input validation and sanitization.
- Role-based authorization.
- CAPTCHA verification.
- Duplicate voting prevention.
- Protection against common web vulnerabilities.
- Secure API endpoint management.
- Environment variables for sensitive configuration.
- Proper session and authentication handling.

## 📂 Project Structure

```text
SecurePoll/
│
├── client/                  # React frontend
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       └── App.jsx
│
├── server/                  # Node.js backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── .gitignore
└── README.md
```

*Note: The directory structure may evolve during development.*

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/SecurePoll.git
```

### 2. Navigate to the Project

```bash
cd SecurePoll
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**Important:** Never upload your actual `.env` file or secret credentials to GitHub.

### 6. Run the Backend

```bash
cd server
npm run dev
```

### 7. Run the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🎯 Project Objectives

1. Develop a secure and reliable online polling platform.
2. Implement authentication and authorization mechanisms.
3. Ensure voting integrity and prevent duplicate voting.
4. Provide an intuitive interface for poll management.
5. Apply practical cybersecurity principles in full-stack web development.
6. Understand and mitigate common web application vulnerabilities.

## 🔮 Future Improvements

- Real-time voting analytics.
- Advanced admin dashboard.
- Email verification.
- Multi-factor authentication (MFA).
- Poll scheduling and automatic expiration.
- Advanced audit logs.
- Enhanced security monitoring.
- Export voting reports.

## 👨‍💻 Developer

**Dipsan Dhital**

Student | Web Developer | Graphic Designer

- GitHub: [Your GitHub Profile](https://github.com/YOUR-USERNAME)

## 📜 License

This project is developed for educational and learning purposes.

---

**SecurePoll – Your Voice. Your Vote. Your Choice.**
