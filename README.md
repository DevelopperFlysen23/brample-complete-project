## How to use this project

This is a vanilla HTML/CSS/JavaScript dashboard with Tailwind CSS and Flowbite for responsive design.

**Simply open index.html**

 open the `index.html` file directly in any modern web browser to view and use the dashboard.

This project is built with:

- HTML5
- CSS3 with Tailwind CSS (via CDN)
- Vanilla JavaScript
- Flowbite components for responsiveness
- Lucide icons
- Custom green color scheme based on logo colors

## Features

- Responsive dashboard design
- Mobile-friendly sidebar navigation  
- Multiple dashboard sections (Home, New Request, Ongoing Requests, History, Profile, Subscription)
- Clean and modern interface with custom green branding
# 🚀 Brample - Request Management

Complete support request management application with modern interface.

## 📋 Features

- ✅ Dashboard of ongoing requests
- ✅ Creation of new requests
- ✅ Complete history
- ✅ User profile with statistics
- ✅ Responsive interface with sidebar

## 🛠️ Local Installation

### Prerequisites
- Node.js
- PostgreSQL

### 1. Database
```bash
# Create the database
createdb brample_db

# Import the structure (if available)
psql -U postgres -d brample_db -f database/brample_database.sql
