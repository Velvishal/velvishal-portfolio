export const SKILL_PRESET_CATEGORIES = [
  'HARDWARE',
  'BOARDS',
  'SOFTWARE',
  'SOFTWARE / SIMULATION',
  'EMBEDDED & IOT',
  'AI & VISION',
  'ROBOTICS',
];

export const DEFAULT_SKILLS = [
  {
    id: 'embedded-system-design',
    name: 'Embedded System Design',
    category: 'HARDWARE',
    sortOrder: 0,
  },
  {
    id: 'pcb-design',
    name: 'PCB Design (EasyEDA, KiCad)',
    category: 'HARDWARE',
    sortOrder: 1,
  },
  {
    id: 'verilog-hdl',
    name: 'Verilog HDL',
    category: 'HARDWARE',
    sortOrder: 2,
  },
  {
    id: 'matlab',
    name: 'MATLAB',
    category: 'SOFTWARE / SIMULATION',
    sortOrder: 3,
  },
  {
    id: 'microcontrollers',
    name: 'Microcontrollers',
    category: 'BOARDS',
    sortOrder: 4,
  },
  {
    id: 'fpga-boards',
    name: 'FPGA Boards',
    category: 'BOARDS',
    sortOrder: 5,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'SOFTWARE',
    sortOrder: 6,
  },
  {
    id: 'c',
    name: 'C',
    category: 'SOFTWARE',
    sortOrder: 7,
  },
  {
    id: 'java',
    name: 'Java',
    category: 'SOFTWARE',
    sortOrder: 8,
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'SOFTWARE',
    sortOrder: 9,
  },
  {
    id: 'iot-iiot',
    name: 'IoT / IIoT',
    category: 'EMBEDDED & IOT',
    sortOrder: 10,
  },
  {
    id: 'ai-ml',
    name: 'AI/ML',
    category: 'AI & VISION',
    sortOrder: 11,
  },
  {
    id: 'opencv',
    name: 'OpenCV',
    category: 'AI & VISION',
    sortOrder: 12,
  },
  {
    id: 'ros-2',
    name: 'ROS 2 (Robotics)',
    category: 'ROBOTICS',
    sortOrder: 13,
  },
  {
    id: 'ai-prompt-engineering',
    name: 'AI Prompt Engineering',
    category: 'AI & VISION',
    sortOrder: 14,
  },
];

export function mapSkillCategoryToTab(category) {
  const normalized = (category || '').trim().toUpperCase();
  if (normalized === 'HARDWARE') return 'Hardware';
  if (normalized === 'BOARDS') return 'Boards';
  if (normalized === 'SOFTWARE' || normalized === 'SOFTWARE / SIMULATION') {
    return 'Software';
  }
  if (normalized === 'EMBEDDED & IOT' || normalized === 'ROBOTICS') {
    return 'Robotics & IoT';
  }
  if (normalized === 'AI & VISION') return 'AI & Vision';
  return normalized || 'Other';
}
