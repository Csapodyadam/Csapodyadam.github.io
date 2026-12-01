/**
 * PROFESSIONAL DATA: shown in The Office.
 * Anything marked `todo: true` shows a yellow "To fill in" tag on the page.
 * Replace the placeholder text, then delete the `todo` line.
 */
const PROFILE = {
  headline: "Electrical design engineer and product owner.",
  summary:
    "I work where engineering meets product: designing circuits and boards from schematic to layout, " +
    "and making sure what we build is what people actually need. I'm also completing an MSc in " +
    "Electrical Engineering at BME VIK, with a research focus on sustainable electronics.",

  // Put your CV PDF in assets/ and set the path here, e.g. "assets/Adam_Csapody_CV.pdf"
  cvFile: "",
  email: "csapody10@gmail.com",
  linkedin: "https://www.linkedin.com/in/ádám-csapody-a98938210",

  // Rows on the index card next to the headline
  card: [
    ["Based in", "Budapest, Hungary"],
    ["Now", "R&D Director Technical Assistant, Knorr-Bremse"],
    ["Studying", "MSc Electrical Engineering, BME VIK"],
    ["Focus", "PCB design, analog circuits, sustainable electronics"],
    ["Member", "Mensa HungarIQa"],
  ],

  experience: [
    {
      role: "R&D Director Technical Assistant",
      org: "Knorr-Bremse R&D Center, Budapest · Gravity Talent Program",
      period: "Oct 2026 – now",
      points: [
        "Support the R&D Director's strategic decisions with analyses, consolidated key information and data-driven recommendations.",
        "Assess current processes and design concepts for a more effective change management framework: clearer, more efficient and better aligned across the organization.",
      ],
      tags: ["Strategy", "Change management", "Process improvement"],
    },
    {
      role: "IT Asset & Software License Management Analyst",
      org: "Knorr-Bremse R&D Center, Budapest · Gravity Talent Program",
      period: "Jul 2026 – Oct 2026",
      points: [
        "Selected for Gravity, a rotational development program built around high-impact business responsibilities.",
        "Drove asset transparency, supported license compliance and optimized software utilization to improve data-driven decisions across the organization.",
      ],
      tags: ["IT asset management", "License compliance", "Data analysis"],
    },
    {
      role: "Product Owner Intern",
      org: "Knorr-Bremse R&D Center, Budapest",
      period: "Feb 2026 – Jul 2026",
      points: [],
      tags: ["Product ownership"],
    },
    {
      role: "Electrical Design Engineer",
      org: "Knorr-Bremse R&D Center, Budapest",
      period: "May 2025 – Oct 2026",
      points: [
        "Worked in cross-functional R&D projects, aligning the electronic architecture with mechanical and software teams.",
        "Schematic capture and multi-layer PCB layout in Altium Designer, with circuits validated in LTspice for robustness and manufacturability.",
        "Designed energy-efficient, high-performance power electronics within strict automotive standards.",
        "Used CANape for data acquisition, calibration and diagnostics of embedded automotive systems during development and testing.",
      ],
      tags: ["Altium Designer", "LTspice", "Power electronics", "CANape", "Automotive"],
    },
  ],

  education: [
    {
      role: "MSc Electrical Engineering",
      org: "Budapest University of Technology and Economics (BME VIK)",
      period: "In progress",
      points: ["Research on sustainable electronics."],
      tags: [],
    },
  ],

  capabilities: [
    { title: "Hardware design", text: "Schematic capture, PCB layout and design reviews in Altium Designer and KiCad." },
    { title: "Analog and simulation", text: "Analog circuits validated with SPICE simulation in LTSpice before anything is fabricated." },
    { title: "Product ownership", text: "Owning the backlog and turning what users need into clear engineering requirements." },
    { title: "Firmware and tools", text: "C++ for embedded targets like the ESP32, plus Python tooling and local AI apps." },
  ],
};
