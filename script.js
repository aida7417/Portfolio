/*
  Add or edit projects in this array.
  For each project, upload an image to assets/projects/ and a report PDF to reports/.
  Then update the image and report paths below.
*/
const projects = [
  {
    title: "Muon Detector for High Altitude Balloon Payload",
    image: "assets/projects/MainPCB.png",
    alt: "Main PCB for signal processing and logging.",
    keywords: ["Cosmic-Ray Detection", "ESP32", "Photo Multiplier", "Data Acquisition"],
    description: "Led a capstone team in developing a muon detector for a high-altitude balloon payload. The detector uses a scintillator and silicon photomultiplier to capture particle detections, with custom-designed circuit boards and an ESP32 to process signals and record coincident events. As project lead, I helped guide the design of a compact, lightweight, and reliable system that meets the strict size, weight, and power requirements for a high-altitude balloon flight.",
    report: ""
  },
  {
    title: "Optimizing Image Compression with CCD Applications",
    image: "assets/projects/output_tiger.png",
    alt: "Demonstration of CNN-7 Smoothing",
    keywords: ["Python", "Deep Learning Image Restoration", "CCD Noise", "Image Compression"],
    description: "Built an image-processing pipeline to study how compression and simulated CCD noise affect image quality. The work included generating noisy and compressed image datasets, training neural-network models, and evaluating results with metrics including MAE, SSIM, and PSNR.",
    report: ""
  },
  {
  title: "Golden Arduino",
  image: "assets/projects/Screenshot 2026-11-09 215852.png",
  alt: "Custom Arduino-compatible PCB",
  keywords: [
    "PCB Design",
    "Altium Designer",
    "Signal Integrity",
    "Hardware Testing"
  ],
  description: "Designed a custom Arduino-compatible development board focused on improving PCB layout, grounding, and power distribution to reduce electrical noise. Comparative testing against a commercial Arduino Uno demonstrated up to an 89% reduction in measured power-rail switching noise.",
  report: "https://github.com/aida7417/aida7417.github.io/blob/main/reports/PCB_Board3_REPORT.pdf"
},
];

const projectGrid = document.getElementById("project-grid");

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "project-image-wrap";
  const image = document.createElement("img");
  image.className = "project-image";
  image.src = project.image;
  image.alt = project.alt;
  image.loading = "lazy";
  imageWrap.appendChild(image);

  const content = document.createElement("div");
  content.className = "project-content";

  const number = document.createElement("p");
  number.className = "project-number";
  number.textContent = `PROJECT ${String(index + 1).padStart(2, "0")}`;

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.title;

  const tags = document.createElement("div");
  tags.className = "tags";
  project.keywords.forEach((keyword) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = keyword;
    tags.appendChild(tag);
  });

  const details = document.createElement("details");
  details.className = "project-details";
  const summary = document.createElement("summary");
  summary.textContent = "Project description & report";
  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;

  details.appendChild(summary);
  details.appendChild(description);

  if (project.report.trim()) {
    const reportLink = document.createElement("a");
    reportLink.className = "report-link";
    reportLink.href = project.report;
    reportLink.target = "_blank";
    reportLink.rel = "noopener noreferrer";
    reportLink.textContent = "View project report ↗";
    details.appendChild(reportLink);
  } else {
    const pending = document.createElement("p");
    pending.className = "report-pending";
    pending.textContent = "Project report link to be added.";
    details.appendChild(pending);
  }

  content.append(number, title, tags, details);
  card.append(imageWrap, content);
  projectGrid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();
