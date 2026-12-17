/**
 * IDEAL STUDY LIBRARY — INTERACTIVE 3D CUBICLE DESK (THREE.JS)
 * Procedural lightweight 3D workstation model with interactive lamp, socket & 360° orbit.
 * Auto-pauses offscreen for 60 FPS performance.
 */

import * as THREE from 'three';

let scene, camera, renderer, deskGroup;
let deskSpotlight, lampBulbMesh, socketLedMesh;
let isLampOn = true;
let isSocketPlugged = true;
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let targetRotationY = 0.35;
let targetRotationX = 0.12;
let currentRotationY = 0.35;
let currentRotationX = 0.12;
let isVisible = true;
let animFrameId = null;

export function init3DCubicleExplorer() {
  const container = document.getElementById('cubicle-3d-canvas-wrap');
  const canvas = document.getElementById('cubicle-3d-canvas');
  if (!container || !canvas) return;

  const width = container.clientWidth || 600;
  const height = container.clientHeight || 450;

  // 1. Scene & Camera Setup
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(0, 0.65, 4.0);
  camera.lookAt(0, 0.25, 0);

  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // 2. Ambient & Key Lighting
  const ambientLight = new THREE.AmbientLight(0xfff8e7, 0.9);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight(0xfffaed, 1.2);
  sunLight.position.set(3, 5, 4);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  scene.add(sunLight);

  // 3. Build Procedural Workstation Model
  deskGroup = new THREE.Group();
  buildCubicleGeometry(deskGroup);
  scene.add(deskGroup);

  // 4. Mouse / Touch Orbit Controls
  setupInteractionEvents(container, canvas);

  // 5. Connect UI Buttons
  setupUIControls();

  // 6. Viewport Intersection Observer (Zero GPU waste offscreen)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animFrameId) {
        renderLoop();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(container);

  // Resize handler
  window.addEventListener('resize', () => {
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  renderLoop();
  console.log('🏛️ Interactive 3D Workstation Desk activated.');
}

function buildCubicleGeometry(group) {
  // Wood Materials
  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0xD8B18A, // Natural warm oak
    roughness: 0.6,
    metalness: 0.1
  });

  const feltPartitionMaterial = new THREE.MeshStandardMaterial({
    color: 0x4A148C, // Imperial Purple acoustic partition
    roughness: 0.85,
    metalness: 0.05
  });

  // Desk Surface
  const tableGeo = new THREE.BoxGeometry(2.4, 0.06, 1.3);
  const tableMesh = new THREE.Mesh(tableGeo, woodMaterial);
  tableMesh.position.set(0, 0, 0);
  tableMesh.receiveShadow = true;
  tableMesh.castShadow = true;
  group.add(tableMesh);

  // Back Acoustic Felt Partition
  const backWallGeo = new THREE.BoxGeometry(2.4, 1.4, 0.05);
  const backWallMesh = new THREE.Mesh(backWallGeo, feltPartitionMaterial);
  backWallMesh.position.set(0, 0.68, -0.63);
  backWallMesh.castShadow = true;
  backWallMesh.receiveShadow = true;
  group.add(backWallMesh);

  // Left Acoustic Partition
  const leftWallGeo = new THREE.BoxGeometry(0.05, 1.4, 1.3);
  const leftWallMesh = new THREE.Mesh(leftWallGeo, feltPartitionMaterial);
  leftWallMesh.position.set(-1.18, 0.68, 0);
  leftWallMesh.castShadow = true;
  leftWallMesh.receiveShadow = true;
  group.add(leftWallMesh);

  // Right Acoustic Partition
  const rightWallGeo = new THREE.BoxGeometry(0.05, 1.4, 1.3);
  const rightWallMesh = new THREE.Mesh(rightWallGeo, feltPartitionMaterial);
  rightWallMesh.position.set(1.18, 0.68, 0);
  rightWallMesh.castShadow = true;
  rightWallMesh.receiveShadow = true;
  group.add(rightWallMesh);

  // Upper Reference Bookshelf
  const shelfGeo = new THREE.BoxGeometry(2.36, 0.04, 0.38);
  const shelfMesh = new THREE.Mesh(shelfGeo, woodMaterial);
  shelfMesh.position.set(0, 1.15, -0.44);
  shelfMesh.castShadow = true;
  shelfMesh.receiveShadow = true;
  group.add(shelfMesh);

  // Reference Books on Shelf (Laxmikanth, NCERT, CA Modules)
  const bookColors = [0xFFA000, 0x2E7D32, 0x0288D1, 0xC2185B, 0x7B1FA2];
  for (let i = 0; i < 5; i++) {
    const bookWidth = 0.06 + Math.random() * 0.03;
    const bookHeight = 0.28 + Math.random() * 0.05;
    const bookGeo = new THREE.BoxGeometry(bookWidth, bookHeight, 0.26);
    const bookMat = new THREE.MeshStandardMaterial({
      color: bookColors[i % bookColors.length],
      roughness: 0.5
    });
    const bookMesh = new THREE.Mesh(bookGeo, bookMat);
    bookMesh.position.set(-0.9 + i * 0.12, 1.15 + bookHeight / 2, -0.44);
    bookMesh.castShadow = true;
    group.add(bookMesh);
  }

  // Desk Legs (Sturdy Steel Frame)
  const metalLegMat = new THREE.MeshStandardMaterial({
    color: 0x333333,
    metalness: 0.8,
    roughness: 0.3
  });
  const legPositions = [
    [-1.15, -0.65, 0.6],
    [1.15, -0.65, 0.6],
    [-1.15, -0.65, -0.6],
    [1.15, -0.65, -0.6]
  ];
  legPositions.forEach(([x, y, z]) => {
    const legGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.3, 16);
    const legMesh = new THREE.Mesh(legGeo, metalLegMat);
    legMesh.position.set(x, y, z);
    legMesh.castShadow = true;
    group.add(legMesh);
  });

  // Dedicated 3-Pin Multi-Socket & Power Strip on Back Wall
  const socketGeo = new THREE.BoxGeometry(0.24, 0.12, 0.03);
  const socketMat = new THREE.MeshStandardMaterial({ color: 0xF5F5F5, roughness: 0.4 });
  const socketMesh = new THREE.Mesh(socketGeo, socketMat);
  socketMesh.position.set(0.65, 0.22, -0.6);
  group.add(socketMesh);

  // Power Status LED
  const ledGeo = new THREE.SphereGeometry(0.015, 12, 12);
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x00E676 });
  socketLedMesh = new THREE.Mesh(ledGeo, ledMat);
  socketLedMesh.position.set(0.72, 0.24, -0.58);
  group.add(socketLedMesh);

  // Ergonomic LED Reading Lamp Structure
  const lampBaseGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.02, 24);
  const lampBaseMat = new THREE.MeshStandardMaterial({ color: 0xFFA000, metalness: 0.6, roughness: 0.3 });
  const lampBase = new THREE.Mesh(lampBaseGeo, lampBaseMat);
  lampBase.position.set(0.75, 0.02, -0.2);
  lampBase.castShadow = true;
  group.add(lampBase);

  // Lamp Arm (Gooseneck)
  const armGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.55, 12);
  const armMesh = new THREE.Mesh(armGeo, lampBaseMat);
  armMesh.position.set(0.75, 0.28, -0.2);
  armMesh.rotation.z = -0.25;
  armMesh.castShadow = true;
  group.add(armMesh);

  // Lamp Head Shade
  const shadeGeo = new THREE.ConeGeometry(0.12, 0.18, 24, 1, true);
  const shadeMesh = new THREE.Mesh(shadeGeo, lampBaseMat);
  shadeMesh.position.set(0.55, 0.52, -0.2);
  shadeMesh.rotation.z = Math.PI / 1.35;
  shadeMesh.castShadow = true;
  group.add(shadeMesh);

  // Lamp Glowing Bulb
  const bulbGeo = new THREE.SphereGeometry(0.035, 16, 16);
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xFFF9C4 });
  lampBulbMesh = new THREE.Mesh(bulbGeo, bulbMat);
  lampBulbMesh.position.set(0.53, 0.48, -0.2);
  group.add(lampBulbMesh);

  // Focused Warm Spotlight onto Desk Surface
  deskSpotlight = new THREE.SpotLight(0xFFF176, 2.5, 3.5, Math.PI / 4.5, 0.4, 1.2);
  deskSpotlight.position.set(0.53, 0.5, -0.2);
  deskSpotlight.target = tableMesh;
  deskSpotlight.castShadow = true;
  deskSpotlight.shadow.mapSize.width = 512;
  deskSpotlight.shadow.mapSize.height = 512;
  group.add(deskSpotlight);

  // Soft Ambient Study Notepad & Pen on Desk
  const notebookGeo = new THREE.BoxGeometry(0.42, 0.018, 0.32);
  const notebookMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.8 });
  const notebookMesh = new THREE.Mesh(notebookGeo, notebookMat);
  notebookMesh.position.set(-0.25, 0.04, 0.1);
  notebookMesh.rotation.y = 0.08;
  notebookMesh.castShadow = true;
  notebookMesh.receiveShadow = true;
  group.add(notebookMesh);

  // Pen
  const penGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.28, 12);
  const penMat = new THREE.MeshStandardMaterial({ color: 0x4A148C, metalness: 0.4 });
  const penMesh = new THREE.Mesh(penGeo, penMat);
  penMesh.rotation.z = Math.PI / 2;
  penMesh.rotation.y = 0.2;
  penMesh.position.set(0.08, 0.04, 0.1);
  penMesh.castShadow = true;
  group.add(penMesh);

  // Floor Shadow Plane
  const shadowGeo = new THREE.PlaneGeometry(3.6, 2.8);
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.22 });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = -1.3;
  shadowMesh.receiveShadow = true;
  group.add(shadowMesh);
}

