export const PROFILE = {
  firstName: 'arga',
  lastName: 'aryanta',
  fullName: 'Arga Aryanta Indrafata',
  shortName: 'Arga Aryanta',
  monogram: 'AA',
  location: 'Purwokerto, Indonesia',
  timezone: 'Asia/Jakarta',
  cityLabel: 'Purwokerto',
  email: 'argaaryanta920@gmail.com',
  phone: '+62 813 9179 5829',
  whatsappUrl: 'https://wa.me/6281391795829',
  linkedin: 'https://www.linkedin.com/in/argaaryanta',
  github: 'https://github.com/argaaryanta',
  cvUrl: '/cv/CV_Arga_2026.pdf',
  portraitUrl: '/images/arga-portrait.jpg',
  availability: 'Available for work & collaborations',
  roles: ['IoT & Full-Stack Engineer', 'UI/UX Designer'],
  bioShort:
    'Final-year Informatics Engineering undergraduate at Universitas Jenderal Soedirman bridging embedded IoT hardware, full-stack web & mobile systems, and human-centered UI/UX design.',
  bioExtended:
    'I build end-to-end products that live in both the physical and digital world — from designing 3D-printed enclosures and writing FreeRTOS firmware on ESP32, to architecting resilient backend APIs, interactive 3D web experiences, and research-backed interfaces. Founder & CTO of IoTernak with IDR 30M+ in competitive funding and real field deployments across Central Java.',
  highlights: [
    { value: 'IDR 30M+', label: 'Startup & Grant Funding' },
    { value: '14+', label: 'Deployed IoT Hardware Units' },
    { value: '9+', label: 'National Awards & Honors' },
  ],
  experiences: [
    {
      role: 'Founder & Chief Technology Officer (CTO)',
      org: 'IoTernak',
      period: 'Feb 2025 – Sep 2026',
      location: 'Purwokerto',
      points: [
        'Secured IDR 30M+ in competitive funding and grants across national startup programs (PKM, P2MW, Pertamuda, Business Venture Competition).',
        'Commercialized and sold 7 IoT devices (5 ioPeka & 2 ioPakan units) to poultry farms across Banyumas.',
        'Directed hardware architecture, 3 field-tested FreeRTOS firmware iterations, Flutter mobile control app, and Express.js/PostgreSQL backend.',
      ],
    },
    {
      role: 'IT Specialist',
      org: 'Toko Pinjam',
      period: 'Sep 2025 – Present',
      location: 'Purwokerto',
      points: [
        'Co-engineered the full-stack rental platform and admin dashboard for tokopinjam.com (Laravel, Livewire, Alpine.js, Trix, Spatie).',
        'Supports 200+ completed rental transactions and 70+ active community members.',
      ],
    },
    {
      role: 'IoT Engineer',
      org: 'PT Sarva Mawa Tara',
      period: 'Jun 2026 – Aug 2026',
      location: 'Central Java',
      points: [
        'Designed, assembled, programmed (WT32-ETH01, FreeRTOS), and deployed 7 multi-sensor IoT automation units across melon greenhouses.',
        'Integrated pH, TDS, BME680, water flow, and water temperature telemetry with rigorous field QA diagnostics.',
      ],
    },
    {
      role: 'Microcontroller Systems Practicum Assistant',
      org: 'Universitas Jenderal Soedirman',
      period: 'Feb 2026 – Jul 2026',
      location: 'Purwokerto',
      points: [
        'Instructed and mentored 34 undergraduate students across 10 lab sessions covering GPIO, Communication Protocols, ADC/DAC, and RTOS.',
      ],
    },
    {
      role: 'Network Technician Intern',
      org: 'TPID UIN Prof. KH. Saifuddin Zuhri',
      period: 'Dec 2020 – Apr 2021',
      location: 'Purwokerto',
      points: [
        'Installed, configured, and tested LAN infrastructure with 6 access points for the new FEB building.',
      ],
    },
  ],
  organizations: [
    {
      role: 'Head of UI/UX',
      org: 'Catalyst Unsoed',
      period: 'Feb 2026 – Dec 2026',
      summary: 'Led 6 staff to deliver 15 UI/UX learning sessions for 50+ members and facilitated national design competitions.',
    },
    {
      role: 'Head of Graphic Design',
      org: 'HRD Gen Z',
      period: 'May 2025 – Aug 2025',
      summary: 'Directed 8 staff producing 100+ visual assets across Instagram, TikTok, LinkedIn, and Medium.',
    },
    {
      role: 'Staff of Infographics Directorate',
      org: 'BEM Universitas Jenderal Soedirman',
      period: 'Feb 2024 – Dec 2024',
      summary: 'Produced 40+ data-driven visual assets; awarded Staff of the Month.',
    },
    {
      role: 'Programmer Division Intern (KRAI)',
      org: 'Soedirman Robotic Club',
      period: 'Aug 2023 – Nov 2023',
      summary: 'Programmed an omnidirectional robot in C++ across cross-functional mechanical & electrical teams.',
    },
  ],
  education: [
    {
      school: 'Universitas Jenderal Soedirman',
      degree: 'B.Sc. in Informatics Engineering',
      period: '2023 – Present',
      detail: 'GPA: 3.55 / 4.00',
    },
    {
      school: 'SMK Telkom Purwokerto',
      degree: 'Computer and Network Engineering',
      period: '2019 – 2022',
      detail: 'CCNAv7 SRWE, Cisco Cybersecurity, NDG Linux Essentials, PCAP Python',
    },
  ],
  awards: [
    { title: 'Top 30 Energy & Sustainability Startup (ESS) PERTAMUDA', org: 'Pertamina', year: '2026' },
    { title: '1st Place, Business Venture Competition', org: 'Universitas Trunojoyo', year: '2026' },
    { title: 'P2MW 2026 Funding Awardee', org: 'Kemdiktisaintek', year: '2026' },
    { title: 'PKM 2025 Funding Awardee', org: 'Kemdiktisaintek', year: '2025' },
    { title: '2nd Place, UX Design FESMARO 2025', org: 'Universitas Negeri Malang', year: '2025' },
    { title: 'Grand Champion, Gelora PKM Teknik', org: 'BEM Fakultas Teknik Unsoed', year: '2024' },
    { title: 'Best Interface Design, Web Programming Practicum', org: 'Informatika Unsoed', year: '2024' },
  ],
};

