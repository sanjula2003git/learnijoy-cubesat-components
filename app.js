import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const sections = [
  {
    title: 'A Compact Spacecraft',
    nav: 'CubeSat overview',
    category: 'SPACECRAFT SYSTEM',
    text: 'A CubeSat is a compact spacecraft built from standardized units. A one-unit, or 1U, CubeSat is roughly ten centimetres across. Although small, it still combines structure, electrical power, computing, communication, and a mission payload. These systems must operate together within strict limits on mass, space, energy, and temperature.',
    narration: 'This 1U CubeSat is a complete spacecraft in a compact frame. As you rotate the model, notice that every visible part supports a larger system: structure, power, computing, communication, or the payload. Successful operation depends on all of them working together.',
    audio: './audio/01-overview.wav',
    duration: '~20 sec',
    groups: [],
    accent: '#62e6ff',
    cue: 'Rotate the complete spacecraft and locate the external frame, blue solar cells, internal modules, antennas, and camera.',
    camera: [0.24, -0.30, 0.18],
    target: [0, 0, 0.008]
  },
  {
    title: 'Strength Without Excess Mass',
    nav: 'Structural frame',
    category: 'STRUCTURAL SYSTEM',
    text: 'The structural frame forms the CubeSat’s load-bearing skeleton. Its rails protect the spacecraft during handling and launch while providing surfaces that guide it through a deployer. The frame also keeps internal boards, batteries, panels, and payload hardware aligned. Strength matters, but unnecessary structural mass reduces room for mission equipment.',
    narration: 'The gold frame is the CubeSat’s skeleton. Its rails carry launch loads, protect the internal hardware, and guide the spacecraft during deployment. Engineers must make this structure strong and accurate while keeping it light enough to leave mass for the mission.',
    audio: './audio/02-structural-frame.wav',
    duration: '~21 sec',
    groups: ['GROUP_Structural_Frame'],
    accent: '#ffbf69',
    cue: 'Follow the four corner rails and the top and bottom perimeter beams that form the load-bearing frame.',
    camera: [0.17, -0.22, 0.11],
    target: [0, 0, 0]
  },
  {
    title: 'Generating Electrical Energy',
    nav: 'Solar panels',
    category: 'POWER GENERATION',
    text: 'Solar cells convert sunlight directly into electrical energy. Multiple cells are arranged on the CubeSat’s outer panels to collect as much light as the available surface allows. Their output changes with orientation, eclipse, and temperature, so the spacecraft cannot depend on immediate solar power alone. Generated energy must also recharge the battery.',
    narration: 'The blue cells collect sunlight and convert it into electrical energy. Their output is strongest when the panels face the Sun and falls when the spacecraft enters an eclipse. Part of this energy operates the CubeSat, while the remaining energy recharges its battery.',
    audio: './audio/03-solar-panels.wav',
    duration: '~20 sec',
    groups: ['GROUP_Solar_Panels'],
    accent: '#49a8ff',
    cue: 'Compare the cell arrays on the two side faces and the rear face; available surface area limits how much energy can be collected.',
    camera: [0.23, -0.04, 0.075],
    target: [0.038, 0, 0]
  },
  {
    title: 'Storing and Distributing Power',
    nav: 'Battery and power',
    category: 'ELECTRICAL POWER SYSTEM',
    text: 'The electrical power system stores solar energy in a rechargeable battery, regulates voltage, and distributes power to every subsystem. During eclipse, the battery keeps the spacecraft operating without sunlight. The power system must prevent overcharging, deep discharge, and excessive current. It may also shut down nonessential equipment when available energy becomes limited.',
    narration: 'The battery stores energy produced by the solar cells. The power system regulates that energy and sends the correct voltage to each component. During an eclipse, the battery becomes the CubeSat’s main energy source. Careful power management prevents damage and keeps essential systems operating.',
    audio: './audio/04-power-system.wav',
    duration: '~22 sec',
    groups: ['GROUP_Power_System'],
    accent: '#ff805b',
    cue: 'Look through the open face for the orange battery, gold distribution unit, and the small power-harness connections.',
    camera: [0.10, -0.17, -0.025],
    target: [0, -0.025, -0.014]
  },
  {
    title: 'Coordinating Spacecraft Operations',
    nav: 'Onboard computer',
    category: 'COMMAND AND DATA',
    text: 'The onboard computer coordinates the CubeSat’s activities. It runs flight software, reads sensor data, schedules operations, sends commands to other subsystems, and stores mission information before transmission. Because communication with the ground is intermittent, the computer must perform many tasks independently while detecting faults and placing the spacecraft in a safe state when necessary.',
    narration: 'The onboard computer coordinates the CubeSat’s operations. It processes sensor readings, controls other components, stores mission data, and responds to instructions from the ground. When communication is unavailable, its flight software continues executing scheduled tasks and can protect the spacecraft when a fault is detected.',
    audio: './audio/05-onboard-computer.wav',
    duration: '~22 sec',
    groups: ['GROUP_Onboard_Computer'],
    accent: '#70f0b3',
    cue: 'Examine the green circuit board and its four dark chips inside the open face of the spacecraft.',
    camera: [-0.105, -0.17, 0.06],
    target: [-0.014, -0.028, 0.015]
  },
  {
    title: 'Communication and Mission Work',
    nav: 'Antenna and payload',
    category: 'MISSION SYSTEMS',
    text: 'The antenna carries radio signals between the CubeSat and a ground station, allowing commands to enter and mission data to return. The payload is the hardware that performs the mission itself; here it is represented by a camera. Communication makes the spacecraft reachable, while the payload gives the spacecraft its purpose.',
    narration: 'The antennas exchange commands and data with a ground station. The camera represents the mission payload—the equipment that performs the CubeSat’s main task. The communication system keeps the spacecraft connected, while the payload collects the information that the mission was designed to produce.',
    audio: './audio/06-antenna-payload.wav',
    duration: '~21 sec',
    groups: ['GROUP_Communication_Antenna', 'GROUP_Mission_Payload'],
    accent: '#d99cff',
    cue: 'Begin with the four whip antennas above the spacecraft, then focus on the camera lens visible through the open face.',
    camera: [0.14, -0.18, 0.20],
    target: [0, 0, 0.065],
    payloadCamera: [0.09, -0.16, 0.05],
    payloadTarget: [0.021, -0.04, 0.011]
  }
];

