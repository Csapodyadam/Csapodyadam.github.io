/**
 * =============================================
 *  PORTFOLIO DATA — edit this file to update
 *  your portfolio without touching HTML/CSS
 * =============================================
 */

// ── PROJECTS ──────────────────────────────────
const PROJECTS = [
  {
    title: "CV Display PCB",
    description:
      "A custom PCB business card built around an ESP32 that displays a digital CV and QR code on a TFT screen. Features an onboard LiPo charging IC and LDO regulator for a self-contained, portable form factor. Programmed in C++ via Arduino IDE.",
    tags: ["Altium Designer", "ESP32", "C++", "Hardware"],
    image: "assets/images/cv-display-pcb/Top_sheet_sch.png",
    placeholderLabel: "PCB Design",
    links: [],
    page: "projects/cv-display-pcb.html",
    featured: true,
  },
  {
    title: "Op-Amp IC Tester",
    description:
      "A test PCB for verifying the functionality of operational amplifier ICs. Configures the device under test as a Schmitt trigger — a passing IC drives LED indicators. Validated with a full SPICE simulation in LTSpice prior to fabrication.",
    tags: ["KiCad", "LTSpice", "Analog", "Hardware"],
    image: "assets/images/opamp-tester/page2_img1.png",
    placeholderLabel: "PCB Design",
    links: [],
    page: "projects/opamp-tester.html",
    featured: false,
  },
  {
    title: "Quill — AI Writing Studio",
    description:
      "A locally-hosted AI writing assistant built with Streamlit and Ollama. Generates and refines long-form prose in four voice styles (Storytelling, Professional, Minimalist, Witty) using a local Llama 3.1 8B model. Features inline refinement, a synonym lab, session history timeline, and a full dark/light theme. Developed iteratively across six versions.",
    tags: ["Python", "Streamlit", "Ollama", "NLP"],
    image: "assets/images/quill/main_page.png",
    placeholderLabel: "AI Writing",
    links: [],
    page: "projects/quill-ai-writer.html",
    featured: false,
  },
  {
    title: "PodcastCopilot",
    description:
      "A real-time research assistant for podcast hosts. It listens to the conversation, transcribes it with Whisper, and spots questions and knowledge gaps as they come up, turning each into a button with a short answer and sources. Works in Hungarian and English, summarizes older transcript to keep long sessions in context, and runs entirely in the browser with your own Groq key.",
    tags: ["JavaScript", "Web Audio", "Whisper", "LLM"],
    image: "",
    placeholderLabel: "AI Tool",
    links: [{ label: "Try the live demo", url: "PodcastCopilot/index.html" }],
    page: "",
    featured: false,
  },
];

// ── SKILLS ────────────────────────────────────
const SKILLS = [
  {
    category: "Hardware & EDA",
    items: ["Altium Designer", "LTSpice", "PCB Layout", "Schematic Capture", "Analog Circuits", "Power Electronics"],
  },
  {
    category: "Programming",
    items: ["C++", "Arduino IDE", "MATLAB"],
  },
  {
    category: "Domain Knowledge",
    items: ["Electrical Design", "Sustainable Electronics", "Circuit Simulation"],
  },
];

// ── TYPED ROLE STRINGS ────────────────────────
const ROLES = [
  "Electrical Design Engineer",
  "PCB Designer",
  "MSc Student @ BME",
];