function setupInteractionEvents(container, canvas) {
  // Pointer Drag Interaction
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousMousePosition.x;
    const deltaY = e.clientY - previousMousePosition.y;

    targetRotationY += deltaX * 0.008;
    targetRotationX += deltaY * 0.006;
    targetRotationX = Math.max(-0.2, Math.min(0.65, targetRotationX));

    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Support for Mobile Aspirants
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - previousMousePosition.x;
    const deltaY = e.touches[0].clientY - previousMousePosition.y;

    targetRotationY += deltaX * 0.008;
    targetRotationX += deltaY * 0.006;
    targetRotationX = Math.max(-0.2, Math.min(0.65, targetRotationX));

    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    isDragging = false;
  });
}

function setupUIControls() {
  const lampToggleBtn = document.getElementById('toggle-3d-lamp-btn');
  const socketToggleBtn = document.getElementById('toggle-3d-socket-btn');
  const resetAngleBtn = document.getElementById('reset-3d-angle-btn');

  if (lampToggleBtn) {
    lampToggleBtn.addEventListener('click', () => {
      isLampOn = !isLampOn;
      if (deskSpotlight) deskSpotlight.intensity = isLampOn ? 2.5 : 0;
      if (lampBulbMesh) lampBulbMesh.material.color.setHex(isLampOn ? 0xFFF9C4 : 0x777777);
      lampToggleBtn.classList.toggle('active', isLampOn);
      lampToggleBtn.innerHTML = isLampOn ? '💡 Lamp: ON' : '🌑 Lamp: OFF';
      playTactileClick(isLampOn ? 640 : 440);
    });
  }

  if (socketToggleBtn) {
    socketToggleBtn.addEventListener('click', () => {
      isSocketPlugged = !isSocketPlugged;
      if (socketLedMesh) socketLedMesh.material.color.setHex(isSocketPlugged ? 0x00E676 : 0xD50000);
      socketToggleBtn.classList.toggle('active', isSocketPlugged);
      socketToggleBtn.innerHTML = isSocketPlugged ? '🔌 Socket: Active (240V)' : '🔌 Socket: Standby';
      playTactileClick(isSocketPlugged ? 720 : 500);
    });
  }

  if (resetAngleBtn) {
    resetAngleBtn.addEventListener('click', () => {
      targetRotationY = 0.35;
      targetRotationX = 0.12;
      playTactileClick(580);
    });
  }
}

function playTactileClick(freq = 600) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch (_) {}
}

function renderLoop() {
  if (!isVisible) {
    animFrameId = null;
    return;
  }

  // Smooth Inertia Damping (Lerp)
  currentRotationY += (targetRotationY - currentRotationY) * 0.08;
  currentRotationX += (targetRotationX - currentRotationX) * 0.08;

  if (deskGroup) {
    deskGroup.rotation.y = currentRotationY;
    deskGroup.rotation.x = currentRotationX;
  }

  camera.lookAt(0, 0.25, 0);
  renderer.render(scene, camera);
  animFrameId = requestAnimationFrame(renderLoop);
}
