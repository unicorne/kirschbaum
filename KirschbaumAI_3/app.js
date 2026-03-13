const T = {
  color: {
    blue: "#4f8cff",
    cyan: "#61dfff",
    green: "#62f2c5",
    red: "#ff6c81",
    amber: "#ffbf69",
    purple: "#b48dff",
  },
  glow: {
    blue: "rgba(79, 140, 255, 0.28)",
    cyan: "rgba(97, 223, 255, 0.24)",
    green: "rgba(98, 242, 197, 0.22)",
    red: "rgba(255, 108, 129, 0.2)",
    amber: "rgba(255, 191, 105, 0.2)",
    purple: "rgba(180, 141, 255, 0.22)",
  },
  bg: {
    base: "#07111f",
    panel: "#0c1830",
    grid: "rgba(171, 206, 255, 0.08)",
    gridStrong: "rgba(171, 206, 255, 0.14)",
  },
  text: "#eef5ff",
  textSec: "#b3c7df",
  textMut: "#7a94b4",
  mobile: window.innerWidth < 760,
  dprCap: window.innerWidth < 760 ? 2 : 2.4,
};

function refreshResponsiveTokens() {
  T.mobile = window.innerWidth < 760;
  T.dprCap = T.mobile ? 2 : 2.4;
}

function drawGrid(ctx, width, height, step = 34) {
  if (T.mobile) {
    step = 52;
  }
  ctx.save();
  ctx.strokeStyle = T.bg.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= width; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = 0; y <= height; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();
  ctx.restore();
}

