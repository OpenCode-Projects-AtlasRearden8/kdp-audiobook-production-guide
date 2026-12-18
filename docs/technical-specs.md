# Technical Specs: ACX Audio Requirements

ACX has strict technical requirements for audiobook submissions. If your files do not meet these specs, ACX will reject them, and you will need to fix and resubmit. This guide covers every technical requirement you need to know, with plain-English explanations and Audacity-specific steps.

## ACX Technical Requirements at a Glance

| Requirement | ACX Standard | What It Means |
|-------------|--------------|---------------|
| File format | MP3, constant bitrate | Standard MP3 files, not variable bitrate |
| Bitrate | 192 kbps | Good balance of quality and file size |
| Sample rate | 44.1 kHz | CD-quality audio |
| Channels | Mono (one channel) | Single audio track, not stereo |
| Peak level | -3 dB to -6 dB | Loudest moments should not exceed -3 dB |
| RMS level | -18 dB to -23 dB | Average loudness of the audio |
| Noise floor | -60 dB or quieter | Background noise must be very low |
| File size per chapter | Under 170 MB | ACX upload limit per file |
| ID3 tags | Required | Title, author, narrator metadata |

## Understanding the Terms

### Peak Level (-3 dB to -6 dB)
Peak level is the loudest point in your audio. If it goes above -3 dB, the audio can distort (clip). If it is quieter than -6 dB, your audiobook may sound too quiet compared to others.

Think of peak level as the ceiling. You want your loudest sounds (laughs, emphasized words, loud consonants) to stay just below that ceiling.

### RMS Level (-18 dB to -23 dB)
RMS measures average loudness across the whole file. This is what listeners perceive as volume. ACX requires -18 to -23 dB RMS so that your audiobook plays at a consistent volume next to other audiobooks.

- Too loud (above -18 dB RMS): May sound harsh or fatiguing
- Too quiet (below -23 dB RMS): Listeners have to turn up their volume

### Noise Floor (-60 dB or quieter)
The noise floor is the background hum, hiss, or room tone when nobody is speaking. ACX requires it to be at -60 dB or quieter. That is very quiet — essentially silent background.

If your noise floor is too high, listeners hear a constant hiss or fan noise throughout the book.

### Mono vs Stereo
ACX requires mono audio. Stereo files (left and right channels) will be rejected. Most TTS output is already mono, but check your export settings.

## Step-by-Step: Preparing Audio in Audacity

Audacity is free, open-source audio editing software available for Windows, Mac, and Linux. Here is how to use it to meet ACX specs.

### Step 1: Import Your TTS Audio

Open Audacity. Import your chapter WAV files (File > Import > Audio). Each chapter should be a separate Audacity project or a separate track.

### Step 2: Check and Fix Noise Floor

Select a section of your audio where nobody is speaking (a pause between paragraphs works). Then:

1. Effect > Noise Removal and Repair > Noise Reduction
2. Click "Get Noise Profile" to capture the background noise
3. Select the entire audio track (Ctrl+A or Cmd+A)
4. Effect > Noise Removal and Repair > Noise Reduction again
5. Use these settings as a starting point:
   - Noise reduction (dB): 12
   - Sensitivity: 6
   - Frequency smoothing (bands): 3
6. Preview and adjust. You want the background silence to be nearly silent without making voices sound underwater.

### Step 3: Normalize to Peak Level

1. Select all audio (Ctrl+A or Cmd+A)
2. Effect > Volume and Compression > Normalize
3. Set "Peak amplitude" to -3.0 dB
4. Click OK

This brings your loudest points to exactly -3 dB, the top of ACX's allowed range.

### Step 4: Check RMS Level

1. Select all audio
2. Effect > Volume and Compression > Loudness Normalization
3. Set "Loudness" to -20 dB (target)
4. Set "Peak amplitude" to -3.0 dB (to stay within ACX peak limits)
5. Click OK

The -20 dB RMS target sits comfortably within ACX's -18 to -23 dB range.

If after loudness normalization your peak goes above -3 dB, run Normalize again at -3 dB peak.

### Step 5: Verify Noise Floor

After processing, select a silent section and check:
- Effect > Noise Removal and Repair > Noise Reduction > Get Noise Profile
- The noise floor should read -60 dB or lower

If it is higher, repeat the noise reduction step or record in a quieter environment.

### Step 6: Export as MP3

1. File > Export > Export as MP3
2. Set these options:
   - Bitrate: 192 kbps (constant)
   - Channel mode: Mono (or "Force to mono")
   - Quality: Standard
3. Save each chapter as a separate file
4. Name files clearly: `chapter-01.mp3`, `chapter-02.mp3`, etc.

ACX requires MP3 at 192 kbps constant bitrate. Do not use variable bitrate (VBR).

## ID3 Tags

Each MP3 file needs ID3 metadata tags:
- Title (book title + chapter)
- Author (your name)
- Narrator (your name or "Synthesized narration")
- Album (book title)
- Year
- Genre

You can add these in Audacity during export or use a free tool like Mp3tag afterward.

## Common Rejection Reasons and Fixes

| Problem | Symptom | Fix |
|---------|---------|-----|
| Too loud | Peak above -3 dB | Normalize to -3 dB peak |
| Too quiet | RMS below -23 dB | Loudness normalize to -20 dB RMS |
| Background hiss | Noise floor above -60 dB | Apply noise reduction |
| Stereo audio | Two channels in file | Export as mono |
| Wrong bitrate | Not 192 kbps CBR | Re-export MP3 at 192 kbps constant |
| File too large | Over 170 MB | Split chapter or lower bitrate slightly |

## Testing Your Files Before Upload

Before uploading to ACX:

1. Listen to the first 30 seconds of each chapter on headphones
2. Listen to the last 30 seconds
3. Check for abrupt cuts, background noise, or volume jumps
4. Verify each file plays from start to finish without errors
5. Confirm file names match your chapter list

## A Realistic Example

Sarah produces chapter 1 of her audiobook using Piper TTS. The raw output has:
- Peak: -1.5 dB (too loud, risks distortion)
- RMS: -28 dB (too quiet)
- Noise floor: -52 dB (too high, audible hiss)

After processing in Audacity:
1. Noise reduction: Noise floor drops to -63 dB ✓
2. Normalize to -3 dB peak: Peak is now -3.0 dB ✓
3. Loudness normalize to -20 dB RMS: RMS is now -20.5 dB ✓
4. Export as 192 kbps mono MP3: File is 12 MB ✓

Sarah's chapter 1 now meets all ACX technical requirements and is ready for upload.

---

*Related docs: [ACX vs Self-Production](./acx-vs-self-production.md) | [GG/TTS Options](./gg-tts-options.md) | [Budget Production Workflow](./budget-workflow.md) | [Cover Art](./cover-art.md) | [Promo Assets](./promo-assets.md)*