// Speech-to-Text — visualizes audio waveform being transcribed into text
import { T } from "@/lib/tokens";
import { drawGrid, drawGlow, drawLabel } from "@/lib/animation-helpers";
import type { AnimationSpec, DrawFunction } from "@/lib/animation-runner";

export const speechSpec: AnimationSpec = {
  id: "speech-to-text",
  title: "Speech-to-Text",
  subtitle: "Audio transcription pipeline",
  tags: ["ASR", "NLP", "Audio Processing"],
  palette: [T.color.amber, T.color.cyan, T.color.blue],
  description:
    "An audio waveform is processed in real-time — spectral features are extracted and converted into text tokens.",
};

export const drawSpeechToText: DrawFunction = (ctx, w, h, t) => {
  ctx.fillStyle = T.bg.primary;
  ctx.fillRect(0, 0, w, h);
  drawGrid(ctx, w, h, 50, 0.03);

  const waveY = h * 0.3;
  const waveH = h * 0.12;
  const barCount = T.mobile ? 40 : 80;
  const barWidth = (w * 0.85) / barCount;
  const startX = w * 0.075;

  // Draw waveform bars (spectrogram-style)
  for (let i = 0; i < barCount; i++) {
    const phase = t * 2 + i * 0.15;
    const amp =
      Math.abs(Math.sin(phase) * Math.cos(phase * 0.7)) * 0.7 +
      Math.abs(Math.sin(phase * 3.1)) * 0.3;

    const barH = amp * waveH;
    const x = startX + i * barWidth;
    const progress = i / barCount;

    // Color transitions from amber (unprocessed) to cyan (processed)
    const processedLine = ((t * 0.15) % 1.4) - 0.2;
    const isProcessed = progress < processedLine;

    if (isProcessed) {
      ctx.fillStyle = T.color.cyan;
      ctx.globalAlpha = 0.6 + amp * 0.4;
    } else {
      ctx.fillStyle = T.color.amber;
      ctx.globalAlpha = 0.3 + amp * 0.4;
    }

    // Draw symmetric bar
    const r = Math.min(barWidth * 0.3, 2);
    ctx.beginPath();
    ctx.roundRect(x, waveY - barH, barWidth * 0.7, barH * 2, r);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Processing cursor
  const cursorX = startX + ((t * 0.15) % 1.4 - 0.2) * w * 0.85;
  if (cursorX > startX && cursorX < startX + w * 0.85) {
    drawGlow(ctx, cursorX, waveY, T.mobile ? 20 : 35, T.color.glowCyan, 0.5);
    ctx.strokeStyle = T.color.cyan;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cursorX, waveY - waveH * 1.5);
    ctx.lineTo(cursorX, waveY + waveH * 1.5);
    ctx.stroke();
  }

  // Spectrogram area (below waveform)
  const spectY = h * 0.5;
  const spectH = h * 0.15;
  const freqBands = T.mobile ? 12 : 20;
  const timeBins = T.mobile ? 30 : 50;
  const binW = (w * 0.85) / timeBins;
  const binH = spectH / freqBands;

  for (let ti = 0; ti < timeBins; ti++) {
    for (let fi = 0; fi < freqBands; fi++) {
      const energy =
        Math.abs(Math.sin(t * 1.5 + ti * 0.3 + fi * 0.5)) *
        Math.abs(Math.cos(fi * 0.8 + t * 0.7)) *
        (1 - fi / freqBands * 0.5);

      if (energy < 0.15) continue;

      ctx.fillStyle = T.color.blue;
      ctx.globalAlpha = energy * 0.6;
      ctx.fillRect(
        startX + ti * binW,
        spectY + fi * binH,
        binW - 1,
        binH - 1
      );
    }
  }
  ctx.globalAlpha = 1;

  // Transcribed text output
  const textY = h * 0.78;
  const fullText = "The quick brown fox jumps over the lazy dog";
  const visibleChars = Math.floor((t * 3) % (fullText.length + 10));
  const displayText = fullText.substring(0, Math.min(visibleChars, fullText.length));

  drawLabel(ctx, displayText, startX, textY, T.color.cyan, T.mobile ? 12 : 14);

  // Blinking cursor
  if (Math.sin(t * 6) > 0) {
    const cursorWidth = ctx.measureText(displayText).width;
    ctx.fillStyle = T.color.cyan;
    ctx.fillRect(startX + cursorWidth + 2, textY - 8, 2, 16);
  }

  // Labels
  drawLabel(ctx, "SPEECH-TO-TEXT", 16, 24, T.color.amber, 13);
  drawLabel(ctx, "AUDIO TRANSCRIPTION", 16, 44, T.textSec, 10);

  const wer = (3.2 + Math.sin(t * 0.4) * 0.5).toFixed(1);
  drawLabel(ctx, `WER: ${wer}%`, w - 16, 24, T.color.green, 11, "right");
};
