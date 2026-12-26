# Tamil — Learn at your own pace

A bilingual, offline-friendly introduction to Tamil Uyir Eluthukkal (12 vowels, with Aaytham/Akku shown as a special extra letter) and Mei Eluthukkal (consonants). Click a letter to hear its pronunciation. Browse the letters, mark lessons complete, and practise with short quizzes. Lesson completion and best scores are saved in this browser.

## Run locally

```sh
npm install
npm run dev
```

## Verify

```sh
npm test
npm run lint
npm run build
```

The production build includes a web app manifest and a service worker that precaches the app and learning content. Letter audio streams from Wikimedia Commons and is cached after each clip is first played; the first playback needs an internet connection. Audio attribution and license information is available in [public/audio/ATTRIBUTION.md](./public/audio/ATTRIBUTION.md).
