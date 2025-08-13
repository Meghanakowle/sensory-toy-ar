// import * as THREE from './three/build/three.module.js';
// import { GLTFLoader } from './three/examples/jsm/loaders/GLTFLoader.js';
// import { OrbitControls } from './three/examples/jsm/controls/OrbitControls.js';

// const toyInfo = {
//   "fidget_spinner": {
//     name: "Fidget Spinner",
//     usage: "Used for stress relief and focus improvement.",
//     facts: "Helps kids with ADHD and autism stay focused."
//   },
//   "slime": {
//     name: "Slime",
//     usage: "Used for tactile sensory stimulation.",
//     facts: "Great for calming anxiety in children."
//   },
//   "textured_ball": {
//     name: "Textured Ball",
//     usage: "Improves tactile response and hand coordination.",
//     facts: "Often used in occupational therapy."
//   }
// };

// const classNames = ["textured_ball", "slime", "fidget_spinner"];
// const modelPaths = {
//   "fidget_spinner": "models/Ffidget_spinner.glb",
//   "slime": "models/slime.glb",
//   "textured_ball": "models/textured_ball.glb"
// };

// let model;
// let video = document.getElementById('webcam');
// let infoBox = document.getElementById('infoBox');
// const canvas = document.createElement('canvas');
// const ctx = canvas.getContext('2d');
// canvas.width = 400;
// canvas.height = 400;

// // 3D viewer variables
// let scene, camera, renderer, controls, currentModel;
// const viewer3d = document.getElementById('viewer3d');
// const loader = new GLTFLoader();

// function init3DViewer() {
//   if (renderer) return; // Already initialized
//   scene = new THREE.Scene();
//   camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
//   camera.position.set(0, 0, 3);

//   renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//   renderer.setSize(400, 400);

//   viewer3d.appendChild(renderer.domElement);

//   controls = new OrbitControls(camera, renderer.domElement);
//   controls.enableDamping = true;
//   controls.dampingFactor = 0.1;
//   controls.enablePan = false;

//   const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
//   scene.add(light);

//   animate();
// }

// function animate() {
//   requestAnimationFrame(animate);
//   controls.update();
//   renderer.render(scene, camera);
// }

// function show3DModel(classId) {
//   init3DViewer();
//   viewer3d.style.display = 'block';

//   // Remove previous model
//   if (currentModel) {
//     scene.remove(currentModel);
//     currentModel.traverse(child => {
//       if (child.isMesh) {
//         child.geometry.dispose();
//         if (child.material.map) child.material.map.dispose();
//         child.material.dispose();
//       }
//     });
//     currentModel = null;
//   }

//   loader.load(modelPaths[classId], function(gltf) {
//     currentModel = gltf.scene;
//     // Optional: center/scale model
//     let box = new THREE.Box3().setFromObject(currentModel);
//     let size = box.getSize(new THREE.Vector3()).length();
//     let scale = 1.5 / size;
//     currentModel.scale.set(scale, scale, scale);
//     scene.add(currentModel);
//   }, undefined, function(error) {
//     console.error("Failed to load 3D model:", error);
//   });
// }

// function hide3DModel() {
//   viewer3d.style.display = 'none';
//   if (currentModel) {
//     scene.remove(currentModel);
//     currentModel = null;
//   }
// }

// async function setupWebcam() {
//   try {
//     const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 400 } });
//     video.srcObject = stream;
//     return new Promise(resolve => {
//       video.onloadedmetadata = () => {
//         video.play();
//         resolve();
//       };
//     });
//   } catch (err) {
//     console.error("Webcam error:", err);
//     alert("Please allow webcam access.");
//   }
// }

// function showInfo(classId, x, y) {
//   const info = toyInfo[classId];
//   if (!info) return;
//   infoBox.style.display = 'block';
//   infoBox.style.left = `${x}px`;
//   infoBox.style.top = `${y}px`;
//   document.getElementById('toyName').textContent = info.name;
//   document.getElementById('toyUsage').textContent = info.usage;
//   document.getElementById('toyFacts').textContent = info.facts;

//   // Show 3D Model
//   show3DModel(classId);
// }

// function hideInfo() {
//   infoBox.style.display = 'none';
//   hide3DModel();
// }

// async function predictLoop() {
//   let lastClass = null;
//   while (true) {
//     ctx.drawImage(video, 0, 0, 400, 400);
//     const cropSize = 133;
//     const gridSize = 3;

