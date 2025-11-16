# 🎯 GitHub Users Viewer

> A modern React + TypeScript app to explore GitHub users with smooth animations and clean UI.

---

## 🧩 About the Project

This project is a simple yet elegant web application built with **React + TypeScript**.  
It fetches data from the **GitHub API** and displays users in a clean table interface.  
The main goal was to practice **TanStack Router (v1)** for routing and **Shadcn/UI + TailwindCSS** for modern UI design.

---

## 🚀 Main Features

✨ Dynamic Users Table — Displays GitHub users with avatars and profile links.  
🔎 Instant Search — Filter users by username instantly.  
👤 User Details Page — Shows extra info like bio, followers, repos, and GitHub link.  
🔐 Auth System — Simple mock login & logout with redirect protection.  
⚠️ Error & 404 Pages — Custom boundaries for failed requests or invalid routes.  
🌗 Dark Mode Ready — Fully responsive and theme-friendly design.  
🎞️ Smooth Animations — Built with Framer Motion for fluid transitions.

---

## ⚙️ Tech Stack

| Technology            | Purpose                      |
| --------------------- | ---------------------------- |
| ⚛️ React + TypeScript | Core framework               |
| 🧭 TanStack Router    | Routing + Loaders            |
| 🎨 TailwindCSS        | Styling                      |
| 🧱 Shadcn/UI          | Elegant pre-built components |
| 🎬 Framer Motion      | Animations                   |
| 💡 Lucide Icons       | Icons                        |
| ⚡ Vite               | Build tool & dev server      |

---

## 📁 Project Structure

```
src/
│
├── app/
│   └── router.tsx                 # All route definitions
│
├── components/
│   ├── layout.tsx                 # Navbar + footer layout
│   ├── search-bar.tsx             # Search component for filtering users
│   ├── user-card.tsx              # Reusable user info card
│   └── ui/                        # Shadcn UI components (button, card, input...)
│
├── errors/
│   ├── error-boundary.tsx         # Handles app-level errors
│   └── not-found.tsx              # 404 Not Found page
│
├── lib/
│   ├── api.ts                     # GitHub API integration
│   └── auth.ts                    # Simple mock authentication
│
├── loaders/
│   ├── users.loader.ts            # Fetch all GitHub users
│   └── user-details.loader.ts     # Fetch details of a single user
│
├── pages/
│   ├── home.tsx                   # Landing page
│   ├── login.tsx                  # Login page
│   ├── users.tsx                  # Users list page
│   └── user-details.tsx           # User details page
│
├── App.tsx                        # Root component
├── main.tsx                       # App entry point
└── index.css                      # Global styles
```

---

## 🧩 How to Run Locally

```bash
# 1️⃣ Install dependencies
npm install

# 2️⃣ Start the development server
npm run dev
```

Then open 👉 [http://localhost:5173](http://localhost:5173)

---

## 🌐 API Endpoints

| Endpoint                                      | Description                |
| --------------------------------------------- | -------------------------- |
| `GET https://api.github.com/users`            | Fetch list of GitHub users |
| `GET https://api.github.com/users/{username}` | Fetch details of one user  |

---

## 🎓 Project Goal

The main objective was to:

- Learn **TanStack Router** loaders, params & guards
- Practice **API integration** and error handling
- Build a clean, responsive UI with **Shadcn + Tailwind**
- Add smooth animations & good UX
