# NexusAnalytics - Customer Behavior Analytics Platform

NexusAnalytics is a production-ready, full-stack Customer Behavior Analytics Platform. It empowers managers and analysts to upload raw CSV datasets, automatically process and clean them, store them securely in PostgreSQL, and extract deep architectural insights via an interactive, 3D modern Dashboard.

## 🚀 Features
- **Data Intake Node (ETL)**: Upload raw CSV files. Backend automatically formats column names, handles missing data (category median-filling), creates specific fields (age_group), and stores in PostgreSQL.
- **Advanced SQL Analytics**: Comprehensive queries via SQLAlchemy for Segmentation, Bestsellers, Insights, and Cohort behaviors.
- **Rule-Based Intelligent Synthesis**: Auto-generates text insights ("Users aged 26-35 spend 20% more on average") purely with Python/Pandas logic, NO AI API dependencies.
- **Real-Time 3D Frontend**: Built using React, TailwindCSS, Recharts, Framer Motion, and Three.js for an immersive user experience with Neumorphism and Glassmorphism styling.
- **JWT Authentication**: Secure login and registration.

---

## 🛠 Tech Stack (Strictly Open Source)
**Frontend:**
- React (Vite)
- Tailwind CSS
- Framer Motion (Animations)
- React Three Fiber / Drei (3D Backgrounds)
- Recharts (Interactive SVG Charts)
- Axios & React Router

**Backend:**
- FastAPI (Python)
- Pandas (Data Cleaning Pipeline)
- SQLAlchemy (ORM)
- Psycopg (DB Driver)
- Passlib/Bcrypt (Authentication)

**Database:**
- PostgreSQL (via Docker)

---

## 📁 Repository Structure
```
📂 customer_analytics
├── 📄 docker-compose.yml       # PostgreSQL database instance setup
├── 📂 backend                  # FastAPI Application
│   ├── 📄 requirements.txt     # Python dependencies
│   └── 📂 app
│       ├── 📄 main.py          # FastAPI Entrypoint
│       ├── 📄 config.py        # Environment variables & DB URL
│       ├── 📄 database.py      # SQLAlchemy Connection Engine
│       ├── 📄 models.py        # Database ORM Schema
│       ├── 📄 schemas.py       # Pydantic validation schemas
│       ├── 📄 auth.py          # JWT, Passwords
│       ├── 📂 services         # Pandas ETL and SQL Query Logic
│       │   ├── 📄 data_processing.py
│       │   ├── 📄 analytics.py
│       │   └── 📄 insights.py
│       └── 📂 routers          # API Endpoints (Upload, Auth, Analytics)
└── 📂 frontend                 # React + Vite Application
    ├── 📄 tailwind.config.js
    ├── 📄 package.json
    └── 📂 src
        ├── 📄 App.jsx          # Routing (Landing, Login, Dashboard)
        ├── 📂 pages            # Page Components
        ├── 📂 components       # UI Components (Charts, Topbar, Sidebar, FileUpload, etc.)
        └── 📂 services         # Axios Wrappers for API interaction
```

---

## ▶️ Setup & Run Instructions

### 1. Database Setup (Docker)
Ensure you have Docker and docker-compose installed.
```bash
# From the root directory:
docker-compose up -d
```

### 2. Backend Setup
Requires Python 3.9+
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Run the FastAPI server (Hot reload enabled)
uvicorn app.main:app --reload --port 8000
```
API Documentation will be available at: http://localhost:8000/docs

### 3. Frontend Setup
Requires Node.js 18+
```bash
cd frontend
npm install
# Run the Vite development server
npm run dev
```
Access the application at: http://localhost:5173

---

## 🧪 Sample Dataset Template
To properly test the ETL pipeline, your CSV should contain data closely resembling this schema (any missing required fields or additional fields are handled safely):
`customer_id`, `gender`, `age`, `category`, `purchase_amount`, `shipping_type`, `subscription_status`, `discount_applied`, `rating`, `previous_purchases`

*Save the below as `sample.csv` to upload to the Data Intake Node:*
```csv
customer_id,gender,age,category,purchase_amount,shipping_type,subscription_status,discount_applied,rating,previous_purchases
C001,Male,28,Electronics,1200.50,Express,Yes,No,4.5,12
C002,Female,34,Clothing,350.20,Standard,No,Yes,4.0,5
C003,Male,45,Home,800.00,Standard,Yes,No,3.8,2
C004,Female,22,Electronics,950.00,Next Day,No,No,5.0,20
C005,Male,31,Clothing,120.00,Standard,Yes,Yes,3.2,0
```

---

## 🚀 Deployment Guide

### Database
- Use **Render Database** or **Railway Postgres** for a simple hosted PostgreSQL database.
- Update the `DATABASE_URL` in `backend/app/config.py` (or through environment variables) with the production connection string.

### Backend (Render / Railway)
- Push your code to GitHub.
- Connect your repo to Render/Railway as a "Web Service".
- Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Ensure the production DB variables are set in your environment.

### Frontend (Vercel)
- Go to [Vercel](https://vercel.com/) and import the Git repository.
- Make sure the root directory is set to `frontend`.
- Vercel will automatically detect `Vite`.
- Ensure you set your production backend URL (e.g. `VITE_API_URL` -> configure `api.js` to use it via `import.meta.env`).
