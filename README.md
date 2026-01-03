# 🚀 Job Search Aggregator Dashboard

A production-ready job aggregation platform built with **React + Vite + Tailwind CSS** that fetches and displays jobs from multiple public APIs with advanced filtering, smooth UX, and Vercel-compatible deployment.

---

## ✨ Features

- 🔗 Aggregates jobs from **Adzuna, Remotive, Arbeitnow**
- 🎯 Filter by role, location, and experience
- 💾 Save jobs using browser localStorage
- ⚡ Skeleton loaders with flicker prevention
- 🎬 Smooth animations using Framer Motion
- 🧠 Fault-tolerant API handling (Promise.allSettled)
- 📄 Pagination for large datasets
- ☁️ Serverless API proxy for CORS-safe deployment
- 🚀 Deployed on Vercel

---

## 🛠 Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **State Management:** React Hooks
- **Storage:** localStorage
- **Deployment:** Vercel Serverless Functions

---

## 🧠 Architecture Highlights

- Normalized data structure across multiple APIs
- Parallel API fetching with graceful degradation
- Client-side memoized filtering for performance
- Environment-variable based secure API access
- Production parity between local preview and deployment

---

## 📦 Setup & Run Locally

```bash
git clone https://github.com/akashanand57/job-aggregator
cd job-aggregator
npm install
npm run dev
