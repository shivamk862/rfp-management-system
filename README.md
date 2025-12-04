# AI-Powered RFP Management System

A complete, production-grade system to automate the Request for Proposal (RFP) lifecycle using AI. This system turns a manual, multi-day procurement process into a streamlined, AI-assisted workflow.

---

## 📖 How It Works

### The Problem
Normally, procurement involves writing long documents, manually emailing vendors, waiting for replies, and copy-pasting data into spreadsheets to compare prices. This takes days.

### The Solution
This app automates the entire process using **Artificial Intelligence (AI)**:

1.  **You Talk, AI Writes (RFP Creation)**
    *   **You:** Type *"I need 50 Dell laptops, i7, 16GB RAM, delivered in 2 weeks."*
    *   **AI:** Converts this into structured JSON (Item: Dell Laptop, Specs: i7/16GB, Qty: 50).
    *   **Result:** A professional RFP is created instantly.

2.  **One-Click Sending**
    *   Select vendors and click "Send". The system emails them individually using professional templates.

3.  **AI Reads the Emails (Parsing)**
    *   When vendors reply to your email, you click **"Check Emails"**.
    *   The system connects to your inbox, finds the replies, and uses AI to read the email body.
    *   It extracts key data (Price, Delivery Time, Warranty) and saves it to the database.

4.  **AI Decides (Comparison)**
    *   The system presents a comparison table.
    *   AI analyzes the proposals and recommends the best vendor based on price, speed, and terms.

---

## 🚀 Features

- **AI-Driven RFP Creation**: Convert natural language requirements into structured RFPs.
- **Vendor Management**: Manage vendor details and categories.
- **Automated Emailing**: Send RFPs to vendors via email with professional templates.
- **Smart Proposal Parsing**: Automatically parse incoming vendor emails into structured data using AI.
- **AI Comparison Dashboard**: Compare proposals side-by-side with AI-generated recommendations.
- **Modern UI**: Built with React, Vite, and Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Axios, Lucide Icons
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **AI**: Google Gemini API (`gemini-2.5-pro`)
- **Email**: Nodemailer (SMTP), Imap-Simple (IMAP)

---

## ⚙️ Setup Guide

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (running locally or cloud)
- Gmail Account (for SMTP/IMAP) with **App Password** enabled
- Google Gemini API Key

### 2. Get Your Credentials

#### A. Google Gemini API Key
1.  Go to [Google AI Studio](https://aistudio.google.com/).
2.  Click **"Get API key"** -> **"Create API key"**.
3.  Copy the key.

#### B. Gmail App Password
**Do not use your regular Gmail password.**
1.  Go to [Google Account Security](https://myaccount.google.com/security).
2.  Enable **2-Step Verification**.
3.  Search for **"App passwords"**.
4.  Create a new App Password (name it "RFP System").
5.  Copy the 16-character password.

### 3. Installation

#### Backend Setup
```bash
cd backend
npm install
cp ../.env.example .env
# Edit .env with your credentials (see below)
npm start
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### Environment Variables (`backend/.env`)
```env
DATABASE_URL="mongodb://localhost:27017/rfp_db"
PORT=3000
GEMINI_API_KEY="your_gemini_api_key"
EMAIL_USER="your_email@gmail.com"
EMAIL_PASS="your_16_char_app_password"
IMAP_HOST="imap.gmail.com"
IMAP_PORT=993
IMAP_TLS=true
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_SECURE=false
```

---

## 🎮 Usage & Demo Flow

1.  **Create RFP**: Go to "Create RFP" and describe your needs (e.g., "I need 20 high-performance laptops...").
2.  **Add Vendors**: Go to "Vendors" and add potential suppliers (use your own secondary email to test).
3.  **Send RFP**: Open the created RFP, select vendors, and click "Send".
4.  **Simulate Reply**: Reply to that email from your vendor account with a price and delivery time.
5.  **Check Emails**: In the app, go to the **Comparison** page and click **"Check Emails"**. The system will find your reply and parse it.
6.  **Compare**: View the comparison table and click **"Generate AI Comparison"** for a recommendation.

---

## 📡 API Documentation

- `POST /api/rfp/create`: Create new RFP
- `GET /api/rfp`: List all RFPs
- `POST /api/vendor/create`: Add vendor
- `POST /api/email/send`: Send RFP emails
- `POST /api/email/check`: Check inbox for proposals
- `GET /api/proposals/compare/:rfpId`: Get AI comparison

## 📄 License
MIT
