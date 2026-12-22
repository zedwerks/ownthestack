const width = 1200;
const previewHeight = 675;

function socialPath(paper, portrait = false) {
  return `/assets/${portrait ? "linkedin" : "social"}/${paper?.id || "own-the-stack"}.png`;
}

module.exports = { width, previewHeight, socialPath };
