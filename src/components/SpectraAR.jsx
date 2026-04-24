/**
 * @file SpectraAR.jsx
 * @description Core Augmented Reality component. Handles real-time face tracking via MindAR and renders 3D objects over facial landmarks using Three.js.
 * @module components/SpectraAR
 */

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { MindARThree } from 'mind-ar/dist/mindar-face-three.prod.js';

/**
 * SpectraAR component configures the AR environment, connects to the webcam,
 * and anchors the selected 3D item to the user's facial mesh.
 *
 * @param {Object} props - The component properties.
 * @param {string} props.modelUrl - The relative URL path pointing to the active .glb 3D model.
 * @returns {JSX.Element} A React component visualizing the 3D augmented view.
 */

const MODEL_CONFIGS = {
  '/models/glasses0.glb': {
    scale: 0.75,
    posX: 0.00,
    posY: -0.03,
    posZ: 0.20,
    rotX: 0.11,
    rotY: 0.00,
    rotZ: 0.00
  },
  '/models/glasses1.glb': {
    scale: 0.72,
    posX: 0.00,
    posY: -0.02,
    posZ: 0.25,
    rotX: 0.07,
    rotY: 0.00,
    rotZ: 0.00
  },
  '/models/glasses2.glb': {
    scale: 0.76,
    posX: 0.00,
    posY: -0.02,
    posZ: 0.31,
    rotX: 0.00,
    rotY: -1.55,
    rotZ: -0.07
  },
  '/models/glasses3.glb': {
    scale: 0.73,
    posX: 0.00,
    posY: -0.05,
    posZ: 0.26,
    rotX: 0.04,
    rotY: 0.00,
    rotZ: 0.00
  },
  '/models/glasses4.glb': {
    scale: 0.82,
    posX: 0.00,
    posY: -0.05,
    posZ: 0.25,
    rotX: 0.00,
    rotY: 0.00,
    rotZ: 0.00
  }
};

const SpectraAR = ({ modelUrl }) => {
  const containerRef = useRef(null);
  const [isStarted, setIsStarted] = useState(false);
  const mindarThreeRef = useRef(null);
  const anchorGroupRef = useRef(null);


  /**
   * Initializes the MindAR instance, sets up camera, lights, meshes, and the initial face anchor.
   * Runs strictly once completely on component mount.
   */
  useEffect(() => {
    let mindarThree = null;

    const startAR = async () => {
      if (!containerRef.current) return;

      // Initialize Face Tracking wrapper
      mindarThree = new MindARThree({
        container: containerRef.current,
      });

      const { renderer, scene, camera } = mindarThree;

      // Enhance WebGL rendering quality for realistic PBR materials
      renderer.outputEncoding = THREE.sRGBEncoding; // For three <= 0.150
      renderer.outputColorSpace = THREE.SRGBColorSpace; // For newer three.js
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;

      // Inject Ambient, Hemisphere, and Directional lighting for realistic model shading
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
      scene.add(ambientLight);
      
      // Hemisphere light mimics sky/ground reflection (great for metal/glass PBR)
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.8);
      hemiLight.position.set(0, 10, 0);
      scene.add(hemiLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
      directionalLight.position.set(0.5, 1, 1);
      directionalLight.castShadow = true;
      scene.add(directionalLight);

      // --- FACE OCCLUSION SETUP ---
      // This creates an invisible 3D mask representing the human face. It prevents glasses 
      // arms from rendering "through" the user's visible cheeks.
      const occluder = mindarThree.addFaceMesh();
      occluder.material.colorWrite = false;
      occluder.material.depthWrite = true;

      // Polygon Offset ensures the occluder geometry doesn't clip with the 3D model geometry.
      occluder.material.polygonOffset = true;
      occluder.material.polygonOffsetFactor = 5.0;
      occluder.material.polygonOffsetUnits = 5.0;

      scene.add(occluder);

      // Anchor `168` coordinates precisely map to the bridge of the human nose.
      const anchor = mindarThree.addAnchor(168);
      
      // Store references for dynamic state reloading later without pausing AR
      anchorGroupRef.current = anchor.group;
      mindarThreeRef.current = mindarThree;

      // Boot camera feed and begin tracking loop
      await mindarThree.start();

      renderer.setAnimationLoop(() => {
        renderer.render(scene, camera);
      });

      setIsStarted(true);
    };

    startAR();

    return () => {
      // Cleanup WebGL and loop processes upon unmounting the application.
      if (mindarThree) {
        mindarThree.stop();
        mindarThree.renderer.setAnimationLoop(null);
      }
    };
  }, []);

  /**
   * Evaluates anytime the overarching layout updates `modelUrl`.
   * Hot-swaps the active 3D model geometry rendered on the user's face without restarting tracking.
   */
  useEffect(() => {
    if (!isStarted || !anchorGroupRef.current || !modelUrl) return;

    const anchorGroup = anchorGroupRef.current;

    // Purge existing 3D geometries from the face anchor before loading new asset
    while(anchorGroup.children.length > 0) {
      anchorGroup.remove(anchorGroup.children[0]);
    }

    const loader = new GLTFLoader();
    
    loader.load(
      modelUrl,
      (gltf) => {
        const glasses = gltf.scene;

        // Bounding calculation: perfectly centers the raw geometry regardless of native file origins.
        const box = new THREE.Box3().setFromObject(glasses);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        glasses.position.set(-center.x, -center.y, -center.z);

        const pivotContainer = new THREE.Group();
        pivotContainer.add(glasses);

        // Geometric responsive scaling variables for web viewports.
        const TARGET_FACE_WIDTH = 1.4;
        const autoScaleFn = TARGET_FACE_WIDTH / size.x;
        const depthOffset = (size.z / 2) * autoScaleFn;

        const config = MODEL_CONFIGS[modelUrl] || {
          scale: 0.75,
          posX: 0.00,
          posY: -0.06,
          posZ: 0.19,
          rotX: 0.00,
          rotY: 0.00,
          rotZ: 0.00
        };

        // Apply initial defaults
        pivotContainer.scale.set(
          autoScaleFn * config.scale,
          autoScaleFn * config.scale,
          autoScaleFn * config.scale
        );
        pivotContainer.position.set(config.posX, config.posY, -depthOffset + config.posZ);
        pivotContainer.rotation.set(config.rotX, config.rotY, config.rotZ);

        anchorGroup.add(pivotContainer);
      },
      undefined,
      (error) => {
        console.error('Critical Error loading GLB asset:', error);
      }
    );
  }, [modelUrl, isStarted]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {!isStarted && <div style={styles.loading}>Loading AR Camera...</div>}
      <div ref={containerRef} style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative', background: 'transparent' }}></div>
    </div>
  );
};

const styles = {
  loading: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 10,
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#fff',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
  }
};

export default SpectraAR;
