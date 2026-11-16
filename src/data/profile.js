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
    ["Role", "Electrical Design Engineer, Product Owner"],
    ["Studying", "MSc Electrical Engineering, BME VIK"],
    ["Focus", "PCB design, analog circuits, sustainable electronics"],
  ],

  experience: [
    {
      role: "Electrical Design Engineer & Product Owner",
      org: "Company name",
      period: "20XX – now",
      todo: true,
      points: [
        "Schematic capture and PCB layout, from first concept to production-ready boards.",
        "Product ownership: shaping the backlog and turning user needs into engineering requirements.",
        "Cross-functional work linking hardware, firmware and product decisions.",
      ],
      tags: ["Altium Designer", "PCB layout", "Product ownership"],
    },
    {
      role: "Previous role",
      org: "Company name",
      period: "20XX – 20XX",
      todo: true,
      points: ["Add a line or two about what you did and achieved here."],
      tags: [],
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
    {
      role: "BSc degree",
      org: "Institution",
      period: "20XX – 20XX",
      todo: true,
      points: [],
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
