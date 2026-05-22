# 🚗 Insurance Claim Fraud Detection System

An AI-powered Insurance Claim Fraud Detection platform built using **Spring Boot, React, FastAPI, PostgreSQL, and Google Gemini AI**.
This project helps insurance companies automatically analyze claims, detect suspicious activities, reduce manual verification work, and speed up claim approval processes.

---

# 📌 Project Overview

Insurance companies receive thousands of vehicle accident claims daily.
Manually verifying accident reports, FIR documents, repair bills, and customer details is slow and inefficient.

This system automates the workflow using:

* Artificial Intelligence
* Machine Learning
* OCR-based document analysis
* Fraud scoring algorithms

The platform predicts whether a claim is:

* ✅ Safe
* ⚠️ Medium Risk
* ❌ Fraudulent

---

# 🎯 Main Objectives

* Detect fake insurance claims
* Reduce manual verification time
* Analyze uploaded documents automatically
* Generate AI-based fraud scores
* Improve claim approval speed
* Build an industry-level real-world backend project

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* Recharts
* React Icons

## Backend

* Java
* Spring Boot
* Spring Security
* REST APIs
* JWT Authentication

## AI Service

* Python
* FastAPI
* Google Gemini API
* Scikit-learn

## Database

* PostgreSQL

## Tools & Deployment

* VS Code
* Docker
* Git & GitHub
* Ubuntu Linux

---

# 🧠 AI Features

## 1. Fraud Score Prediction

The system calculates a fraud risk score between 0–100 using:

* Claim amount
* Duplicate vehicle checks
* FIR mismatches
* Suspicious keywords
* Garage verification

---

## 2. Gemini AI Document Analysis

Google Gemini AI extracts and analyzes:

* FIR details
* Garage bills
* Repair costs
* Suspicious patterns
* Inconsistencies

---

## 3. Rule-Based Machine Learning

A beginner-friendly ML fraud detector checks:

* High-value claims
* Duplicate claims
* Suspicious garages
* Invalid claim patterns

---

# 📂 Project Architecture

```text
Frontend (React)
       ↓
Spring Boot Backend
       ↓
FastAPI AI Service
       ↓
Gemini AI + ML Logic
       ↓
PostgreSQL Database
```

---

# ⚙️ System Workflow

## Step 1 — User Login

Users log into the system using secure authentication.

---

## Step 2 — Claim Submission

Users upload:

* Accident photos
* FIR copy
* Garage bill
* Claim details

---

## Step 3 — AI Processing

The AI service:

* Extracts document text
* Verifies claim details
* Detects suspicious activities
* Calculates fraud score

---

## Step 4 — Fraud Analysis

The system classifies claims as:

* Safe
* Medium Risk
* Fraudulent

---

## Step 5 — Dashboard Monitoring

Admins can:

* View fraud analytics
* Monitor claims
* Review suspicious submissions
* Track statistics

---

# 📸 Main Features

## ✅ Authentication System

* Login & Logout
* Role-based access

---

## ✅ Fraud Detection Dashboard

* Total claims
* Fraud statistics
* Charts & analytics
* Recent claims table

---

## ✅ Claim Upload System

* Upload FIR documents
* Upload garage bills
* Upload accident images

---

## ✅ AI Fraud Detection

* AI reasoning
* Fraud scoring
* Risk classification

---

## ✅ Search & Filtering

* Search claims
* Filter suspicious claims
* View claim history

---

# 🗄️ Database Tables

## Users Table

Stores:

* User details
* Roles
* Login information

---

## Claims Table

Stores:

* Vehicle details
* Claim amount
* Fraud score
* Claim status

---

## Documents Table

Stores:

* Uploaded files
* Extracted text
* Document types

---

# 📊 Sample Fraud Logic

| Condition               | Score |
| ----------------------- | ----- |
| Claim Amount > ₹50,000  | +30   |
| Duplicate Vehicle Claim | +20   |
| FIR Mismatch            | +25   |
| Suspicious Garage       | +25   |

---

# 🚀 API Endpoints

## Spring Boot APIs

### Authentication

```http
POST /api/auth/login
POST /api/auth/register
```

### Claims

```http
GET /api/claims
POST /api/claims
GET /api/claims/{id}
```

---

## FastAPI AI APIs

### Fraud Detection

```http
POST /detect-fraud
```

### Health Check

```http
GET /health
```

---

# 🧪 Testing

The system supports:

* Demo user login
* Sample claim uploads
* Fraud prediction testing
* Dashboard analytics testing

---

# 📦 Installation Guide

## Clone Repository

```bash
git clone <repository-url>
cd project1
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

# Spring Boot Backend Setup

```bash
cd backend
./mvnw spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

---

# FastAPI AI Service Setup

## Create Virtual Environment

```bash
python3 -m venv .venv
source .venv/bin/activate
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

## Run FastAPI Server

```bash
uvicorn app:app --reload
```

AI Service runs at:

```text
http://localhost:8000
```

---

# PostgreSQL Setup

```sql
CREATE DATABASE insurance_claims;
```

Run schema.sql to create tables.

---

# 🔐 Environment Variables

Create `.env` file:

```env
GEMINI_API_KEY=your_api_key
DB_URL=jdbc:postgresql://localhost:5432/insurance_claims
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

---

# 📈 Future Improvements

* Real OCR integration
* Image-based accident analysis
* Deep Learning fraud prediction
* Docker deployment
* AWS cloud deployment
* Real-time notifications
* Kafka event streaming

---

# 🎓 Learning Outcomes

This project demonstrates:

* Full Stack Development
* REST API Development
* AI Integration
* Machine Learning Basics
* Database Design
* Authentication & Security
* Real-world System Architecture

---

# 👨‍💻 Author

Developed by DhineshKumar M


This project helps demonstrate industry-level engineering skills for placements and software development roles.
