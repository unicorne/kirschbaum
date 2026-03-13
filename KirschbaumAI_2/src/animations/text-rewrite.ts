// Text Rewrite — visualizes text transformation with a command (e.g. "make it more sarcastic")
import { T } from "@/lib/tokens";
import { drawGrid, drawLabel } from "@/lib/animation-helpers";
import type { AnimationSpec, DrawFunction } from "@/lib/animation-runner";

export const textRewriteSpec: AnimationSpec = {
  id: "text-rewrite",
  title: "Text Rewrite",
  subtitle: "AI-powered text transformation",
  tags: ["NLP", "LLM", "Content Generation"],
  palette: [T.color.pink, T.color.amber, T.color.purple],
  description:
    "Text is transformed in real-time based on style commands — tokens dissolve and reform into the target style.",
};

interface FloatingChar {
  char: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  alpha: number;
  color: string;
  phase: number;
}

const commands = [
  { cmd: "→ pirate", input: "Please send me the quarterly report by Friday", output: "Arrr! Hand over the quarterly booty by Friday, ye scallywag!" },
  { cmd: "→ sarcastic", input: "This meeting could have been an email", output: "Oh wow, another meeting! Because emails are just too efficient, right?" },
  { cmd: "→ formal", input: "Hey can u fix the bug asap thx", output: "Dear colleague, I kindly request your earliest attention to the reported defect." },
  { cmd: "→ Gen Z", input: "This product is very good and I recommend it", output: "No cap this product slaps fr fr, its literally goated bestie" },
];

export const drawTextRewrite: DrawFunction = (ctx, w, h, t) => {
  ctx.fillStyle = T.bg.primary;
  ctx.fillRect(0, 0, w, h);
  drawGrid(ctx, w, h, 50, 0.03);

  const cycleTime = 6; // seconds per transformation
  const cycleIdx = Math.floor(t / cycleTime) % commands.length;
  const phase = (t % cycleTime) / cycleTime; // 0→1 within cycle
  const { cmd, input, output } = commands[cycleIdx];

  const padX = T.mobile ? 20 : 40;
  const centerY = h * 0.5;
  const fontSize = T.mobile ? 12 : 15;

  // Command display (top)
  const cmdAlpha = phase < 0.15 ? phase / 0.15 : 1;
  ctx.globalAlpha = cmdAlpha;
  drawLabel(ctx, `COMMAND: "${cmd}"`, padX, h * 0.2, T.color.pink, T.mobile ? 11 : 13);
  ctx.globalAlpha = 1;

  // Input text (fading out during transition)
  const inputAlpha = phase < 0.3 ? 1 : phase < 0.5 ? 1 - (phase - 0.3) / 0.2 : 0;
  if (inputAlpha > 0) {
    ctx.globalAlpha = inputAlpha;
    // Word wrap input
    ctx.font = `${fontSize}px ${T.font.mono}`;
    const maxWidth = w - padX * 2;
    const words = input.split(" ");
    let line = "";
    let lineY = centerY - 10;
    for (const word of words) {
      const testLine = line + (line ? " " : "") + word;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        drawLabel(ctx, line, padX, lineY, T.color.amber, fontSize);
        line = word;
        lineY += fontSize * 1.6;
      } else {
        line = testLine;
      }
    }
    drawLabel(ctx, line, padX, lineY, T.color.amber, fontSize);
    ctx.globalAlpha = 1;
  }

  // Transition particles (flying characters)
  if (phase >= 0.3 && phase <= 0.7) {
    const particlePhase = (phase - 0.3) / 0.4; // 0→1
    const allChars = output.split("");
    const spacing = Math.min((w - padX * 2) / allChars.length, fontSize * 0.7);

    for (let i = 0; i < allChars.length; i++) {
      const charPhase = Math.max(0, Math.min(1, (particlePhase - i * 0.01) * 2));
      if (charPhase <= 0) continue;

      // Scatter from random position, converge to target
      const angle = (i * 2.4 + t * 3) % (Math.PI * 2);
      const scatter = (1 - charPhase) * 80;
      const cx = padX + i * spacing + Math.cos(angle) * scatter;
      const cy = centerY + Math.sin(angle) * scatter * 0.5;

      ctx.globalAlpha = charPhase * 0.8;
      ctx.fillStyle = charPhase > 0.8 ? T.color.purple : T.color.pink;
      ctx.font = `${fontSize}px ${T.font.mono}`;
      ctx.fillText(allChars[i], cx, cy);
    }
    ctx.globalAlpha = 1;
  }

  // Output text (appearing)
  const outputAlpha = phase < 0.6 ? 0 : Math.min(1, (phase - 0.6) / 0.2);
  if (outputAlpha > 0) {
    ctx.globalAlpha = outputAlpha;
    ctx.font = `${fontSize}px ${T.font.mono}`;
    const maxWidth = w - padX * 2;
    const words = output.split(" ");
    let line = "";
    let lineY = centerY - 10;
    for (const word of words) {
      const testLine = line + (line ? " " : "") + word;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        drawLabel(ctx, line, padX, lineY, T.color.purple, fontSize);
        line = word;
        lineY += fontSize * 1.6;
      } else {
        line = testLine;
      }
    }
    drawLabel(ctx, line, padX, lineY, T.color.purple, fontSize);
    ctx.globalAlpha = 1;
  }

  // Labels
  drawLabel(ctx, "TEXT REWRITE", 16, 24, T.color.pink, 13);
  drawLabel(ctx, "STYLE TRANSFER", 16, 44, T.textSec, 10);
};
