const path = require("node:path");
const { createCanvas, GlobalFonts, loadImage } = require("@napi-rs/canvas");
const { width, previewHeight, socialPath } = require("./_lib/social.js");

GlobalFonts.registerFromPath(
  require.resolve("@fontsource/fraunces/files/fraunces-latin-600-normal.woff"),
  "Fraunces"
);
GlobalFonts.registerFromPath(
  require.resolve("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff"),
  "IBM Plex Mono"
);
const mark = loadImage(path.join(__dirname, "assets/logo-mark@2x.png"));
// Match the site's light palette and the original og-image.png.
const paperColor = "#F3EFE6";
const ink = "#12181B";
const azure = "#1F3A34";
const brass = "#A9782F";
const brick = "#A23B2E";

// Fit the full title, then tighten the wrap to balance lines without shrinking it.
function drawTitle(ctx, title, x, y, w, h, maxSize) {
  // Keep articles with the word they introduce, even in large headlines.
  const words = title.replace(/\b(the|an|a) /gi, "$1\u00a0").split(" ");
  function wrap(limit) {
    const lines = [words[0]];
    for (const word of words.slice(1)) {
      const next = `${lines.at(-1)} ${word}`;
      if (ctx.measureText(next).width <= limit) {
        lines[lines.length - 1] = next;
      } else {
        lines.push(word);
      }
    }
    return lines;
  }

  for (let size = maxSize; size >= 24; size -= 2) {
    ctx.font = `600 ${size}px Fraunces`;
    const step = size * 1.1;
    let lines = wrap(w);
    if (lines.length * step > h || lines.some(line => ctx.measureText(line).width > w)) continue;
    for (let limit = w - 10; limit > 0; limit -= 10) {
      const tighter = wrap(limit);
      if (tighter.length > lines.length) break;
      lines = tighter;
    }
    ctx.fillStyle = azure;
    const top = y - lines.length * step / 2;
    lines.forEach((line, i) => ctx.fillText(line, x, top + i * step + size * 0.87));
    return;
  }
  throw new Error(`Social image title does not fit: ${title}`);
}

class SocialImages {
  data() {
    return {
      eleventyExcludeFromCollections: true,
      pagination: {
        data: "publishedPapers",
        size: 1,
        alias: "card",
        before: papers => [null, ...papers].flatMap(paper => [
          { paper, portrait: false },
          { paper, portrait: true },
        ]),
      },
      permalink: ({ card }) => socialPath(card.paper, card.portrait),
    };
  }

  async render({ site, card }) {
    const { paper, portrait } = card;
    const height = portrait ? 1500 : previewHeight;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext("2d");
    const title = paper?.en.title || site.subtitle;
    const label = paper
      ? `${paper.status === "published" ? "PAPER" : paper.status.toUpperCase()} ${String(paper.order).padStart(2, "0")}`
      : "PROPOSAL";

    const logo = await mark;
    ctx.fillStyle = paperColor;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = ink;
    const logoSize = portrait ? 64 : 48;
    ctx.drawImage(logo, 72, portrait ? 62 : 43, logoSize, logoSize);
    ctx.font = `600 ${portrait ? 56 : 42}px Fraunces`;
    ctx.fillText(site.title, 72 + logoSize + 16, portrait ? 114 : 83);
    ctx.fillRect(72, portrait ? 157 : 114, width - 144, 2);
    ctx.fillStyle = portrait ? brick : brass;
    ctx.font = `500 ${portrait ? 32 : 26}px "IBM Plex Mono"`;
    ctx.textAlign = "right";
    ctx.fillText(portrait ? label : site.domain, width - 72, portrait ? 110 : 80);
    ctx.textAlign = "left";

    if (portrait) {
      drawTitle(ctx, title, 72, 495, 1056, 550, 128);
      ctx.drawImage(logo, 360, 820, 480, 480);
      ctx.fillStyle = brass;
      ctx.strokeStyle = brass;
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.moveTo(72, 1370);
      ctx.lineTo(width - 72, 1370);
      ctx.stroke();
      ctx.font = '500 36px "IBM Plex Mono"';
      ctx.fillText(site.domain, 72, 1445);
    } else {
      ctx.drawImage(logo, 72, 218, 350, 350);
      drawTitle(ctx, title, 470, 385, 658, 430, 84);
    }
    return canvas.encode("png");
  }
}

module.exports = SocialImages;