//     let bestPrediction = 0;
//     let bestClass = null;
//     let bestX = 0, bestY = 0;

//     for (let row = 0; row < gridSize; row++) {
//       for (let col = 0; col < gridSize; col++) {
//         const x = col * cropSize;
//         const y = row * cropSize;
//         const imageData = ctx.getImageData(x, y, cropSize, cropSize);
//         const img = tf.browser.fromPixels(imageData)
//           .resizeNearestNeighbor([224, 224])
//           .toFloat().div(255).expandDims(0);

//         const prediction = await model.predict(img).data();
//         const maxIdx = prediction.indexOf(Math.max(...prediction));
//         if (prediction[maxIdx] > bestPrediction) {
//           bestPrediction = prediction[maxIdx];
//           bestClass = classNames[maxIdx];
//           bestX = x;
//           bestY = y;
//         }
//         tf.dispose(img);
//       }
//     }

//     if (bestPrediction > 0.75) {
//       if (bestClass !== lastClass) {
//         showInfo(bestClass, bestX + 140, bestY + 20);
//         lastClass = bestClass;
//       }
//     } else {
//       hideInfo();
//       lastClass = null;
//     }

//     await tf.nextFrame();
//   }
// }

// async function start() {
//   await setupWebcam();

//   try {
//     model = await tf.loadLayersModel('tm_model/model.json');
//     predictLoop();
//   } catch (e) {
//     console.error("Model loading error:", e);
//     alert("Failed to load model. Check 'tm_model/model.json' exists.");
//   }
// }

// start();
// ---------------------------
// 1) Setup webcam
// ---------------------------
// const toyInfo = {
//   "fidget_spinner": {
//     name: "Fidget Spinner",
//     usage: "Used for stress relief and focus improvement.",
//     facts: "Helps kids with ADHD and autism stay focused."
//   },
//   "slime": {
//     name: "Slime",
//     usage: "Used for tactile sensory stimulation.",
//     facts: "Great for calming anxiety in children."
//   },
//   "textured_ball": {
//     name: "Textured Ball",
//     usage: "Improves tactile response and hand coordination.",
//     facts: "Often used in occupational therapy."
//   }
// };

// const classNames = ["textured_ball", "slime", "fidget_spinner"];
// let model;
// const video = document.getElementById('webcam');
// const infoBox = document.getElementById('infoBox');
// const arViewer = document.getElementById('arViewer');
// const modelEntity = document.getElementById('model');

// const canvas = document.createElement('canvas');
// const ctx = canvas.getContext('2d');
// canvas.width = 400;
// canvas.height = 400;

// async function setupWebcam() {
//   try {
//     const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 400 } });
//     video.srcObject = stream;
//     return new Promise(resolve => {
//       video.onloadedmetadata = () => {
//         video.play();
//         resolve();
//       };
//     });
//   } catch (err) {
//     console.error("Webcam error:", err);
//     alert("Please allow webcam access.");
//   }
// }

// function showInfo(classId) {
//   const info = toyInfo[classId];
//   if (!info) return;

//   infoBox.style.display = 'block';
//   document.getElementById('toyName').textContent = info.name;
//   document.getElementById('toyUsage').textContent = info.usage;
//   document.getElementById('toyFacts').textContent = info.facts;

//   // ✅ Direct file reference: models/fidget_spinner.glb, etc.
// const modelPath = `models/${classId}.glb`;
// modelEntity.setAttribute('gltf-model', modelPath);

//   arViewer.style.display = 'block';
// }

// function hideInfo() {
//   infoBox.style.display = 'none';
//   arViewer.style.display = 'none';
//   modelEntity.removeAttribute('gltf-model');
// }

// async function predictLoop() {
//   let lastClass = null;
//   while (true) {
//     ctx.drawImage(video, 0, 0, 400, 400);
//     const cropSize = 133;
//     const gridSize = 3;

//     let bestPrediction = 0;
//     let bestClass = null;

//     for (let row = 0; row < gridSize; row++) {
//       for (let col = 0; col < gridSize; col++) {
//         const x = col * cropSize;
//         const y = row * cropSize;
//         const imageData = ctx.getImageData(x, y, cropSize, cropSize);
//         const img = tf.browser.fromPixels(imageData)
//           .resizeNearestNeighbor([224, 224])
//           .toFloat().div(255).expandDims(0);

