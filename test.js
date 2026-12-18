const fs = require("fs");
const path = require("path");

const root = process.cwd();
const docsDir = path.join(root, "docs");

const requiredDocs = [
  "acx-vs-self-production.md",
  "gg-tts-options.md",
  "technical-specs.md",
  "budget-workflow.md",
  "cover-art.md",
  "promo-assets.md"
];

let passed = 0;
let failed = 0;
let totalWords = 0;

function assert(condition, name) {
  if (condition) {
    console.log(`\u2713 ${name}`);
    passed++;
  } else {
    console.log(`\u2717 ${name}`);
    failed++;
  }
}

// Test 1: All required docs exist
const missingDocs = requiredDocs.filter(d => !fs.existsSync(path.join(docsDir, d)));
assert(missingDocs.length === 0, "All 6 required documentation files exist");
if (missingDocs.length > 0) {
  missingDocs.forEach(d => console.log(`  Missing: docs/${d}`));
}

// Test 2: Each doc exceeds 300 word minimum
let wordCountFailures = [];
requiredDocs.forEach(d => {
  const content = fs.readFileSync(path.join(docsDir, d), "utf-8");
  const words = content.split(/\s+/).filter(w => w.length > 0);
  const count = words.length;
  totalWords += count;
  if (count >= 300) {
    console.log(`\u2713 docs/${d}: ${count} words`);
    passed++;
  } else {
    wordCountFailures.push(`${docs}/${d}: ${count} words`);
    failed++;
  }
});
if (wordCountFailures.length > 0) {
  assert(false, "All docs exceed 300 word minimum");
  wordCountFailures.forEach(f => console.log(`  Low word count: ${f}`));
} else {
  assert(true, "All docs exceed 300 word minimum");
}

// Test 3: All internal links resolve to existing docs
const linkRegex = /\[([^\]]*)\]\(([^)]+)\)/g;
let linkFailures = [];
requiredDocs.forEach(d => {
  const content = fs.readFileSync(path.join(docsDir, d), "utf-8");
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const linkText = match[1];
    const href = match[2];
    // Skip absolute URLs and anchors
    if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#")) {
      continue;
    }
    // Check if the linked file exists in docs/
    const target = path.join(docsDir, href);
    if (!fs.existsSync(target)) {
      linkFailures.push(`docs/${d} -> ${href}`);
    }
  }
});
assert(linkFailures.length === 0, "All internal links resolve to existing docs");
if (linkFailures.length > 0) {
  linkFailures.forEach(f => console.log(`  Broken link: ${f}`));
}

// Test 4: No stubs, TODOs, or placeholder content
let stubFailures = [];
requiredDocs.forEach(d => {
  const content = fs.readFileSync(path.join(docsDir, d), "utf-8");
  const lines = content.split("\n");
  lines.forEach((line, i) => {
    const lower = line.toLowerCase();
    if (
      lower.includes("todo") ||
      lower.includes("placeholder") ||
      lower.includes("stub") ||
      lower.includes("lorem ipsum") ||
      lower.includes("coming soon") ||
      lower.includes("filler")
    ) {
      stubFailures.push(`docs/${d}:${i + 1}: ${line.trim().substring(0, 60)}`);
    }
  });
});
assert(stubFailures.length === 0, "No stubs, TODOs, or placeholder content");
if (stubFailures.length > 0) {
  stubFailures.forEach(f => console.log(`  Stub found: ${f}`));
}

// Test 5: Total word count across docs
assert(totalWords >= 3000, `Total word count across docs: ${totalWords} (minimum 3000)`);

// Test 6: LICENSE file exists with correct copyright
const licensePath = path.join(root, "LICENSE");
if (fs.existsSync(licensePath)) {
  const licenseContent = fs.readFileSync(licensePath, "utf-8");
  assert(licenseContent.includes("Copyright (c) 2026 Asdale Dynamics, LLC"), "LICENSE has correct copyright line");
  passed++;
} else {
  assert(false, "LICENSE file exists");
}

// Test 7: README exists with Usage section
const readmePath = path.join(root, "README.md");
if (fs.existsSync(readmePath)) {
  const readmeContent = fs.readFileSync(readmePath, "utf-8");
  assert(readmeContent.includes("# Usage") || readmeContent.includes("## Usage"), "README has Usage section");
  assert(readmeContent.includes("Asdale Dynamics"), "README credits Asdale Dynamics");
} else {
  assert(false, "README.md exists");
}

// Summary
console.log(``);
console.log(`Tests: ${passed} passed, ${failed} failed`);
console.log(`Total word count across docs: ${totalWords}`);
process.exit(failed > 0 ? 1 : 0);