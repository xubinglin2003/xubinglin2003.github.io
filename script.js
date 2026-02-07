fetch("publications.json")
  .then(response => response.json())
  .then(data => {
    const list = document.getElementById("pub-list");

    data.forEach(item => {
      const li = document.createElement("li");

      let descriptionHTML = "";
      if (item.description && Array.isArray(item.description)) {
        descriptionHTML = "<ul style='margin-top: 10px; margin-bottom: 10px;'>";
        item.description.forEach(desc => {
          descriptionHTML += `<li style='margin-bottom: 5px;'>${desc}</li>`;
        });
        descriptionHTML += "</ul>";
      }

      li.innerHTML = `
        <strong>${item.title}</strong><br />
        <em>${item.type}</em> — ${item.note} (${item.year})<br />
        ${descriptionHTML}
      `;

      list.appendChild(li);
    });
  })
  .catch(error => {
    console.error("Error loading publications:", error);
  });

const timelineData = [
  {
    side: "left",
    period: "Nov 2023",
    title: "AI Model Deployment Intern",
    org: "Huawei & Liaoning Guangyi Video Technology",
    bullets: [
      "Fine-tuned Stable Diffusion using LoRA",
      "Built MindSpore development environment"
    ]
  },
  {
    side: "left",
    period: "Mar–May 2025",
    title: "Software Engineering Intern",
    org: "Quantitative Trading Startup",
    bullets: [
      "Developed data synchronization module",
      "Integrated Feishu (Lark) APIs"
    ]
  },
  {
    side: "right",
    period: "Mar–Jun 2025",
    title: "ADR Detection with LLMs",
    org: "Undergraduate Thesis Project",
    bullets: [
      "Built Chinese ADR dataset from social media",
      "Applied LoRA fine-tuning, +32% F1"
    ]
  },
  {
    side: "right",
    period: "Sep–Nov 2025",
    title: "Scholar Compass",
    org: "Course Project",
    bullets: [
      "Built Neo4j knowledge graph (350K scholars)",
      "Designed schema for RAG-based QA"
    ]
  }
];

const width = 700;
const height = 120 * timelineData.length;
const centerX = width / 2;
const startY = 40;
const gap = 120;

const svgNS = "http://www.w3.org/2000/svg";
const svg = document.createElementNS(svgNS, "svg");
svg.setAttribute("width", width);
svg.setAttribute("height", height);

// Central vertical line
const axis = document.createElementNS(svgNS, "line");
axis.setAttribute("x1", centerX);
axis.setAttribute("y1", 0);
axis.setAttribute("x2", centerX);
axis.setAttribute("y2", height);
axis.setAttribute("stroke", "#ccc");
axis.setAttribute("stroke-width", "2");
svg.appendChild(axis);

// Add labels for left and right sides
const labelY = 10;
const labelFontSize = 14;
const labelFontWeight = "bold";

// Left side label: Internship Experience
const leftLabel = document.createElementNS(svgNS, "text");
leftLabel.setAttribute("x", centerX - 200);
leftLabel.setAttribute("y", labelY);
leftLabel.setAttribute("font-size", labelFontSize);
leftLabel.setAttribute("font-weight", labelFontWeight);
leftLabel.setAttribute("fill", "#333");
leftLabel.setAttribute("text-anchor", "middle");
leftLabel.textContent = "Internship Experience";
svg.appendChild(leftLabel);

// Right side label: Project Experience
const rightLabel = document.createElementNS(svgNS, "text");
rightLabel.setAttribute("x", centerX + 200);
rightLabel.setAttribute("y", labelY);
rightLabel.setAttribute("font-size", labelFontSize);
rightLabel.setAttribute("font-weight", labelFontWeight);
rightLabel.setAttribute("fill", "#333");
rightLabel.setAttribute("text-anchor", "middle");
rightLabel.textContent = "Project Experience";
svg.appendChild(rightLabel);

timelineData.forEach((item, i) => {
  const y = startY + i * gap;

  // Circle
  const circle = document.createElementNS(svgNS, "circle");
  circle.setAttribute("cx", centerX);
  circle.setAttribute("cy", y);
  circle.setAttribute("r", 6);
  circle.setAttribute("fill", "#0077cc");
  svg.appendChild(circle);

  // Connector line
  const line = document.createElementNS(svgNS, "line");
  const textX = item.side === "left" ? centerX - 260 : centerX + 20;
  line.setAttribute("x1", centerX);
  line.setAttribute("y1", y);
  line.setAttribute("x2", item.side === "left" ? centerX - 20 : centerX + 20);
  line.setAttribute("y2", y);
  line.setAttribute("stroke", "#999");
  svg.appendChild(line);

  // Text block
  const text = document.createElementNS(svgNS, "text");
  text.setAttribute("x", textX);
  text.setAttribute("y", y - 10);
  text.setAttribute("font-size", "12");

  let dy = 0;
  const lines = [
    `${item.period}`,
    `${item.title}`,
    `${item.org}`,
    ...item.bullets.map(b => `• ${b}`)
  ];

  lines.forEach(lineText => {
    const tspan = document.createElementNS(svgNS, "tspan");
    tspan.setAttribute("x", textX);
    tspan.setAttribute("dy", dy === 0 ? 0 : 16);
    tspan.textContent = lineText;
    text.appendChild(tspan);
    dy++;
  });

  svg.appendChild(text);
});

document.getElementById("timeline-container").appendChild(svg);
