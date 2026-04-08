# Interactive Wall Calendar Component

A polished, responsive **Interactive Wall Calendar** built using **React + Vite + TailwindCSS**, inspired by a physical wall calendar aesthetic and enhanced with modern UI interactions.

This project demonstrates frontend engineering skills including component architecture, state management, responsive design, animation, dynamic theming, and UX-focused interaction design.

---

# ✨ Features

## Core Requirements (Implemented)

✔ Wall calendar inspired layout with hero banner  
✔ Date range selection (start → end)  
✔ Visual highlight for selected range  
✔ Notes panel linked to selected date range  
✔ Fully responsive (desktop + mobile)  
✔ Client-side persistence using localStorage  

---

## Enhanced UX Features (Added Beyond Requirements)

✔ Seasonal hero images based on month  
✔ Festival-aware banner switching (e.g., Independence Day, Diwali)  
✔ Festival markers inside calendar grid  
✔ Auto-highlight today's date  
✔ Accent color extraction from banner image  
✔ Auto dark/light theme switching based on image palette  
✔ Click-twice deselect logic for date range  
✔ Keyboard `ESC` clears selection  
✔ Smooth animated month transitions  
✔ Glassmorphism-style floating calendar layout  

---

# 🧠 Design Decisions

### 1. Component-Based Architecture

The calendar is divided into reusable components:

This improves readability, scalability, and maintainability.

---

### 2. Custom Hooks for Logic Separation

Business logic was extracted into reusable hooks:

Benefits:

- Keeps UI components clean
- Enables reuse
- Improves testing and readability

---

### 3. Dynamic Theme Extraction

Hero banner colors are analyzed using:

Accent colors automatically adapt to match the image palette, improving visual consistency.

---

### 4. Festival-Aware Smart Banner

When clicking certain festival dates:

Example:

Hero image updates dynamically for a richer UX experience.

---

### 5. Persistent State

Selection state is stored using:

This allows:

- selection recovery after refresh
- notes persistence
- last viewed month memory

No backend required (as specified in challenge scope).

---

### 6. Modern UI Strategy

Design choices inspired by:

- Apple Calendar
- Notion
- Linear
- Google Calendar

Techniques used:

- gradient canvas background
- floating card layout
- soft shadows
- glass blur overlays
- smooth transitions
- accent color theming

---

# 🛠 Tech Stack

---

# 🚀 Running the Project Locally

## 1. Clone repository

## 2. Navigate into project folder

## 3. Install dependencies

## 4. Start development server

---

# 📱 Responsive Support

Layout adapts across:

✔ Desktop  
✔ Tablet  
✔ Mobile  

Calendar grid remains fully interactive on touch screens.

---