const sectionLabels = [
  [{ group: 'CubeSat_Root', text: 'Complete 1U CubeSat' }],
  [{ group: 'GROUP_Structural_Frame', text: 'Structural frame' }],
  [{ group: 'GROUP_Solar_Panels', text: 'Solar panels' }],
  [{ group: 'GROUP_Power_System', text: 'Battery + power system' }],
  [{ group: 'GROUP_Onboard_Computer', text: 'Onboard computer' }],
  [
    { group: 'GROUP_Communication_Antenna', text: 'Communication antenna' },
    { group: 'GROUP_Mission_Payload', text: 'Camera payload' }
  ]
];

const canvas = document.querySelector('#modelCanvas');
const modelStage = document.querySelector('#modelStage');
const loadingPanel = document.querySelector('#loadingPanel');
const loadingStatus = document.querySelector('#loadingStatus');
const loadingBar = document.querySelector('#loadingBar');
const fallbackPanel = document.querySelector('#fallbackPanel');
const modelLabels = document.querySelector('#modelLabels');
const sectionNavigation = document.querySelector('#sectionNavigation');
const sectionCounter = document.querySelector('#sectionCounter');
const sectionCategory = document.querySelector('#sectionCategory');
const sectionNumber = document.querySelector('#sectionNumber');
const sectionTitle = document.querySelector('#sectionTitle');
const sectionText = document.querySelector('#sectionText');
const modelCue = document.querySelector('#modelCue');
const progressBar = document.querySelector('#progressBar');
const previousButton = document.querySelector('#previousButton');
const nextButton = document.querySelector('#nextButton');
const startButton = document.querySelector('#startButton');
const restartButton = document.querySelector('#restartButton');
const resetViewButton = document.querySelector('#resetViewButton');
const fullscreenButton = document.querySelector('#fullscreenButton');
const focusSwitch = document.querySelector('#focusSwitch');
const audio = document.querySelector('#narration');
const audioButton = document.querySelector('#audioButton');
const replayButton = document.querySelector('#replayButton');
const audioProgress = document.querySelector('#audioProgress');
const audioDuration = document.querySelector('#audioDuration');

let currentSection = 0;
let lessonStarted = false;
let modelRoot = null;
let modelReady = false;
let materialRecords = [];
let cameraTween = null;
let finalFocus = 'antenna';
let finalTransitionDone = false;
let speechFallbackActive = false;
let pointerDown = null;
let activeLabels = [];

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.001, 100);
camera.position.set(...sections[0].camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 0.11;
controls.maxDistance = 0.7;
controls.target.set(...sections[0].target);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.52;
controls.enablePan = false;

scene.add(new THREE.HemisphereLight(0xb9e9ff, 0x07101b, 2.05));
const keyLight = new THREE.DirectionalLight(0xffdfb7, 3.4);
keyLight.position.set(2.5, -3, 4);
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0x69bfff, 2.0);
fillLight.position.set(-3, -1, 1.4);
scene.add(fillLight);
const rimLight = new THREE.DirectionalLight(0x79eaff, 2.4);
rimLight.position.set(0.5, 3, 2.8);
scene.add(rimLight);

