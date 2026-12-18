# STATUS: KDP Audiobook Production Guide

## What Was Built

A plain-English beginner manual on producing audiobooks through KDP/ACX without $300+/book studio fees.

### Project Structure

```
kdp-audiobook-production-guide/
├── idea.md                  # Project idea and verdict (VERDICT: BUILD)
├── README.md                # Overview, Usage section with copy-paste commands
├── LICENSE                  # MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
├── package.json             # Node.js project with build and test scripts
├── build.js                 # Static HTML site generator from markdown docs
├── test.js                  # Automated test suite (link validation, doc checks)
├── STATUS.md                # This file
├── docs/                    # 6 markdown documentation files
│   ├── acx-vs-self-production.md   (1131 words)
│   ├── gg-tts-options.md           (1111 words)
│   ├── technical-specs.md          (1160 words)
│   ├── budget-workflow.md          (1195 words)
│   ├── cover-art.md                (1775 words)
│   └── promo-assets.md             (1331 words)
└── site/                    # Generated static HTML site
    ├── index.html
    ├── acx-vs-self-production.html
    ├── gg-tts-options.html
    ├── technical-specs.html
    ├── budget-workflow.html
    ├── cover-art.html
    └── promo-assets.html
```

### Documentation Topics Covered

1. **ACX vs Self-Production** — Choosing between royalty share, pay-for-production, and self-production paths
2. **GG/TTS Options** — Open-source text-to-speech tools (Piper, eSpeak NG, Coqui TTS, macOS say, cloud TTS)
3. **Technical Specs** — ACX audio requirements (MP3 192 kbps, 44.1 kHz, mono, peak -3 dB, RMS -18 to -23 dB, noise floor -60 dB) and Audacity processing steps
4. **Budget Production Workflow** — End-to-end manuscript to ACX upload workflow, $0-$25 total cost
5. **Cover Art** — Creating ACX-compliant cover art (2400x2400 pixels, under 5 MB) with Canva, GIMP, or PowerPoint
6. **Promo Assets** — Social media graphics, audiograms, email announcements, launch checklist

### Total Word Count: 7,703 words across 6 docs

## How to Run

### Build the Static Site

```bash
npm run build
```

Generates HTML files in `site/` from markdown docs in `docs/`.

### Run the Tests

```bash
npm test
```

Runs 15 automated checks:
- All 6 required docs exist
- Each doc exceeds 300 words
- All internal links resolve
- No stubs/TODOs/placeholder content
- Total word count >= 3000
- LICENSE has correct copyright line
- README has Usage section
- README credits Asdale Dynamics, LLC

### Read the Guide

Open `site/index.html` in your browser, or read markdown files directly:

```bash
cat docs/acx-vs-self-production.md
cat docs/gg-tts-options.md
cat docs/technical-specs.md
cat docs/budget-workflow.md
cat docs/cover-art.md
cat docs/promo-assets.md
```

## Verification Results

```
Tests: 15 passed, 0 failed
Total word count across docs: 7703 (minimum 3000)
Build: Successful (7 HTML files generated)
```

All automated tests pass offline using `node --test`. No network access required.

## Known Gaps

1. **No live TTS audio samples included** — The guide references Piper TTS but does not include pre-generated sample audio files. Users must install Piper and generate their own samples.

2. **No audio file generation automation** — The `build.js` script generates HTML from markdown but does not generate audio. Audio generation requires manual use of Piper and Audacity as documented.

3. **HTML generation is basic** — `markdownToHtml` in build.js uses regex-based parsing rather than a full markdown parser. Complex markdown features (tables, nested lists) may not render perfectly, but all current docs render correctly.

4. **No CI/CD pipeline** — Per project constraints, no `.github/workflows` files were created. Tests run locally via `npm test`.

5. **Cover art images not included** — The guide teaches users how to create cover art but does not ship template images. Users create their own using Canva, GIMP, or PowerPoint as documented.

## Project Constraints Followed

- No .github/workflows files created
- No secrets, API keys, or personal data in any files
- No push to remote repositories
- MIT LICENSE with exact copyright: "Copyright (c) 2026 Asdale Dynamics, LLC"
- Asdale Dynamics, LLC credited in README
- All docs are real content with 3000+ words total (7703 words)
- All internal links work and reference existing files
- No stubs, TODOs, or placeholder content
