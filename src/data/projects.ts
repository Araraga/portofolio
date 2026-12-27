export type ProjectCategory = 'IoT & Hardware' | 'Full-Stack' | 'UI/UX Design';

export interface ProjectLink {
  label: string;
  url: string;
  type?: 'github' | 'live' | 'demo' | 'docs' | 'other';
}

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
  links?: ProjectLink[];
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
    slug: 'iopakan',
    title: 'ioPakan',
    shortTitle: 'ioPakan',
    subtitle: 'Precision Automated Poultry Feeder & Microclimate IoT Hardware',
    year: '2026',
    role: 'Founder, Hardware & CAD Engineer',
    organization: 'IoTernak',
    period: 'Jan 2026 – Oct 2026',
    status: 'Deployed',
    category: 'IoT & Hardware',
    featured: true,
    has3DModel: 'iopakan',
    coverImage: '/images/projects/iopakan-hw/cover.png',
    accentColor: '#16a34a',
    summary:
      'A smart automated poultry feeder that turns NEMA 23 precision dosing, SN04-N closed-loop rotation sensing, and DHT22/MQ-135 microclimate telemetry into zero-waste schedules and healthier flock growth — engineered in Onshape & Plasticity and field-tested across real poultry coops.',
    links: [
      {
        label: 'GitHub — Betternak 3D Web & CMS',
        url: 'https://github.com/Araraga/Betternak-Web',
        type: 'github',
      },
      {
        label: 'GitHub — IoTernak Telemetry Backend',
        url: 'https://github.com/Araraga/ioternak_backend',
        type: 'github',
      },
      {
        label: 'Live — Betternak 3D Showcase',
        url: 'http://149.41.211.110/betternak/',
        type: 'live',
      },
    ],
    stack: [
      'ESP32 Dual-Core',
      'FreeRTOS v2.3',
      'NEMA 23 + TB6600',
      'SN04-N Inductive',
      'DHT22 & MQ-135',
      'Custom PCB (24V)',
      'Onshape & Plasticity',
      'HiveMQ MQTTS + OTA',
    ],
    metrics: [
      { value: '8 Liter', label: 'High-Capacity Dry Feed Hopper (8 kg Load)' },
      { value: '1.5W / 25W', label: 'Ultra-Low Idle vs. Active Motor Draw' },
      { value: '360°', label: 'Even Radial Feed Distribution & Zero Spillage' },
      { value: '18 cm', label: 'Adjustable Modular Height for Growth Stages' },
    ],
    background: {
      headline: 'Industrial feeders cost Rp27M+, while cheap gravity feeders waste feed and foul the coop.',
      narrative:
        'Traditional gravity feeders continuously drop and pile feed into open trays, causing chickens to scratch, scatter, and contaminate expensive feed. Meanwhile, industrial automated feeding lines cost tens of millions of rupiah and are far too complex for smallholder poultry farms.',
      contextPoints: [
        'Gravity-fed troughs trigger scratching behavior that wastes feed and degrades coop hygiene.',
        'Commercial poultry automation systems (Rp26M–Rp28M+) are financially out of reach for smallholder farmers.',
        'Needed a modular, hygienic, high-torque rotating plate mechanism capable of handling up to 8 kg of feed without jamming.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset:
          'Farmers need a simple, rugged machine that dispenses exact portions on schedule — even when rural Wi-Fi drops.',
        painPoints: [
          'Feed jamming inside narrow hoppers under humid tropical coop mornings.',
          'Open-loop motor timers drift in portion weight as hopper fill level changes.',
          'Chicks and mature birds eat at completely different heights, requiring flexible mounting.',
        ],
      },
      journey: {
        flow: 'Fill 8L Hopper → Attach 18cm Legs (Optional) → Sync 10 NVS Schedules → Closed-Loop SN04-N Dispensing → Live Microclimate Telemetry',
        bottlenecks: [
          'Portion drift under varying feed weight — solved with a metal-tagged rotating plate + SN04-N inductive sensor counting exact revolutions.',
          'Power connector dislodging & body alignment — refined across July → October 2026 iterations with power lock, shaft lock, and body lock mechanisms.',
          'Coop Wi-Fi dropouts — solved via Dual-Core FreeRTOS separating networkTask (Core 0) from deterministic feederTask (Core 1) with 10 NVS offline schedule slots.',
        ],
      },
      principles: [
        {
          title: 'Closed-Loop Gram Precision',
          desc: 'SN04-N inductive proximity sensor detects each metal-tagged plate revolution to deliver repeatable, jam-free dosing.',
        },
        {
          title: 'Modular Growth-Stage Ergonomics',
          desc: 'Runs flush on the coop floor for DOC chicks or snaps onto 18 cm detachable legs for mature broilers and layers.',
        },
        {
          title: 'Dual-Core Deterministic Safety',
          desc: 'Core 1 handles homing, RISING interrupts, stepper torque, and safety lock completely independent of Core 0 cloud sync and OTA updates.',
        },
      ],
    },
    architecture: {
      headline: 'Custom 24V PCB, NEMA 23 actuation, and Dual-Core FreeRTOS v2.3 firmware.',
      description:
        'Collaborated with Farhan Ibnu Fajar (Electrical Engineering) to design a custom 24V PCB integrating the TB6600 stepper driver, LM2596HV DC-DC converter, ESP32, SN04-N inductive sensor, DHT22, and MQ-135 ammonia sensor.',
      steps: [
        {
          step: '01',
          title: 'Mechanical CAD & Iterations',
          detail: 'Started Jan 2026 in Onshape & Plasticity; 3D printed v1 in Jun 2026 and iterated through Oct 2026 (narrowed plate, shaft lock, body lock, power lock, sensor bay).',
        },
        {
          step: '02',
          title: 'Custom Electronics & PCB',
          detail: '24V supply with LM2596HV step-down, TB6600 driver for NEMA 23 (up to 8 kg load), SN04-N inductive proximity sensor, DHT22, and MQ-135.',
        },
        {
          step: '03',
          title: 'FreeRTOS Core 0 — networkTask()',
          detail: 'WiFiManager provisioning, automatic offline fallback, HiveMQ MQTTS over TLS, DHT22/MQ-135 telemetry, heartbeat, NTP sync, and OTA firmware updates.',
        },
        {
          step: '04',
          title: 'FreeRTOS Core 1 — feederTask()',
          detail: 'Safety homing, SN04-N RISING interrupt counting, 10 daily NVS schedule slots, NEMA 23 stepper actuation, safety lock, and completion events.',
        },
      ],
    },
    gallery: [
      { src: '/images/projects/iopakan-hw/cover.png', caption: 'ioPakan V3 — 3D-engineered smart poultry feeder with removable top lid and embossed emblem', tag: 'Product Hero' },
      { src: '/images/projects/iopakan-hw/exploded.png', caption: 'Exploded mechanical CAD assembly: lid, 8L hopper, rotating dosing plate, housing, conical baffle, shaft lock & modular legs', tag: 'Exploded CAD' },
      { src: '/images/projects/iopakan-hw/pcb-schematic.png', caption: 'Custom 24V PCB (collaboration with Farhan Ibnu Fajar) and complete ESP32 / TB6600 / SN04-N / DHT22 / MQ-135 architecture', tag: 'Electronics & PCB' },
      { src: '/images/projects/iopakan-hw/freertos.png', caption: 'Dual-Core FreeRTOS v2.3 firmware flowchart separating Core 0 networkTask() and Core 1 feederTask()', tag: 'Firmware Flow' },
      { src: '/images/projects/iopakan-hw/iterations.png', caption: 'Hardware evolution from July 2026 to October 2026: power lock, narrowed shaft-lock plate, body lock & integrated sensors', tag: 'Iterations' },
      { src: '/images/projects/iopakan-hw/specs.png', caption: 'Key hardware specs: Ammonia/Temp/Humidity sensing, zero spillage, 1.5W idle / 25W motor, 360° dispersion, 8L hopper', tag: 'Specifications' },
      { src: '/images/projects/iopakan-hw/mechanics.png', caption: '18 cm adjustable growth-stage height, 8 kg NEMA 23 torque validation & SN04-N closed-loop revolution sensing', tag: 'Mechanical Engineering' },
      { src: '/images/projects/iopakan-hw/fieldtest.png', caption: 'Field-tested across real poultry coops with live flocks in Banyumas', tag: 'Field Validation' },
    ],
    outcome: {
      delivered: [
        'Engineered, 3D-printed, and field-validated multiple ioPakan hardware revisions across real poultry coops.',
        'Commercialized 7 IoTernak hardware units in Banyumas and secured IDR 30M+ in national grants & venture funding.',
        'Achieved jam-free 8 kg load rotation with closed-loop SN04-N gram-level precision and 1.5W idle consumption.',
      ],
      remains: [
        'Transitioning 3D-printed shells to injection-molded weatherproof enclosures for 100+ unit production.',
        'Adding solar + LiFePO4 battery backup for off-grid rural poultry coops.',
      ],
    },
  },
  {
    slug: 'ioternak-app',
    title: 'IoTernak App',
    shortTitle: 'IoTernak App',
    subtitle: 'Flutter Farm Companion App, MQTTS Telemetry Backend & Groq AI Coop Advisor',
    year: '2025–2026',
    role: 'Founder, Full-Stack & Mobile Engineer',
    organization: 'IoTernak',
    period: 'Feb 2025 – Sep 2026',
    status: 'Deployed',
    category: 'Full-Stack',
    featured: true,
    has3DModel: null,
    coverImage: '/images/projects/iopakan/cover.png',
    accentColor: '#16a34a',
    summary:
      'The complete software ecosystem powering ioPakan and smallholder poultry farms — built end-to-end with Flutter (BLoC), Node.js/Express, PostgreSQL, HiveMQ MQTTS over TLS, OTA firmware delivery, Fonnte WhatsApp OTP, Open-Meteo weather sync, and Groq AI ("Prof. Jago") coop advisor.',
    links: [
      {
        label: 'GitHub — Flutter Mobile App',
        url: 'https://github.com/Araraga/ioternak_app',
        type: 'github',
      },
      {
        label: 'GitHub — Node.js & MQTT Backend',
        url: 'https://github.com/Araraga/ioternak_backend',
        type: 'github',
      },
    ],
    stack: [
      'Flutter (BLoC)',
      'Dart',
      'Node.js / Express',
      'PostgreSQL',
      'HiveMQ MQTTS (TLS)',
      'Groq AI SDK',
      'Fonnte WhatsApp OTP',
      'Open-Meteo + node-cron',
    ],
    metrics: [
      { value: 'IDR 30M+', label: 'Competitive Grants & Venture Funding' },
      { value: '10 Slots', label: 'Daily Automated Feed Schedules per Unit' },
      { value: 'MQTTS', label: 'Real-Time TLS Telemetry & OTA Server' },
      { value: 'Top 30', label: 'Pertamuda Energy & Sustainability' },
    ],
    background: {
      headline: 'Existing IoT dashboards felt like cold engineering consoles — not a daily companion for farmers.',
      narrative:
        'Smallholder poultry farmers check their coops on mid-range Android smartphones between physical chores. They needed one warm, friendly app that binds hardware in seconds, schedules feeding slots, monitors ammonia/temperature/humidity, logs farm finances, and explains coop health in plain Indonesian.',
      contextPoints: [
        'Farmers previously tracked feed costs, flock age, mortality, and schedules on paper or scattered chat notes.',
        'Non-technical users struggled with email/password onboarding — solved with Fonnte WhatsApp OTP authentication.',
        'Raw sensor numbers (ppm, °C, %) mean little without actionable poultry husbandry guidance.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset:
          'Farmers want a friendly farm companion that shows coop health at a glance and tells them exactly what to do next.',
        painPoints: [
          'Overly technical IoT graphs that confuse daily farm operators.',
          'Forgetting feeding schedule changes across broiler, layer, and kampung growth phases.',
          'No unified place connecting device telemetry, local weather, financial cashflow, and poultry advice.',
        ],
      },
      journey: {
        flow: 'WhatsApp OTP Login → Select Poultry Type & Flock Size → Pair ioPakan via Device Code → Schedule Feeding & Monitor Coop → Consult Prof. Jago AI',
        bottlenecks: [
          'Complex device provisioning — solved with one-tap device binding code directly inside the Flutter app.',
          'Generic AI chatbots lacking farm context — solved by injecting real-time ammonia, temperature, humidity, weather, and flock-day data into Groq prompts.',
          'Reliable schedule execution & firmware updates — solved with Express.js node-cron scheduler + OTA firmware server bridged over HiveMQ MQTTS.',
        ],
      },
      principles: [
        {
          title: 'Playful, Warm Isometric UX',
          desc: 'Interactive isometric coop home screen turns real-time sensor health and flock status into an immediately readable visual world.',
        },
        {
          title: 'Context-Aware AI Advisor ("Prof. Jago")',
          desc: 'Groq LLM receives live coop microclimate, ammonia levels, and flock age to give tailored ventilation and feeding recommendations.',
        },
        {
          title: 'Full Farm Operations in One App',
          desc: 'Unifies hardware control, 10-slot feed scheduler, Open-Meteo Purwokerto weather advisories, and financial profit/expense ledgers.',
        },
      ],
    },
    architecture: {
      headline: 'Flutter BLoC client talking to a decoupled Node.js backend and HiveMQ Cloud TLS broker.',
      description:
        'The Express.js backend orchestrates REST APIs, a persistent HiveMQ MQTTS bridge, node-cron scheduling, OTA firmware distribution, Fonnte WhatsApp OTP, and Groq AI context injection backed by PostgreSQL.',
      steps: [
        {
          step: '01',
          title: 'Flutter (BLoC) Mobile Client',
          detail: 'Onboarding wizard (commodity, flock size, region), isometric coop dashboard, device pairing, schedule picker, weather guide, and finance ledger.',
        },
        {
          step: '02',
          title: 'Node.js / Express REST & Scheduler',
          detail: 'Handles JWT/bcrypt auth, Fonnte WhatsApp OTP, PostgreSQL persistence, node-cron feed triggers, and OTA firmware hosting.',
        },
        {
          step: '03',
          title: 'HiveMQ Cloud MQTTS Bridge',
          detail: 'Bi-directional MQTT over TLS linking mobile commands and live DHT22/MQ-135 sensor streams to every deployed ioPakan unit.',
        },
        {
          step: '04',
          title: 'Groq AI & External Services',
          detail: 'Injects live coop telemetry into Groq AI ("Prof. Jago") alongside Open-Meteo local weather forecasts.',
        },
      ],
    },
    gallery: [
      { src: '/images/projects/ioternak-app/app-screens.png', caption: 'IoTernak Flutter UI: isometric coop home, onboarding wizard, farm finance, weather advisory, ioPakan pairing, schedule modal & Prof. Jago AI', tag: 'Mobile UI' },
      { src: '/images/projects/ioternak-app/cloud-arch.png', caption: 'End-to-end cloud architecture: ioPakan ↔ HiveMQ Cloud MQTTS ↔ Node.js Backend (Groq, Fonnte, OTA) ↔ Flutter Client', tag: 'Cloud Architecture' },
      { src: '/images/projects/iopakan/flowchart.png', caption: 'Complete application user & system flowchart from OTP onboarding to AI assistant', tag: 'System Flow' },
      { src: '/images/projects/iopakan/stack.png', caption: 'Flutter BLoC, Express.js, PostgreSQL, HiveMQ MQTTS, Groq & Fonnte technology stack', tag: 'Tech Stack' },
    ],
    outcome: {
      delivered: [
        'Built the entire Flutter mobile app and Node.js/PostgreSQL/MQTTS backend powering live ioPakan deployments.',
        'Delivered real-time coop monitoring, 10-slot feed scheduling, financial tracking, and Prof. Jago AI diagnostics.',
        'Won national grants & awards (PKM 2025, P2MW 2026, 1st Place Business Venture, Top 30 Pertamuda).',
      ],
      remains: [
        'Adding multi-coop team roles for commercial farm operators managing 5+ feeders simultaneously.',
        'Expanding automated FCR (Feed Conversion Ratio) forecasting analytics.',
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
      'A rugged clip-on LoRa/GPS hiker tracker (Ø 110×44mm, ESP32-C3 Super Mini, LoRa E220-900T, GPS NEO-6M) paired with an ESP8266 OLED Basecamp Gateway, MQTT backend, Leaflet Command Center web dashboard, and React Native app — field-tested on Mt. Prau (2,565 MDPL) via Patakbanteng.',
    links: [
      {
        label: 'GitHub — Tracker Firmware (ESP32/LoRa)',
        url: 'https://github.com/Araraga/nodus-firmware',
        type: 'github',
      },
      {
        label: 'GitHub — Basecamp Gateway (ESP8266)',
        url: 'https://github.com/Araraga/nodus-basecamp',
        type: 'github',
      },
      {
        label: 'GitHub — MQTT & REST Backend',
        url: 'https://github.com/Araraga/nodus-backend',
        type: 'github',
      },
      {
        label: 'GitHub — Command Center Web',
        url: 'https://github.com/Araraga/nodus-web',
        type: 'github',
      },
      {
        label: 'GitHub — Mobile App (React Native)',
        url: 'https://github.com/Araraga/nodus-mobile',
        type: 'github',
      },
    ],
    stack: [
      'ESP32-C3 Super Mini',
      'LoRa E220-900T',
      'GPS NEO-6M',
      'ESP8266 Gateway',
      'React Native (Expo)',
      'React + Leaflet',
      'Node.js + MQTT',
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
          detail: 'Periodic latitude, longitude, elevation, battery, and SOS priority packets transmitted to the ESP8266 OLED Basecamp Gateway without GSM.',
        },
        {
          step: '03',
          title: 'Mt. Prau Field Validation',
          detail: 'Tested across 6.813 km ascent/descent (2,096 m – 2,564.5 m, +479.9 m gain, 8h 17m continuous logging).',
        },
        {
          step: '04',
          title: 'Basecamp & Family App',
          detail: 'Real-time Leaflet Command Center, elevation profile, active expedition count, and React Native family tracking app.',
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
        'Built end-to-end 5-repository ecosystem: Tracker Firmware, Basecamp Gateway, MQTT Backend, Command Center Web & Mobile App.',
      ],
      remains: [
        'Multi-hop LoRa relay repeater nodes for deep valley shadow zones.',
        'IP67 silicone O-ring gasket molding for monsoon-grade waterproofing.',
      ],
    },
  },
  {
    slug: 'turbion-calibre-t130',
    title: 'Turbion Calibre T-130',
    shortTitle: 'Turbion T-130',
    subtitle: 'Skeletonized One-Minute Mechanical Desk Tourbillon (Parametric CAD & Horology)',
    year: '2026',
    role: 'Mechanical & Parametric CAD Engineer',
    organization: 'Independent Horology Engineering',
    period: '2026',
    status: 'Production',
    category: 'IoT & Hardware',
    featured: true,
    has3DModel: null,
    coverImage: '/images/projects/turbion/cover.png',
    accentColor: '#eab308',
    summary:
      'A fully parametric, manufacturable One-Minute Mechanical Desk Tourbillon (138 × 153 × 53.95 mm) engineered in Python/OpenCASCADE with 32 unique STEP/STL parts, 40/40 verified valid B-Rep solids, a 2.0 Hz (14,400 vph) Swiss Lever Club-Tooth Escapement, 60:1 tourbillon cage, and 12:1 true-involute motion works.',
    links: [
      {
        label: 'GitHub — CAD Assembly, STEP/STL & Specs',
        url: 'https://github.com/Araraga/turbion-calibre-t130',
        type: 'github',
      },
    ],
    stack: [
      'Python Parametric CAD',
      'OpenCASCADE (OCP)',
      'STEP / STL Manufacturing',
      'Involute Gear Math',
      'Swiss Lever Escapement',
      'FDM / SLA / CNC DFM',
    ],
    metrics: [
      { value: '32 Parts', label: 'Unique STEP + STL Parts (64 Files + Full Assembly)' },
      { value: '40 / 40', label: 'Verified Watertight OpenCASCADE B-Rep Solids' },
      { value: '2.0 Hz', label: '14,400 vph Swiss Lever Club-Tooth Escapement' },
      { value: '60 : 1', label: 'Exact One-Minute Tourbillon & 12:1 Motion Works' },
    ],
    background: {
      headline: 'Translating haute-horlogerie tourbillon kinematics into a manufacturable, zero-binding desk calibre.',
      narrative:
        'Mechanical tourbillons are famously unforgiving: microscopic gear profile errors or excessive friction cause the escapement to stall immediately. Turbion Calibre T-130 was engineered from first-principles horology math so every tooth, bridge, and cage bearing can be manufactured on FDM/SLA printers or CNC brass/steel.',
      contextPoints: [
        'Full 138 × 153 × 53.95 mm desk-scale architecture with skeletonized 124 mm mainplate exposing the entire going train.',
        'True involute spur gear geometry (20° pressure angle) with controlled 0.16–0.22 mm backlash prevents print-tolerance binding.',
        'Every single part verified programmatically for watertight B-Rep validity (`open_shell_count = 0`).',
      ],
    },
    brainstorm: {
      empathy: {
        mindset:
          'Makers and horology enthusiasts want an open, deeply documented mechanical masterpiece that actually meshes and ticks cleanly.',
        painPoints: [
          'Decorative 3D-printed watch models that use fake non-involute teeth and jam during assembly.',
          'Missing BOMs, print tolerances, and assembly order across complex multi-part mechanical kits.',
          'Fragile high-frequency hairsprings that fatigue quickly in desktop-scale polymers.',
        ],
      },
      journey: {
        flow: 'Parametric Gear & Kinematics Math → OpenCASCADE B-Rep Generation → 40-Solid Geometry Validation → STEP/STL Export → Assembly Guide',
        bottlenecks: [
          'Escapement longevity at desk scale — solved by tuning oscillation to 2.0 Hz (14,400 vph / 120 bpm) for dramatic visual motion and reduced gear wear.',
          'Manual winding ergonomics — solved with a 1:45 o’clock (37.52°) manual winding crown driving a dual-stage contrate crown wheel, 32T ratchet wheel, and integrated spring click pawl.',
        ],
      },
      principles: [
        {
          title: 'True Horological Ratios',
          desc: 'Exact 60:1 tourbillon rotation from the center wheel and exact 12:1 cannon-pinion to hour-wheel motion works.',
        },
        {
          title: 'Zero-Defect B-Rep Rigor',
          desc: 'All 40 solids programmatically verified watertight in OpenCASCADE with controlled 0.16–0.22 mm meshing backlash.',
        },
        {
          title: 'Print & CNC Ready',
          desc: 'Ships with complete BOM, 64 individual STEP/STL part files, full assembly, and step-by-step horology assembly guide.',
        },
      ],
    },
    architecture: {
      headline: 'Complete mechanical watchmaking architecture from winding crown to 40mm tourbillon cage.',
      description:
        'Organizes the calibre into four precision mechanical subsystems: manual crown winding, mainspring barrel & going train, 12:1 motion works, and the 6 o’clock bridged one-minute tourbillon carriage.',
      steps: [
        {
          step: '01',
          title: 'Manual Crown Winding',
          detail: '1:45 o’clock (37.52°) crown driving dual-stage contrate wheel, barrel winding gear, 32T ratchet wheel, and spring-guided click pawl.',
        },
        {
          step: '02',
          title: 'Going Train & 12:1 Motion Works',
          detail: 'True 20° involute spur gears: Cannon Pinion (10T) → Minute Wheel (30T) / Minute Pinion (8T) → Hour Wheel (32T).',
        },
        {
          step: '03',
          title: 'One-Minute Tourbillon & Escapement',
          detail: '40.0 mm skeletonized cage at 6 o’clock housing a 15-tooth Swiss Lever Club-Tooth Escapement, pallet fork, and impulse roller at 2.0 Hz.',
        },
        {
          step: '04',
          title: 'Automated Verification & Renders',
          detail: 'Python CAD pipeline validates 40/40 B-Rep solids, exports STEP/STL packages, and generates studio horology renders.',
        },
      ],
    },
    gallery: [
      { src: '/images/projects/turbion/cover.png', caption: 'Turbion Calibre T-130 studio hero render — skeletonized mainplate, desk stand, and 6 o’clock tourbillon cage', tag: 'Studio Render' },
      { src: '/images/projects/turbion/dial-top.png', caption: 'Top dial view showing concentric involute gear train, winding crown at 1:45, and 40mm tourbillon bridge', tag: 'Dial Architecture' },
    ],
    outcome: {
      delivered: [
        'Engineered 32 unique parametric CAD parts (64 STEP/STL files) + full 40-solid watertight assembly.',
        'Authored comprehensive horology specification, BOM, and FDM/SLA/CNC manufacturing & assembly guide.',
      ],
      remains: [
        'CNC-machined brass and stainless-steel showcase build with sapphire crystal exhibition bezel.',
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
    links: [],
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
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Araraga/bily-interior-purwokerto',
        type: 'github',
      },
    ],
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
    slug: 'atmalab-uaj',
    title: 'AtmaLab UAJ',
    shortTitle: 'AtmaLab',
    subtitle: 'Integrated Laboratory & Equipment Borrowing System with K3 Compliance',
    year: '2026',
    role: 'Full-Stack Web Developer',
    organization: 'Universitas Atma Jaya',
    period: '2026',
    status: 'Production',
    category: 'Full-Stack',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/atmalab/cover.svg',
    accentColor: '#10b981',
    summary:
      'An integrated laboratory room and equipment borrowing web application for Universitas Atma Jaya built with Next.js 16 (Turbopack), React 19, TypeScript, and Tailwind CSS v4 — structured around K3 safety compliance for food-processing, thermal, and cold-chain storage equipment.',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Araraga/atmalab-uaj',
        type: 'github',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Context API', 'Lucide Icons', 'K3 Compliance'],
    metrics: [
      { value: 'Next.js 16', label: 'App Router + Turbopack Architecture' },
      { value: 'K3 Ready', label: 'Built-In Safety & SOP Verification Flow' },
      { value: 'RBAC', label: 'Role-Based Student, Assistant & Admin Modules' },
    ],
    background: {
      headline: 'Paper logbooks cannot enforce K3 safety standards for thermal and cold-chain lab equipment.',
      narrative:
        'University food-processing and thermal laboratories manage high-risk equipment (autoclaves, ovens, cold-chain freezers) shared across dozens of practicum groups. Manual borrowing forms created booking collisions and missed K3 safety checks.',
      contextPoints: [
        'Needed clear booking traceability across equipment units, laboratory rooms, and user roles.',
        'Required K3 safety indicators and operational checklists embedded directly into the borrowing flow.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Lab assistants need instant visibility over who holds each instrument and whether K3 prerequisites were cleared.',
        painPoints: [
          'Double-booked thermal and cold-chain lab slots.',
          'Slow manual approval and return verification.',
          'Unclear real-time equipment availability for students.',
        ],
      },
      journey: {
        flow: 'Select Role Workspace → Browse Lab Rooms & Equipment → Complete K3 Checklist → Submit Booking → Return & Audit',
        bottlenecks: [
          'Keeping complex lab schedules scannable — solved with a high-contrast emerald Bento-Grid layout and monospace booking/temperature indicators.',
        ],
      },
      principles: [
        { title: 'K3-First Ergonomics', desc: 'Embeds occupational safety checks directly into the reservation workflow rather than treating them as afterthoughts.' },
        { title: 'Role-Based Clarity', desc: 'Dedicated workspace modules managed cleanly through a centralized TypeScript LabProvider.' },
      ],
    },
    architecture: {
      headline: 'Single-Page Workspace with Role-Based Module Separation in Next.js 16 + TypeScript.',
      description:
        'Strict TypeScript domain models (`User`, `Equipment`, `Booking`, `LabRoom`) flow through a centralized `LabProvider` context with persistent state and Tailwind CSS v4 bento styling.',
      steps: [
        { step: '01', title: 'Typed Domain Models', detail: 'Enforced strict interfaces for equipment categories (food processing, thermal, cold-chain), K3 flags, and booking lifecycles.' },
        { step: '02', title: 'Role-Based Workspace', detail: 'Separated student borrowing views from lab assistant & admin approval/audit modules.' },
        { step: '03', title: 'Bento-Grid UI System', detail: 'Crafted emerald-accented Tailwind v4 bento grids with Geist & Geist Mono telemetry badges.' },
      ],
    },
    gallery: [
      { src: '/images/projects/atmalab/cover.svg', caption: 'AtmaLab UAJ — Integrated Laboratory & K3 Compliance Platform (swap screenshot via Admin CMS)', tag: 'System Overview' },
    ],
    outcome: {
      delivered: [
        'Delivered a complete Next.js 16 + React 19 laboratory & equipment borrowing platform tailored to UAJ K3 standards.',
      ],
      remains: [
        'Connecting PostgreSQL + institutional SSO for campus-wide multi-faculty deployment.',
      ],
    },
  },
  {
    slug: 'betternak-web',
    title: 'Betternak Web & CMS',
    shortTitle: 'Betternak Web',
    subtitle: 'Interactive Three.js 3D CAD Showcase & Express Admin CMS for ioPakan',
    year: '2026',
    role: 'Full-Stack & WebGL Engineer',
    organization: 'IoTernak / Betternak',
    period: '2026',
    status: 'Deployed',
    category: 'Full-Stack',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/betternak/cover.svg',
    accentColor: '#22c55e',
    summary:
      'A decoupled 3D product showcase and dynamic Content Management System for the Betternak • ioPakan Smart Feeder — pairing a Three.js + GSAP + Vite WebGL 8-part anatomy explorer & pellet cascade physics simulation with an Express.js Admin CMS and media library.',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Araraga/Betternak-Web',
        type: 'github',
      },
      {
        label: 'Live 3D Showcase',
        url: 'http://149.41.211.110/betternak/',
        type: 'live',
      },
    ],
    stack: ['Three.js', 'GSAP', 'Vite', 'Draco 3D', 'Node.js / Express', 'Dynamic JSON CMS', 'Media Upload API'],
    metrics: [
      { value: '8 Parts', label: 'Interactive 3D CAD Anatomy Explorer' },
      { value: 'Physics', label: 'Real-Time WebGL Pellet Cascade Simulation' },
      { value: 'Full CMS', label: 'Dynamic Copy, Specs, Gallery & WhatsApp Orders' },
    ],
    background: {
      headline: 'Selling hardware online requires letting buyers inspect the internal engineering in 3D.',
      narrative:
        'Static product photos fail to explain why ioPakan’s rotating dosing plate and conical baffle outperform cheap gravity feeders. Betternak Web turns the actual CAD assembly into an interactive WebGL showroom backed by a non-technical Admin CMS for the business team.',
      contextPoints: [
        'Separated `betternak-website` (Vite + Three.js + GSAP) from `betternak-admin` (Express CMS + media uploads).',
        'Enabled non-technical team members to update specs, gallery photos, and WhatsApp order flows without touching code.',
      ],
    },
    brainstorm: {
      empathy: {
        mindset: 'Prospective farm buyers want to see how the feeder works inside and order immediately via WhatsApp.',
        painPoints: [
          'Hard to communicate internal anti-jam mechanics through 2D brochures.',
          'Frequent copy, pricing, and field-photo updates required developer intervention.',
        ],
      },
      journey: {
        flow: 'Scroll 3D CAD Anatomy → Watch Pellet Cascade Physics → Inspect Technical Specs & Farm Gallery → Order via WhatsApp',
        bottlenecks: [
          'Large 3D CAD assets slowing initial page load — solved with Draco mesh compression and progressive content hydration.',
        ],
      },
      principles: [
        { title: 'Interactive 3D Storytelling', desc: 'GSAP scroll timelines drive real Three.js exploded anatomy and pellet cascade physics.' },
        { title: 'Zero-Code Content Ops', desc: 'Dedicated Express Admin SPA controls hero copy, specs, anatomy callouts, gallery media, and WhatsApp CTAs.' },
      ],
    },
    architecture: {
      headline: 'Decoupled Vite + Three.js frontend hydrated live from a Node.js / Express CMS.',
      description:
        'Deployed live under Nginx + PM2 with isolated subpath routing (`/betternak/` and `/betternak-admin/`) and direct static media caching.',
      steps: [
        { step: '01', title: 'Three.js + GSAP 3D Showroom', detail: 'Draco-compressed ioPakan GLB, 8-component exploded anatomy, and real-time pellet cascade simulation.' },
        { step: '02', title: 'Express Admin CMS & Media Library', detail: 'REST APIs for dynamic text, specs, gallery uploads, and 3D asset management stored in `content.json`.' },
        { step: '03', title: 'Production VPS Deployment', detail: 'Served behind Nginx with 30-day upload caching and zero conflict alongside IoTernak services.' },
      ],
    },
    gallery: [
      { src: '/images/projects/betternak/cover.svg', caption: 'Betternak Web — Three.js 3D CAD Showcase & Express Admin CMS (swap screenshot via Admin CMS)', tag: 'WebGL & CMS' },
    ],
    outcome: {
      delivered: [
        'Deployed live 3D hardware showcase and Express Admin CMS supporting real Betternak / ioPakan commercialization.',
      ],
      remains: [
        'Adding interactive AR Quick Look / WebXR placement so farmers can preview ioPakan scale inside their coop.',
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
    links: [],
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
    subtitle: 'Hyperlocal Physical Book-Sharing & Lending Android App (Kotlin + Jetpack Compose)',
    year: '2025–2026',
    role: 'UX Researcher, Product Designer & Android Developer',
    organization: 'Independent Product',
    period: '2025 – 2026',
    status: 'Production',
    category: 'UI/UX Design',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/arsip/cover.png',
    accentColor: '#7c3aed',
    summary:
      'A hyperlocal book-sharing Android app designed from primary user interviews and built natively with Kotlin, Jetpack Compose, Hilt, Firebase, Cloudinary, and interactive ArcGIS maps to combat book affordability barriers (6.3% of monthly minimum wage per book) and paper waste (11.2% of Indonesia waste composition).',
    links: [
      {
        label: 'GitHub — Android App (Kotlin / Compose)',
        url: 'https://github.com/Araraga/arsip-book-sharing',
        type: 'github',
      },
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Hilt (DI)', 'Firebase', 'Cloudinary', 'ArcGIS Maps', 'Figma', 'User Research'],
    metrics: [
      { value: '11.2%', label: 'Paper & Cardboard Share of National Waste' },
      { value: '6.3%', label: 'Monthly Minimum Wage per New Book (5× US)' },
      { value: '76%', label: 'Interviewees Want Nearby Book-Sharing' },
    ],
    background: {
      headline: 'Readers love physical books, yet high prices and shelf clutter stall circular reading.',
      narrative:
        'Through direct interviews with Indonesian book readers alongside SIPSN KLHK environmental data, Arsip uncovers why finished books gather dust while nearby readers struggle to afford new titles — and brings the UX research all the way into a native Android implementation.',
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
        flow: 'Set Local Radius (e.g. Banyumas) → Browse Nearby Shelves on ArcGIS Map → Request Borrow → Meet & Exchange → Return & Rate',
        bottlenecks: [
          'Discovery friction — solved with radius filters ("Terdekat", "Terbaru"), interactive ArcGIS maps, and clean cover-first browsing cards.',
        ],
      },
      principles: [
        { title: 'Neighborhood-First Discovery', desc: 'Surfaces real physical books within walking or short-ride distance.' },
        { title: 'Warm Editorial Minimalism', desc: 'Lets book covers breathe with crisp typography and calm violet accents.' },
        { title: 'Trustworthy Lending Loop', desc: 'Clear borrower status, shelf inventory ("Buku Saya"), and transparent pickup coordination.' },
      ],
    },
    architecture: {
      headline: 'Research-driven UX implemented in MVVM Kotlin + Jetpack Compose + Firebase.',
      description: 'Every screen traces directly back to the 7 core interview questions and 3 quantified pain points, powered by Hilt DI, Firebase backend, Cloudinary media hosting, and ArcGIS Maps.',
      steps: [
        { step: '01', title: 'Qualitative Interviews & Data Synthesis', detail: 'Combined reader interviews with SIPSN KLHK waste statistics and literacy affordability metrics.' },
        { step: '02', title: 'Mobile UI & Prototype', detail: 'Designed Home discovery, local shelf browsing, and personal library management in Figma.' },
        { step: '03', title: 'Native Android Engineering', detail: 'Built MVVM Kotlin + Jetpack Compose app with Hilt DI, Firebase auth/database, Cloudinary covers, and ArcGIS Maps.' },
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
        'Produced a complete end-to-end UX research case study and shipped the native Kotlin/Jetpack Compose Android app.',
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
    links: [],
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
    links: [],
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
