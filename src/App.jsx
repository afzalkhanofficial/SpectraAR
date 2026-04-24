/**
 * @file App.jsx
 * @description Master layout and state provider for the SPECTRA AR virtual try-on application.
 * Manages the UI grid, mock catalogs, and active states interfacing with the AR engine.
 */

import { useState } from 'react';
import SpectraAR from './components/SpectraAR';
import './App.css';

/**
 * Prototyping dataset representing backend product entities.
 * These contain local references to geometry files (GLB formats) mapped to standard UI properties.
 * 
 * @constant {Array<Object>} MOCK_MODELS
 */
const MOCK_MODELS = [
  { id: 0, name: 'Original Frame', brand: 'Generic', type: 'Basic', price: '$20', url: '/models/glasses0.glb', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400' },
  { id: 1, name: 'Classic Aviator', brand: 'Ray-Ban', type: 'Sun', price: '$150', url: '/models/glasses1.glb', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'Retro Square', brand: 'Lenskart', type: 'Computer', price: '$40', url: '/models/glasses2.glb', image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Round Metal', brand: 'Oakley', type: 'Reading', price: '$80', url: '/models/glasses3.glb', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Cat Eye Focus', brand: 'Prada', type: 'Style', price: '$220', url: '/models/glasses4.glb', image: 'https://images.unsplash.com/photo-1524255684952-d7185b509571?auto=format&fit=crop&q=80&w=400' },
];

/**
 * Main Application Component.
 * Orchestrates the AR view matrix and the interactive asset selection sidebar.
 *
 * @returns {JSX.Element}
 */
function App() {
  const [selectedModel, setSelectedModel] = useState(MOCK_MODELS[0].url);
  const [activeId, setActiveId] = useState(MOCK_MODELS[0].id);

  return (
    <div className="layout-container">
      <div className="camera-section">
        <SpectraAR modelUrl={selectedModel} />

        <div className="camera-overlay">
          <div className="status-badge">
            <span className="live-dot"></span> LIVE AR
          </div>
          <h1 className="brand-logo">SPECTRA<span className="pro">AR</span></h1>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-header">
          <h2>Virtual Try-On</h2>
          <p>Select a frame to instantly try it on.</p>
        </div>

        <div className="model-grid">
          {MOCK_MODELS.map((model) => (
            <div
              key={model.id}
              className={`model-card ${activeId === model.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedModel(model.url);
                setActiveId(model.id);
              }}
            >
              <div className="model-image-container">
                <img src={model.image} alt={model.name} />
                <div className="type-badge">{model.type}</div>
              </div>
              <div className="model-info">
                <h3>{model.name}</h3>
                <p className="brand">{model.brand}</p>
                <div className="price-row">
                  <span className="price">{model.price}</span>
                  {activeId === model.id ? <span className="trying-label">Trying on</span> : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App;
