# ✨ Intervue Live Polling System

A real-time, interactive polling application built with the MERN stack and WebSockets. This platform allows instructors to host live voting sessions, monitor participant connections in real-time, and manage a secure, built-in chat system.

## 🚀 Features

* **Real-Time WebSockets:** Powered by Socket.io for instant vote casting and timer synchronization.
* **Role-Based Workflows:** Distinct, secure routing for 'Teachers' (poll creation/dashboard) and 'Students' (voting/waiting rooms).
* **Live Chat & Participant Management:** Real-time messaging with Host controls to instantly kick disruptive users.
* **XSS Security:** Fully sanitized chat inputs using `DOMPurify` to prevent Cross-Site Scripting.
* **Premium UX/UI:** Featuring `react-hot-toast` notifications, Skeleton Loaders for database fetching, and automatic network-drop detection.
* **Session Resilience:** Engineered with `sessionStorage` and `localStorage` to prevent tab-conflicts while preserving active user states on accidental refreshes.

## 🛠️ Tech Stack

* **Frontend:** React (Vite), TypeScript, Tailwind CSS
* **Backend:** Node.js, Express, Socket.io
* **Database:** MongoDB (Mongoose)

## 📦 Local Installation

### 1. Clone the repository
\`\`\`bash
git clone <your-repository-url>
cd intervue-polling-system
\`\`\`

### 2. Setup the Backend
Navigate to the backend directory, install dependencies, and create your environment file.
\`\`\`bash
cd backend
npm install
\`\`\`
Create a `.env` file in the `backend` folder:
\`\`\`env
PORT=5050
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
\`\`\`
Start the backend server:
\`\`\`bash
npm run dev
\`\`\`

### 3. Setup the Frontend
Open a new terminal, navigate to the frontend directory, and install dependencies.
\`\`\`bash
cd frontend
npm install
\`\`\`
Create a `.env` file in the `frontend` folder:
\`\`\`env
VITE_BACKEND_URL=http://localhost:5050
\`\`\`
Start the Vite development server:
\`\`\`bash
npm run dev
\`\`\`

## 🌐 Usage
1. Open `http://localhost:5173` in your browser.
2. Select **Teacher** to create a poll and open the live dashboard.
3. Open an Incognito window (or a separate device) and select **Student** to join the live session and cast votes!