# GG/TTS Options for Audiobook Production

Text-to-speech (TTS) is the engine that makes budget audiobook production possible. Instead of paying a human narrator $300+, you use software to generate spoken audio from your manuscript. This guide covers the GG/TTS landscape — what tools exist, which are free or low-cost, how they sound, and how to choose the right one for your book.

## What GG/TTS Means

"GG/TTS" refers to open-source and low-cost text-to-speech tools and pipelines. GG stands for the broader ecosystem of open voice generation tools (including projects like Piper, Coqui TTS, and related open-source speech synthesis), while TTS is the general category of any software that reads text aloud.

For audiobook production, you want TTS that produces:
- Clear, intelligible speech
- Consistent pacing and volume
- Correct pronunciation of common words
- Output you can edit in Audacity to meet ACX technical specs

## Free and Low-Cost TTS Options

### Piper (Open Source, Local, Free)

Piper is a fast, local, open-source text-to-speech system that runs on your computer. It does not require an internet connection and never sends your text to a third party.

**Cost:** Free
**Quality:** Good for nonfiction. Clear and consistent, though somewhat robotic compared to a human narrator.
**Best for:** Authors who want privacy, offline use, and zero ongoing cost.
**Platforms:** Windows, Mac, Linux
**Voices:** Dozens of voices available, including multiple English accents (US, UK, Australian, etc.)

### eSpeak NG (Open Source, Local, Free)

eSpeak NG is one of the oldest open-source TTS engines. It produces very clear but distinctly robotic speech.

**Cost:** Free
**Quality:** Robotic, mechanical. Intelligible but not pleasant for long listening sessions.
**Best for:** Testing and draft production, not final consumer audiobooks.
**Platforms:** All major platforms

### Coqui TTS (Open Source, Local, Free)

Coqui TTS is a deep-learning-based TTS system that can produce more natural-sounding speech than Piper or eSpeak.

**Cost:** Free
**Quality:** More natural prosody and intonation than rule-based systems.
**Best for:** Authors with more powerful computers (GPU recommended) who want better-sounding output.
**Platforms:** Linux, Windows, Mac (installation can be complex)

### macOS Built-in `say` Command (Free, Mac Only)

Every Mac includes the `say` command, which uses the system's built-in voices.

**Cost:** Free (already on your Mac)
**Quality:** Decent. Voices like "Alex" sound natural enough for nonfiction.
**Best for:** Mac users who want zero setup.
**Limitation:** Mac only; fewer voice options than Piper.

### Windows Built-in Narrator / Edge Read Aloud (Free, Windows Only)

Windows includes built-in TTS voices accessible through Narrator and Microsoft Edge's Read Aloud feature.

**Cost:** Free (already on your Windows PC)
**Quality:** Variable. Some voices sound natural; others are robotic.
**Best for:** Quick tests on Windows.
**Limitation:** Harder to automate for full book production; fewer export options.

### Cloud TTS (Google Cloud, Amazon Polly, Azure)

Cloud TTS services offer high-quality neural voices but charge per character or per million characters.

**Cost:** Pay-as-you-go. Typically $4-$16 per million characters. A 60,000-word book (~360,000 characters) costs roughly $2-$6 in raw API fees.
**Quality:** Very high. Neural voices sound close to human.
**Best for:** Authors who want the best possible TTS quality and do not mind creating cloud accounts.
**The catch:** Requires credit card, account setup, and managing API keys. Not fully offline or privacy-friendly.

## Recommended Stack for Beginners

For your first KDP audiobook, we recommend this combination:

| Component | Tool | Cost |
|-----------|------|------|
| TTS Engine | Piper (local) | Free |
| Voice | en_US-lessac-medium or en_US-amundsen-medium | Free |
| Audio Editor | Audacity | Free |
| Cover Art | Canva (free tier) or GIMP | Free |
| Distribution | ACX | Free to upload |

Total out-of-pocket: $0-$25 (optional premium voice or cover asset).

## How Piper Works: A Practical Example

Piper uses `.onnx` model files. Each voice is a separate download. Here is a typical workflow:

1. Download Piper for your platform from the official GitHub releases.
2. Download a voice model, such as `en_US-lessac-medium.onnx` and its corresponding `.onnx.json` config file.
3. Run Piper from the command line:

```
echo "Welcome to The Night Shift Survival Guide." | ./piper -m en_US-lessac-medium.onnx -f output.wav
```

This generates `output.wav`, a standard audio file you can open in Audacity.

For a full book, you would process chapter by chapter rather than all at once, which makes it easier to catch pronunciation errors and manage file sizes.

## Voice Selection Tips

For audiobooks, choose a voice with these characteristics:

- **Medium speaking rate:** Not too fast (hard to follow) and not too slow (boring)
- **Clear consonants:** Especially important for nonfiction with technical terms
- **Consistent volume:** Avoid voices with dramatic loud/quiet swings
- **Neutral accent:** Unless your book specifically targets a regional audience, a general American or neutral English accent works best

Piper's `lessac` and `amundsen` voices are good starting points for English nonfiction.

## Handling Pronunciation

TTS engines mispronounce words, especially:
- Proper names and places
- Technical terms and acronyms
- Unusual spellings
- Numbers and dates

Before producing your full audiobook, create a pronunciation test with all the tricky words in your book. Listen to each one and note the errors. You can often fix mispronunciations by:
- Spelling the word phonetically in your TTS input (e.g., "Row, row, row your boat" vs. "Roe, roe, roe")
- Using SSML (Speech Synthesis Markup Language) if your TTS engine supports it
- Editing the audio in Audacity to replace mispronounced words

## Quality Expectations: Be Honest with Yourself

TTS audio will not sound like a professional audiobook narrator. Listeners will notice it is synthetic. Set expectations accordingly:

- **Nonfiction, how-to, business:** Listeners generally accept TTS if the content is valuable and the audio is clear
- **Fiction, memoir, literary:** TTS is usually not acceptable; audiences expect human performance
- **Reviews:** Some listeners will leave lower ratings specifically because the audio is AI-generated. Be transparent in your book description that the audiobook uses TTS narration.

## What to Avoid

- **Using a single 100,000-word text file:** Process chapter by chapter. If something goes wrong, you only lose one chapter, not the whole book.
- **Ignoring ACX technical specs:** Even the best TTS audio will be rejected if it does not meet ACX's RMS, peak, and noise requirements (see Technical Specs doc).
- **Skipping post-processing:** Raw TTS output usually needs noise reduction, normalization, and EQ in Audacity before it sounds professional.

## Next Steps

Once you have chosen your TTS tool and generated chapter audio files, move to the Budget Production Workflow guide to learn how to edit, master, and prepare those files for ACX submission.

---

*Related docs: [ACX vs Self-Production](./acx-vs-self-production.md) | [Technical Specs](./technical-specs.md) | [Budget Production Workflow](./budget-workflow.md) | [Cover Art](./cover-art.md) | [Promo Assets](./promo-assets.md)*