<div align="center">

# 🕶️ SPECTRA AR

**The Next-Generation Virtual Try-On Experience** 
A blazingly fast, privacy-first, client-side Augmented Reality platform built to map 3D eyewear seamlessly onto human facial landmarks in perfectly tracked real-time.

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-0.150-black?style=for-the-badge&logo=three.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## ✨ Features

- **Real-Time AR Face Tracking:** Utilitzes **MindAR** and Google's **MediaPipe Mesh** to map 468 precise facial landmarks at 60 FPS directly within the browser ecosystem.
- **Glassmorphic UI Engine:** Stunning, fully responsive UI aesthetics using custom backdrop blurs, fluid micro-interactions, dark mode rendering, and elegant typography (*Outfit Google Font*).
- **Dynamic Asset Hot-Swapping:** Switch out complex 3D WebGL geometries instantly from the storefront catalog without re-calibrating the webcam feed or dropping frames.
- **Occlusion Masking:** Intelligent transparent face-masks sit beneath the 3D assets to accurately simulate "depth." This prevents glasses from artificially clipping through the cheek bones and nose!
- **Zero-Backend Architecture:** Processing occurs entirely on the client’s GPU via WebGL and WebAssembly. No sensitive camera feeds are transmitted across network requests, maintaining 100% user privacy.

## 🧰 Tech Stack
- **Frontend Core:** React 19, Vite
- **3D Graphics Engine:** Three.js (`^0.150.1`), GLTFLoader
- **Augmented Reality Wrapper:** MindAR (`mindar-face-three`)
- **Styling Pipeline:** Vanilla CSS (Zero Bloat, highly curated semantic design schemas)

## 📂 Project Structure

```text
SPECTRA-AR/
├── public/                 
│   └── models/               # Place all your .glb 3D files here!
├── src/                    
│   ├── components/           
│   │   └── SpectraAR.jsx     # Master WebGL and AR Mapping Component 
│   ├── App.css               # Global UX theme and aesthetics mapping
│   ├── App.jsx               # UI Layout, Mock Storefront Catalog State
│   └── main.jsx              # DOM entry point
├── package.json              # Optimized dependency map
└── index.html              
```

## 🚀 Getting Started

### 1. Installation

Ensure you have Node.js installed, then clone the repository and install the dependencies:

```bash
git clone https://github.com/yourusername/spectra-ar.git
cd spectra-ar
npm install
```

### 2. Boot up the Vite Engine

```bash
npm run dev
```

Visit the output local URL (e.g. `http://localhost:5173`) using any modern web browser. **Note:** Your browser must be allowed to access your computer camera!

## 👓 Adding New 3D Models

It's incredibly easy to build out your storefront:

1. Download or export a pair of glasses in the **`.glb`** geometry format.
2. Drag and drop the file directly into the `public/models/` directory.
3. Open `src/App.jsx` and expand the `MOCK_MODELS` array with your new product!

Example:
```javascript
{ 
  id: 5, 
  name: 'Cyberpunk Shield', 
  brand: 'FutureTech', 
  type: 'Sport', 
  price: '$300', 
  url: '/models/cyberpunk.glb', // Your new model path
  image: 'https://thumbnail-url.com/image.jpg' 
}
```

## ⚡ Performance Calibrations

If your newly added models seem slightly off-center on the face, adjust the manual calibration matrices inside `SpectraAR.jsx`:
```javascript
const calibratedScaleMult = 0.75; // Master model scale
const calibratedOffsetY = -0.06;  // Vertical face shift
const calibratedOffsetZ = 0.19;   // Z-Axis depth shift 
```

## 📜 License

This application is built for educational and portfolio purposes. Feel free to clone, edit, or utilize this pipeline structure for your own AR experiences!
