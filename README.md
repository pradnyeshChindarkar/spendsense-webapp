# SpendSense – Frontend

SpendSense is a personal finance management application that helps users track income and expenses, monitor their financial activities, and gain insights into their spending habits through interactive visualizations.

This repository contains the **React.js frontend** of SpendSense, integrated with a Spring Boot REST API backend.

## 🚀 Features

- **User Authentication:** Register and log in securely using JWT authentication.
- **Income Management:** Add, update, delete, and view income transactions.
- **Expense Management:** Track and organize daily expenses.
- **Category Management:** Organize transactions using categories and emojis.
- **Interactive Dashboard:** Visualize income, expenses, and financial balance using charts.
- **Transaction Filtering:** Filter transactions by date range, category, keyword, and sorting options.
- **Transaction Export:** Download transaction reports and send them through email.
- **Email Reminders:** Receive automated daily financial reminders.
- **Input Validation:** Validate user inputs and display meaningful error messages.
- **Toast Notifications:** Display success and error notifications.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js 19 | Frontend development |
| Vite | Development server and build tool |
| React Router DOM | Client-side routing |
| Axios | REST API communication |
| Tailwind CSS 4 | Styling and responsive UI |
| Lucide React | Icons |
| React Hot Toast | Notifications |
| Emoji Picker React | Emoji selection |
| Recharts | Interactive financial charts |
| Moment.js | Date formatting |

## 📋 Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm
- Git
- SpendSense Spring Boot backend

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone <YOUR_FRONTEND_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd spendsensewebapp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Axios

Configure Axios to use your backend URL:

```javascript
import { BASE_URL } from "./apiEndpoints";

const axiosConfig = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
})
```

### 4. Run the Development Server

```bash
npm run dev
```

The frontend application will be available at:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📂 Project Structure

```text
spendsense-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── screenshots/
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

*The structure above is illustrative. Update it according to your actual frontend folders.*

## 🔗 Backend Integration

SpendSense frontend communicates with the Spring Boot backend through REST APIs using Axios.

**Backend Technology:**
- Java 21
- Spring Boot
- Spring Security with JWT
- Spring Data JPA
- MySQL

Backend repository: [SpendSense Backend](https://github.com/pradnyeshChindarkar/spendsense-app)

Make sure the backend is running before starting the frontend application.

## 🔐 Authentication

- JWT-based user authentication.
- Secure registration and login.
- Protected application routes.
- Authenticated API requests.