function drawGlow(ctx, x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLabel(ctx, label, x, y, color = T.textSec, align = "left") {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${T.mobile ? 11 : 12}px ${getComputedStyle(document.documentElement).getPropertyValue("--mono-font")}`;
  ctx.textAlign = align;
  ctx.fillText(label.toUpperCase(), x, y);
  ctx.restore();
}

const animationSpecs = [
  {
    id: "neural-flow",
    title: "Neural Network Flow",
    subtitle: "Distributed reasoning, routing, and inference",
    tags: ["llm systems", "inference", "pipelines"],
    palette: ["blue", "cyan", "purple"],
    description:
      "Signals move through layered nodes to suggest model routing, agent coordination, and production inference paths.",
    draw(ctx, width, height, time) {
      ctx.fillStyle = T.bg.base;
      ctx.fillRect(0, 0, width, height);
      drawGrid(ctx, width, height, T.mobile ? 54 : 42);
      const columns = T.mobile ? 4 : 5;
      const rows = T.mobile ? 4 : 6;
      const radius = T.mobile ? 5 : 4;
      const xGap = width / (columns + 1);
      const yGap = height / (rows + 1);
      const nodes = [];

      for (let col = 1; col <= columns; col += 1) {
        for (let row = 1; row <= rows; row += 1) {
          const wobble = Math.sin(time * 0.9 + col * 0.9 + row * 0.4) * 12;
          nodes.push({
            x: col * xGap + wobble,
            y: row * yGap + Math.cos(time + col + row) * 8,
            energy: 0.55 + 0.45 * Math.sin(time * 1.8 + col * 0.8 + row),
          });
        }
      }

      ctx.save();
      ctx.strokeStyle = "rgba(97, 223, 255, 0.18)";
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < (T.mobile ? 110 : 120)) {
            ctx.globalAlpha = 1 - dist / 120;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      nodes.forEach((node, index) => {
        const color = index % 3 === 0 ? T.color.cyan : index % 3 === 1 ? T.color.blue : T.color.purple;
        if (!T.mobile) {
          drawGlow(ctx, node.x, node.y, 28 + node.energy * 8, index % 2 === 0 ? T.glow.cyan : T.glow.blue);
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + node.energy * 2.4, 0, Math.PI * 2);
        ctx.fill();
      });

      drawLabel(ctx, "active model graph", 18, 24);
      drawLabel(ctx, "latency stabilized", width - 18, height - 16, T.color.green, "right");
    },
  },
  {
    id: "anomaly-detection",
    title: "Anomaly Detection",
    subtitle: "Patterns, drift, and outlier surfacing",
    tags: ["monitoring", "signal detection", "operations"],
    palette: ["red", "amber", "cyan"],
    description:
      "A rolling sequence highlights one unstable region inside an otherwise controlled operating band.",
    draw(ctx, width, height, time) {
      ctx.fillStyle = T.bg.base;
      ctx.fillRect(0, 0, width, height);
      if (!T.mobile) {
        drawGlow(ctx, width * 0.75, height * 0.3, 120, T.glow.red);
      }
      drawGrid(ctx, width, height, T.mobile ? 64 : 46);
      ctx.save();
      ctx.strokeStyle = "rgba(98, 242, 197, 0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 4) {
        const base = height * 0.55 + Math.sin(x * 0.024 + time * 1.1) * 24;
        const anomalyWindow = x > width * 0.58 && x < width * 0.82;
        const spike = anomalyWindow ? Math.sin(x * 0.18 + time * 3.4) * 46 : 0;
        const y = base + spike;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.restore();

      const markerX = width * (0.62 + 0.14 * Math.sin(time * 0.7));
      const markerY = height * 0.52 + Math.sin(markerX * 0.18 + time * 3.4) * 44;
      drawGlow(ctx, markerX, markerY, T.mobile ? 34 : 52, T.glow.red);
      ctx.fillStyle = T.color.red;
      ctx.beginPath();
      ctx.arc(markerX, markerY, T.mobile ? 5 : 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 191, 105, 0.22)";
      ctx.strokeRect(width * 0.56, height * 0.22, width * 0.28, height * 0.52);
      drawLabel(ctx, "outlier cluster", width * 0.57, height * 0.2, T.color.amber);
      drawLabel(ctx, "monitoring", 18, 24);
    },
  },
  {
    id: "forecast",
    title: "Time Series Forecast",
    subtitle: "Historical trend, confidence band, future direction",
    tags: ["forecasting", "analytics", "decision support"],
    palette: ["green", "amber", "blue"],
    description:
      "Observed values transition into a projected band, showing a business-facing forecast instead of a raw chart.",
    draw(ctx, width, height, time) {
      ctx.fillStyle = T.bg.base;
      ctx.fillRect(0, 0, width, height);
      drawGrid(ctx, width, height, T.mobile ? 60 : 48);

      const split = width * 0.62;
      const history = [];
      const future = [];
      for (let x = 0; x <= split; x += 6) {
        history.push({
          x,
          y: height * 0.68 - x * 0.18 + Math.sin(x * 0.03 + time * 1.4) * 18,
        });
      }
      for (let x = split; x <= width; x += 6) {
        const drift = x - split;
        future.push({
          x,
          y: height * 0.38 - drift * 0.1 + Math.sin(x * 0.024 + time) * 14,
          spread: 18 + drift * 0.12,
        });
      }

      ctx.fillStyle = "rgba(255, 191, 105, 0.16)";
      ctx.beginPath();
      future.forEach((point, index) => {
        const y = point.y - point.spread;
        if (index === 0) {
          ctx.moveTo(point.x, y);
        } else {
          ctx.lineTo(point.x, y);
        }
      });
      for (let i = future.length - 1; i >= 0; i -= 1) {
        ctx.lineTo(future[i].x, future[i].y + future[i].spread);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = T.color.green;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      history.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();

      ctx.strokeStyle = T.color.amber;
      ctx.beginPath();
      future.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();

      ctx.strokeStyle = "rgba(97, 223, 255, 0.26)";
      ctx.setLineDash([7, 9]);
      ctx.beginPath();
      ctx.moveTo(split, height * 0.1);
      ctx.lineTo(split, height * 0.9);
      ctx.stroke();
      ctx.setLineDash([]);

      drawLabel(ctx, "history", 18, 24);
      drawLabel(ctx, "projection", split + 16, 24, T.color.amber);
    },
  },
  {
    id: "speech",
    title: "Audio / Speech-to-Text",
    subtitle: "Signal capture, segmentation, and transcript flow",
    tags: ["speech2text", "audio ai", "human interfaces"],
    palette: ["cyan", "green", "blue"],
    description:
      "Waveform bars, token streams, and confidence markers turn speech processing into an intelligible surface.",
    draw(ctx, width, height, time) {
      ctx.fillStyle = T.bg.base;
      ctx.fillRect(0, 0, width, height);
      drawGrid(ctx, width, height, T.mobile ? 64 : 52);

      const bars = T.mobile ? 28 : 44;
      const gap = width / bars;
      for (let i = 0; i < bars; i += 1) {
        const x = i * gap + gap * 0.2;
        const amp = 0.2 + 0.8 * Math.abs(Math.sin(time * 1.7 + i * 0.34));
        const heightFactor = 18 + amp * (height * 0.42);
        ctx.fillStyle = i % 4 === 0 ? T.color.green : T.color.cyan;
        ctx.fillRect(x, height * 0.46 - heightFactor / 2, gap * 0.48, heightFactor);
      }

      const textY = height * 0.74;
      const words = ["capture", "segment", "decode", "rewrite", "ship"];
      words.forEach((word, index) => {
        const pulse = 0.5 + 0.5 * Math.sin(time * 2 + index);
        ctx.fillStyle = index % 2 === 0 ? `rgba(97, 223, 255, ${0.35 + pulse * 0.3})` : `rgba(98, 242, 197, ${0.28 + pulse * 0.3})`;
        const widthUnit = T.mobile ? 62 : 74;
        const x = 18 + index * widthUnit;
        ctx.fillRect(x, textY, widthUnit - 10, 26);
        drawLabel(ctx, word, x + 8, textY + 17, T.bg.base);
      });

      drawLabel(ctx, "live transcript", 18, 24);
      drawLabel(ctx, "confidence 98.2%", width - 18, 24, T.color.green, "right");
    },
  },
  {
    id: "rewrite",
    title: "Prompted Rewrite",
    subtitle: "Text transformation with explicit instruction control",
    tags: ["llm ux", "prompting", "content systems"],
    palette: ["purple", "cyan", "amber"],
    description:
      "Prompt, transformation, and output are shown as a staged language pipeline instead of a black box.",
    draw(ctx, width, height, time) {
      ctx.fillStyle = T.bg.base;
      ctx.fillRect(0, 0, width, height);
      if (!T.mobile) {
        drawGlow(ctx, width * 0.24, height * 0.26, 92, T.glow.purple);
        drawGlow(ctx, width * 0.74, height * 0.68, 96, T.glow.cyan);
      }
      drawGrid(ctx, width, height, T.mobile ? 70 : 56);
      const columns = [
        { x: width * 0.14, title: "source" },
        { x: width * 0.48, title: "instruction" },
        { x: width * 0.82, title: "output" },
      ];
      columns.forEach((column, index) => {
        const y = height * (0.24 + index * 0.18);
        ctx.fillStyle = index === 1 ? "rgba(255, 191, 105, 0.18)" : "rgba(180, 141, 255, 0.14)";
        ctx.fillRect(column.x - 58, y - 24, 116, 54);
        drawLabel(ctx, column.title, column.x, y + 8, index === 1 ? T.color.amber : T.color.cyan, "center");
      });

      ctx.strokeStyle = "rgba(97, 223, 255, 0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(columns[0].x + 66, height * 0.24);
      ctx.bezierCurveTo(width * 0.28, height * 0.2, width * 0.34, height * 0.34, columns[1].x - 66, height * 0.42);
      ctx.moveTo(columns[1].x + 66, height * 0.42);
      ctx.bezierCurveTo(width * 0.6, height * 0.52, width * 0.66, height * 0.56, columns[2].x - 66, height * 0.6);
      ctx.stroke();

      const dotX = width * (0.28 + ((time * 0.18) % 0.44));
      const dotY = height * (0.24 + Math.sin(time * 2.2) * 0.04);
      ctx.fillStyle = T.color.amber;
      ctx.beginPath();
      ctx.arc(dotX, dotY, T.mobile ? 4 : 5, 0, Math.PI * 2);
      ctx.fill();

      drawLabel(ctx, 'prompt: "make it more sarcastic, like a pirate"', 18, height - 18, T.textSec);
    },
  },
];

const projects = [
  {
    title: "FollowFlash",
    topic: "AI reply generation for social media",
    timeframe: "January 2026 - June 2026",
    company: "KirschbaumAI / Startup build",
    tags: ["startup", "llm ux", "social media", "full-stack"],
    animationId: "rewrite",
    description:
      "Built an AI startup around reply generation for social platforms, focusing on fast iteration, compelling UX, and product framing that can support both demos and future commercialization.",
    highlights: [
      "Defined the end-to-end product concept, positioning, and technical direction.",
      "Designed for rapid deployment, persuasive demos, and future API integration.",
      "Used language transformation workflows as the core interaction model.",
    ],
  },
  {
    title: "Enterprise AI Delivery",
    topic: "Applied machine learning projects in industrial contexts",
    timeframe: "Selected work history",
    company: "Bosch",
    tags: ["automotive", "anomaly detection", "forecasting", "enterprise"],
    animationId: "anomaly-detection",
    description:
      "Worked on AI applications in demanding industrial environments where technical rigor, understandable outputs, and reliable delivery matter more than hype.",
    highlights: [
      "Structured work around measurable system behavior rather than superficial ML demos.",
      "Mapped AI methods to business-relevant monitoring and predictive use cases.",
      "Built credibility by making difficult systems legible to non-specialists.",
    ],
  },
  {
    title: "Research and Technology Programs",
    topic: "Applied AI across experimentation and systems thinking",
    timeframe: "Selected work history",
    company: "IBM",
    tags: ["research", "data systems", "applied ai", "platform thinking"],
    animationId: "neural-flow",
    description:
      "Contributed to technically serious work that balanced experimentation, software discipline, and the need to communicate complex ideas with precision.",
    highlights: [
      "Bridged exploratory work and implementation realities.",
      "Framed systems as extensible products instead of isolated experiments.",
      "Developed an engineering style that supports both depth and presentation quality.",
    ],
  },
];

const ventures = [
  {
    title: "Sports Analytics Lab",
    description:
      "A modular space for predictive sports dashboards, live match insights, and visual storytelling that makes quantitative work easier to grasp.",
    tags: ["analytics", "visualization", "sports"],
  },
  {
    title: "Interactive AI Mini-Games",
    description:
      "Small experiments where gameplay and machine intelligence meet, useful both as technical exercises and memorable portfolio artifacts.",
    tags: ["games", "experiments", "frontend"],
  },
  {
    title: "Live Visual Signal Boards",
    description:
      "Real-time canvas-driven dashboards for anomaly monitoring, forecast communication, or audience-facing technology showcases.",
    tags: ["canvas", "realtime", "demo systems"],
  },
];

const skills = [
  {
    title: "Machine Learning Systems",
    summary:
      "Forecasting, anomaly detection, optimization, and production-facing model design with a bias toward practical outcomes.",
    points: [
      "Designs models around business decisions, not isolated benchmarks.",
      "Connects monitoring, prediction, and operational usability.",
    ],
    relatedProjects: ["Enterprise AI Delivery"],
  },
  {
    title: "LLM Product Design",
    summary:
      "Instruction pipelines, promptable UX, rewrite systems, agent-style flows, and interfaces that explain capability instead of hiding it.",
    points: [
      "Turns language models into guided interfaces with explicit control.",
      "Balances impressive demos with product logic that can scale.",
    ],
    relatedProjects: ["FollowFlash"],
  },
  {
    title: "Data and Backend Foundations",
    summary:
      "Python, databases, APIs, structured data models, and architectures designed to scale beyond a static portfolio.",
    points: [
      "Builds systems so future services and endpoints can plug in cleanly.",
      "Prefers maintainable structures over one-off prototype shortcuts.",
    ],
    relatedProjects: ["Research and Technology Programs", "FollowFlash"],
  },
  {
    title: "Presentation Layer Engineering",
    summary:
      "Canvas systems, interaction design, frontend craftsmanship, and the ability to turn technical work into convincing pitch material.",
    points: [
      "Uses visual systems to explain technical sophistication without clutter.",
      "Builds interfaces that are memorable, performant, and investor-ready.",
    ],
    relatedProjects: ["FollowFlash", "Enterprise AI Delivery"],
  },
];

function createAnimationMap() {
  return Object.fromEntries(animationSpecs.map((spec) => [spec.id, spec]));
}

const animationMap = createAnimationMap();

function renderExpertise() {
  const container = document.querySelector("#expertise-grid");
  container.innerHTML = animationSpecs
    .map(
      (spec) => `
        <article class="expertise-card reveal">
          <div class="expertise-visual">
            <canvas data-animation-id="${spec.id}" aria-label="${spec.title} visualization"></canvas>
          </div>
          <div class="expertise-body">
            <p class="eyebrow">${spec.tags.join(" • ")}</p>
            <h3>${spec.title}</h3>
            <p>${spec.description}</p>
            <div class="tag-row">
              ${spec.palette.map((item) => `<span>${item}</span>`).join("")}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderProjects() {
  const container = document.querySelector("#project-timeline");
  container.innerHTML = projects
    .map(
      (project, index) => `
        <article class="project-card reveal" data-project-index="${index}">
          <canvas data-animation-id="${project.animationId}" aria-label="${project.title} animation preview"></canvas>
          <div>
            <p class="eyebrow">${project.company}</p>
            <h3>${project.title}</h3>
            <p class="project-card-meta">${project.topic}</p>
            <p class="project-card-meta">${project.timeframe}</p>
            <div class="tag-row">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </div>
          <span class="project-card-more">Open details</span>
        </article>
      `,
    )
    .join("");
}

function renderVentures() {
  const container = document.querySelector("#venture-grid");
  container.innerHTML = ventures
    .map(
      (venture) => `
        <article class="venture-card reveal">
          <p class="eyebrow">Flexible module</p>
          <h3>${venture.title}</h3>
          <p>${venture.description}</p>
          <div class="tag-row">
            ${venture.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderSkills() {
  const container = document.querySelector("#skill-grid");
  container.innerHTML = skills
    .map(
      (skill) => `
        <article class="skill-chip">
          <strong>${skill.title}</strong>
          <p>${skill.summary}</p>
          <div class="skill-points">
            ${skill.points.map((point) => `<span>${point}</span>`).join("")}
          </div>
          <div class="tag-row">
            ${skill.relatedProjects.map((project) => `<span>${project}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function attachRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function runCanvas(canvas, spec) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !spec) {
    return () => {};
  }

  let frameId = 0;
  let running = true;
  const started = performance.now();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, T.dprCap);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(now) {
    if (!running) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    spec.draw(ctx, rect.width, rect.height, (now - started) / 1000);
    frameId = window.requestAnimationFrame(frame);
  }

  resize();
  frameId = window.requestAnimationFrame(frame);
  window.addEventListener("resize", resize);

  return () => {
    running = false;
    window.cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resize);
  };
}

function bootAnimations() {
  const disposers = [];
  document.querySelectorAll("canvas[data-animation-id]").forEach((canvas) => {
    const spec = animationMap[canvas.dataset.animationId];
    disposers.push(runCanvas(canvas, spec));
  });

  const heroCanvas = document.querySelector("#hero-canvas");
  disposers.push(runCanvas(heroCanvas, animationMap["neural-flow"]));
  return disposers;
}

function setupDialog() {
  const dialog = document.querySelector("#project-dialog");
  const closeButton = document.querySelector("#dialog-close");
  const title = document.querySelector("#dialog-title");
  const company = document.querySelector("#dialog-company");
  const timeframe = document.querySelector("#dialog-timeframe");
  const description = document.querySelector("#dialog-description");
  const tags = document.querySelector("#dialog-tags");
  const highlights = document.querySelector("#dialog-highlights");
  const canvas = document.querySelector("#dialog-canvas");
  let disposeDialogCanvas = () => {};

  function openProject(project) {
    title.textContent = project.title;
    company.textContent = project.company;
    timeframe.textContent = project.timeframe;
    description.textContent = project.description;
    tags.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");
    highlights.innerHTML = project.highlights.map((item) => `<span>${item}</span>`).join("");
    dialog.showModal();
    disposeDialogCanvas();
    disposeDialogCanvas = runCanvas(canvas, animationMap[project.animationId]);
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const project = projects[Number(card.dataset.projectIndex)];
      openProject(project);
    });
  });

  closeButton.addEventListener("click", () => {
    disposeDialogCanvas();
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) {
      disposeDialogCanvas();
      dialog.close();
    }
  });
}

function init() {
  refreshResponsiveTokens();
  renderExpertise();
  renderProjects();
  renderVentures();
  renderSkills();
  attachRevealObserver();
  bootAnimations();
  setupDialog();
}

window.addEventListener("resize", refreshResponsiveTokens);
window.addEventListener("DOMContentLoaded", init);