//         const prediction = await model.predict(img).data();
//         const maxIdx = prediction.indexOf(Math.max(...prediction));
//         if (prediction[maxIdx] > bestPrediction) {
//           bestPrediction = prediction[maxIdx];
//           bestClass = classNames[maxIdx];
//         }
//         tf.dispose(img);
//       }
//     }

//     if (bestPrediction > 0.75) {
//       if (bestClass !== lastClass) {
//         showInfo(bestClass);
//         lastClass = bestClass;
//       }
//     } else {
//       hideInfo();
//       lastClass = null;
//     }

//     await tf.nextFrame();
//   }
// }

// async function start() {
//   await setupWebcam();

//   try {
//     model = await tf.loadLayersModel('tm_model/model.json');
//     predictLoop();
//   } catch (e) {
//     console.error("Model loading error:", e);
//     alert("Failed to load model. Check 'tm_model/model.json' exists.");
//   }
// }

// start();
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const toyInfo = {
  "fidget_spinner": {
    name: "Fidget Spinner",
    usage: "Used for stress relief and focus improvement. Helps with self-regulation by occupying the hands. Promotes concentration during study time. Provides a subtle physical outlet without being distracting.",
    facts: "Helps kids with ADHD and autism stay focused. Became popular in classrooms as a discreet fidget tool. May improve fine motor skills over time."
  },
  "slime": {
    name: "Slime",
    usage: "Used for tactile sensory stimulation. Helps in calming overactive senses. Can be squeezed, stretched, or rolled to relieve stress. Excellent for improving hand strength and dexterity.",
    facts: "Great for calming anxiety in children. Encourages sensory exploration. Can be used as a quiet play activity during therapy sessions."
  },
  "textured_ball": {
    name: "Textured Ball",
    usage: "Improves tactile response and hand coordination. Encourages grip strength and sensory feedback. Can be used in massage and pressure-based calming exercises.",
    facts: "Often used in occupational therapy. Useful in physical rehabilitation programs. Comes in different textures to stimulate various sensory needs."
  }
};

const classNames = ["textured_ball", "slime", "fidget_spinner"];
let model, currentToyMesh = null;
let currentClassId = null;

const video = document.getElementById('webcam');
const infoBox = document.getElementById('infoBox');
const arViewer = document.getElementById('arViewer');

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 400;

// === Webcam Setup ===
async function setupWebcam() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 400, height: 400 }
    });
    video.srcObject = stream;
    await video.play();
  } catch (e) {
    console.error("Webcam error:", e);
    alert("Failed to access webcam. Please allow camera permissions.");
  }
}

// === Three.js Setup ===
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
//camera.position.set(4, 5, 11);
camera.position.set(2.5, 3, 7); // zoomed slightly compared to (4, 5, 11)



const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
// controls.minDistance = 5;
// controls.maxDistance = 20;
controls.minDistance = 3;
controls.maxDistance = 12;
controls.minPolarAngle = 0.5;
controls.maxPolarAngle = 1.5;
controls.target.set(0, 1, 0);
controls.update();

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0x555555, side: THREE.DoubleSide })
);
ground.receiveShadow = true;
scene.add(ground);
// Add lighting if not already present
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.MeshStandardMaterial({ color: 0xeeeeee })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0.9;
scene.add(floor);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7.5);
directionalLight.castShadow = true;
scene.add(directionalLight);

scene.add(new THREE.AmbientLight(0xffffff, 0.6));
scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 0.4).position.set(0, 20, 0));

const spot = new THREE.SpotLight(0xffffff, 200, 100, 0.3, 1);
spot.position.set(0, 25, 0);
spot.castShadow = true;
scene.add(spot);

// === Load GLTF model dynamically ===
// function loadToyModel(classId) {
//   if (currentToyMesh) {
//     scene.remove(currentToyMesh);
//     currentToyMesh = null;
//   }

//   const loader = new GLTFLoader();
//   loader.setPath(`models/${classId}/`);
//   loader.load('scene.gltf', (gltf) => {
//     const mesh = gltf.scene;
//     mesh.traverse((child) => {
//       if (child.isMesh) {
//         child.castShadow = true;
//         child.receiveShadow = true;
//         if (!child.material.map) {
//           child.material.color.set(0x00ffcc);
//         }
//       }
//     });

//     mesh.position.set(0, 1.05, -1);
//     scene.add(mesh);
//     currentToyMesh = mesh;
//   }, undefined, (err) => {
//     console.error('Error loading GLTF:', err);
//   });
// }

