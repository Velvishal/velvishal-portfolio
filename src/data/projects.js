export const PROJECT_CATEGORIES = [
  'All',
  'IoT & Hardware',
  'VLSI & FPGA',
  'AI & Vision',
  'Wireless & DSP',
];

/**
 * Resolves a GitHub repository file path to its direct blob URL.
 * Supports either a string path or an object `{ path, url? }` for overrides.
 */
export function getGitHubFileUrl(repoUrl, file, branch = 'main') {
  if (typeof file === 'object' && file.url) return file.url;
  const filePath = typeof file === 'string' ? file : file.path;
  const cleanRepo = repoUrl.replace(/\/+$/, '');
  const cleanPath = filePath.replace(/^\/+/, '');
  return `${cleanRepo}/blob/${branch}/${cleanPath}`;
}

export const PROJECTS = [
  {
    id: 'the-agnispark',
    title: 'THE AGNISPARK',
    date: '07 Aug 2026',
    category: 'IoT & Hardware',
    badge: 'Patent Published • No. 202641087567 A',
    patentNumber: '202641087567 A',
    inventionTitle:
      'Integrated LoRa-Based Telemetry Architecture for Precision Smart Farming',
    filingDate: '17 Jul 2026',
    publicationDate: '07 Aug 2026',
    inventor: 'Velvishal S',
    applicant: 'Meenakshi Sundararajan Engineering College',
    domain: 'Industrial IoT (IIoT) & Off-Grid Telemetry',
    summary:
      'Solar Sub-GHz LoRa telemetry (App. No. 202641087567 A, Published 07 Aug 2026) and TN Govt. Technical Proposal.',
    problem:
      'Off-grid agricultural and industrial fields suffer from high-power, short-range telemetry and delayed hazard monitoring.',
    solution:
      'Engineered a solar-powered Sub-GHz LoRa (SX1278) telemetry architecture for continuous real-time environmental monitoring with a verified 250m field transmission range.',
    impact:
      'Patent Published (Indian Patent Journal, App. No. 202641087567 A, Published 07 Aug 2026). Formally submitted as a Technical Proposal to the Government of Tamil Nadu.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    techStack: ['LoRa SX1278', 'ESP32', 'Solar Power', 'IIoT', 'Custom PCB'],
    githubRepo: 'https://github.com/Velvishal/the-agnispark',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'Project Overview & Field Specs' },
      { path: 'firmware/lora_tx_rx.ino', label: 'SX1278 Telemetry Transceiver Firmware' },
      { path: 'hardware/agnispark_schematic.pdf', label: 'Solar Power & RF Schematic PDF' },
      { path: 'docs/tn_govt_proposal_summary.md', label: 'Govt. of Tamil Nadu Proposal Brief' },
    ],
  },
  {
    id: 'the-auraspark',
    title: 'THE AURASPARK',
    date: 'Jun 2026',
    category: 'VLSI & FPGA',
    badge: 'BEST PAPER AWARD',
    domain: 'VLSI & FPGA Hardware Acceleration',
    summary:
      'Offline voice-controlled smart appliance system pairing an ESP32 and MEMS mic with a Spartan-6 FPGA BNN.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    problem:
      'Cloud-dependent voice smart home appliances face latency, privacy concerns, and complete failure without internet connectivity.',
    solution:
      'Designed an offline voice-controlled smart appliance system pairing an ESP32 and INMP441 MEMS microphone with Verilog HDL FPGA-accelerated Binarized Neural Networks (BNN) on a Spartan-6 FPGA.',
    impact:
      'Awarded Best Paper at ICET-SEMA-2026 (LIAMS) for compact, zero-cloud, low-power hardware inference.',
    techStack: [
      'Verilog HDL',
      'Spartan-6 FPGA',
      'Cadence',
      'ESP32',
      'INMP441',
      'Edge Impulse',
    ],
    githubRepo: 'https://github.com/Velvishal/the-auraspark',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'Architecture & Benchmark Summary' },
      { path: 'rtl/bnn_accelerator.v', label: 'Verilog HDL BNN Inference Core' },
      { path: 'firmware/esp32_audio_capture.cpp', label: 'INMP441 I2S Audio Acquisition' },
      { path: 'docs/architecture_diagram.pdf', label: 'FPGA-ESP32 Datapath Diagram' },
    ],
  },
  {
    id: 'the-eyespark',
    title: 'THE EYESPARK',
    date: 'Jun 2025',
    category: 'AI & Vision',
    badge: 'BEST PAPER AWARD',
    domain: 'Edge Vision & Smart Attendance Hardware',
    summary:
      'Standalone contactless facial recognition terminal built with an ESP32-S3 node, custom PCB, and Orange Pi 5.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    problem:
      'Manual attendance tracking wastes instructional time, invites proxy entries, and lacks automated reporting.',
    solution:
      'Built a standalone contactless facial recognition attendance terminal combining an ESP32-S3 camera node, custom EasyEDA PCB, Orange Pi 5 (RK3588S) NPU, and OpenCV edge vision.',
    impact:
      'Won Best Paper Award at NCIETCA-2026 (VISTAS); runs autonomously at the edge with real-time automated logging.',
    techStack: [
      'ESP32-S3',
      'Orange Pi 5',
      'OpenCV',
      'Python',
      'EasyEDA PCB',
      'Edge AI',
    ],
    githubRepo: 'https://github.com/Velvishal/the-eyespark',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'System Setup & NPU Pipeline Guide' },
      { path: 'vision/face_recognition_edge.py', label: 'RK3588S OpenCV Inference Script' },
      { path: 'firmware/esp32s3_cam_node.ino', label: 'ESP32-S3 Capture & Sync Firmware' },
      { path: 'pcb/eyespark_gerbers.zip', label: 'Custom EasyEDA Fabrication Gerbers' },
    ],
  },
  {
    id: 'the-greenvision',
    title: 'THE GREENVISION',
    date: 'Oct 2026',
    category: 'AI & Vision',
    badge: 'CONFERENCE PAPER',
    domain: 'Precision Agriculture & Multimodal AI',
    summary:
      'Multilingual Android precision agriculture app uniting CameraX, Multimodal AI diagnostics, and Cloud Firestore.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    problem:
      'Rural smallholder farmers lack accessible, multilingual tools for rapid crop disease identification and localized advisory.',
    solution:
      'Built a multilingual Android precision agriculture mobile architecture using Jetpack Compose, CameraX, Multimodal AI diagnostics, and Cloud Firestore for real-time crop and soil guidance.',
    impact:
      "Presented at EduFutura'26 (Loyola College); architected for future hardware telemetry integration with AGNISPARK.",
    techStack: [
      'Jetpack Compose',
      'CameraX',
      'Multimodal AI',
      'Cloud Firestore',
      'Android',
    ],
    githubRepo: 'https://github.com/Velvishal/the-greenvision',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'Mobile Architecture & Integration Notes' },
      { path: 'app/src/MainActivity.kt', label: 'Jetpack Compose & CameraX Entry' },
      { path: 'ai/crop_diagnosis_prompt.json', label: 'Multimodal Crop Diagnostic Schema' },
      { path: 'docs/edufutura26_paper.pdf', label: "EduFutura'26 Conference Paper" },
    ],
  },
  {
    id: 'the-blos',
    title: 'THE BLOS — Beyond Line of Sight',
    date: 'Nov 2025',
    category: 'IoT & Hardware',
    badge: '3D SENSING',
    domain: 'Embedded 3D Sensing & AI/ML Perception',
    summary:
      'Wi-Fi 3D laser scanner combining an ESP32, VL53L1X Time-of-Flight sensor, and Python point-cloud meshes.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    problem:
      'Low-cost 3D spatial mapping and beyond-line-of-sight perception remain difficult to deploy on compact embedded and UAV platforms.',
    solution:
      'Engineered a Wi-Fi-enabled 3D laser scanner integrating an ESP32, VL53L1X Time-of-Flight (ToF) sensor, stepper/servo actuation, and Python point-cloud reconstruction (.xyz / MeshLab).',
    impact:
      'Bridges affordable ToF hardware scanning with edge-ready spatial awareness and 3D visualization.',
    techStack: [
      'ESP32',
      'VL53L1X ToF',
      'Stepper Motor',
      'Python',
      'Matplotlib',
      'MeshLab',
    ],
    githubRepo: 'https://github.com/Velvishal/the-blos',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'Scanner Calibration & Kinematics' },
      { path: 'firmware/tof_scanner_esp32.ino', label: 'ESP32 ToF & Stepper Sweep Firmware' },
      { path: 'visualizer/point_cloud_3d.py', label: 'Point-Cloud Reconstruction Script' },
      { path: 'sample_scans/object_mesh.xyz', label: 'Captured 3D Point-Cloud Sample' },
    ],
  },
  {
    id: 'the-rind',
    title: 'THE RIND — Ranger In Danger',
    date: 'Aug 2025',
    category: 'Wireless & DSP',
    badge: 'OFF-GRID RF',
    domain: 'Off-Grid Wireless Communication',
    summary:
      'Decentralized peer-to-peer wireless distress framework built for zero-connectivity forest rescue zones.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    problem:
      'Field rangers and rescue teams operating in remote forest zones face severe cellular dead zones during emergencies.',
    solution:
      'Engineered a decentralized, peer-to-peer wireless distress signaling and messaging framework independent of standard cellular tower infrastructure.',
    impact:
      'Delivers resilient off-grid emergency alerts built for zero-connectivity environments.',
    techStack: [
      'Wireless RF',
      'Peer-to-Peer',
      'Embedded C',
      'Distress Telemetry',
    ],
    githubRepo: 'https://github.com/Velvishal/the-rind',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'P2P Distress Protocol Specification' },
      { path: 'protocol/p2p_alert_frame.h', label: 'Packet Frame & CRC Header' },
      { path: 'firmware/distress_node.c', label: 'Embedded C Node State Machine' },
    ],
  },
  {
    id: 'ofdm-dsp-pipeline',
    title: 'OFDM Transceiver Pipeline',
    date: 'Jun 2024',
    category: 'Wireless & DSP',
    badge: 'DSP SYSTEM',
    domain: 'Digital Signal Processing (DSP)',
    summary:
      'Complete MATLAB OFDM modulation and demodulation pipeline with multipath BER channel performance analysis.',
    imageUrl: '',
    images: [],
    videoUrl: '',
    problem:
      'High-data-rate wireless channels degrade rapidly due to multipath fading and inter-symbol interference (ISI).',
    solution:
      'Implemented and analyzed a complete Orthogonal Frequency Division Multiplexing (OFDM) modulation and demodulation pipeline in MATLAB.',
    impact:
      'Demonstrated measurable spectral efficiency gains and BER performance analysis under simulated noisy channel impairments.',
    techStack: ['MATLAB', 'DSP', 'OFDM', 'Signal Processing', 'BER Analysis'],
    githubRepo: 'https://github.com/Velvishal/ofdm-dsp-pipeline',
    defaultBranch: 'main',
    files: [
      { path: 'README.md', label: 'DSP Pipeline & Modulation Notes' },
      { path: 'matlab/ofdm_tx_rx_sim.m', label: 'OFDM TX/RX Baseband Simulation' },
      { path: 'matlab/channel_ber_plot.m', label: 'AWGN & Multipath BER Curves' },
    ],
  },
];
