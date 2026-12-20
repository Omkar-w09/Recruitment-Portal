# Recruitment Portal for TPO Cell

A responsive front-end web application built with **HTML5, CSS3, and Vanilla JavaScript** for a college **Training & Placement Office (TPO) Cell**. It provides role-based portals for **Students**, **Companies (Recruiters)**, and **TPO Administrators** using browser `localStorage` for client-side state persistence.

---

## Features

- **Student Module:** Self-registration (name, email, password, branch, CGPA), login, job browsing with expandable details, one-click job application (with duplicate-application prevention), and personal application history tracking.
- **Company Module:** Recruiter login, job posting form (job title, location, eligibility criteria), and a live list of jobs posted by the company.
- **TPO Admin Module:** Placement monitoring dashboard with live summary metrics (total registered students, applications submitted, and active job openings), a registered students table, and a full feed of submitted applications.
- **Zero-Backend Prototype:** Runs directly in any modern browser using `localStorage`—no server or database setup required, and ready for instant hosting on **GitHub Pages**.

---

## Tech Stack

- **Structure:** HTML5 (multi-page portal architecture)
- **Styling:** CSS3 (Flexbox, CSS Grid, CSS custom properties, responsive mobile layout)
- **Logic & Storage:** Vanilla JavaScript (ES6) + Browser `localStorage`

---

## Project Structure

```text
Recruitment-Portal/
├── index.html               # Landing page with module overview and role navigation
├── student-login.html       # Student login and new student registration page
├── student-dashboard.html   # Student placement dashboard and application history
├── company-login.html       # Recruiter login page
├── company-dashboard.html   # Recruiter dashboard for posting and viewing jobs
├── admin-login.html         # TPO Admin login page
├── admin-dashboard.html     # Placement monitoring dashboard (stats, students, applications)
├── jobs.html                # Public job listings page with detail view and apply flow
├── script.js                # Shared authentication, localStorage CRUD, and DOM rendering logic
├── style.css                # Unified responsive stylesheet
├── .gitignore               # Standard IDE and OS ignore rules
└── README.md                # Project documentation
```

---

## Demo Credentials

Demo accounts are pre-seeded automatically in `localStorage` on first load:

| Role | Email | Password |
| :--- | :--- | :--- |
| **TPO Admin** | `admin@college.com` | `admin123` |
| **Company (ACME Corp)** | `hr@company.com` | `company123` |
| **Student** | *Register a new account on `student-login.html`* | *User-defined* |

---

## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Omkar-w09/Recruitment-Portal.git
   cd Recruitment-Portal
   ```

2. **Open in Browser**
   - Double-click `index.html`, or open the folder in VS Code and launch with **Live Server**.

3. **Suggested Test Flow**
   1. Log in as **Company** (`hr@company.com` / `company123`) and post a job opening.
   2. Open **Student Login**, register a new student account, log in, and apply to the posted job via **Jobs**.
   3. Log in as **TPO Admin** (`admin@college.com` / `admin123`) to view updated statistics, the registered student table, and submitted applications.

---

## Note on Storage

This project is a client-side prototype using browser `localStorage` (`pps_users`, `pps_jobs`, `pps_apps`, `pps_current`). Data persists per browser and can be reset anytime by clearing site storage.

---

## Author

**Omkar Wankhade**  
B.Tech in Artificial Intelligence & Data Science
