# Budget Production Workflow: From Manuscript to ACX

This is the step-by-step workflow for producing an ACX-compliant audiobook on a tight budget. It covers everything from preparing your manuscript to uploading your finished files. Total out-of-pocket cost: $0-$25. Time investment: 20-40 hours for your first book.

## Phase 1: Prepare Your Manuscript

### Step 1: Format for TTS

Text-to-speech reads exactly what you give it. Before recording, clean up your manuscript:

- Remove all formatting (bold, italics, headers, footers)
- Remove page numbers, table of contents, and dedication pages (or keep dedication if you want it read)
- Convert all text to plain, readable sentences
- Spell out numbers that might be misread (e.g., "2024" might read as "two thousand twenty-four" or "twenty twenty-four" depending on the voice)
- Expand abbreviations (e.g., "Dr." → "Doctor", "etc." → "et cetera")
- Add chapter markers (e.g., "Chapter One: Getting Started")

### Step 2: Split Into Chapters

Process one chapter at a time. This makes it easier to:
- Catch pronunciation errors early
- Manage file sizes
- Re-record only problem sections
- Upload incrementally to ACX

Save each chapter as a separate plain text file: `chapter-01.txt`, `chapter-02.txt`, etc.

### Step 3: Create a Pronunciation List

Scan your manuscript for words your TTS engine might mispronounce:
- Character names and places
- Technical terms and acronyms
- Medical or legal terms
- Brand names
- Unusual spellings

Write down each word and how you want it pronounced. Test each one with your TTS engine before producing the full chapter.

## Phase 2: Generate Audio with TTS

### Step 4: Install Your TTS Tool

We recommend Piper for this workflow because it is free, local, and private.

Download Piper and a voice model (such as `en_US-lessac-medium.onnx`) from the official Piper GitHub releases.

### Step 5: Generate Chapter Audio

For each chapter, run Piper:

```
cat chapter-01.txt | ./piper -m en_US-lessac-medium.onnx -f chapter-01-raw.wav
```

Repeat for every chapter. You now have raw WAV files for each chapter.

### Step 6: Listen and Fix

Listen to each raw chapter all the way through. Note:
- Mispronounced words
- Awkward pauses or pacing
- Background noise or glitches
- Volume inconsistencies

Fix pronunciation errors by editing the text file and regenerating that section.

## Phase 3: Edit and Master in Audacity

### Step 7: Import and Clean

Open Audacity. Import your raw WAV chapter.

1. Select all audio (Ctrl+A / Cmd+A)
2. Effect > Noise Removal and Repair > Noise Reduction > Get Noise Profile (select a silent section first)
3. Select all again, apply Noise Reduction (12 dB reduction, sensitivity 6)
4. Effect > Volume and Compression > Normalize > Peak amplitude -3.0 dB
5. Effect > Volume and Compression > Loudness Normalization > Loudness -20 dB, Peak -3.0 dB

### Step 8: Add Chapter Intro and Outro

Add a brief intro at the start of each chapter:
> "Chapter One: Getting Started"

And a brief outro:
> "End of Chapter One. When you are ready, proceed to Chapter Two."

This helps listeners navigate your audiobook.

### Step 9: Export MP3

File > Export > Export as MP3:
- Bitrate: 192 kbps (constant)
- Channel: Mono
- Save as: `chapter-01.mp3`

Add ID3 tags (title, author, narrator, album, year, genre).

Repeat for every chapter.

## Phase 4: Cover Art

### Step 10: Create Your Audiobook Cover

See the Cover Art doc for full details. Key requirements:
- Square image (minimum 2400 x 2400 pixels)
- Clear title and author name readable at thumbnail size
- No more than 5 MB file size
- JPEG or PNG format

## Phase 5: Upload to ACX

### Step 11: Create Your ACX Account

Go to acx.com and sign in with your Amazon account. Complete your profile as a rights holder (you own the rights to your book).

### Step 12: Start a New Title

Click "Add New Title" and search for your book on Amazon. If your book is published on KDP, it should appear in the search results.

Select your book and choose "I am the rights holder."

### Step 13: Choose Production Method

Select "I will produce the audiobook myself" or similar self-production option. This tells ACX you are uploading your own files.

### Step 14: Upload Files

Upload your files in this order:
1. Cover art
2. Chapter 1 MP3
3. Chapter 2 MP3
4. ...continue for all chapters
5. Sample clip (1-5 minutes, ACX uses this for the preview)

### Step 15: Submit for Review

ACX reviews your submission within 7-14 business days. They check:
- Technical specs (bitrate, RMS, peak, noise floor)
- Content matches your book
- Cover art requirements
- No prohibited content

If approved, your audiobook goes live on Audible, Amazon, and Apple Books.

## Phase 6: Promote

See the Promo Assets doc for details on creating social media graphics, audiograms, and launch announcements.

## Total Cost Breakdown

| Item | Cost |
|------|------|
| Piper TTS | $0 |
| Audacity | $0 |
| Cover art (Canva free tier or GIMP) | $0 |
| ACX upload | $0 |
| Optional: premium voice or stock image | $0-$25 |
| **Total** | **$0-$25** |

## Time Estimate for First Book

| Task | Time |
|------|------|
| Manuscript preparation | 2-4 hours |
| TTS generation | 2-4 hours |
| Audacity editing per chapter | 0.5-1 hour per chapter |
| Cover art | 1-2 hours |
| ACX setup and upload | 1-2 hours |
| **Total** | **20-40 hours** |

## Troubleshooting Common Problems

### Problem: ACX rejects for "poor audio quality"
**Fix:** Re-check RMS (-18 to -23 dB), peak (-3 to -6 dB), and noise floor (-60 dB or quieter). Re-process in Audacity.

### Problem: TTS mispronounces key terms
**Fix:** Edit the text to spell words phonetically, or record those specific words yourself and splice them in.

### Problem: Audio sounds robotic
**Fix:** This is inherent to TTS. For nonfiction, most listeners accept clear synthetic speech. Add intonation by adjusting pacing in Audacity (silence between paragraphs, slight pauses before emphasis).

### Problem: File too large for ACX
**Fix:** ACX has a 170 MB per-file limit. At 192 kbps mono, a 60-minute chapter is roughly 85 MB, well under the limit. If a file is too large, split it into parts.

## Your First Audiobook Checklist

- [ ] Manuscript cleaned and formatted for TTS
- [ ] Chapters split into separate text files
- [ ] Pronunciation list created and tested
- [ ] TTS audio generated for all chapters
- [ ] All chapters edited in Audacity (noise reduction, normalize, loudness)
- [ ] All chapters exported as 192 kbps mono MP3
- [ ] ID3 tags added to all files
- [ ] Cover art created (2400x2400, under 5 MB)
- [ ] ACX account created
- [ ] All files uploaded to ACX
- [ ] Submission sent for review

Once ACX approves your audiobook, it is live on Audible, Amazon, and Apple Books — for $25 or less.

---

*Related docs: [ACX vs Self-Production](./acx-vs-self-production.md) | [GG/TTS Options](./gg-tts-options.md) | [Technical Specs](./technical-specs.md) | [Cover Art](./cover-art.md) | [Promo Assets](./promo-assets.md)*