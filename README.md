# SWARALAYA — Interactive Presentation

A standalone React + Vite presentation deck for the **SWARALAYA: Indian Music Trend and Mood Analysis** Data Science project.

## Tech Stack
- **React + Vite** (JavaScript)
- **GSAP** — cinematic animations
- **Three.js** — selected 3D elements
- **D3.js** — interactive data visualizations
- **Framer Motion** — UI & slide transitions
- **CSS** — custom visual design

## Structure
```text
presentation/
├── public/
│   ├── images/
│   ├── icons/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── SlideLayout.jsx
│   │   └── AnimatedBackground.jsx
│   ├── slides/
│   │   └── Slide01.jsx … Slide16.jsx
│   ├── animations/
│   ├── charts/
│   ├── data/
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Running Locally
```bash
cd presentation
npm install
npm run dev
```

Use **Left / Right arrow keys** (or the on-screen navigation buttons) to move between slides.
