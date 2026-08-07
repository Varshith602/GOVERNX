# 🛡️ GovernX - Cloud Security Compliance Platform

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Python](https://img.shields.io/badge/Python-3.9+-green)
![Flask](https://img.shields.io/badge/Flask-3.0-red)
![SQLite](https://img.shields.io/badge/SQLite-3-blue)
![License](https://img.shields.io/badge/license-MIT-green)

GovernX is a modern, professional **Cloud Security Compliance Platform** that helps organizations secure their cloud infrastructure. It continuously monitors cloud environments, detects security vulnerabilities, maps findings to the **NIST Cybersecurity Framework**, calculates compliance and risk scores, and presents everything in a clean, interactive dashboard.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [✨ Features](#-features)
- [🎨 Design](#-design)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Folder Structure](#-folder-structure)
- [📦 Installation](#-installation)
- [🚀 How to Run](#-how-to-run)
- [📊 Pages](#-pages)
- [🗄️ Database Structure](#️-database-structure)
- [🔌 API Endpoints](#-api-endpoints)
- [🚀 Future Scope](#-future-scope)
- [📄 License](#-license)

---

## Project Overview

GovernX is designed to help organizations:

- **Scan** cloud configurations for security misconfigurations
- **Detect** security vulnerabilities across AWS, Azure, and GCP
- **Map** findings to the NIST Cybersecurity Framework
- **Calculate** compliance and risk scores
- **Generate** professional PDF compliance reports
- **Monitor** security posture with a real-time dashboard

---

## ✨ Features

### Core Features
- ✅ **Cloud Configuration Scanner** - Scans cloud resources for misconfigurations
- ✅ **Security Gap Detection** - Identifies vulnerabilities in real-time
- ✅ **NIST Framework Mapping** - Maps findings to NIST Cybersecurity Framework
- ✅ **Risk Calculator** - Computes security risk scores
- ✅ **Compliance Dashboard** - Interactive dashboard with charts
- ✅ **Report Generator** - Creates professional PDF reports
- ✅ **Recommendations** - Provides remediation steps
- ✅ **Secure Authentication** - Role-based login system

### Extra Features
- 🌓 **Dark/Light Theme** - Toggle between dark and light modes
- ⏳ **Loading Screen** - Animated loading screen
- 📊 **Scroll Progress Bar** - Visual scroll position indicator
- ⌨️ **Typing Animation** - Animated typing effect in hero
- 🔢 **Animated Counters** - Count-up animations for statistics
- ❓ **FAQ Section** - Accordion-style FAQ
- 💬 **Testimonials** - Customer testimonials section
- 📬 **Newsletter** - Subscription form
- 🔝 **Back To Top Button** - Smooth scroll to top
- 💬 **Floating Chat Button** - Chat widget with auto-replies
- 🔍 **Search Bar** - Site search functionality
- 📱 **Fully Responsive** - Mobile-first design

---

## 🎨 Design

### Colors
| Color | Hex |
|-------|-----|
| Dark Navy | `#0a1628` |
| Royal Blue | `#1e3a8a` |
| Cyan | `#00d4ff` |
| White | `#ffffff` |

### Fonts
- **Poppins** - Headings
- **Roboto** - Body text

### Effects
- Glassmorphism cards
- Gradient buttons
- Hover animations
- Fade animations
- Floating cards
- Rounded corners
- Smooth shadows

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Bootstrap 5
- Chart.js
- AOS (Animate On Scroll)
- Font Awesome

### Backend
- Python Flask

### Database
- SQLite

---

## 📁 Folder Structure

```
GovernX/
├── index.html              # Home page
├── about.html              # About page
├── features.html           # Features page
├── dashboard.html          # Dashboard page
├── roadmap.html            # Roadmap page
├── team.html               # Team page
├── contact.html            # Contact page
├── login.html              # Login page
├── register.html           # Register page
├── 404.html                # 404 error page
├── README.md               # This file
├── requirements.txt        # Python dependencies
│
├── css/
│   ├── style.css           # Main stylesheet
│   ├── dashboard.css       # Dashboard styles
│   └── responsive.css      # Responsive styles
│
├── js/
│   ├── script.js           # Main JavaScript
│   ├── dashboard.js        # Dashboard logic & charts
│   ├── theme.js            # Dark/Light theme
│   ├── counter.js          # Animated counters
│   └── particles.js        # Particle background
│
├── python/
│   ├── app.py              # Flask backend
│   └── database.db         # SQLite database
│
├── static/
│   ├── images/             # Image assets
│   └── icons/              # Icon assets
│
└── templates/              # Flask templates directory
```

---

## 📦 Installation

### Prerequisites
- Python 3.9 or higher
- pip (Python package manager)
- Modern web browser

### Step 1: Clone or download the repository
```bash
git clone https://github.com/yourusername/governx.git
cd GOVERNX
```

### Step 2: Create a virtual environment (recommended)
```bash
# macOS/Linux
python3 -m venv venv
source venv/bin/activate

# Windows
python -m venv venv
venv\Scripts\activate
```

### Step 3: Install dependencies
```bash
pip install -r requirements.txt
```

---

## 🚀 How to Run

### Option 1: Run with Flask (Backend + Frontend)
```bash
cd python
python app.py
```
Then open your browser and visit: `http://localhost:5000`

### Option 2: Run with VS Code Live Server (Frontend only)
1. Install the **Live Server** extension in VS Code
2. Right-click on `index.html`
3. Select **"Open with Live Server"**

### Option 3: Open directly in browser
Simply double-click on `index.html` to open the frontend directly.

> **Note:** For the dashboard to display data from the database, use Option 1 (Flask).

### Default Routes
| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/about` | About page |
| `/features` | Features page |
| `/dashboard` | Dashboard page (requires login) |
| `/roadmap` | Roadmap page |
| `/team` | Team page |
| `/contact` | Contact page |
| `/login` | Login page |
| `/register` | Register page |

---

## 📊 Pages

### 🏠 Home Page
- Hero section with animated particles
- Feature cards
- Workflow timeline
- Animated statistics
- Testimonials
- FAQ accordion
- Newsletter subscription
- CTA section

### 📊 Dashboard
- Compliance & risk score cards
- Interactive charts (Pie, Bar, Line, Area)
- NIST compliance progress bars
- Recent activities feed
- Latest scan results table
- Security alerts
- Report download button
- Dark/Light theme toggle

### 🔐 Authentication
- Modern login page with validation
- Registration page with password confirmation
- Social login buttons
- Remember me option
- Forgot password link

---

## 🗄️ Database Structure

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    organization TEXT,
    role TEXT DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Contact Messages Table
```sql
CREATE TABLE contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Scan Results Table
```sql
CREATE TABLE scan_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    resource_name TEXT NOT NULL,
    provider TEXT NOT NULL,
    severity TEXT NOT NULL,
    status TEXT DEFAULT 'Open',
    nist_function TEXT,
    description TEXT,
    scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/scan-results` | Get all scan results |
| GET | `/api/dashboard-stats` | Get dashboard statistics |
| POST | `/subscribe` | Newsletter subscription |

---

## 🚀 Future Scope

- [ ] AI-powered threat detection
- [ ] Multi-cloud provider support expansion
- [ ] Mobile application (iOS & Android)
- [ ] Real-time threat intelligence feeds
- [ ] Automated remediation actions
- [ ] Integration with CI/CD pipelines
- [ ] Single Sign-On (SSO) support
- [ ] Advanced role-based access control
- [ ] Custom compliance frameworks
- [ ] Deeper NIST framework integration

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Contributors

- **Project Lead** - Alex Lee
- **Frontend Developer** - Sarah Mitchell
- **Backend Developer** - James Chen
- **Cloud Engineer** - Rachel Patel
- **Security Analyst** - David Williams
- **Documentation & Testing** - Maria Torres

---

<div align="center">
  <h3>GovernX - Cloud Security Compliance Platform</h3>
  <p>Securing the clouds of tomorrow, today.</p>
  <p>© 2026 GovernX. All rights reserved.</p>
</div>