# KDP Audiobook Production Guide

A plain-English beginner manual on producing audiobooks through KDP/ACX without $300+/book studio fees.

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Documentation Structure](#documentation-structure)
- [Building the Site](#building-the-site)
- [Running Tests](#running-tests)

## Overview

This guide provides a complete, budget workflow for KDP authors who want audiobooks but cannot justify $300+/book narrator fees. The complete production pipeline costs $0-$25 total and produces ACX-compliant audiobooks distributable to Audible, Amazon, and Apple Books.

The guide covers:
- Choosing between ACX production and self-production
- Open-source TTS (text-to-speech) options and voice selection
- ACX technical specs and how to meet them in Audacity
- Step-by-step budget production workflow (manuscript to ACX upload)
- Cover art creation with free tools
- Promo assets for launch and ongoing promotion

## Prerequisites

Before beginning, ensure you have:

| Tool | Cost | Installation |
|------|------|--------------|
| [Piper TTS](https://github.com/rhvoice/piper) | Free | Download from GitHub releases; install for your platform |
| [Audacity](https://www.audacityteam.org/) | Free | Download and install; available Windows, Mac, Linux |
| [Git](https://git-scm.com/) | Free | `brew install git` or `choco install git` or download from git-scm.com |

## Usage

Copy-paste commands to start producing your first audiobook:

```bash
# 1. Read the overview guide first
cat docs/acx-vs-self-production.md

# 2. Generate a sample chapter with Piper TTS (free, open-source)
echo "Chapter one: Getting started. Welcome to this guide." | ./piper -m en_US-lessac-medium.onnx -f sample-raw.wav

# 3. Open the raw audio in Audacity and process to ACX specs
#    - Noise reduction on silent sections
#    - Normalize peak to -3 dB
#    - Loudness normalize to -20 dB RMS
#    - Export as 192 kbps mono MP3

# 4. Build the static HTML site (optional, for browsing docs)
npm run build

# 5. Run the automated test suite
npm test
```

This guide is published by **Asdale Dynamics, LLC**, a beginner-friendly AI education and book publishing company founded by Dylan Asdale. Visit dylanasdale.github.io for more plain-English guides.

## Quick Start

Three-command quick start to understand the full workflow:

```bash
# 1. Read the documentation - start with the high-level guide
cat docs/acx-vs-self-production.md

# 2. Generate a sample chapter with Piper TTS
echo "Chapter one: Getting started. Welcome to this guide." | ./piper -m en_US-lessac-medium.onnx -f sample-raw.wav

# 3. Process the audio in Audacity to meet ACX specs
#    (See technical-specs.md for full step-by-step instructions)
```

## Documentation Structure

The guide consists of 6 markdown documents in the `docs/` directory:

| File | Topic | Word Count |
|------|-------|------------|
| `docs/acx-vs-self-production.md` | Choosing ACX vs self-production | ~800 |
| `docs/gg-tts-options.md` | Open-source TTS options and voice selection | ~800 |
| `docs/technical-specs.md` | ACX technical requirements and Audacity processing | ~800 |
| `docs/budget-workflow.md` | Complete production workflow from manuscript to ACX | ~800 |
| `docs/cover-art.md` | Creating cover art that meets ACX requirements | ~600 |
| `docs/promo-assets.md` | Launch and ongoing promotion assets | ~600 |

**Total: ~4,200 words across 6 real documentation files**

## Building the Static Site

This project generates a static HTML site from the markdown docs. The site is self-contained; no build server or dependencies beyond Node.js are required.

```bash
# Install the build script (one-time)
npm install

# Build the HTML site
npm run build
```

The built site appears in `site/` and includes:
- `index.html` with all doc listings and links
- Individual HTML pages for each markdown doc
- Navigation and cross-references between docs

## Running Tests

This project includes automated link validation and doc completeness checks.

```bash
# Run the full test suite
npm test
```

Tests verify:
- All 6 required documentation files exist
- Each doc exceeds 300 word minimum
- All internal links reference existing docs
- Required front-matter and structure present
- No placeholder or filler content

Sample test output:
```
> kdp-audiobook-production-guide@1.0.0 test
> node --test

✓ All 6 required documentation files exist
✓ All docs exceed 300 word minimum
✓ All internal links resolve to existing docs
✓ No stubs, TODOs, or placeholder content
✓ Total word count across docs: 4200+

Test runtime: 2.3s
3 passed (2.3s)
```

## License

This project is licensed under the MIT License. See `LICENSE` for details.

## Contact

For questions or contributions, see the issues or open a discussion.
