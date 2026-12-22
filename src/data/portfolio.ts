export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  role?: string;
  summary: string;
  tags: string[];
  architecture: string[];
  impact: string;
  signalProfile: string;
  span?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "core" | "domain" | "workflow";
  related: string[];
  code: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "cubesat-piezo-acoustic",
    index: "01",
    title: "Onboard Piezo-Acoustic Transient Classification (1U CubeSat)",
    shortTitle: "1U CubeSat Piezo-Acoustic AI",
    category: "Aerospace / Embedded AI",
    role: "Project Leader (TNSCST Proposal)",
    summary:
      "Onboard AI system for 1U CubeSats that classifies piezo-acoustic transient signatures to verify burn-wire and spring-hinge deployments without relying solely on heavy visual sensors.",
    tags: [
      "On-Board Data Handling",
      "Piezo-Acoustics",
      "AI Classification",
      "1U CubeSat",
    ],
    architecture: [
      "Piezoelectric transducer array mounted on primary 1U CubeSat structural rails captures micro-mechanical shockwaves during burn-wire release and spring-hinge latch.",
      "Lightweight spectral-temporal feature extraction pipeline isolates high-frequency transient signatures from orbital thermal and attitude-control noise.",
      "On-Board Data Handling (OBDH) inference classifier outputs deterministic deployment verification flags under strict power and memory budgets.",
    ],
    impact:
      "Eliminates single-point reliance on optical cameras or bulky limit switches, cutting payload mass and power draw for student-class nanosatellite missions.",
    signalProfile: "TRANSIENT BURST • 12–48 kHz",
    span: "md:col-span-2",
  },
  {
    id: "phononic-parkinsons",
    index: "02",
    title: "Phononic Audit for Parkinson's Disease",
    shortTitle: "Phononic Audit — Parkinson's",
    category: "Healthcare AI / Signal Processing",
    summary:
      "Acoustic/phononic audit framework designed to analyze vocal and signal biomarkers for early detection and assessment support in Parkinson's disease.",
    tags: ["Phononic Audit", "Biomedical AI", "Acoustic Analysis", "Python"],
    architecture: [
      "Multi-band vocal biomarker extraction targeting micro-tremors, jitter, shimmer, and harmonic-to-noise ratio shifts.",
      "Phononic audit pipeline normalizes recording variance and highlights sub-perceptual glottal instability patterns.",
      "Interpretable risk scoring designed to assist clinical screening workflows rather than operate as an opaque black box.",
    ],
    impact:
      "Enables non-invasive, low-cost acoustic screening that can be deployed on standard audio capture hardware for early neurological triage.",
    signalProfile: "VOCAL BIOMARKER • 80 Hz–4 kHz",
  },
  {
    id: "phononic-surface-crack",
    index: "03",
    title: "Phononic Audit for Invisible Surface Crack Detection",
    shortTitle: "Phononic Audit — Surface Cracks",
    category: "Structural Health / NDT",
    summary:
      "Non-destructive phononic auditing approach that detects micro-level, invisible cracks on solid surfaces by analyzing acoustic response anomalies.",
    tags: [
      "Non-Destructive Testing",
      "Anomaly Detection",
      "Solid Mechanics",
      "Python",
    ],
    architecture: [
      "Controlled acoustic excitation paired with high-sensitivity surface wave capture to map baseline structural resonance.",
      "Anomaly detection models flag phase-shifts, attenuation pockets, and harmonic scattering caused by sub-surface or hairline fractures.",
      "Designed for repeatable, non-invasive inspection of critical structural materials without surface disassembly.",
    ],
    impact:
      "Reveals micro-fractures invisible to standard visual inspection before they propagate into catastrophic structural failure.",
    signalProfile: "SURFACE WAVE • 20–120 kHz",
  },
];

export const SKILL_CATEGORIES: {
  id: "core" | "domain" | "workflow";
  label: string;
  index: string;
}[] = [
  { id: "core", label: "Core Languages & Databases", index: "01" },
  { id: "domain", label: "Domains & Specializations", index: "02" },
  { id: "workflow", label: "Engineering Workflow", index: "03" },
];

export const SKILLS: SkillItem[] = [
  {
    id: "python",
    name: "Python",
    category: "core",
    code: "LANG-01",
    related: ["phononic-auditing", "piezo-acoustic", "ml-genai", "signal-analysis", "data-modeling"],
  },
  {
    id: "java",
    name: "Java",
    category: "core",
    code: "LANG-02",
    related: ["obdh", "data-modeling"],
  },
  {
    id: "sql",
    name: "SQL",
    category: "core",
    code: "DATA-03",
    related: ["data-modeling", "ml-genai"],
  },
  {
    id: "phononic-auditing",
    name: "Phononic Auditing",
    category: "domain",
    code: "ACOU-01",
    related: ["python", "signal-analysis", "fault-verification"],
  },
  {
    id: "piezo-acoustic",
    name: "Piezo-Acoustic Transient Classification",
    category: "domain",
    code: "AERO-02",
    related: ["python", "ml-genai", "obdh", "fault-verification"],
  },
  {
    id: "ml-genai",
    name: "Machine Learning & Generative AI",
    category: "domain",
    code: "AI-03",
    related: ["python", "sql", "piezo-acoustic", "signal-analysis"],
  },
  {
    id: "signal-analysis",
    name: "Signal Analysis & Anomaly Detection",
    category: "domain",
    code: "SIG-04",
    related: ["python", "phononic-auditing", "ml-genai", "fault-verification"],
  },
  {
    id: "obdh",
    name: "On-Board Data Handling (OBDH)",
    category: "workflow",
    code: "SYS-01",
    related: ["java", "piezo-acoustic", "fault-verification"],
  },
  {
    id: "fault-verification",
    name: "Structural & Thermal Fault Verification",
    category: "workflow",
    code: "NDT-02",
    related: ["phononic-auditing", "piezo-acoustic", "signal-analysis", "obdh"],
  },
  {
    id: "data-modeling",
    name: "Data Modeling & Query Optimization",
    category: "workflow",
    code: "DB-03",
    related: ["python", "java", "sql"],
  },
];

export const SECTIONS = [
  { id: "hero", label: "01 / HERO" },
  { id: "about", label: "02 / ABOUT" },
  { id: "projects", label: "03 / PROJECTS" },
  { id: "skills", label: "04 / SKILLS" },
  { id: "contact", label: "05 / CONTACT" },
] as const;
