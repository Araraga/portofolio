export type ProjectCategory = 'IoT & Hardware' | 'Full-Stack' | 'UI/UX Design';

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  year: string;
  role: string;
  organization: string;
  period: string;
  status: 'Deployed' | 'Field-Tested' | 'Production' | 'Awarded' | 'Concept';
  category: ProjectCategory;
  featured: boolean;
  has3DModel: 'iopakan' | 'nodus' | null;
  coverImage: string;
  accentColor: string;
  summary: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  background: {
    headline: string;
    narrative: string;
    contextPoints: string[];
  };
  brainstorm: {
    empathy: {
      mindset: string;
      painPoints: string[];
    };
    journey: {
      flow: string;
      bottlenecks: string[];
    };
    principles: {
      title: string;
      desc: string;
    }[];
  };
  architecture: {
    headline: string;
    description: string;
    steps: {
      step: string;
      title: string;
      detail: string;
    }[];
  };
  gallery: {
    src: string;
    caption: string;
    tag: string;
  }[];
  outcome: {
    delivered: string[];
    remains: string[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'iopakan-ioternak',
    title: 'ioPakan & IoTernak',
    shortTitle: 'ioPakan',
    subtitle: 'Smart Automated Poultry Feeder & AI-Assisted Farm Ecosystem',
    year: '2025–2026',
    role: 'Founder, CTO & Product Designer',
    organization: 'IoTernak',
    period: 'Feb 2025 – Sep 2026',
    status: 'Deployed',
    category: 'IoT & Hardware',
    featured: true,
    has3DModel: 'iopakan',
    coverImage: '/images/projects/iopakan/cover.png',
    accentColor: '#16a34a',
    summary:
      'An all-in-one agri-tech hardware and software ecosystem pairing the 3D-engineered ioPakan automated feeder (ESP32, NEMA 23, TB6600, FreeRTOS) with a Flutter control app, MQTTS telemetry, and Groq AI coop advisor — commercialized across poultry farms in Banyumas.',
    stack: [
      'ESP32',
      'FreeRTOS',
      'NEMA 23 + TB6600',
      'Flutter (BLoC)',
      'Node.js / Express',
      'PostgreSQL',
      'HiveMQ MQTTS',
      'Groq AI SDK',
    ],
    metrics: [
      { value: 'IDR 30M+', label: 'Competitive Grants & Venture Funding' },
      { value: '7 Units', label: 'Commercialized & Sold in Banyumas' },
      { value: '3 Iter.', label: 'Field-Tested FreeRTOS Firmware Revisions' },
      { value: 'Top 30', label: 'Pertamuda Energy & Sustainability' },
    ],
    background: {
      headline: 'Manual feeding wastes feed, breaks schedules, and blinds smallholders to coop health.',
      narrative:
        'Small-to-medium poultry farmers in Banyumas rely on manual bucket feeding multiple times a day. Inconsistent portions lead to poor Feed Conversion Ratio (FCR), uneven flock growth, and ammonia buildup that goes unnoticed until mortality spikes.',
      contextPoints: [
        'Farmers juggle feeding, coop sanitation, and record-keeping manually without centralized telemetry.',
        'Off-the-shelf industrial feeders cost tens of millions of rupiah and are too rigid for smallholder coops.',
        'Existing IoT dashboards felt overly technical for daily farm operators checking status on mid-range smartphones.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset:
          'Farmers want dependable automation that feels like an intuitive farm companion — not a complicated engineering console.',
        painPoints: [
          'Feed jamming inside narrow hoppers during humid mornings.',
          'Fear of missed feeding cycles when Wi-Fi drops in rural coops.',
          'Zero visibility into daily feed cost, flock age, and coop air quality in one place.',
        ],
      },
      journey: {
        flow: 'Pair Device → Set Daily Feeding Slots → Monitor Coop Health → Ask AI Advisor → Track Farm Finance',
        bottlenecks: [
          'Complex Wi-Fi provisioning for non-technical users — solved via OTP WhatsApp (Fonnte) + one-tap device binding.',
          'Need for offline resilience — solved with local FreeRTOS schedule execution synced via node-cron & HiveMQ.',
          'Visualizing live coop state quickly — solved with an interactive isometric coop card inside the Flutter home screen.',
        ],
      },
      principles: [
        {
          title: 'Anti-Jam Mechanical Precision',
          desc: 'High-torque NEMA 23 stepper paired with TB6600 driver and custom 3D-printed conical hopper + ribbed dispersion base.',
        },
        {
          title: 'Tactile, Friendly Mobile UX',
          desc: 'Warm farm-first visual hierarchy in Flutter (BLoC) with instant feeding triggers, weather sync (Open-Meteo), and WhatsApp OTP.',
        },
        {
          title: 'Actionable AI Diagnostics',
          desc: 'Groq-powered assistant receives real-time temperature, humidity, ammonia, and flock-day context before answering.',
        },
      ],
    },
    architecture: {
      headline: 'End-to-end hardware, MQTTS telemetry, and decoupled Express backend.',
      description:
        'Every ioPakan unit runs deterministic FreeRTOS tasks separating stepper motor actuation, sensor polling, and MQTTS heartbeat recovery so feeding never stalls even under flaky rural connectivity.',
      steps: [
        {
          step: '01',
          title: 'Hardware & Enclosure',
          detail: 'Custom CAD multi-part hopper, conical pyramid baffle, NEMA 23 bracket, and detachable legs printed for quick coop maintenance.',
        },
        {
          step: '02',
          title: 'Firmware & MQTTS',
          detail: 'ESP32 running FreeRTOS communicating over encrypted HiveMQ MQTTS with automatic reconnect and local schedule fallback.',
        },
        {
          step: '03',
          title: 'Decoupled Backend',
          detail: 'Express.js + PostgreSQL + node-cron scheduler, bcrypt auth, Fonnte WhatsApp OTP, and Groq LLM context injection.',
        },
        {
          step: '04',
          title: 'Flutter Control App',
          detail: 'BLoC state management with interactive coop dashboard, feed scheduling, health logs, and financial tracking.',
        },
      ],
    },
    gallery: [
      { src: '/images/projects/iopakan/cover.png', caption: 'IoTernak App hero paired with the green ioPakan hopper geometry', tag: 'Product Hero' },
      { src: '/images/projects/iopakan/overview.png', caption: 'Hardware & mobile app companion overview in field context', tag: 'Ecosystem' },
      { src: '/images/projects/iopakan/flowchart.png', caption: 'Full mobile & web application flowchart from OTP onboarding to AI assistant', tag: 'System Flow' },
      { src: '/images/projects/iopakan/stack.png', caption: 'Flutter BLoC, Express.js, PostgreSQL, HiveMQ MQTTS, Groq & Fonnte architecture', tag: 'Architecture' },
    ],
    outcome: {
      delivered: [
        'Commercialized and sold 7 hardware units (5 ioPeka air monitors & 2 ioPakan feeders) to real farms in Banyumas.',
        'Won IDR 30M+ in national grants & competitions (PKM 2025, P2MW 2026, 1st Place Business Venture, Top 30 Pertamuda).',
        'Validated 3 iterative firmware releases under continuous humid farm operation.',
      ],
      remains: [
        'Transitioning 3D-printed enclosure panels to injection-molded weatherproof shells for 100+ unit scaling.',
        'Adding solar + LiFePO4 battery backup pack for fully off-grid remote coops.',
      ],
    },
  },
  {
    slug: 'nodus',
    title: 'Nodus',
    shortTitle: 'Nodus',
    subtitle: 'Off-Grid LoRa/GPS Mountain Hiker Safety & Basecamp Telemetry Ecosystem',
    year: '2026',
    role: 'IoT Hardware Engineer & Product Designer',
    organization: 'CV Jenderal Solusi Digital',
    period: 'Jun 2026 – Present',
    status: 'Field-Tested',
    category: 'IoT & Hardware',
    featured: true,
    has3DModel: 'nodus',
    coverImage: '/images/projects/nodus/cover.png',
    accentColor: '#22c55e',
    summary:
      'A rugged clip-on LoRa/GPS hiker tracker (Ø 110×44mm, ESP32-C3 Super Mini, LoRa E220-900T, GPS NEO-6M) paired with a multi-slot Basecamp Charging Station and React telemetry app — field-tested on Mt. Prau (2,565 MDPL) via Patakbanteng.',
    stack: [
      'ESP32-C3 Super Mini',
      'LoRa E220-900T',
      'GPS NEO-6M',
      'FreeRTOS',
      'React Native / Web',
      'PostgreSQL',
      'MQTT',
      'CAD (Ø110×44mm)',
    ],
    metrics: [
      { value: '130', label: 'Reported Missing Hikers (2015–2019)' },
      { value: '52%', label: 'Fatalities Recorded in Blind Spots' },
      { value: 'Rp25.9B', label: 'Annual Mountain Revenue Yet Zero Off-Grid Tracking' },
      { value: '6.81 km', label: 'Live Telemetry Logged at Mt. Prau (2,565 MDPL)' },
    ],
    background: {
      headline: "The problem wasn't just the terrain. It was the blind spot.",
      narrative:
        'Indonesian mountains generate billions in tourism revenue every year, yet once hikers pass cellular coverage, rangers and families lose all visibility. During emergencies, rescue teams search blindly without coordinates while every minute counts.',
      contextPoints: [
        'Conducted direct field interviews and observation at Mt. Prau Basecamp Patakbanteng.',
        '29% missing incident rate with 52% recorded fatalities when hikers stray off trail in fog or hypothermia.',
        'Rangers needed instant zero-config handover at registration desks; hikers needed a rugged clip-on unit with an unmistakable SOS trigger.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset:
          'Hikers fear getting lost offline without a way to signal help; rangers feel intense pressure rescuing without coordinates.',
        painPoints: [
          'Zero cellular signal past mid-elevation and rapid phone battery drain in cold mountain air.',
          'Bulky tracking gear that gets shoved inside backpacks instead of worn accessibly.',
          'Complex interfaces that become unusable during panic, rain, or shivering hands.',
        ],
      },
      journey: {
        flow: '1. Charge at Basecamp Dock → 2. Hand & Share 5-Digit Nodus ID → 3. Clip to Backpack → 4. Live Family & Ranger Monitor',
        bottlenecks: [
          'Manual registration queues at basecamp — solved with a 5-digit Nodus ID that families can enter instantly in the mobile app.',
          'Accidental SOS false alarms — solved mechanically with a hinged safety lid lock guarding the recessed red SOS button.',
          'Unreturned rental units — solved with a visual Basecamp Station rack showing charged/deployed slots at a glance.',
        ],
      },
      principles: [
        {
          title: 'Zero-Setup Clip-On Ergonomics',
          desc: 'Compact Ø110×44mm ribbed weatherproof puck with integrated carabiner loop — clip onto a strap and hike.',
        },
        {
          title: 'Protected Mechanical SOS',
          desc: 'Physical hinged cover prevents accidental presses inside crowds while staying easy to flip open with gloves.',
        },
        {
          title: 'Peace of Mind for Families',
          desc: 'Hikers simply text their 5-digit code (e.g. "76871") before ascending so family members can follow live elevation & trail pins.',
        },
      ],
    },
    architecture: {
      headline: 'Compact internal stackup engineered for long-range LoRa link budget.',
      description:
        'Every millimeter inside the 110mm shell is partitioned to isolate GPS ceramic antenna reception, LoRa E220-900T RF transmission, UPS 18650 battery retention, and the ESP32-C3 Super Mini controller.',
      steps: [
        {
          step: '01',
          title: 'Exploded Hardware Stack',
          detail: 'LoRa E220-900T transceiver, GPS NEO-6M, ESP32-C3 Super Mini, UPS 18650 battery bay, and tactile SOS button module.',
        },
        {
          step: '02',
          title: 'Off-Grid LoRa Packet Protocol',
          detail: 'Periodic latitude, longitude, elevation, battery, and SOS priority packets transmitted to basecamp receiver without GSM.',
        },
        {
          step: '03',
          title: 'Mt. Prau Field Validation',
          detail: 'Tested across 6.813 km ascent/descent (2,096 m – 2,564.5 m, +479.9 m gain, 8h 17m continuous logging).',
        },
        {
          step: '04',
          title: 'Basecamp & Family App',
          detail: 'Real-time elevation profile, active expedition count, trail density heatmap, and instant SOS alerts.',
        },
      ],
    },
    gallery: [
      { src: '/images/projects/nodus/problem.png', caption: 'Field research at Mt. Prau Basecamp Patakbanteng, Empathy Mapping & Journey Mapping', tag: 'Research & Brainstorm' },
      { src: '/images/projects/nodus/ecosystem.png', caption: '4-step operational flow: Charge, Hand, Attach, Monitor', tag: 'User Journey' },
      { src: '/images/projects/nodus/exploded.png', caption: 'Exploded CAD internal assembly: LoRa E220-900T, UPS 18650, ESP32-C3, GPS NEO-6M', tag: 'Hardware CAD' },
      { src: '/images/projects/nodus/blueprint.png', caption: 'Rev. 4 technical drawing (Ø110×44mm), backpack clip ergonomics & Basecamp Station prototype', tag: 'Engineering Blueprint' },
      { src: '/images/projects/nodus/fieldtest.png', caption: 'Live field test at Mt. Prau via Patakbanteng — 6.813 km logged up to 2,564.5 m', tag: 'Field Validation' },
      { src: '/images/projects/nodus/mobile.png', caption: 'Nodus Mobile App for families and rangers using 5-digit Nodus tracker IDs', tag: 'Mobile Experience' },
    ],
    outcome: {
      delivered: [
        'Completed 4 CAD hardware revisions and full 3D-printed PETG field prototypes.',
        'Successfully logged 8 hours 17 minutes of continuous GPS/LoRa telemetry across Mt. Prau (2,565 MDPL).',
        'Built end-to-end Basecamp Web Dashboard + React Mobile companion app.',
      ],
      remains: [
        'Multi-hop LoRa relay repeater nodes for deep valley shadow zones.',
        'IP67 silicone O-ring gasket molding for monsoon-grade waterproofing.',
      ],
    },
  },
  {
    slug: 'sarva-melon-iot',
    title: 'Sarva Melon IoT',
    shortTitle: 'Sarva IoT',
    subtitle: 'Industrial Multi-Sensor Fertigation & Greenhouse Automation',
    year: '2026',
    role: 'IoT Engineer',
    organization: 'PT Sarva Mawa Tara',
    period: 'Jun 2026 – Aug 2026',
    status: 'Deployed',
    category: 'IoT & Hardware',
    featured: true,
    has3DModel: null,
    coverImage: '/images/projects/sarva/cover.png',
    accentColor: '#0ea5e9',
    summary:
      'Designed, wired, programmed (WT32-ETH01, FreeRTOS), and deployed 7 industrial multi-sensor IoT automation panels monitoring pH, TDS, BME680 microclimate, water temperature, and flow rate across commercial melon greenhouses in Central Java.',
    stack: ['WT32-ETH01', 'FreeRTOS', 'pH & TDS Probes', 'BME680', 'Water Flow Sensor', 'Relay Automation', 'Ethernet / HTTP'],
    metrics: [
      { value: '7 Units', label: 'Deployed in Live Melon Greenhouses' },
      { value: '5 Sensors', label: 'pH, TDS, BME680, Water Temp & Flow' },
      { value: 'Ethernet', label: 'Hardwired WT32-ETH01 Reliability' },
      { value: '24/7', label: 'Continuous Fertigation Monitoring' },
    ],
    background: {
      headline: 'Premium greenhouse melons fail fast when nutrient EC/pH drifts even slightly.',
      narrative:
        'Commercial hydroponic melon greenhouses require tight control over nutrient concentration (TDS), acidity (pH), water temperature, and irrigation volume. Relying on Wi-Fi-only hobby boards inside metal-framed greenhouses caused frequent dropouts.',
      contextPoints: [
        'Humidity and nutrient mist corrode unprotected electronics inside greenhouse environments.',
        'Needed deterministic wired Ethernet connectivity (WT32-ETH01) with local LCD 20×4 readout for agronomists.',
        '7 simultaneous units required standardized wiring harnesses and repeatable QA calibration routines.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Greenhouse technicians want to glance at an enclosure door and immediately trust the pH, TDS, and pump state.',
        painPoints: [
          'Unstable Wi-Fi signals inside steel-truss greenhouses.',
          'Sensor drift between pH and TDS probes without structured calibration workflows.',
          'Messy panel wiring making field replacement slow.',
        ],
      },
      journey: {
        flow: 'Power On → Ethernet Handshake → Local 20×4 LCD Live Readout → Automated Pump Relay → Cloud Telemetry',
        bottlenecks: [
          'Analog noise between pH/TDS probes and AC pump relays — mitigated via isolated power routing and pull-up/down filtering.',
          'Field calibration without reflashing — solved with a physical 5-second hold button for local calibration/staging.',
        ],
      },
      principles: [
        { title: 'Industrial Panel Discipline', desc: 'Weather-sealed wall enclosures with clear front LCD telemetry and clean internal power distribution.' },
        { title: 'Wired-First Telemetry', desc: 'WT32-ETH01 Ethernet eliminates wireless packet loss in critical irrigation cycles.' },
        { title: 'Repeatable QA Diagnostics', desc: 'Built structured bench testing across all 7 units prior to greenhouse installation.' },
      ],
    },
    architecture: {
      headline: 'WT32-ETH01 FreeRTOS core driving 5 precision sensors and pump relay actuation.',
      description:
        'A clean schematic bridges I2C (LCD 20×4, BME680), OneWire (DS18B20 water temp), pulse interrupts (water flow meter), and ADC channels (pH & TDS) into a deterministic FreeRTOS polling & control loop.',
      steps: [
        { step: '01', title: 'Circuit & Schematic Design', detail: 'Full Cirkit Designer wiring blueprint mapping isolated 5V power rails, sensor buses, and relay triggers.' },
        { step: '02', title: 'Panel Fabrication', detail: 'Assembled 7 standardized enclosures with front-mounted 20×4 LCD, physical push button, and PG cable glands.' },
        { step: '03', title: 'FreeRTOS Firmware', detail: 'Concurrent sensor filtering, moving-average noise rejection, LCD refresh, and Ethernet telemetry push.' },
        { step: '04', title: 'Field QA & Calibration', detail: 'Verified flow accuracy, pH buffer calibration, and multi-day burn-in testing before deployment.' },
      ],
    },
    gallery: [
      { src: '/images/projects/sarva/cover.png', caption: 'Live greenhouse installation, internal industrial panel layout, and 7 assembled units ready for deployment', tag: 'Field Deployment' },
      { src: '/images/projects/sarva/schematic.png', caption: 'Complete WT32-ETH01 multi-sensor & relay automation schematic', tag: 'Hardware Schematic' },
    ],
    outcome: {
      delivered: [
        'Assembled, calibrated, and deployed 7 full greenhouse automation units across Central Java.',
        'Delivered stable real-time pH, TDS, water flow, water temp, and microclimate telemetry.',
      ],
      remains: [
        'Custom PCB revision to replace point-to-point harness wiring for faster batch assembly.',
      ],
    },
  },
  {
    slug: 'bily-interior-cad',
    title: 'Bily Interior 3D CAD',
    shortTitle: 'Bily Interior',
    subtitle: 'Company Profile, Dynamic Admin CMS & Client-Side 3D CAD Approval Portal',
    year: '2026',
    role: 'Lead Full-Stack Engineer',
    organization: 'Bily Interior Purwokerto',
    period: 'Nov 2026 – Present',
    status: 'Production',
    category: 'Full-Stack',
    featured: true,
    has3DModel: null,
    coverImage: '/images/projects/bily/cover.svg',
    accentColor: '#d97706',
    summary:
      'Architected a full-stack company profile, dynamic Admin CMS, and order-code-based 3D CAD client preview portal using Next.js 15, Three.js, and offline OpenCASCADE WASM (occt-import-js) supporting .step, .stl, .obj, and .glb inspection with direct revision approvals.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Three.js', 'OpenCASCADE WASM', 'Prisma', 'SQLite', 'HMAC-SHA256 / Zod'],
    metrics: [
      { value: '4 Formats', label: 'Client-Side .STEP, .STL, .OBJ & .GLB' },
      { value: '3 Modes', label: 'Solid, Wireframe & X-Ray CAD Views' },
      { value: 'Zero CDN', label: 'Offline OpenCASCADE WASM Parsing' },
      { value: 'E2E Tested', label: 'Hardened Auth & Security Test Suite' },
    ],
    background: {
      headline: 'Interior clients struggled to visualize 2D drawings before expensive fabrication began.',
      narrative:
        'Custom interior and cabinetry clients often requested late-stage revisions because static PDFs failed to convey proportions, spatial depth, and joinery details. Sending raw CAD files required specialized desktop software clients did not own.',
      contextPoints: [
        'Clients needed a zero-login order-code link to inspect their 3D kitchen/interior design directly in the browser.',
        'Designers needed a unified Admin CMS to update portfolio items, testimonials, FAQs, and upload raw .STEP/.GLB CAD models.',
        'File uploads and admin sessions required production-grade security against path traversal and unauthorized access.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Homeowners want to orbit around their future interior with confidence before signing off on production.',
        painPoints: [
          'Cannot open .STEP or .STL files sent over WhatsApp.',
          'Unclear approval status across scattered chat threads.',
          'Slow feedback loops between designer and fabrication workshop.',
        ],
      },
      journey: {
        flow: 'Enter Order Code → Orbit 3D CAD Model → Switch Solid/Wireframe/X-Ray → Approve or Request Revision',
        bottlenecks: [
          'Parsing heavy B-Rep .STEP files in browser — solved with offline OpenCASCADE WASM (`occt-import-js`) tessellation.',
          'Securing client uploads — solved with HMAC-SHA256 HttpOnly cookies, bcryptjs, Zod validation, and path-traversal guards.',
        ],
      },
      principles: [
        { title: 'Zero-Friction 3D Review', desc: 'Clients inspect exact engineering geometry in any modern browser without installing CAD viewers.' },
        { title: 'Hardened by Default', desc: 'Backed by automated E2E and security tests covering auth, upload sanitization, and CMS mutations.' },
        { title: 'Structured Approval Stepper', desc: 'Visual progress tracker ties every 3D revision directly to client sign-off.' },
      ],
    },
    architecture: {
      headline: 'Next.js 15 App Router + Prisma/SQLite + Client-Side WebGL/WASM CAD Engine.',
      description:
        'Separates public marketing pages, protected Admin CMS routes, and an isolated client-side CAD viewport capable of tessellating native engineering STEP geometry locally.',
      steps: [
        { step: '01', title: 'Dynamic CMS & Prisma Schema', detail: 'Full CRUD for site settings, services, portfolio, testimonials, FAQs, and consultation leads.' },
        { step: '02', title: 'WASM + Three.js Viewport', detail: 'Loads .step/.stp via occt-import-js and .stl/.obj/.glb via Three.js loaders with Solid/Wireframe/X-Ray shading.' },
        { step: '03', title: 'Security Hardening', detail: 'HMAC-SHA256 HttpOnly sessions, bcryptjs password hashing, Zod payload validation, and safe file streaming.' },
        { step: '04', title: 'Automated E2E & Security Suite', detail: 'Automated verification scripts guarding API boundaries, auth flows, and upload paths.' },
      ],
    },
    gallery: [
      { src: '/images/projects/bily/cover.svg', caption: 'Interactive 3D CAD Client Preview Portal architecture with Solid, Wireframe & X-Ray inspection modes', tag: '3D CAD Viewport' },
    ],
    outcome: {
      delivered: [
        'Shipped complete company profile, Admin CMS, and 3D CAD client approval portal in Next.js 15.',
        'Verified browser-native .STEP/.STL/.OBJ/.GLB rendering without external cloud conversion costs.',
      ],
      remains: [
        'Adding dimension measurement tape and section-plane slicing inside the client viewport.',
      ],
    },
  },
  {
    slug: 'isyara',
    title: 'Isyara',
    shortTitle: 'Isyara',
    subtitle: 'Gamified Sign Language & Logic Companion for Deaf Learners',
    year: '2025',
    role: 'Lead UI/UX Designer',
    organization: 'FESMARO 2025 (2nd Place National UX)',
    period: 'Mar 2025 – May 2025',
    status: 'Awarded',
    category: 'UI/UX Design',
    featured: true,
    has3DModel: null,
    coverImage: '/images/projects/isyara/cover.png',
    accentColor: '#2563eb',
    summary:
      'Award-winning mobile UX concept (2nd Place FESMARO 2025, Universitas Negeri Malang) combining playful dolphin mascot companionship ("Poris"), logic puzzles ("Pikir"), and interactive sign-language communication games ("Sapa") to make inclusive learning joyful for deaf children.',
    stack: ['Figma', 'User Research', 'Gamification UX', 'Inclusive Design', 'Design System', 'Usability Testing'],
    metrics: [
      { value: '2nd Place', label: 'National UX Design FESMARO 2025' },
      { value: '2 Pillars', label: 'Logic (Pikir) & Sign Communication (Sapa)' },
      { value: 'Mascot UX', label: 'Virtual Companion "Poris" Retention Loop' },
    ],
    background: {
      headline: 'Learning apps for deaf children are often clinical, text-heavy, and emotionally isolating.',
      narrative:
        'Many educational tools treat sign language learning as static flashcard memorization. Deaf learners benefit deeply from visual storytelling, abstract logic play, and emotionally warm feedback loops that bridge communication with peers and family.',
      contextPoints: [
        'Explored how gamified visual cues reduce cognitive friction compared to dense Indonesian text instructions.',
        'Balanced two core developmental needs: logical/abstract thinking and expressive sign-language communication.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Young deaf learners thrive when learning feels like caring for a friend and going on visual adventures.',
        painPoints: [
          'Audio-dependent educational games exclude deaf children by default.',
          'Static sign dictionaries fail to hold attention beyond a few minutes.',
          'Parents and hearing peers lack an approachable bridge to practice together.',
        ],
      },
      journey: {
        flow: 'Greet Poris Mascot → Choose Pikir (Logic) or Sapa (Communication) → Complete Mission → Earn Coins & Care for Poris',
        bottlenecks: [
          'Keeping navigation uncluttered for young learners — solved with a 3-tab bottom bar and oversized illustrated action cards.',
        ],
      },
      principles: [
        { title: 'Visual-First Clarity', desc: 'Every interaction communicates through expressive illustration, color hierarchy, and clear iconography.' },
        { title: 'Dual-Track Mastery', desc: 'Pairs Pikir (cognitive logic puzzles) with Sapa (interactive sign & communication scenarios).' },
        { title: 'Emotional Continuity', desc: 'Virtual pet "Poris" turns daily practice into a rewarding habit loop.' },
      ],
    },
    architecture: {
      headline: 'Playful, accessible design system tailored for young visual learners.',
      description: 'Structured around high-contrast oceanic blues, soft rounded cards, and generous touch targets.',
      steps: [
        { step: '01', title: 'Discovery & Inclusion Audit', detail: 'Mapped communication barriers between deaf learners, teachers, and hearing families.' },
        { step: '02', title: 'Gamification Loop', detail: 'Designed Poris care mechanics, mission progression, and coin rewards.' },
        { step: '03', title: 'High-Fidelity Prototyping', detail: 'Built interactive Figma flows for Pikir logic challenges and Sapa camera/sign recognition.' },
      ],
    },
    gallery: [
      { src: '/images/projects/isyara/cover.png', caption: 'Isyara core experience: Poris companion, Pikir (Logic), and Sapa (Communication)', tag: 'Core Product' },
      { src: '/images/projects/isyara/slide-2.png', caption: 'Visual exploration and inclusive learning flows', tag: 'UX Flow' },
      { src: '/images/projects/isyara/slide-3.png', caption: 'Interactive game screens and visual feedback states', tag: 'UI Screens' },
      { src: '/images/projects/isyara/slide-5.png', caption: 'Design system components and mascot illustrations', tag: 'Design System' },
    ],
    outcome: {
      delivered: [
        'Won 2nd Place in National UX Design Competition FESMARO 2025 at Universitas Negeri Malang.',
        'Delivered a complete interactive Figma prototype validated with usability reviews.',
      ],
      remains: [
        'Integrating on-device MediaPipe hand-landmark sign recognition for real-time Sapa practice.',
      ],
    },
  },
  {
    slug: 'arsip',
    title: 'Arsip',
    shortTitle: 'Arsip',
    subtitle: 'Hyperlocal Physical Book-Sharing & Circular Literacy App',
    year: '2025',
    role: 'UX Researcher & Product Designer',
    organization: 'Independent Case Study',
    period: '2025',
    status: 'Concept',
    category: 'UI/UX Design',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/arsip/cover.png',
    accentColor: '#7c3aed',
    summary:
      'A hyperlocal book-sharing mobile experience designed from primary user interviews to combat book affordability barriers (6.3% of monthly minimum wage per book) and paper waste (11.2% of Indonesia waste composition).',
    stack: ['Figma', 'User Interviews', 'Persona Modeling', 'Information Architecture', 'Mobile UI'],
    metrics: [
      { value: '11.2%', label: 'Paper & Cardboard Share of National Waste' },
      { value: '6.3%', label: 'Monthly Minimum Wage per New Book (5× US)' },
      { value: '76%', label: 'Interviewees Want Nearby Book-Sharing' },
    ],
    background: {
      headline: 'Readers love physical books, yet high prices and shelf clutter stall circular reading.',
      narrative:
        'Through direct interviews with Indonesian book readers alongside SIPSN KLHK environmental data, Arsip uncovers why finished books gather dust while nearby readers struggle to afford new titles.',
      contextPoints: [
        '76% of interviewed readers explicitly wanted an app showing available physical books within a nearby radius.',
        'Buying a single new book consumes ~6.3% of Indonesia’s monthly minimum wage — 5× heavier than in the US (2.5%).',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Readers prefer the tactility of physical books over e-books, but hate wasting money on titles they finish in a week.',
        painPoints: [
          'Finished or dropped books create clutter at home.',
          'Trust and coordination friction when lending books to strangers.',
          'No easy way to browse what neighbors already own.',
        ],
      },
      journey: {
        flow: 'Set Local Radius (e.g. Banyumas) → Browse Nearby Shelves → Request Borrow → Meet & Exchange → Return & Rate',
        bottlenecks: [
          'Discovery friction — solved with radius filters ("Terdekat", "Terbaru") and clean cover-first browsing cards.',
        ],
      },
      principles: [
        { title: 'Neighborhood-First Discovery', desc: 'Surfaces real physical books within walking or short-ride distance.' },
        { title: 'Warm Editorial Minimalism', desc: 'Lets book covers breathe with crisp typography and calm violet accents.' },
        { title: 'Trustworthy Lending Loop', desc: 'Clear borrower status, shelf inventory ("Buku Saya"), and transparent pickup coordination.' },
      ],
    },
    architecture: {
      headline: 'Research-driven IA from interview questions to high-fidelity mobile flows.',
      description: 'Every screen traces directly back to the 7 core interview questions and 3 quantified pain points.',
      steps: [
        { step: '01', title: 'Qualitative Interviews', detail: 'Conducted reader interviews on physical vs. e-book habits, budgets, and lending friction.' },
        { step: '02', title: 'Data Synthesis', detail: 'Combined interview insights with SIPSN KLHK waste statistics and literacy affordability metrics.' },
        { step: '03', title: 'Mobile UI & Prototype', detail: 'Designed Home discovery, local shelf browsing, and personal library management.' },
      ],
    },
    gallery: [
      { src: '/images/projects/arsip/cover.png', caption: 'Arsip mobile app showcased in warm physical bookshelf context', tag: 'Product Showcase' },
      { src: '/images/projects/arsip/research.png', caption: 'User Research board: interview prompts and quantified Indonesian literacy & waste metrics', tag: 'User Research' },
      { src: '/images/projects/arsip/slide-2.png', caption: 'User personas, empathy insights, and problem framing', tag: 'Brainstorm' },
      { src: '/images/projects/arsip/slide-3.png', caption: 'Information architecture and core interaction flows', tag: 'IA & Flows' },
    ],
    outcome: {
      delivered: [
        'Produced a complete end-to-end UX research & mobile UI case study grounded in Indonesian reader data.',
      ],
      remains: [
        'Validating deposit/trust-score mechanics with a local Banyumas university book club pilot.',
      ],
    },
  },
  {
    slug: 'lumina',
    title: 'Lumina',
    shortTitle: 'Lumina',
    subtitle: 'Spatial 3D Isometric Smart Home Control Experience',
    year: '2025',
    role: 'Product & Spatial UI Designer',
    organization: 'Smart Home Exploration',
    period: '2025',
    status: 'Concept',
    category: 'UI/UX Design',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/lumina/cover.png',
    accentColor: '#38bdf8',
    summary:
      'Reimagining smart home control from sterile toggle lists into a living 3D isometric floorplan where every air purifier, AC unit, robot vacuum, and speaker sits exactly where it lives in your home.',
    stack: ['Figma', 'Spatial UI', 'Isometric 3D Art Direction', 'IoT Interaction Design'],
    metrics: [
      { value: '1:1 Map', label: 'Spatial Floorplan Replaces Toggle Lists' },
      { value: '4 Rooms', label: 'Instant Room Switching & Live Status' },
      { value: '0.5s', label: 'Target Tap-to-Actuate Device Control' },
    ],
    background: {
      headline: 'Scrolling through 25 identical toggle cards breaks mental mapping of your own home.',
      narrative:
        'Conventional smart home apps force users to remember arbitrary names like "Living Room AC 2" or "Plug 4". Lumina maps devices directly onto an interactive architectural floorplan with subtle ambient energy lines.',
      contextPoints: [
        'Explores how spatial computing principles make IoT controls immediately legible without reading labels.',
        'Designed to complement real ESP32/MQTT smart-home ecosystems.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Users think of devices by where they are in the room, not by database device IDs.',
        painPoints: [
          'Cognitive overhead scanning long lists of identical switches.',
          'Hard to tell at a glance which rooms still have active appliances.',
        ],
      },
      journey: {
        flow: 'Open Spatial Floorplan → Filter Room Pill → Tap Glowing Device Pin → Adjust State Directly',
        bottlenecks: [
          'Preventing visual clutter in multi-device rooms — solved with soft translucent device nodes and room-level focus pills.',
        ],
      },
      principles: [
        { title: 'Spatial Memory First', desc: 'Position encodes identity — tap the AC on the bedroom wall directly.' },
        { title: 'Ambient Feedback', desc: 'Subtle luminous floor lines visualize active power and airflow states.' },
      ],
    },
    architecture: {
      headline: 'Isometric room canvas paired with clean room-filter navigation.',
      description: 'Built as a calm, airy spatial interface bridging physical IoT architecture and effortless mobile ergonomics.',
      steps: [
        { step: '01', title: 'Spatial Layout Study', detail: 'Rendered clean architectural isometric room geometry with clear sightlines.' },
        { step: '02', title: 'Device Callout System', detail: 'Crafted floating interactive badges for AC, air purifier, smart speaker, and vacuum.' },
      ],
    },
    gallery: [
      { src: '/images/projects/lumina/cover.png', caption: 'Lumina spatial 3D floorplan with glowing IoT device callouts', tag: 'Spatial Concept' },
      { src: '/images/projects/lumina/slide-2.png', caption: 'Detailed room controls and ambient telemetry states', tag: 'Interface Detail' },
    ],
    outcome: {
      delivered: [
        'Created a distinctive spatial IoT UI direction bridging industrial design and mobile ergonomics.',
      ],
      remains: [
        'Prototyping live WebGL floorplan controls connected to an MQTT smart-home broker.',
      ],
    },
  },
  {
    slug: 'catalyst-unsoed',
    title: 'Catalyst Unsoed',
    shortTitle: 'Catalyst',
    subtitle: 'Tech Community Platform & 15-Session UI/UX Curriculum',
    year: '2026',
    role: 'Head of UI/UX & Web Designer',
    organization: 'Catalyst Unsoed',
    period: 'Feb 2026 – Dec 2026',
    status: 'Production',
    category: 'Full-Stack',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/catalyst/cover.png',
    accentColor: '#9333ea',
    summary:
      'Led 6 UI/UX staff at Catalyst Unsoed to design the community web presence and deliver 15 hands-on UI/UX workshops for 50+ university members covering Figma systems, UX research, wireframing, and competition readiness.',
    stack: ['Figma', 'Web Design', 'Design Leadership', 'Curriculum Design', 'Community Systems'],
    metrics: [
      { value: '50+', label: 'Active Members Mentored' },
      { value: '15', label: 'Structured UI/UX Learning Sessions' },
      { value: '6 Staff', label: 'UI/UX Division Team Led' },
    ],
    background: {
      headline: 'Elevating student tech communities from ad-hoc workshops to a cohesive design studio.',
      narrative:
        'Catalyst Unsoed needed a bold digital home to showcase student portfolios, divisions, and project timelines alongside a structured learning track that prepares members for national hackathons and UX competitions.',
      contextPoints: [
        'Built a dark, high-contrast visual identity with crisp portfolio cards and phase-by-phase onboarding timelines.',
        'Standardized mentorship across 15 progressive modules from UI fundamentals to advanced Figma auto-layout.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'New students feel overwhelmed by design tools and want a clear roadmap from zero to competition-ready portfolio.',
        painPoints: [
          'Fragmented tutorials without critique or real project milestones.',
          'Lack of a unified showcase for student engineering and design work.',
        ],
      },
      journey: {
        flow: 'Discover Catalyst → Explore Divisions & Portfolios → Join Onboarding Phase → Ship Competition Projects',
        bottlenecks: [
          'Balancing futuristic visual energy with readable documentation — solved with structured cards and clear phase steppers.',
        ],
      },
      principles: [
        { title: 'Studio-Grade Standards', desc: 'Treats student portfolios with the same editorial polish as professional agencies.' },
        { title: 'Learn by Shipping', desc: 'Every curriculum phase ends with a tangible wireframe, prototype, or critique.' },
      ],
    },
    architecture: {
      headline: 'Unified web showcase paired with progressive division onboarding.',
      description: 'Combines high-impact hero art direction, multi-project carousels, and structured phase timelines.',
      steps: [
        { step: '01', title: 'Brand & Visual Identity', detail: 'Crafted deep ultraviolet & obsidian studio aesthetics with sharp geometric typography.' },
        { step: '02', title: 'Portfolio & Timeline UI', detail: 'Designed interactive project showcases and step-by-step onboarding timelines.' },
        { step: '03', title: '15-Session Mentorship', detail: 'Directed 6 staff to teach UI Intro, Figma Tools, UX Process, UX Writing, and Advanced Prototyping.' },
      ],
    },
    gallery: [
      { src: '/images/projects/catalyst/cover.png', caption: 'Catalyst web platform hero, portfolio showcase cards, and onboarding timeline', tag: 'Web Platform' },
      { src: '/images/projects/catalyst/slide-2.png', caption: 'Extended visual system and division showcase screens', tag: 'Visual System' },
    ],
    outcome: {
      delivered: [
        'Mentored 50+ members across 15 structured UI/UX sessions.',
        'Delivered cohesive web design and division identity for Catalyst Unsoed.',
      ],
      remains: [
        'Expanding open-source component library templates for incoming cohorts.',
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