const pedestal = new THREE.Mesh(
  new THREE.CylinderGeometry(0.11, 0.14, 0.006, 72),
  new THREE.MeshStandardMaterial({ color: 0x07131f, metalness: 0.8, roughness: 0.28, transparent: true, opacity: 0.74 })
);
pedestal.position.z = -0.071;
scene.add(pedestal);

const ring = new THREE.Mesh(
  new THREE.RingGeometry(0.115, 0.118, 96),
  new THREE.MeshBasicMaterial({ color: 0x35cdec, transparent: true, opacity: 0.3, side: THREE.DoubleSide })
);
ring.rotation.x = -Math.PI / 2;
ring.position.z = -0.0675;
scene.add(ring);

function buildNavigation() {
  sectionNavigation.innerHTML = '';
  sections.forEach((section, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'section-nav-button';
    button.innerHTML = `<span class="nav-index">${String(index + 1).padStart(2, '0')}</span><span class="nav-label">${section.nav}</span>`;
    button.dataset.label = section.nav;
    button.setAttribute('aria-label', `Section ${index + 1}: ${section.nav}`);
    button.addEventListener('click', () => selectSection(index, lessonStarted));
    sectionNavigation.append(button);
  });
}

function resizeRenderer() {
  const width = modelStage.clientWidth;
  const height = modelStage.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(height, 1);
  camera.updateProjectionMatrix();
}

function recordMaterials(root) {
  materialRecords = [];
  root.traverse(object => {
    if (!object.isMesh) return;
    const source = Array.isArray(object.material) ? object.material : [object.material];
    const cloned = source.map(material => material.clone());
    object.material = Array.isArray(object.material) ? cloned : cloned[0];
    materialRecords.push({
      object,
      originals: cloned.map(material => ({
        color: material.color?.clone(),
        emissive: material.emissive?.clone(),
        emissiveIntensity: material.emissiveIntensity ?? 0,
        opacity: material.opacity,
        transparent: material.transparent,
        depthWrite: material.depthWrite
      }))
    });
  });
}

function belongsToGroup(object, groupNames) {
  let node = object;
  while (node) {
    if (groupNames.includes(node.name)) return true;
    node = node.parent;
  }
  return false;
}

function applyHighlight(sectionIndex) {
  if (!modelReady) return;
  const section = sections[sectionIndex];
  const showAll = section.groups.length === 0;
  const accent = new THREE.Color(section.accent);

  materialRecords.forEach(record => {
    const materials = Array.isArray(record.object.material) ? record.object.material : [record.object.material];
    const active = showAll || belongsToGroup(record.object, section.groups);
    materials.forEach((material, index) => {
      const original = record.originals[index];
      if (original.color && material.color) material.color.copy(original.color);
      if (original.emissive && material.emissive) material.emissive.copy(original.emissive);
      material.emissiveIntensity = original.emissiveIntensity;
      material.opacity = original.opacity;
      material.transparent = original.transparent;
      material.depthWrite = original.depthWrite;

      if (!showAll && active) {
        if (material.emissive) material.emissive.copy(accent).multiplyScalar(0.28);
        material.emissiveIntensity = 0.82;
        if (material.color) material.color.lerp(accent, 0.08);
      } else if (!showAll) {
        material.transparent = true;
        material.opacity = Math.min(original.opacity, 0.18);
        material.depthWrite = false;
        if (material.color) material.color.multiplyScalar(0.34);
        if (material.emissive) material.emissive.set(0x000000);
      }
      material.needsUpdate = true;
    });
  });
}

function updateModelLabels() {
  if (!modelLabels) return;
  modelLabels.replaceChildren();
  activeLabels = [];
  if (!modelReady || !modelRoot) return;

  sectionLabels[currentSection].forEach((definition, index) => {
    const target = definition.group === 'CubeSat_Root' ? modelRoot : modelRoot.getObjectByName(definition.group);
    if (!target) return;

    const anchor = new THREE.Box3().setFromObject(target).getCenter(new THREE.Vector3());
    const label = document.createElement('span');
    label.className = 'model-label';
    label.textContent = definition.text;
    label.style.setProperty('--label-accent', sections[currentSection].accent);
    label.dataset.offset = String(index);
    modelLabels.append(label);
    activeLabels.push({ element: label, anchor, index });
  });
}

