// déviser le text en petit morceaux 
function chunkText(text, size = 1000, overlap = 150) {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + size, text.length);
    chunks.push(text.slice(start, end).trim());
    if (end === text.length) break;
    start = end - overlap;
  }

  return chunks.filter(Boolean);
}

module.exports = chunkText;