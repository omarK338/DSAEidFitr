# 🍪 Eid Algorithm Visualizer

> كل عام وأنتم بخير — بلغة المبرمجين

An interactive, browser-based visualizer for classic Data Structures & Algorithms, themed around Eid Al-Fitr. Built as a gift to the CS community for the occasion.

**[▶ Live Demo](https://omark338.github.io/DSAEidFitr/)**

---

## What's Inside

| Structure | Theme | Operations |
|---|---|---|
| 📦 **Stack** | علبة الكحك | Push / Pop / Peek |
| 🚶 **Queue** | طابور العيد | Enqueue / Dequeue |
| 🔀 **Sorting** | ترتيب الكحك | Bubble / Selection / Insertion |

Each algorithm is animated step-by-step so you can follow exactly what's happening.

---

## Tech Stack

- **HTML5** — structure only, no frameworks
- **CSS3** — custom properties, keyframe animations, no libraries
- **Vanilla JS** — module pattern, zero dependencies

---

## Project Structure

```
DSAEidFitr/
│
├── index.html          ← Page structure
│
├── css/
│   └── style.css       ← All styling & animations
│
├── js/
│   ├── Stars.js        ← Animated star background (Canvas)
│   ├── Stack.js        ← Stack logic & rendering
│   ├── Queue.js        ← Queue logic & rendering
│   ├── Sort.js         ← Bubble / Selection / Insertion sort
│   └── App.js          ← Main controller & tab switching
│
└── README.md
```

---

## Run Locally

No build tools. No install. Just open:

```bash
git clone https://github.com/omar/DSAEidFitr.git
cd DSAEidFitr
# Open index.html in any browser
```

---

## Deploy to GitHub Pages

1. Push repo to GitHub
2. Go to **Settings → Pages**
3. Source: **Deploy from branch** → `main` → `/ (root)`
4. Your app will be live at `https://<username>.github.io/DSAEidFitr`

---

## Coding Style

This project follows a consistent personal style:

- **PascalCase** for everything — classes, functions, variables, booleans
- **Allman braces** — opening brace always on new line
- **Module pattern** — each JS file is a self-contained IIFE exposing a public API
- **Separation of concerns** — HTML for structure, CSS for style, JS for logic
- **Explicit over compact** — readable step-by-step code, no clever one-liners

---

## Author

**Omar**: CS Student & Indie Developer, Egypt 🇪🇬

عيد مبارك 🌙🍪
