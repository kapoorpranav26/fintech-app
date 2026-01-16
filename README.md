# 🏦 LedgerLock - Fintech Application

A full-stack banking dashboard simulating a real-time financial environment. This project features a modern **Angular 17+** frontend and a robust **Node.js/Express** backend, featuring dynamic transaction handling, data visualization, and secure authentication.

---

## 🚀 Key Features

* **📊 Interactive Dashboard:** Real-time view of total balance, recent transactions, and financial insights.
* **💸 Money Operations:**
    * **Transfers:** Send money to other users instantly.
    * **Top-Up & Withdraw:** Simulate wallet funding and withdrawals.
    * **QR Scanner:** Built-in UI for scanning payment codes.
* **📈 Data Visualization:** Dynamic "Income vs. Expense" charts powered by **Chart.js**.
* **🔔 Real-Time Notifications:** Instant alerts for successful payments, security warnings, and updates.
* **💳 Card Management:**
    * Add new virtual cards.
    * Manage card settings (Freeze card, Change PIN, Set limits).
* **🔐 Authentication:** Secure Login and Sign-up pages with JWT handling.
* **🎨 UI/UX:** Fully responsive design with **Dark Mode** support and custom avatar management.

---

## 🛠️ Tech Stack

### Frontend (`/src`)
* **Framework:** [Angular 17+](https://angular.io/) (Standalone Components)
* **State Management:** RxJS (`BehaviorSubject` for real-time state)
* **Styling:** SCSS (Sass)
* **Charts:** Chart.js
* **Icons:** Phosphor Icons

### Backend (`/backend`)
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** PostgreSQL (with Sequelize ORM)
* **Authentication:** JWT (JSON Web Tokens) & Bcrypt

---

## 📂 Project Structure

```bash
fintech-app/
├── backend/                # Node.js API & Database Logic
│   ├── models/             # Sequelize Database Models
│   ├── routes/             # API Endpoints (Auth, User)
│   └── server.js           # Entry point
├── src/                    # Angular Frontend Source
│   ├── app/
│   │   ├── card/           # Virtual Card Management
│   │   ├── home/           # Dashboard & Main Logic
│   │   ├── login/          # Authentication Pages
│   │   ├── scan/           # QR Code Scanner
│   │   ├── services/       # API Services (AuthService, UserService)
│   │   ├── stats/          # Financial Charts & Analytics
│   │   └── guards/         # Route Protection (AuthGuard)
│   ├── assets/             # Images & Icons
│   └── styles.scss         # Global Theme Styles
└── angular.json            # Angular Configuration


⚙️ Installation & Setup
You need to run both the Frontend and Backend for the app to work. Backend has been moved to the other repository.
Node.js (v18 or higher)
PostgreSQL (installed and running)
Angular CLI: npm install -g @angular/cli
