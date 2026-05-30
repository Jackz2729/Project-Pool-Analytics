# Project Pool Analytics

A Data-Driven Student Project Submission and Performance Analysis Platform

---

## Project Overview

Project Pool Analytics is a web-based platform designed to streamline student project submission, project evaluation, and academic performance analysis.

The platform enables students to verify their identity through OTP verification, submit academic projects, upload supporting files, and track project progress. Professors can review projects, provide ratings and feedback, update project statuses, and monitor project performance through analytics dashboards.

The system improves project management efficiency while providing valuable insights into project quality and academic performance.

---

## Features

### Student Features

- Email OTP Verification
- Project Submission
- Project Status Tracking
- ZIP File Upload
- Presentation Upload
- Supporting Document Upload
- Browse Submitted Projects
- View Professor Feedback
- View Project Updates

### Professor Features

- Secure Access Code Verification
- Project Review System
- Project Rating System
- Project Feedback and Suggestions
- Project Status Management
- Review History Tracking

### Analytics Features

- Dashboard Overview
- Project Status Distribution
- Department Distribution Analysis
- Top Rated Projects
- Project Performance Monitoring

---

## Technology Stack

### Frontend

- React.js
- React Router DOM
- CSS3
- React Hot Toast

### Backend

- Node.js
- Express.js

### Database

- MySQL

### File Upload Management

- Multer

### Development Tools

- Visual Studio Code
- Git
- GitHub

---

## System Modules

### Student Module

- OTP Verification
- Project Submission
- Project Tracking

### Professor Module

- Access Verification
- Project Evaluation
- Status Updates

### Analytics Module

- Dashboard Analytics
- Project Insights
- Rating Analysis

---

## Project Structure

```text
ProjectPoolAnalytics/

├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── styles/
│   │   └── assets/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── models/
│   └── server.js
│
├── documentation/
│   ├── presentation/
│   ├── report/
│   └── screenshots/
│
└── README.md


## Installation Guide

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend

npm install

npm run dev
```

### Frontend Setup

```bash
cd frontend

npm install

npm start
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

PROFESSOR_ACCESS_CODE=YOUR_ACCESS_CODE
```

---

## API Endpoints

### OTP Verification

```http
POST /api/otp/send
POST /api/otp/verify
```

### Projects

```http
POST /api/projects
GET /api/projects
GET /api/projects/:id
PUT /api/projects/:id/status
```

### Comments

```http
POST /api/comments
```

### Updates

```http
POST /api/updates
```

### Access Verification

```http
POST /api/access/verify
```

### Analytics

```http
GET /api/analytics/top-rated
```

---

## Workflow

### Student Workflow

1. Verify Email using OTP
2. Submit Project Details
3. Upload Project Files
4. Track Project Status
5. View Professor Feedback

### Professor Workflow

1. Verify Access Code
2. Review Project
3. Provide Rating
4. Add Suggestions
5. Update Project Status

### Analytics Workflow

1. Collect Project Data
2. Analyze Ratings
3. Generate Dashboard Metrics
4. Display Project Insights

---

## Future Enhancements

- Role-Based Authentication
- Email OTP Delivery Service
- Advanced Analytics Dashboard
- PDF Report Generation
- Export Analytics Data
- AI-Based Project Recommendations
- Department Performance Analytics
- Project Similarity Detection

---

## Author

**Project Name:** Project Pool Analytics

**Degree Program:** Master's in Computer Systems

**Academic Project**

---

## License

This project is developed for academic and educational purposes.