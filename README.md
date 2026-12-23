<div align="center">
  <img src="public/icon/soaken-128.png" width="96" height="96" alt="Soaken logo" />
  <h1>Soaken</h1>
  <p><strong>Turn whatever you watch on your PC into speaking practice.</strong></p>
  <p>
    <a href="https://soaken.com.br">Website</a> ·
    <a href="https://soaken.com.br/download">Download for Windows</a> ·
    <a href="https://soaken.com.br/guia">User guide</a> ·
    <a href="https://soaken.com.br/changelog">Changelog</a>
  </p>
</div>

Soaken is a Windows desktop app for people who understand a foreign language but freeze when they have to speak it. It listens to the audio already playing on the PC (a series, a video, a class, a call), transcribes it live, and turns each line into something to say out loud, with a pronunciation score.

I designed and built it on my own: the desktop app, this website and the release process.

![Tutor Board with a captured Japanese sentence, its reading, translation and vocabulary](public/guia/img/en/20-tb-clean.png)

## What it does

- **Live transcript** of any audio on the PC, with translation next to it
- **Tutor Board** with the reading (pinyin, romaji), vocabulary and translation of each sentence
- **Speaking practice** with a score, an intonation curve and word-by-word karaoke
- **Pronunciation profile** that shows which sounds and words keep going wrong
- **Spaced repetition** built from the learner's own sentences
- **Eight languages:** English, Korean, Japanese, Chinese, Spanish, French, German and Italian

## What I built

- **Real-time audio pipeline.** It captures system audio, detects where each sentence ends, sends it to speech recognition and keeps the audio aligned with every word.
- **AI provider layer.** Learners bring their own key for Gemini, Groq, OpenAI, Anthropic, OpenRouter or a compatible endpoint. If one provider fails, another takes over.
- **Local voice.** An English text-to-speech model ships inside the installer, so it can speak without internet.
- **Accounts and storage.** Sign-in, cloud backup and data kept separate per account. API keys are encrypted on the user's machine.
- **Automatic updates.** The installed app finds new versions in this repository's releases.

## What I improved

These are the results published in the [changelog](content/changelog/en.md):

| Problem | Result |
|---|---|
| Clips played the wrong part of the video | 92% of sentences within 150 ms of the right spot, measured on a real capture |
| Sentences were being chopped in half | Down from 31% to 21% |
| The side translation was slow | From 5 s to 1.5 s |

## Tech stack

| Part | Technologies |
|---|---|
| Desktop app | Electron, React, TypeScript, Tailwind CSS, Vite, Zustand |
| Speech and AI | Whisper, Gemini, Kokoro TTS, sherpa-onnx |
| Accounts and data | Supabase, Cloudflare R2 |
| Website | Next.js 16, React 19, TypeScript, plain CSS |
| Tests | Vitest, Testing Library, Playwright, axe-core |

## About this repository

This repository holds the **website** and the **Windows installers** (under Releases). The source code of the desktop app is in a private repository.

### Run the website

```bash
git clone https://github.com/JoelSantos-JS/Soaken.git
cd Soaken
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build                     # production build
npm run lint                      # lint
npx playwright install chromium   # once, before the first test run
npm test                          # browser and accessibility tests (run the build first)
```

## Credits

The demo on the website uses an excerpt of *Tears of Steel*, © Blender Foundation, CC BY 3.0. See the [full attribution](public/demo/ATTRIBUTION.txt).

---

Built by [Joel Santos](https://github.com/JoelSantos-JS) · [LinkedIn](https://www.linkedin.com/in/joel-santos-js)
