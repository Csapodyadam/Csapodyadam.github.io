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
    title: "Homelab Server",
    description:
      "A retired 2015 laptop turned into an always-on home server for my household: DNS filtering, file sync, photo backup, media streaming, home automation and a voice assistant I wrote, all in Docker. Reachable only over an encrypted VPN with no open ports, with nightly encrypted backups, tested restores and push alerts for disk, temperature and service failures.",
    tags: ["Linux", "Docker", "Networking", "Self-hosting"],
    image: "assets/images/homelab/architecture.svg",
    placeholderLabel: "Infrastructure",
    links: [],
    page: "projects/homelab-server.html",
    featured: false,
  },
  {
    title: "RobonAUT Car Mainboard",
    description:
      "The mainboard of our autonomous RC car for BME's RobonAUT competition: a 2-layer, 120 × 200 mm carrier for an STM32N6 Nucleo that connects a camera, two line sensors, distance sensors, an encoder, five servos and the motor controller. Includes a 3S LiPo power stage with fuses, reverse-polarity protection and dedicated 8 V, 5 V and 3.3 V rails. Designed in Altium from schematic to Gerbers in 16 days, then sourced and hand-soldered by me.",
    tags: ["Altium Designer", "STM32", "Power Electronics", "Hardware", "Soldering"],
    image: "assets/images/robonaut/board-top.jpg",
    hoverImage: "assets/images/robonaut/board-populated.jpg",
    placeholderLabel: "PCB Design",
    links: [],
    page: "projects/robonaut-mainboard.html",
    featured: false,
  },
];

// ── SKILLS ────────────────────────────────────
const SKILLS = [
  {
    category: "Hardware & EDA",
    items: ["Altium Designer", "LTSpice", "PCB Layout", "Schematic Capture", "Analog Circuits", "Power Electronics", "Hand Soldering (SMD & THT)", "Component Sourcing"],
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
