# 🏠 99 Bricks - Interactive 3D Property Showcase

A modern, high-end landing page for a real estate property business featuring a minimalist **3D interactive architectural showcase**, lead capture forms, dynamic inquiry routing, and a clean, solid, bright visual layout. Designed with Indian property buyers and real estate investors in mind.

[![React](https://img.shields.org/badge/React-18.3-61DAFB?logo=react&logoColor=black&style=flat-square)](#)
[![Three.js](https://img.shields.org/badge/Three.js-r165-black?logo=three.js&style=flat-square)](#)
[![React Three Fiber](https://img.shields.org/badge/%40react--three%2Ffiber-8.13-blue?style=flat-square)](#)
[![Vite](https://img.shields.org/badge/Vite-5.3-646CFF?logo=vite&style=flat-square)](#)
[![Vercel Deployment](https://img.shields.org/badge/Vercel-Production-000000?logo=vercel&style=flat-square)](https://property-3d-site.vercel.app)

---

## 🔗 Live Demo

Experience the live application here:
👉 **[https://property-3d-site.vercel.app](https://property-3d-site.vercel.app)**

---

## 🌟 Key Features

*   **⚪ Monochromatic 3D Mockup:** The 3D model uses a sleek, solid white and soft-grey architectural style (terrace garden, wood-textured cozy balcony, luxury penthouse suite, and living room panels) that delivers a premium visual mockup experience.
*   **🔄 24/7 Continuous Auto-Rotation:** The 3D camera auto-orbits around the building continuously to present the property from all angles. A floating glassmorphic toggle control (`⏸ Pause Rotation` / `▶ Auto Rotate`) allows users to control the rotation state.
*   **🎯 Smooth Camera Fly-To Lerping:** Clicking on any module or hotspot smoothly interpolates (`lerp`) the OrbitControls focus target, panning and zooming the camera directly to focus on that highlight.
*   **💥 Pulsing Hotspots:** Interactive hotspots pulsate dynamically in size using a sine-wave animation. The selected hotspot turns gold while inactive ones glow coral red.
*   **📱 Horizontal Selector Tabs Overlay:** A bottom-overlay button deck lets users navigate seamlessly between features (Living Room, Kitchen, Balcony, Penthouse, and Rooftop Garden) directly within the viewport.
*   **💬 Dynamic WhatsApp Inquiry Routing:** Constructs an inquiry link pointing directly to `+91 95113 38109` containing an AI-formatted message outlining the selected component (e.g. *Luxury Penthouse*) and its estimated price (e.g. *₹2.5 Cr onwards*) so buyers can contact you instantly.
*   **🎨 Solid Bright Aesthetic Style:** Solid, clean off-white background paired with a solid vibrant royal indigo header, flat cards with thin borders, and solid accent colors.

---

## 🛠️ Tech Stack

*   **Core:** [React 18](https://react.dev/) & [Vite](https://vitejs.dev/) (Module Bundler)
*   **3D Rendering:** [Three.js](https://threejs.org/) & [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/) (React renderer for Three.js)
*   **Controls:** extended threeJS `OrbitControls` for panning/rotating
*   **Styling:** Custom Vanilla CSS for simple, clean, solid layouts
*   **Deployment:** [Vercel](https://vercel.com/) (Production) & [Netlify](https://netlify.com/)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** installed. If npm is unavailable in your shell, you can export local node binaries by adding this to your shell config:
```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

### Installation & Local Development

1.  Clone the repository:
    ```bash
    git clone <your-repository-url>
    cd property-3d-site
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the local development server:
    ```bash
    npm run dev
    ```
4.  Open the local URL printed by Vite in your browser (usually `http://localhost:5173`).

---

## 📦 Deployment

### Vercel CLI
Deploy directly using:
```bash
npx vercel --prod
```

### Netlify CLI
Deploy using:
```bash
npx netlify deploy --prod --dir=dist
```

---

## 📂 Architecture Overview

*   [`src/App.jsx`](file:///Users/manankrishansharma/Desktop/3D%20Module%20website/src/App.jsx): Holds the main application state, hotspots data, layout grid, horizontal tab overlays, and WhatsApp inquiry link builder.
*   [`src/ThreeScene.jsx`](file:///Users/manankrishansharma/Desktop/3D%20Module%20website/src/ThreeScene.jsx): Sets up the R3F Canvas, lighting, custom OrbitControls target interpolation loop, and builds the monochromatic 3D building geometry.
*   [`src/styles.css`](file:///Users/manankrishansharma/Desktop/3D%20Module%20website/src/styles.css): Complete custom styling system defining variables, solid colors, clean input forms, and overlay buttons.
