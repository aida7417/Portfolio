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
    title: "Embedded Systems & PCB Design",
    image: "assets/projects/embedded-pcb.svg",
    alt: "Illustration placeholder for an embedded circuit board",
    keywords: ["ESP32", "Arduino", "PCB Design", "Circuit Analysis"],
    description: "Designed and built embedded electronics projects, including an ESP32-based Battleship game with two-player and AI modes. Also designed custom Arduino-related circuit boards, including a Thevenin-resistance measurement shield, as part of PCB design coursework.",
    report: ""
  }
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
