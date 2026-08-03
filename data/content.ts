// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Mohanad Naif Alziyadi",
  firstName: "Mohanad",
  title: "AI Engineer",
  location: "Khobar · Riyadh, Saudi Arabia",
  email: "mohanad.alzyadii@gmail.com",
  github: "https://github.com/SpyyAI",
  githubHandle: "SpyyAI",
  linkedin: "https://www.linkedin.com/in/mohanadalzyadi",
  linkedinHandle: "mohanadalzyadi",
  tagline:
    "I build computer-vision, deep-learning, and real-time ML systems — from multi-sensor fusion and drone threat detection to clinical AI and multimodal platforms.",
  summary:
    "AI Engineer specializing in computer vision, deep learning, and real-time ML systems. Experienced in building end-to-end pipelines using Python, PyTorch, C++, and Django. Proven expertise in multi-sensor data fusion, YOLO-based detection, and deploying production models — including drone/aerial threat detection. Complementary background in cybersecurity analytics, SOC operations, and threat detection.",
};

export const roles = [
  "AI · ML/DL Engineer",
  "Computer Vision Engineer",
  "Agentic AI Engineer",
  "Cybersecurity Automation & Detection Engineer",
  "SOC Analyst",
];

export const stats = [
  { value: "4.33", label: "GPA (Honors)" },
  { value: "3×", label: "Hackathon Podiums" },
  { value: "8", label: "Clinical AI Products" },
  { value: "11k+", label: "Competitors Beaten" },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "AI R&D Specialist",
    org: "GDP · ZATCA R&D Team",
    period: "Aug 2025 – Present",
    points: [
      "Led the AI integration roadmap for the Command & Control Center.",
      "Built a behavioral detection platform using computer vision and NLP on body-camera data.",
    ],
  },
  {
    role: "Machine Learning Engineer Intern",
    org: "IAU · CCSIT Department",
    period: "Internship",
    points: [
      "Built a bankruptcy prediction model reaching 97% accuracy.",
      "Developed an HR hiring-decision system using supervised ML.",
    ],
  },
];

export type ProjectMediaItem = {
  type: "image" | "video";
  src: string; // path under /public, e.g. "/projects/raqeeb.mp4" or ".png"
  poster?: string; // video: still frame shown when idle (recommended)
  alt?: string; // accessibility / lightbox caption
};

export type Project = {
  name: string;
  subtitle: string;
  award?: string;
  medal?: "gold" | "silver";
  featured?: boolean;
  description: string;
  metrics?: string[];
  tags: string[];
  // Optional screenshot(s) or demo clip. Drop files in /public/projects and
  // point `src` at them. A single item or an array (gallery with ‹/› in the
  // lightbox). Omit this field entirely for a text-only card.
  media?: ProjectMediaItem | ProjectMediaItem[];
};

