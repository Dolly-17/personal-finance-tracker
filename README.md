# ⚡ FinFlow — Personal Finance & Cash Flow Tracker

A modern, full-stack financial dashboard designed to help users track cash flow, categorize expenditures, visualize trends via interactive charts, and manage budgets in real time.

Built with the **MERN stack** (MongoDB, Express, React, Node.js) and modern UI/UX principles using **Tailwind CSS** and **Recharts**.

---

## 🌐 Live Demo

- **Frontend Application:** [Live on Vercel](https://personal-finance-tracker-beta-steel.vercel.app/)
- **RESTful API Backend:** [Live on Render](https://finance-tracker-api-bwzn.onrender.com/)

---

## 📸 Key Features

- **🔐 Secure Authentication:** Full user registration & login flow using JSON Web Tokens (JWT) and Bcrypt password hashing.
- **📊 Real-time Visual Analytics:**
  - Interactive Donut Pie chart for category-wise expense breakdown.
  - Comparative Bar chart showing Income vs. Outflow cash flow.
- **💰 Financial Health Metrics:** Real-time calculation of Net Balance, Total Inflow, and Total Outflow.
- **🧾 Complete CRUD Functionality:** Add income/expenses, filter by category or transaction type, and search through transaction history.
- **📤 Client-Side CSV Export:** One-click download of all filtered activity directly into Excel/CSV format via browser Blobs.
- **🛡️ Accidental Deletion Protection:** Backdrop confirmation modal prior to permanently removing records from the database.
- **📱 Fully Responsive Design:** Clean "Midnight Indigo & Neon Cyan" dark theme tailored for mobile, tablet, and desktop screens.

---

## 🧰 Tech Stack & Architecture

### Frontend (Client)
- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS (v3)
- **State Management:** React Context API (AuthContext, TransactionContext)
- **Data Visualization:** Recharts
- **Icons & UI:** Lucide React, React Hot Toast
- **HTTP Client:** Axios (with dynamic JWT Bearer interceptor)

### Backend (Server)
- **Runtime:** Node.js & Express.js (ES Modules)
- **Database:** MongoDB Atlas (Cloud NoSQL)
- **ODM:** Mongoose
- **Security:** JSON Web Tokens (JWT), Bcrypt.js, CORS configuration

### Deployment & CI/CD
- **Client:** Deployed on **Vercel** with single-page application routing rules (`vercel.json`)
- **Server:** Deployed on **Render** (Cloud Web Service)

---

## 🔌 API Endpoints Reference

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user & receive token | Public |
| `POST` | `/api/auth/login` | Authenticate user & receive token | Public |
| `GET` | `/api/auth/profile` | Retrieve profile of authenticated user | Private |

### Transactions (`/api/transactions`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/transactions` | Fetch all transactions for authenticated user | Private |
| `POST` | `/api/transactions` | Create a new income/expense transaction | Private |
| `DELETE` | `/api/transactions/:id` | Remove a transaction by ID | Private |

---

## 💻 Local Development Setup

To run this project locally, clone the repository and set up environment variables:

### 1. Clone the repository
```bash
git clone https://github.com/Dolly-17/personal-finance-tracker.git
cd personal-finance-tracker
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_jwt_key
```

Run backend in development mode:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
npm run dev
```

The application will be running at `http://localhost:5173`.

---

## 🧠 Key Engineering Concepts Demonstrated

1. **Separation of Concerns:** Clean decoupled architecture separating client logic from business backend logic.
2. **Stateless Authentication:** Using JWT tokens passed via Bearer headers instead of stateful server sessions.
3. **Database Relationships:** MongoDB Schema referencing (`user` field on `Transaction` model) to guarantee cross-user data isolation.
4. **Client-Side File Generation:** Generating CSV downloads dynamically using browser memory (`Blob` + `URL.createObjectURL`).
5. **Robust Error Handling:** Express middleware handling unauthenticated requests with standard HTTP status codes (400, 401, 404, 500).

---

## 👤 Author
- GitHub: [@Dolly-17](https://github.com/Dolly-17)
- LinkedIn: [Dolly Kashiv](https://www.linkedin.com/in/dolly-kashiv-0679913b2)
