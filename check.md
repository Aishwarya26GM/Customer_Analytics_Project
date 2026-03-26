# 🕵️‍♂️ Customer Analytics Platform - Comprehensive Testing Guide

Follow this step-by-step checklist to verify that every layer of the full-stack application (Frontend, Backend, Database, and Data Pipeline) is functioning correctly.

---

## 1. System Bootup & Environment Verification
- [ ] **Database Connection:** Start the database environment (SQLite fallback or Docker PostgreSQL).
- [ ] **Backend API:** Open a terminal in `/backend`, activate the virtual environment (`source venv/bin/activate`), and run `uvicorn app.main:app --reload --port 8000`. 
- [ ] **Backend Docs:** Visit `http://localhost:8000/docs` in your browser. You should see the Swagger UI listing all API endpoints (`/auth/register`, `/auth/login`, `/upload/csv`, `/analytics/kpis`, etc).
- [ ] **Frontend Application:** Open a new terminal in `/frontend` and run `npm run dev`. Note the local Vite port (usually `http://localhost:5173` or similar).

---

## 2. Landing Page & 3D Interactive UI
- [ ] **Navigation:** Open your browser and navigate to the frontend Vite URL.
- [ ] **Visuals:** Ensure the 3D celestial particle background is rendering smoothly and moving dynamically behind the text.
- [ ] **Responsiveness:** Resize the window to verify that the glassmorphism panels scale correctly.

---

## 3. Secure Authentication Flow
- [ ] **Sign Up:** Click the "Sign In" or "Get Started" button. Toggle to the **Register** form.
- [ ] **Account Creation:** Enter a test username (e.g., `testuser`) and a simple password (e.g., `password123`). Submit the form.
    - *Expected:* A green success message indicating the account was created.
- [ ] **Sign In:** Toggle back to the **Login** form. Enter the credentials you just created.
    - *Expected:* Successful authentication stores a JWT token in `localStorage` and redirects you to the Dashboard.

---

## 4. ETL Pipeline & Data Upload
- [ ] **Sample Data:** Ensure you have the `sample.csv` file ready (created previously or generated with the headers: `customer_id`, `gender`, `age`, `category`, `purchase_amount`, `shipping_type`, `subscription_status`, `discount_applied`, `rating`, `previous_purchases`).
- [ ] **Drag and Drop Interface:** Navigate to the **"Upload Data"** page via the sidebar menu.
- [ ] **Ingestion:** Drag `sample.csv` into the dashed upload rectangular zone (or browse for it), and click **Upload Data**.
    - *Expected:* The Pandas backend service kicks in to normalize column names, interpolate missing median values, engineer features (`age_group`), and performs a bulk SQL insertion into the database. UI should display "File processed successfully".

---

## 5. Dashboard Key Performance Indicators (KPIs)
- [ ] **Dashboard Loading:** Navigate back to the **Dashboard** overview page.
- [ ] **Metrics Validation:** Verify the top 4 animated counter cards:
    - **Total Revenue:** Sum of all `purchase_amount` values uploaded.
    - **Avg Purchase Value:** The mathematical mean of purchases.
    - **Total Customers:** Unique count of customer engagements.
    - **Average Rating:** Out of 5.0, reflecting the dataset's average feedback.

---

## 6. Advanced SQL Visualizations (Charts)
- [ ] **Revenue by Category (Recharts Bar Chart):** Verify that distinct bars exist for each product category (Electronics, Clothing, Home, etc.) mapping accurately to revenue volume.
- [ ] **Age Demographics (Recharts Pie Chart):** Verify the donut chart maps the Pandas-derived `age_group` brackets (e.g., 18-25, 26-35) evenly. Hover over slices to test interactive tooltips.

---

## 7. Rule-Based Intelligent Insights
- [ ] **Insight Generation:** Scroll to the **"Intelligent Business Insights"** glass panel on the dashboard.
- [ ] **Dynamic Business Logic:** Verify that the system generated 3-5 distinct bullet points analyzing the data algorithmically (without external AI APIs).
    - *Common Insights to look for:*
      - "X% of revenue comes from Active Subscribers."
      - "Top performing category is [CategoryName] generating $XX."
      - "X% of orders relied on discounts indicating high price sensitivity."
- [ ] **Validation:** Change the CSV data slightly, re-upload, and verify that these textual insights dynamically recalculate and adapt!

---

🎉 **Completion:** If all checkboxes are successfully ticked, the Customer Behavior Analytics Platform is operating flawlessly in production-ready condition!