function positionModelLabels() {
  if (!activeLabels.length) return;
  const width = modelStage.clientWidth;
  const height = modelStage.clientHeight;

  activeLabels.forEach(({ element, anchor, index }) => {
    const projected = anchor.clone().project(camera);
    const visible = projected.z > -1 && projected.z < 1;
    const x = Math.max(62, Math.min(width - 62, (projected.x * .5 + .5) * width));
    const separation = activeLabels.length > 1 ? (index === 0 ? -44 : 44) : 0;
    const y = Math.max(54, Math.min(height - 36, (-projected.y * .5 + .5) * height + separation));
    element.hidden = !visible;
    element.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
  });
}

function tweenCamera(position, target, duration = 1050) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) duration = 0;
  cameraTween = {
    start: performance.now(),
    duration,
    fromPosition: camera.position.clone(),
    toPosition: new THREE.Vector3(...position),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(...target)
  };
}

function updateCameraTween(now) {
  if (!cameraTween) return;
  const raw = cameraTween.duration === 0 ? 1 : Math.min((now - cameraTween.start) / cameraTween.duration, 1);
  const eased = raw < .5 ? 4 * raw ** 3 : 1 - ((-2 * raw + 2) ** 3) / 2;
  camera.position.lerpVectors(cameraTween.fromPosition, cameraTween.toPosition, eased);
  controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, eased);
  if (raw >= 1) cameraTween = null;
}

function updateNavigationState() {
  [...sectionNavigation.children].forEach((button, index) => {
    button.classList.toggle('active', index === currentSection);
    button.classList.toggle('completed', index < currentSection);
    button.setAttribute('aria-current', index === currentSection ? 'step' : 'false');
  });
}

function selectSection(index, autoNarrate = false) {
  currentSection = Math.max(0, Math.min(index, sections.length - 1));
  const section = sections[currentSection];
  finalFocus = 'antenna';
  finalTransitionDone = false;

  sectionCounter.textContent = `${String(currentSection + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`;
  sectionCategory.textContent = section.category;
  sectionNumber.textContent = `SECTION ${String(currentSection + 1).padStart(2, '0')}`;
  sectionTitle.textContent = section.title;
  sectionText.textContent = section.text;
  modelCue.textContent = section.cue;
  audioDuration.textContent = section.duration;
  progressBar.style.width = `${((currentSection + 1) / sections.length) * 100}%`;
  previousButton.disabled = currentSection === 0;
  nextButton.querySelector('span').textContent = currentSection === sections.length - 1 ? 'Finish lesson' : 'Next section';
  focusSwitch.hidden = currentSection !== 5;
  focusSwitch.querySelectorAll('button').forEach(button => button.classList.toggle('active', button.dataset.focus === 'antenna'));
  updateNavigationState();
  applyHighlight(currentSection);
  updateModelLabels();
  tweenCamera(section.camera, section.target);
  setNarration(section, autoNarrate);
}

function setNarration(section, autoNarrate) {
  stopSpeechFallback();
  audio.pause();
  audioButton.classList.remove('playing');
  audioProgress.style.width = '0%';
  audio.src = section.audio;
  audio.load();
  if (autoNarrate) safePlayNarration();
}

function stopSpeechFallback() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  speechFallbackActive = false;
}

async function safePlayNarration(fromStart = false) {
  stopSpeechFallback();
  if (fromStart) audio.currentTime = 0;
  try {
    await audio.play();
  } catch {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(sections[currentSection].narration);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.onend = () => { speechFallbackActive = false; audioButton.classList.remove('playing'); };
      speechFallbackActive = true;
      audioButton.classList.add('playing');
      window.speechSynthesis.speak(utterance);
    }
  }
}

function focusFinalPart(part) {
  if (currentSection !== 5) return;
  const section = sections[5];
  finalFocus = part;
  focusSwitch.querySelectorAll('button').forEach(button => button.classList.toggle('active', button.dataset.focus === part));
  if (part === 'payload') {
    tweenCamera(section.payloadCamera, section.payloadTarget, 850);
  } else {
    tweenCamera(section.camera, section.target, 850);
  }
}

