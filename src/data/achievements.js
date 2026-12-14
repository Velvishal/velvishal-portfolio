export const ACHIEVEMENT_FILTERS = [
  'All (4)',
  'Best Paper Awards (2)',
  'International (3)',
  'National (1)',
];

export const PATENT_SPOTLIGHT = {
  id: 'the-agnispark',
  projectId: 'the-agnispark',
  badge: 'PATENT PUBLISHED',
  patentNumber: 'PATENT_NUMBER_PENDING',
  date: 'AUG 2025',
  title: 'THE AGNISPARK — Industrial IoT (IIoT) Patent',
  description:
    'Wide-area IIoT hazard & off-grid environmental telemetry architecture with a verified 250m Sub-GHz LoRa transmission range. Patent Published (Indian Patent Journal) • Formally Submitted as a Technical Proposal to the Government of Tamil Nadu.',
  highlights: [
    'Patent Published',
    'Govt. of Tamil Nadu Proposal',
    'Sub-GHz LoRa Telemetry',
  ],
  certificateImage: '/certificates/patent-agnispark.jpeg',
};

export const CONFERENCES = [
  {
    id: 'edufutura-2026',
    conference: "EduFutura'26 — International Conference",
    date: 'Dec 3–4, 2026',
    venue: 'Loyola College of Education, Nungambakkam, Chennai (IQAC)',
    paperTitle:
      'Green Vision: A Multimodal AI and Cloud-Integrated Mobile Architecture for Sustainable Precision Agriculture and Rural Farmer Extension',
    scope: 'International',
    isBestPaper: false,
    badges: ['INTERNATIONAL CONFERENCE'],
    certificateId: null,
    certificateImage: '/certificates/edufutura-2026.jpg',
  },
  {
    id: 'ncietca-2026',
    conference: 'NCIETCA-2026 — 2nd National Conference',
    date: 'Oct 30, 2026',
    venue:
      'Vels Institute of Science, Technology & Advanced Studies (VISTAS), Pallavaram, Chennai',
    paperTitle:
      'An IoT-Based Automated Smart Attendance System Utilizing Edge Vision & Facial Recognition',
    projectTag: 'EYESPARK',
    scope: 'National',
    isBestPaper: true,
    badges: ['BEST PAPER AWARD', 'NATIONAL CONFERENCE'],
    certificateId: null,
    certificateImage: '/certificates/ncietca-2026.jpg',
  },
  {
    id: 'icet-sema-2026',
    conference: 'ICET-SEMA-2026 — International Conference',
    date: 'Oct 10–11, 2026',
    venue:
      'Loyola Institute of Advanced Multidisciplinary Studies (LIAMS), Tirunelveli',
    paperTitle:
      'Offline Voice-Controlled Smart Appliance System utilizing FPGA-Accelerated Binarized Neural Networks',
    projectTag: 'AURASPARK',
    scope: 'International',
    isBestPaper: true,
    badges: ['BEST PAPER AWARD', 'INTERNATIONAL CONFERENCE'],
    certificateId: 'IC059-1',
    certificateImage: '/certificates/icet-sema-2026.jpg',
  },
  {
    id: 'ic-nexgem-26',
    conference: 'IC-NEXGEM-26 — International Conference',
    date: 'Sep 3–4, 2026',
    venue:
      'Dhanalakshmi Srinivasan College of Engineering and Technology (Autonomous), Chennai',
    paperTitle:
      'Integrated Sub-GHz LoRa Telemetry Architecture and Intelligent Edge-AI Framework for Off-Grid Precision Farming',
    projectTag: 'AGNISPARK',
    scope: 'International',
    isBestPaper: false,
    badges: ['INTERNATIONAL CONFERENCE'],
    certificateId: null,
    certificateImage: '/certificates/ic-nexgem-2026.jpeg',
  },
];