export interface ToolkitCard {
  name: string;
  tag: string;
  badge?: string;
  glow: string;
  shortCode: string;
}

export const TOOLKIT_GROUPS: {
  id: string;
  label: string;
  eyebrow: string;
  description: string;
  cards: ToolkitCard[];
}[] = [
  {
    id: 'iot',
    label: 'IoT & Embedded',
    eyebrow: '01 / HARDWARE & FIRMWARE',
    description: 'From breadboard schematics and 3D-printed enclosures to deterministic FreeRTOS firmware in the field.',
    cards: [
      { name: 'ESP32 / C3', tag: 'Microcontroller', glow: '#22c55e', shortCode: 'MCU' },
      { name: 'FreeRTOS', tag: 'Real-Time OS', glow: '#14b8a6', shortCode: 'RT' },
      { name: 'LoRa & GPS', tag: 'Off-Grid RF', glow: '#f97316', shortCode: 'RF' },
      { name: 'MQTT / MQTTS', tag: 'Telemetry', glow: '#a855f7', shortCode: 'MQ' },
      { name: 'C / C++', tag: 'Firmware', glow: '#3b82f6', shortCode: 'C++' },
      { name: 'CAD & 3D Print', tag: 'Enclosure', glow: '#eab308', shortCode: '3D' },
    ],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Web & Mobile',
    eyebrow: '02 / SYSTEMS & INTERFACES',
    description: 'Type-safe web apps, real-time 3D viewports, cross-platform mobile controls, and hardened APIs.',
    cards: [
      { name: 'Next.js 15', tag: 'React Framework', glow: '#ffffff', shortCode: 'NX' },
      { name: 'TypeScript', tag: 'Language', glow: '#3b82f6', shortCode: 'TS' },
      { name: 'Three.js', tag: 'WebGL & CAD', glow: '#f97316', shortCode: 'GL' },
      { name: 'Flutter', tag: 'Mobile App', glow: '#38bdf8', shortCode: 'FL' },
      { name: 'Node & Express', tag: 'Backend API', glow: '#22c55e', shortCode: 'JS' },
      { name: 'Laravel', tag: 'Full-Stack PHP', glow: '#ef4444', shortCode: 'LV' },
    ],
  },
  {
    id: 'design',
    label: 'UI/UX & Visual Craft',
    eyebrow: '03 / RESEARCH TO PROTOTYPE',
    description: 'Empathy mapping, journey architecture, interactive design systems, and tactile editorial direction.',
    cards: [
      { name: 'Figma', tag: 'Design Systems', glow: '#ec4899', shortCode: 'FG' },
      { name: 'User Research', tag: 'Empathy & Flow', glow: '#f59e0b', shortCode: 'UX' },
      { name: 'Prototyping', tag: 'Micro-Motion', glow: '#8b5cf6', shortCode: 'PR' },
      { name: 'Photoshop', tag: 'Visual Craft', glow: '#38bdf8', shortCode: 'PS' },
      { name: 'Design Ops', tag: 'Mentoring 50+', glow: '#22c55e', shortCode: 'DO' },
    ],
  },
];