const loader = new GLTFLoader();
loader.load(
  './models/learnijoy-cubesat-v1.glb',
  gltf => {
    modelRoot = gltf.scene;
    recordMaterials(modelRoot);
    scene.add(modelRoot);
    modelReady = true;
    loadingBar.style.width = '100%';
    loadingStatus.textContent = 'All systems ready';
    applyHighlight(currentSection);
    updateModelLabels();
    setTimeout(() => loadingPanel.classList.add('done'), 420);
  },
  event => {
    if (!event.total) return;
    const percent = Math.min(98, (event.loaded / event.total) * 100);
    loadingBar.style.width = `${percent}%`;
    loadingStatus.textContent = `Loading 3D systems · ${Math.round(percent)}%`;
  },
  error => {
    console.error('CubeSat model failed to load', error);
    loadingPanel.classList.add('done');
    fallbackPanel.hidden = false;
  }
);

audio.addEventListener('play', () => audioButton.classList.add('playing'));
audio.addEventListener('pause', () => audioButton.classList.remove('playing'));
audio.addEventListener('ended', () => audioButton.classList.remove('playing'));
audio.addEventListener('timeupdate', () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audioProgress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  }
  if (currentSection === 5 && audio.currentTime > 10 && !finalTransitionDone) {
    finalTransitionDone = true;
    focusFinalPart('payload');
  }
});
audio.addEventListener('error', () => {
  if (lessonStarted && !speechFallbackActive) safePlayNarration();
});

audioButton.addEventListener('click', () => {
  if (speechFallbackActive) {
    stopSpeechFallback();
    audioButton.classList.remove('playing');
  } else if (audio.paused) {
    safePlayNarration();
  } else {
    audio.pause();
  }
});

replayButton.addEventListener('click', () => safePlayNarration(true));
startButton.addEventListener('click', () => {
  lessonStarted = true;
  controls.autoRotate = false;
  selectSection(0, true);
  document.querySelector('#explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
previousButton.addEventListener('click', () => selectSection(currentSection - 1, lessonStarted));
nextButton.addEventListener('click', () => {
  if (currentSection === sections.length - 1) {
    selectSection(0, false);
    lessonStarted = false;
    controls.autoRotate = true;
    document.querySelector('#intro').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  selectSection(currentSection + 1, lessonStarted);
});
restartButton.addEventListener('click', () => {
  lessonStarted = true;
  selectSection(0, true);
});
resetViewButton.addEventListener('click', () => {
  const section = sections[currentSection];
  tweenCamera(section.camera, section.target, 700);
});
focusSwitch.addEventListener('click', event => {
  const button = event.target.closest('button[data-focus]');
  if (button) focusFinalPart(button.dataset.focus);
});

fullscreenButton.addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await document.querySelector('#lessonShell').requestFullscreen();
    else await document.exitFullscreen();
  } catch (error) {
    console.warn('Fullscreen was not available', error);
  }
});

document.addEventListener('fullscreenchange', () => {
  fullscreenButton.setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
  setTimeout(resizeRenderer, 80);
});

window.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') selectSection(currentSection + 1, lessonStarted);
  if (event.key === 'ArrowLeft') selectSection(currentSection - 1, lessonStarted);
  if (event.code === 'Space' && event.target.tagName !== 'BUTTON') {
    event.preventDefault();
    audioButton.click();
  }
});

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener('pointerdown', event => { pointerDown = { x: event.clientX, y: event.clientY }; });
canvas.addEventListener('pointerup', event => {
  if (!modelReady || !pointerDown || Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 6) return;
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObject(modelRoot, true)[0];
  if (!hit) return;
  const mapping = [
    ['GROUP_Structural_Frame', 1],
    ['GROUP_Solar_Panels', 2],
    ['GROUP_Power_System', 3],
    ['GROUP_Onboard_Computer', 4],
    ['GROUP_Communication_Antenna', 5],
    ['GROUP_Mission_Payload', 5]
  ];
  const match = mapping.find(([group]) => belongsToGroup(hit.object, [group]));
  if (match) selectSection(match[1], lessonStarted);
});

const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(modelStage);

function animate(now) {
  requestAnimationFrame(animate);
  updateCameraTween(now);
  controls.update();
  positionModelLabels();
  ring.rotation.z += 0.0014;
  renderer.render(scene, camera);
}

const requestedSection = Number.parseInt(new URLSearchParams(window.location.search).get('section') ?? '0', 10);
const initialSection = Number.isFinite(requestedSection) ? Math.max(0, Math.min(requestedSection, sections.length - 1)) : 0;

buildNavigation();
selectSection(initialSection, false);
resizeRenderer();
requestAnimationFrame(animate);
