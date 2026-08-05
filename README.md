# 📡 PinLocal AI — Geographic Business & Lead Intelligence Radar

![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS v4](https://img.shields.io/badge/TailwindCSS-v4.0-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**PinLocal AI** is a futuristic, high-performance web application designed for B2B sales teams, agency owners, digital marketers, and local researchers to discover, analyze, and export verified local business leads by Pincode / Zipcode.

---

## 🔥 Key Features

- 📍 **Pincode & Postal Code Radar**: Enter any Indian or global postal code to instantly fetch area boundaries, top commercial hubs, and nearby businesses.
- 🤖 **AI Cold Outreach Pitch Generator**: Generate tailored B2B cold emails, web development offers, or partnership proposals for any discovered company in 1-click.
- 🗺️ **CartoDB Dark Matter Interactive Map**: Explore businesses on a sleek dark-themed interactive map with glowing, color-coded industry pin markers.
- 📊 **Real-time Area Intelligence Analytics**: View key local statistics like official website ratio (% with web presence), average business rating, and category density breakdown.
- 🎯 **Advanced Category & Status Filtering**: Filter leads by industry (*IT & Tech, Healthcare, Finance, Restaurants, Retail, Manufacturing*), website presence, star ratings, or bookmarks.
- 📥 **1-Click Multi-Format Export**: Export lead datasets directly into formatted **Excel (.xlsx)** or **CSV** for CRM import (Hubspot, Salesforce, outreach tools).
- 🔑 **Dual Data Engine**: Supports zero-config instant search out of the box with optional custom **Google Maps Places API** key integration.

---

## 🛠️ Tech Stack

- **Frontend Core**: React 19, Vite, JavaScript (ES Module)
- **Styling**: TailwindCSS v4 with custom Obsidian Glassmorphism Design System
- **Mapping Engine**: Leaflet.js, React-Leaflet, CartoDB Dark Matter tiles
- **Data Exporting**: SheetJS (XLSX)
- **Iconography**: Lucide React Icons

---

## 🚀 Quick Start

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) installed on your machine.

### 2. Clone the Repository
```bash
git clone https://github.com/nrusingha04/pinLocal.git
cd pinLocal
```

### 3. Environment Setup (Optional)
Copy `.env.example` to `.env` if you wish to use a custom Google Maps Places API key:
```bash
cp .env.example .env
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 6. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
pinlocal/
├── src/
│   ├── components/
│   │   ├── ApiKeyModal.jsx     # Google Maps API Key Config Modal
│   │   ├── AreaOverview.jsx    # Area Statistics & Insight Cards
│   │   ├── CategoryFilter.jsx  # Category & Filter Controls
│   │   ├── CompanyCard.jsx     # Glassmorphism Lead Card
│   │   ├── CompanyModal.jsx    # Lead Details & AI Outreach Pitch Generator
│   │   ├── ExportModal.jsx     # Excel & CSV Export Generator
│   │   ├── Header.jsx          # Top Navigation & Status Bar
│   │   ├── MapView.jsx         # CartoDB Dark Matter Interactive Map
│   │   └── PincodeSearch.jsx   # Hero Search Input & Quick Pincode Chips
│   ├── services/
│   │   └── mapService.js       # Geographic & Business Data Fetcher Engine
│   ├── App.jsx                 # Main Application Layout & State Management
│   ├── main.jsx                # Application Entry Point
│   └── index.css               # Design System, Glassmorphism & Cyber Glow Tokens
├── .env.example                # Environment Variable Template
├── .gitignore                  # Git Ignore Rules (.env protected)
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