function loadToyModel(classId) {
  if (currentToyMesh) {
    scene.remove(currentToyMesh);
    currentToyMesh = null;
  }

  const loader = new GLTFLoader();
  loader.setPath(`models/${classId}/`);
  loader.load('scene.gltf', (gltf) => {
    const mesh = gltf.scene;
    gltf.scene.traverse((child) => {
  if (child.isMesh && child.material && child.material.map) {
    child.material.map.encoding = THREE.sRGBEncoding;
    child.material.needsUpdate = true;
  }
});

    // Default values
   // let scale = 1, yPos = 1.05, rotationY = 0;

    // Customize per toy
    if (classId === 'slime') {
      mesh.scale.set(0.015, 0.015, 0.015);
       // Try a slightly larger scale
    } else if (classId === 'textured_ball') {
      mesh.scale.set(1.6, 1.6, 1.6);
       // More zoom for better texture visibility
    } else {
      mesh.scale.set(0.8, 0.8, 0.8); 
      // default for fidget spinner
    }

    const box = new THREE.Box3().setFromObject(mesh);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Center horizontally
    mesh.position.x = -center.x;
    mesh.position.z = -center.z;

   // Float slightly *above* the floor at Y = 0.9 (e.g., 0.05 units above)
    const minY = box.min.y;
    mesh.position.y = 0.95- minY;  // 0.95 = floor height (0.9) + float offset (0.05)

    mesh.traverse((child) => {
  if (child.isMesh) {
    child.castShadow = true;
    child.receiveShadow = true;

    // Don't override material color unless ABSOLUTELY no texture or color
    if (child.material) {
      child.material.needsUpdate = true;

      const hasMap = !!child.material.map;
      const hasColor = !!child.material.color;

      // Only apply fallback color if there's nothing
      if (!hasMap && !hasColor) {
        child.material.color = new THREE.Color(0xff0000); // or any fallback
      }
    }
  }
});


    scene.add(mesh);
    currentToyMesh = mesh;
  }, undefined, (err) => {
    console.error('Error loading GLTF:', err);
  });
}

// === Resize ===
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// === Animate ===
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// === Info Display ===
function showInfo(classId) {
  const info = toyInfo[classId];
  if (!info) return;

  currentClassId = classId;

  document.getElementById('toyName').textContent = info.name;
  document.getElementById('toyUsage').textContent = info.usage;
  document.getElementById('toyFacts').textContent = info.facts;

  // Show both info box and AR viewer
  infoBox.style.display = 'block';
  arViewer.style.display = 'flex'; // Or 'block' depending on your layout
}
//document.getElementById('ar-container').appendChild(renderer.domElement);

document.getElementById('showModelBtn').addEventListener('click', () => {
  if (currentClassId) {
    loadToyModel(currentClassId);
  }
});

function hideInfo() {
  infoBox.style.display = 'none';
  arViewer.style.display = 'none';
  if (currentToyMesh) {
    scene.remove(currentToyMesh);
    currentToyMesh = null;
  }
}

// === Predict Loop ===
async function predictLoop() {
  let lastClass = null;
  while (true) {
    ctx.drawImage(video, 0, 0, 400, 400);

    const cropSize = 133;
    const gridSize = 3;
    let bestPrediction = 0;
    let bestClass = null;

    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const x = col * cropSize;
        const y = row * cropSize;
        const imageData = ctx.getImageData(x, y, cropSize, cropSize);
        const img = tf.browser.fromPixels(imageData)
          .resizeNearestNeighbor([224, 224])
          .toFloat().div(255).expandDims(0);

        const prediction = await model.predict(img).data();
        const maxIdx = prediction.indexOf(Math.max(...prediction));
        if (prediction[maxIdx] > bestPrediction) {
          bestPrediction = prediction[maxIdx];
          bestClass = classNames[maxIdx];
        }
        tf.dispose(img);
      }
    }

    if (bestPrediction > 0.75 && bestClass !== lastClass) {
      showInfo(bestClass);
      lastClass = bestClass;
    } else if (bestPrediction <= 0.75) {
      hideInfo();
      lastClass = null;
    }

    await tf.nextFrame();
  }
}

// === Start Everything ===
async function start() {
  await setupWebcam();
  try {
    model = await tf.loadLayersModel('tm_model/model.json');
    predictLoop();
  } catch (e) {
    console.error("Model loading error:", e);
    alert("Failed to load model.");
  }
}
start();