export const projects: Project[] = [
  {
    name: "Lwaah",
    subtitle: "Multimodal Communication Platform",
    award: "1st Place — BOG Hackathon (1100+ participants)",
    medal: "gold",
    featured: true,
    description:
      "Sign-language recognition, speech-to-speech, and speech-to-text translation combining computer vision, NLP, and speech models into one accessibility platform.",
    tags: ["Computer Vision", "NLP", "Speech", "Multimodal"],
    media: {
      type: "video",
      src: "/projects/lwaah.mp4",
      poster: "/projects/lwaah-poster.jpg",
      alt: "Lwaah demo",
    },
  },
  {
    name: "ALFARUQ",
    subtitle: "Airspace Threat Detection System",
    award: "2nd Place — Defensethon Drones Track (10,500+ participants)",
    medal: "silver",
    featured: true,
    description:
      "Led AI development of a two-layer drone detection system fusing YOLO vision with an Audio Spectrogram Transformer to classify payload-carrying drones in real time.",
    metrics: ["~45ms inference", "macro-F1 0.93", "loaded recall 0.97"],
    tags: ["YOLO", "Multi-Sensor Fusion", "Transformers", "Real-time"],
    media: {
      type: "video",
      src: "/projects/alfaruq.mp4",
      poster: "/projects/alfaruq-poster.jpg",
      alt: "ALFARUQ drone detection demo",
    },
  },
  {
    name: "RAQEEB",
    subtitle: "Intelligent Video Review Platform",
    award: "1st Place — ZATCA GDP Graduation Project (top of 12 teams)",
    medal: "gold",
    featured: true,
    description:
      "Sole AI/technical builder and project lead. Designed and built the full multimodal platform end-to-end: YOLOv8/v11 smoking detection and Whisper + CAMeL BERT Arabic abusive-speech detection, auto-flagging timestamped events for reviewers.",
    metrics: ["Smoking detection 85.6%", "Arabic speech ~88%"],
    tags: ["YOLOv8/v11", "Whisper", "CAMeL BERT", "Arabic NLP"],
    media: {
      type: "video",
      src: "/projects/raqeeb.mp4",
      poster: "/projects/raqeeb-poster.jpg",
      alt: "RAQEEB demo",
    },
  },
  {
    name: "ClotIntel",
    subtitle: "AI Neurology Platform · Startup",
    description:
      "Co-founded an AI health-tech startup through the Garage incubator and led all AI/ML engineering. Built a suite of 8 clinical AI products for neurology using medical imaging and multimodal models — stroke detection (NCCT/ASPECTS), brain hemorrhage & tumor classification, LVO prediction, MS lesion tracking, seizure (EEG) analysis, dementia risk profiling, and automated neuro report generation.",
    metrics: ["8 clinical products", "Technical Co-Founder"],
    tags: ["Medical Imaging", "Multimodal", "EEG", "Startup"],
    media: {
      type: "video",
      src: "/projects/clotintel.mp4",
      poster: "/projects/clotintel-poster.jpg",
      alt: "ClotIntel demo",
    },
  },
  {
    name: "Munjiz",
    subtitle: "Multi-Agent Mortgage Credit-Risk System",
    description:
      "A 5-agent AI system for Saudi bank mortgage decisions, orchestrating specialized LLM agents (credit, identity, capacity, collateral) over an A2A protocol to produce evidence-backed recommendations in under a minute.",
    metrics: ["5 agents", "< 1 min decisions"],
    tags: ["LLM Agents", "A2A Protocol", "FinTech"],
    media: {
      type: "video",
      src: "/projects/munjiz.mp4",
      poster: "/projects/munjiz-poster.jpg",
      alt: "Munjiz demo",
    },
  },
  {
    name: "LesionLens",
    subtitle: "Dental Diagnostic System · Graduation Project",
    description:
      "YOLOv11x model for real-time intra-bony lesion detection in panoramic X-rays, deployed with Django and GenAI-powered reporting.",
    tags: ["YOLOv11x", "Django", "GenAI", "Medical Imaging"],
    media: [
      {
        type: "image",
        src: "/projects/lesionlens-1.jpg",
        alt: "LesionLens lesion detection interface",
      },
      {
        type: "image",
        src: "/projects/lesionlens-2.jpg",
        alt: "LesionLens diagnostic report",
      },
    ],
  },
  {
    name: "Electrolyzer Predictive Maintenance",
    subtitle: "Hackathon",
    description:
      "Multi-sensor predictive model (voltage, temperature, pressure, current) using Random Forest that forecasts shutdown up to 3 months ahead.",
    tags: ["Random Forest", "Multi-Sensor", "Time Series"],
    media: [
      {
        type: "image",
        src: "/projects/electrolyzer-1.jpg",
        alt: "Electrolyzer predictive maintenance dashboard",
      },
      {
        type: "image",
        src: "/projects/electrolyzer-2.jpg",
        alt: "Electrolyzer sensor analytics",
      },
    ],
  },
  {
    name: "AI-Powered SOC Pipeline & Chatbot",
    subtitle: "Security Operations",
    description:
      "Threat classification model built on CIC-IDS2017, plus a SOC assistant using LangChain + VirusTotal API for IOC extraction and alert triage.",
    tags: ["LangChain", "VirusTotal", "Threat Detection", "SOC"],
    media: {
      type: "video",
      src: "/projects/soc-pipeline.mp4",
      poster: "/projects/soc-pipeline-poster.jpg",
      alt: "AI-Powered SOC Pipeline & Chatbot demo",
    },
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "C++", "SQL"],
  },
  {
    label: "ML / Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "YOLOv8 / v11",
      "CNNs",
      "Transformers",
      "Transfer Learning",
      "OpenCV",
      "Multi-Sensor Fusion",
    ],
  },
  {
    label: "Tools & Security",
    items: [
      "Django",
      "FastAPI",
      "Docker",
      "Git",
      "Splunk",
      "ELK",
      "Wireshark",
      "MITRE ATT&CK",
      "LangChain",
    ],
  },
];

export type CertGroup = { label: string; items: string[] };

export const certifications: CertGroup[] = [
  {
    label: "Cybersecurity",
    items: [
      "eCIR — Incident Responder",
      "eJPTv2 — Penetration Tester",
      "eCTHPv2 — Threat Hunting",
      "Security+ (In Progress)",
    ],
  },
  {
    label: "AI / ML — NVIDIA",
    items: [
      "Generative AI with Diffusion Models",
      "Transformer-Based NLP",
      "Accelerating Data Engineering Pipelines",
    ],
  },
  {
    label: "GDP Graduation",
    items: [
      "Stanford — Business School / Engineering",
      "UC Berkeley — Risk & Data Analysis Track",
    ],
  },
];

export const education = {
  degree: "B.Sc. Artificial Intelligence",
  school: "Imam Abdulrahman Bin Faisal University",
  detail: "GPA 4.33 (Honors)",
  date: "June 2025",
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional — IELTS 5.5" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
