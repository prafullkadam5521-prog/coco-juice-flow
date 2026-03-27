# 🥥 COCO Fresh Juice Drinks

A premium e-commerce website for COCO natural fruit juice drinks — built with React, TypeScript, Vite, and Tailwind CSS.

![COCO Juice](public/placeholder.svg)

## ✨ Features

- **Product Catalog** — Browse natural juice flavors (Mango, Watermelon, Pineapple, etc.)
- **Shopping Cart** — Add/remove items with real-time updates
- **Order Management** — Track your orders
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Smooth Animations** — Powered by Framer Motion

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, TypeScript, Vite        |
| Styling   | Tailwind CSS, shadcn/ui           |
| Animation | Framer Motion                     |
| State     | React Query, React Hook Form      |
| Backend   | n8n (workflow automation) — *TBD* |
| Database  | Supabase — *TBD*                  |
| Payments  | Razorpay — *TBD*                  |

## 🚀 Quick Setup

### Option 1: Setup Script (Recommended)
```bash
# Double-click setup.bat or run:
.\setup.bat
```

### Option 2: Manual Setup
```bash
# Install dependencies
npm install

# Copy environment variables
copy .env.example .env
# Edit .env with your actual keys

# Start dev server
npm run dev
```

The app will be available at **http://localhost:8080/**

## 📜 Available Scripts

| Script          | Command             | Description                  |
|-----------------|---------------------|------------------------------|
| Dev server      | `npm run dev`       | Start local development      |
| Build           | `npm run build`     | Production build             |
| Preview         | `npm run preview`   | Preview production build     |
| Test            | `npm run test`      | Run tests                    |
| Test (watch)    | `npm run test:watch`| Run tests in watch mode      |
| Lint            | `npm run lint`      | Run ESLint                   |

## 📁 Project Structure

```
coco-juice-flow/
├── public/              # Static assets (images, icons)
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route pages
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities
│   └── App.tsx          # Root component
├── setup.bat            # One-click setup script
├── .env.example         # Environment variable template
└── package.json
```

## 🔜 Roadmap

- [ ] **Supabase** — Database for products, users, orders
- [ ] **n8n** — Backend workflow automation (order processing, notifications)
- [ ] **Razorpay** — Payment gateway integration
- [ ] Admin dashboard
- [ ] User authentication
