const fs = require("fs");
const path = require("path");

const root = process.cwd();
const docsDir = path.join(root, "docs");
const siteDir = path.join(root, "site");

const docs = [
  { file: "acx-vs-self-production.md", title: "ACX vs Self-Production: Choosing Your Audiobook Path" },
  { file: "gg-tts-options.md", title: "GG/TTS Options for Audiobook Production" },
  { file: "technical-specs.md", title: "Technical Specs: ACX Audio Requirements" },
  { file: "budget-workflow.md", title: "Budget Production Workflow: From Manuscript to ACX" },
  { file: "cover-art.md", title: "Cover Art for Audiobook Production" },
  { file: "promo-assets.md", title: "Promo Assets: Launching and Promoting Your Audiobook" }
];

function markdownToHtml(md) {
  let html = md;

  // Escape HTML special chars in code blocks only (simple approach)
  // Convert headers
  html = html.replace(/^# (.*$)/gim, "<h1>$1</h1>");
  html = html.replace(/^## (.*$)/gim, "<h2>$1</h2>");
  html = html.replace(/^### (.*$)/gim, "<h3>$1</h3>");
  html = html.replace(/^#### (.*$)/gim, "<h4>$1</h4>");
  html = html.replace(/^##### (.*$)/gim, "<h5>$1</h5>");

  // Convert bold **text**
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  // Convert italics *text*
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

  // Convert links [text](url) - keep relative paths working
  html = html.replace(/\[([^\]]*)\]\(([^)]+\.md)\)/g, (match, text, url) => {
    const href = url.replace(/\.md$/, ".html");
    return `<a href="${href}">${text}</a>`;
  });
  html = html.replace(/\[([^\]]*)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Convert line breaks to paragraphs
  const paragraphs = html.split("\n\n");
  html = paragraphs
    .map(p => {
      p = p.trim();
      if (p.startsWith("<h") || p.startsWith("<a") || p.startsWith("<ul") || p.startsWith("<li")) {
        return p;
      }
      return `<p>${p}</p>`;
    })
    .join("\n");

  return html;
}

function generateNav() {
  return `
    <nav class="docs-nav">
      <ul>
        ${docs.map(d => `<li><a href="${d.file.replace(/\.md$/, ".html")}">${d.title}</a></li>`).join("\n")}
      </ul>
    </nav>
  `;
}

function generatePage(title, body, currentFile) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | KDP Audiobook Production Guide</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background: #fff; }
    header { border-bottom: 2px solid #007acc; padding-bottom: 10px; margin-bottom: 30px; }
    h1 { color: #007acc; margin-bottom: 5px; }
    h2 { color: #2c3e50; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-top: 30px; }
    h3 { color: #34495e; }
    p { margin: 15px 0; }
    ul { padding-left: 25px; }
    li { margin: 8px 0; }
    a { color: #007acc; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .docs-nav { background: #f8f9fa; padding: 15px; border-radius: 6px; margin-bottom: 30px; border: 1px solid #e1e4e8; }
    .docs-nav ul { list-style: none; padding: 0; margin: 0; }
    .docs-nav li { margin: 8px 0; }
    .docs-nav a { font-weight: 600; }
    .back-link { margin-top: 40px; display: inline-block; }
    footer { margin-top: 50px; border-top: 1px solid #eee; padding-top: 20px; color: #666; font-size: 0.9em; }
    code { background: #f4f4f4; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
    pre { background: #f4f4f4; padding: 15px; border-radius: 6px; overflow-x: auto; }
  </style>
</head>
<body>
  <header>
    <h1>KDP Audiobook Production Guide</h1>
    <p>Producing audiobooks through KDP/ACX without $300+/book studio fees</p>
    ${generateNav()}
  </header>
  <main>
    ${body}
  </main>
  <footer>
    <p>&copy; 2026 Asdale Dynamics, LLC. Plain-English beginner manuals for KDP authors.</p>
  </footer>
</body>
</html>`;
}

// Build site
fs.mkdirSync(siteDir, { recursive: true });

// Copy any static assets from docs (none for now, but structure allows it)

// Build each doc
docs.forEach(doc => {
  const mdPath = path.join(docsDir, doc.file);
  const md = fs.readFileSync(mdPath, "utf-8");
  const htmlBody = markdownToHtml(md);
  const html = generatePage(doc.title, htmlBody, doc.file);

  const outFile = doc.file.replace(/\.md$/, ".html");
  const outPath = path.join(siteDir, outFile);
  fs.writeFileSync(outPath, html);
  console.log(`Built: site/${outFile}`);
});

// Build index.html
const indexBody = `
  <h2>Welcome to the KDP Audiobook Production Guide</h2>
  <p>This plain-English beginner manual shows you how to produce audiobooks through KDP/ACX without $300+/book studio fees.</p>
  <p>The complete pipeline costs $0-$25 total using open-source TTS tools, Audacity audio editing, and free distribution paths.</p>
  
  <h3>Documentation</h3>
  <ul>
    ${docs.map(d => `<li><a href="${d.file.replace(/\.md$/, ".html")}">${d.title}</a></li>`).join("\n")}
  </ul>

  <h3>Quick Start</h3>
  <pre><code># Read the overview first
cat docs/acx-vs-self-production.md

# Install prerequisites
# Piper TTS: https://github.com/rhvoice/piper
# Audacity: https://www.audacityteam.org/

# Generate sample audio
echo "Welcome to your audiobook." | ./piper -m en_US-lessac-medium.onnx -f sample.wav

# Process in Audacity (see technical-specs.md for step-by-step)
</code></pre>

  <h3>Run Tests</h3>
  <pre><code>npm test</code></pre>
`;

const indexHtml = generatePage("KDP Audiobook Production Guide - Home", indexBody, null);
fs.writeFileSync(path.join(siteDir, "index.html"), indexHtml);
console.log(`Built: site/index.html`);

console.log(`\nStatic site built in site/ directory`);
console.log(`Open site/index.html in your browser to view`);