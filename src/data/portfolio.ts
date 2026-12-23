export type ProjectCategory =
  | "All"
  | "IoT & Embedded"
  | "Power Electronics"
  | "Smart Grid"
  | "Automation";

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  isFlagshipWorkspace?: boolean;
  status: "Deployed" | "Prototype" | "Simulation" | "Lab Build";
  year: string;
  image: string;
  imageAlt: string;
  accent: "cyan" | "amber" | "emerald";
  summary: string;
  description: string;
  specs: { label: string; value: string }[];
  architecture: ArchitectureStage[];
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  code: string;
  accent: "cyan" | "amber" | "emerald";
  description: string;
  skills: string[];
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  tag: string;
  description: string;
  highlights: string[];
}

/**
 * Single source of truth for Elangovan.G.R's portfolio.
 * Update email, college name, social URLs, and project links here.
 */
export const PROFILE = {
  name: "ELANGOVAN.G.R",
  displayName: "Elangovan G R",
  initials: "E·GR",
  role: "Electrical & Electronics Engineering Student",
  headline: "Engineering intelligent power, embedded telemetry, and next-gen control systems.",
  availability: "OPEN FOR INTERNSHIPS & R&D",
  location: "Tamil Nadu, India",
  institution: "B.E. Electrical & Electronics Engineering",
  graduationWindow: "Edit Year · e.g. 2023–2027",
  // Replace with your real contact details:
  email: "elangovan.gr@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  resumeUrl: "#contact",
  metrics: [
    { value: "06+", label: "Engineered Systems", unit: "LAB & CLOUD" },
    { value: "3-Φ", label: "Core Focus Area", unit: "POWER & IOT" },
    { value: "415V", label: "Motor Telemetry Domain", unit: "AC SYSTEMS" },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "IoT & Embedded",
  "Power Electronics",
  "Smart Grid",
  "Automation",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "motor-monitoring-system",
    code: "SYS-01",
    title: "ESP32 Three-Phase Motor Monitoring System",
    subtitle: "Industrial IoT telemetry with AWS IoT Core, DynamoDB & Next.js PWA",
    category: "IoT & Embedded",
    featured: true,
    isFlagshipWorkspace: true,
    status: "Deployed",
    year: "2026",
    image: "/images/project-motor-iot.jpg",
    imageAlt: "Precision matte-black PCB with microcontroller and glowing cyan-emerald telemetry traces",
    accent: "cyan",
    summary:
      "End-to-end monitoring stack for a three-phase induction motor combining an ESP32 telemetry node, serverless AWS Lambda API, DynamoDB history storage, and an installable Next.js PWA dashboard.",
    description:
      "Built from the workspace monorepo (Motor-Monitoring-Backend + motor-monitoring-dashboard). Operators trigger manual on-demand acquisition via GET DATA, which publishes a refresh command through AWS IoT Core and polls DynamoDB (MotorReadings1) until a fresh timestamp arrives. Separates real DHT11 thermal/humidity readings from simulated current and tri-axis vibration channels for full engineering transparency.",
    specs: [
      { label: "Edge Node", value: "ESP32 + DHT11" },
      { label: "Cloud API", value: "AWS Lambda + Express" },
      { label: "Datastore", value: "DynamoDB (MotorReadings1)" },
      { label: "Frontend", value: "Next.js PWA + Recharts" },
    ],
    architecture: [
      { label: "Sensors", detail: "DHT11 + 3-Φ Current & Vibration" },
      { label: "Edge MCU", detail: "ESP32 Telemetry & MQTT Publish" },
      { label: "Cloud Core", detail: "AWS IoT Core → Lambda → DynamoDB" },
      { label: "Operator UI", detail: "Next.js PWA · Manual GET DATA" },
    ],
    highlights: [
      "Manual on-demand acquisition with bounded polling (1.5s interval, 20s timeout) preventing stale telemetry.",
      "Cursor-paginated historical DynamoDB queries with one-click CSV export of retrieved readings.",
      "Six dedicated operational views: Overview, Live, History, Analytics, Device Status, and Settings.",
      "Installable Progressive Web App with network-only service worker caching policy for live API routes.",
    ],
    tags: ["ESP32", "AWS IoT Core", "DynamoDB", "Lambda", "Next.js", "TypeScript", "Recharts", "PWA"],
    githubUrl: "https://github.com/your-username/Motor_monitoring_system",
  },
  {
    id: "sic-solar-mppt-inverter",
    code: "SYS-02",
    title: "SiC Solar MPPT Inverter",
    subtitle: "High-efficiency DC-AC conversion with Perturb & Observe tracking",
    category: "Power Electronics",
    featured: true,
    status: "Simulation",
    year: "2026",
    image: "/images/project-power-inverter.jpg",
    imageAlt: "Matte-obsidian SiC power inverter enclosure with aluminum heatsink fins and copper busbars",
    accent: "amber",
    summary:
      "Design concept and control model for a silicon-carbide solar inverter pairing fast MPPT duty-cycle control with LC output filtering for low harmonic distortion.",
    description:
      "Engineered to explore wide-bandgap switching advantages in renewable energy conversion. The control loop tracks maximum power across rapidly shifting irradiance while an SPWM modulation stage maintains clean sinusoidal AC output with tight thermal headroom.",
    specs: [
      { label: "Topology", value: "Boost MPPT + Full-Bridge" },
      { label: "Switching", value: "SiC MOSFET Stage" },
      { label: "Algorithm", value: "Perturb & Observe" },
      { label: "Target THD", value: "< 3.0% AC Output" },
    ],
    architecture: [
      { label: "PV Array", detail: "Variable Irradiance DC Input" },
      { label: "DC-DC Stage", detail: "MPPT Boost & Voltage Regulation" },
      { label: "Inverter", detail: "SPWM SiC Full-Bridge" },
      { label: "Output Filter", detail: "LC Filter → Clean AC Load" },
    ],
    highlights: [
      "Models fast irradiance step-response using adaptive step-size Perturb & Observe control.",
      "Thermal-aware heatsink fin sizing and copper busbar current density analysis.",
      "LC filter design targeted at suppressing switching harmonics above carrier frequency.",
    ],
    tags: ["Power Electronics", "MPPT", "SiC MOSFET", "MATLAB/Simulink", "LTspice", "SPWM"],
  },
  {
    id: "smart-microgrid-console",
    code: "SYS-03",
    title: "Smart Microgrid Load-Balancing Model",
    subtitle: "Three-phase substation topology & feeder fault telemetry",
    category: "Smart Grid",
    featured: true,
    status: "Simulation",
    year: "2025",
    image: "/images/project-smart-grid.jpg",
    imageAlt: "Isometric cyan and emerald hologram of a smart electrical microgrid and substations",
    accent: "emerald",
    summary:
      "Interactive grid modeling study for decentralized solar-battery-grid feeders focusing on load-flow stability, phase balance, and fault isolation logic.",
    description:
      "Explores how automated switching relays and real-time phase monitoring keep voltage sags and reactive power penalties within utility thresholds during peak load shifts across interconnected microgrid buses.",
    specs: [
      { label: "Grid Class", value: "3-Phase LV Microgrid" },
      { label: "Frequency", value: "50 Hz Nominal Sync" },
      { label: "Protection", value: "Over/Under Voltage Trip" },
      { label: "Focus", value: "Load Flow & PF Control" },
    ],
    architecture: [
      { label: "Generation", detail: "Utility Feeder + Solar + Storage" },
      { label: "Switchgear", detail: "Relay Matrix & Breakers" },
      { label: "Analytics", detail: "Phase Balance & PF Estimation" },
      { label: "Dispatch", detail: "Automated Load Shedding" },
    ],
    highlights: [
      "Simulates balanced vs. single-phase fault events to validate trip timing coordination.",
      "Reactive power compensation planning to maintain target power factor > 0.95.",
      "Clean telemetry schema inspired by SCADA/IEC monitoring workflows.",
    ],
    tags: ["Smart Grid", "Three-Phase", "Protection Relays", "Power Factor", "SCADA"],
  },
  {
    id: "ev-bms-controller",
    code: "SYS-04",
    title: "EV Active-Balancing BMS Node",
    subtitle: "Multi-cell lithium pack supervision & thermal safety architecture",
    category: "Power Electronics",
    status: "Prototype",
    year: "2025",
    image: "/images/project-ev-bms.jpg",
    imageAlt: "Transparent obsidian electric vehicle battery management module showing cells and copper busbars",
    accent: "cyan",
    summary:
      "Modular Battery Management System concept tracking individual cell voltages, pack temperature gradients, SOC estimation, and fault cutoffs.",
    description:
      "Designed around safety-first electric mobility fundamentals: continuous over-voltage, under-voltage, and over-current gating paired with cell balancing telemetry streamed over CAN-ready interfaces.",
    specs: [
      { label: "Chemistry", value: "Li-Ion Cylindrical Pack" },
      { label: "Sensing", value: "Cell V / Pack I / NTC" },
      { label: "Comms Bus", value: "CAN / UART Ready" },
      { label: "Safety", value: "Multi-Stage Cutoff" },
    ],
    architecture: [
      { label: "Cell Stack", detail: "Series/Parallel Li-Ion Modules" },
      { label: "AFE Front-End", detail: "Precision Voltage & NTC Tap" },
      { label: "MCU Core", detail: "SOC / Balancing Logic" },
      { label: "Telemetry", detail: "Fault Flag & Dash Feed" },
    ],
    highlights: [
      "Continuous cell delta-voltage monitoring with threshold-driven balancing states.",
      "Redundant thermal runaway warning bands mapped to hardware shutdown flags.",
      "Compact busbar layout concept optimized for low contact resistance.",
    ],
    tags: ["EV Systems", "BMS", "Embedded C", "CAN Bus", "Thermal Safety"],
  },
  {
    id: "plc-servo-automation",
    code: "SYS-05",
    title: "PLC & Servo Drive Automation Cell",
    subtitle: "Deterministic sequencing, VFD speed profiles & interlock safety",
    category: "Automation",
    status: "Lab Build",
    year: "2025",
    image: "/images/project-plc-automation.jpg",
    imageAlt: "Compact industrial PLC rack and brushed aluminum servo drive with glowing amber and cyan LEDs",
    accent: "amber",
    summary:
      "Industrial control bench project combining ladder-logic sequencing, variable frequency drive ramps, and hardwired emergency interlock diagnostics.",
    description:
      "Demonstrates reliable shop-floor automation principles: sensor debouncing, soft-start motor acceleration curves, fault latch resets, and status annunciation for continuous conveyor and actuator cycles.",
    specs: [
      { label: "Controller", value: "PLC Ladder Logic" },
      { label: "Actuation", value: "Servo & VFD Drive" },
      { label: "Safety", value: "E-Stop Interlock Chain" },
      { label: "Signals", value: "24V DC Digital/Analog I/O" },
    ],
    architecture: [
      { label: "Field I/O", detail: "Proximity & Limit Sensors" },
      { label: "PLC Core", detail: "Deterministic Scan Logic" },
      { label: "Drive Stage", detail: "VFD Ramp & Torque Control" },
      { label: "Safety Loop", detail: "Hardwired E-Stop & Fault Latch" },
    ],
    highlights: [
      "Structured alarm and fault-latch state machine preventing unsafe auto-restarts.",
      "Smooth VFD acceleration/deceleration profiles reducing inrush current spikes.",
      "Clear indicator mapping for rapid hardware troubleshooting in lab demos.",
    ],
    tags: ["PLC", "VFD", "Servo Control", "Ladder Logic", "Industrial Automation"],
  },
  {
    id: "isolated-sensor-pcb",
    code: "SYS-06",
    title: "Isolated Current-Sensing Telemetry PCB",
    subtitle: "Four-layer mixed-signal board with galvanic isolation & ESD guards",
    category: "IoT & Embedded",
    status: "Prototype",
    year: "2024",
    image: "/images/project-motor-iot.jpg",
    imageAlt: "Multilayer matte-black PCB with isolated telemetry traces and gold vias",
    accent: "emerald",
    summary:
      "Compact hardware design study separating noisy AC power measurement domains from sensitive 3.3V microcontroller logic using proper creepage and shielding.",
    description:
      "Built with practical mixed-signal PCB rules: ground-plane partitioning, star grounding, TVS surge suppression, Hall-effect current isolation, and filtered ADC conditioning for cleaner waveform capture.",
    specs: [
      { label: "Layers", value: "4-Layer Mixed-Signal" },
      { label: "Logic Rail", value: "3.3V Regulated / Isolated" },
      { label: "Protection", value: "TVS + Optical Isolation" },
      { label: "CAD Tool", value: "KiCad / Proteus" },
    ],
    architecture: [
      { label: "HV Sense", detail: "Hall-Effect Current Transducer" },
      { label: "Isolation", detail: "Galvanic Barrier & Creepage" },
      { label: "Conditioning", detail: "Op-Amp Filter & ADC Clamp" },
      { label: "MCU Bus", detail: "Low-Noise 3.3V Digital Output" },
    ],
    highlights: [
      "Dedicated split analog/digital ground planes to reduce switching noise coupling.",
      "ADC anti-aliasing and clamping network guarding MCU pins against transients.",
      "Test points routed on board perimeter for rapid DSO probing.",
    ],
    tags: ["KiCad", "PCB Design", "Hall-Effect", "Signal Conditioning", "ESD Protection"],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: "power-control",
    code: "MOD-01",
    title: "Power & Control Systems",
    accent: "amber",
    description: "Core electrical engineering across machines, grid balance, and energy conversion.",
    skills: [
      "Three-Phase Machines",
      "Power Electronics",
      "Control Systems",
      "Protection & Switchgear",
      "Power Factor Correction",
      "MATLAB / Simulink",
      "PLC & VFD Drives",
      "Renewable MPPT",
    ],
  },
  {
    id: "embedded-iot",
    code: "MOD-02",
    title: "Embedded & IoT Systems",
    accent: "cyan",
    description: "Firmware, sensor fusion, and reliable edge-to-cloud machine telemetry.",
    skills: [
      "ESP32",
      "Arduino / STM32",
      "Embedded C / C++",
      "MQTT / HTTP Telemetry",
      "UART / SPI / I2C / CAN",
      "DHT11 & Current Sensors",
      "Interrupts & ADC",
      "Edge Diagnostics",
    ],
  },
  {
    id: "pcb-hardware",
    code: "MOD-03",
    title: "Hardware & Lab Instrumentation",
    accent: "emerald",
    description: "Schematic capture, mixed-signal layout, simulation, and bench debugging.",
    skills: [
      "KiCad PCB Layout",
      "Proteus Simulation",
      "LTspice",
      "DSO / Oscilloscope",
      "Multimeter & Clamp Meter",
      "Soldering & Prototyping",
      "Signal Conditioning",
      "Galvanic Isolation",
    ],
  },
  {
    id: "cloud-software",
    code: "MOD-04",
    title: "Cloud & Full-Stack Telemetry",
    accent: "cyan",
    description: "Modern web dashboards and serverless APIs that turn raw signals into action.",
    skills: [
      "Next.js (App Router)",
      "TypeScript & React",
      "Tailwind CSS",
      "Node.js / Express",
      "AWS IoT Core",
      "Amazon DynamoDB",
      "AWS Lambda",
      "Recharts & PWA",
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "2026 · FLAGSHIP BUILD",
    role: "Industrial IoT Motor Telemetry Stack",
    organization: "Personal / Team Engineering Project",
    tag: "HARDWARE → CLOUD",
    description:
      "Architected and integrated a three-phase motor monitoring workflow connecting ESP32 telemetry with AWS IoT Core, DynamoDB, serverless Lambda APIs, and an installable Next.js PWA dashboard.",
    highlights: ["AWS IoT Core & Lambda", "Manual GET DATA polling", "Real-time Recharts UI"],
  },
  {
    period: "2025 · CORE LABS",
    role: "Power Electronics, Machines & Automation",
    organization: "Department of EEE — Undergraduate Labs",
    tag: "POWER & CONTROL",
    description:
      "Hands-on experimentation with induction motor characteristics, rectifier/inverter switching topologies, PLC ladder-logic sequences, and three-phase load analysis.",
    highlights: ["AC/DC Drive Control", "Three-Phase Harmonics", "Protection Relay Testing"],
  },
  {
    period: "2024 · FOUNDATIONS",
    role: "Embedded Systems & Circuit Simulation",
    organization: "Self-Directed Engineering & Coursework",
    tag: "EMBEDDED & PCB",
    description:
      "Built foundational fluency in microcontroller interfacing, analog sensor conditioning, schematic capture, and MATLAB/Simulink modeling for electrical systems.",
    highlights: ["KiCad & Proteus", "C/C++ Firmware", "Analog Signal Conditioning"],
  },
  {
    period: "PRESENT · ONGOING",
    role: "B.E. Electrical & Electronics Engineering",
    organization: "Update Institution Name in portfolio.ts",
    tag: "ACADEMICS",
    description:
      "Advancing toward roles bridging electrical hardware, EV/renewable power electronics, and intelligent cloud-connected industrial automation.",
    highlights: ["Open to Internships", "R&D Collaborations", "Full-Stack EEE Builder"],
  },
];
