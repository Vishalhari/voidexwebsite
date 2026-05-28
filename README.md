# VoidEx — Corporate Website

A premium, responsive, and performance-optimized React corporate website built for **VoidEx** (formerly Glance Technologies). This application showcases the company's technical expertise in custom web applications, eCommerce systems, WordPress platforms, and website development.

Designed with modern aesthetics in mind, it utilizes CSS custom properties for a seamless Dark/Light mode theme system, premium glassmorphism, gold-embossed logo detailing, and scroll-driven entry animations.

---

## 🚀 Tech Stack & Design System

- **Framework:** React 19 (Vite-powered SPA)
- **Styling:** Vanilla CSS with custom property systems (no Tailwind/Bootstrap overhead)
- **Icons:** [Lucide React](https://lucide.dev/) + custom high-performance SVG components (for brand networks)
- **Routing:** Hash-based single page application (SPA) router (`#/`, `#/about`, etc.)
- **Animations:** CSS entry keys and transform actions paired with an intersection observer fallback for older platforms

---

## ✨ Features

- **Dynamic Theme Engine:** Instantly toggles between high-contrast dark space colors and clean, professional light schemes.
- **Custom Branding:** Employs cropped gold-texture mockups (`logo_emblem.png`, `logo_full.png`, `logo_text.png`) optimized with alpha transparency.
- **Interactive Project Inquiry Form:** Fully validated contact pipeline featuring service selection and an anti-spam math challenge.
- **Scroll-Driven Micro-Animations:** Clean parallax entry transitions, pulsating glow anchors, and rotating background grids.
- **Modular Architecture:** Fully decoupled page modules making it easy to add/modify business services or portfolios.
- **Floating WhatsApp Widget:** Direct click-to-chat client routing helper for fast lead generation.

---

## 📂 Directory Structure

```text
├── public/
│   ├── favicon.svg             # Page icon
│   ├── icons.svg               # Vector assets
│   ├── logo_emblem.png         # Cropped circular gold brand emblem
│   ├── logo_text.png           # Isolated "VOIDEX" typographic lockup
│   ├── logo_full.png           # Complete brand signature (emblem + text)
│   └── logo.png                # Original master graphic
├── src/
│   ├── assets/                 # Local media files
│   ├── components/
│   │   ├── Header.jsx          # Dynamic glassmorphic navbar with mobile drawer
│   │   ├── Footer.jsx          # Site footer containing custom brand links
│   │   └── Icons.jsx           # Decoupled custom SVG branding components
│   ├── pages/
│   │   ├── Home.jsx            # Hero graphic, metrics overview, highlights, and CTA
│   │   ├── About.jsx           # Core values, team, and company history
│   │   ├── Services.jsx        # Deep dive into custom, WordPress, and eCommerce solutions
│   │   ├── Portfolio.jsx       # Case studies, project filter toggles, and tech tag badges
│   │   ├── Technologies.jsx    # Complete stack overview (frontend, backend, CMS, databases)
│   │   ├── Contact.jsx         # Project Inquiry Form with local validations & antispam
│   │   └── Legal.jsx           # Privacy Policy & Terms of Service template
│   ├── App.jsx                 # App routing engine, state controls, & SEO head metadata
│   ├── App.css                 # Route-specific structure resets
│   ├── index.css               # Design tokens, layout grids, variables, typography, and theme styling
│   └── main.jsx                # SPA entry point
├── package.json
└── vite.config.js
```

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have **Node.js (v18+)** and **npm** installed on your system.

### Installation

1. Clone or navigate to the repository directory:
   ```bash
   cd glancetech
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the local development server:
```bash
npm run dev
```
The application will launch locally at `http://localhost:5173`.

### Production Build

To compile a production-ready build (minified HTML, compressed CSS, code-split JavaScript chunks):
```bash
npm run build
```
The compiled output is saved to the `/dist` directory.

### Production Preview

To test the compiled production build locally before deploying:
```bash
npm run preview
```
