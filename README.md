# Birthday surprise page

A single-page birthday surprise. It opens on a full-screen puppy looking up and
asking to be let in; when she taps anywhere he tilts his head, breaks into a
grin and tells her it is all for her, followed by a line about the rain that
kept you both in. Then a note, a happy birthday, a game-show announcement, and
four questions where the "No" button refuses to be clicked. It ends on a win
screen, one question she answers in her own words, and a closing note.

Both answer buttons are styled identically on purpose, and no taunt ever names
the correct option — the joke only works if the card does not hand her the
answer before she has played.

No frameworks, no build step, no backend. Three files and three images.

---

## Before you deploy — the one thing you must edit

Open `index.html` and replace `YOUR_USERNAME` and `YOUR_REPO` in the four
`og:` / `twitter:` meta tags near the top.

```html
<meta property="og:image" content="https://YOUR_USERNAME.github.io/YOUR_REPO/assets/og-image.jpg">
<meta property="og:url"   content="https://YOUR_USERNAME.github.io/YOUR_REPO/">
```

These have to be absolute `https://` URLs. A relative path here means WhatsApp
shows a bare link with no preview card at all.

---

## Deploying to GitHub Pages

```bash
cd /Users/rahulshah/Birthday
git add -A
git commit -m "Birthday surprise page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
Give it a minute and it goes live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`.

Note that GitHub Pages on the free tier requires a **public** repository, so the
note and the questions are readable by anyone who finds the repo. That is why
her name is not in the code — see below.

---

## The link you actually send her

```
https://YOUR_USERNAME.github.io/YOUR_REPO/?to=Rajvi
```

The `?to=` puts the name on the greeting without it ever being committed. Leave
it off and it falls back to `CONFIG.defaultName`. Names are trimmed to 24
characters and inserted with `textContent`, so a tampered link cannot inject
anything into the page.

WhatsApp caches link previews hard. If you change `og-image.jpg` after sharing
once, add a cache-buster: `...?to=Rajvi&v=2`.

---

## Reusing this for someone else

The whole page is driven by one object, so a new recipient is a copy-editing
job rather than a code change. `index.html` contains no wording at all — every
visible string is injected from `CONFIG`.

1. **The name.** Either send `?to=Her+Name` on the link, or change
   `CONFIG.defaultName`. Change `CONFIG.from` to your own name.
2. **The questions.** Rewrite `CONFIG.questions[]`. Each entry needs `text`,
   the two button labels `yes` and `no`, a `mode`, a `reaction`, and a
   `taunts` array. Give it as many taunts as `maxNoAttempts`, or the generic
   `noSurrender` line shows up at the end instead of one you wrote.
3. **The messages.** `note.paragraphs`, `greeting`, `intro`, `congrats`,
   `wish` and `finale` are the wording of each screen, in the order she sees
   them.
4. **The link preview.** Update the `og:`/`twitter:` meta tags in
   `index.html` to your own GitHub Pages URL. This is the one thing that
   cannot live in `CONFIG`: WhatsApp's crawler reads the raw HTML and never
   runs JavaScript.
5. **The photos**, if you want a different animal. Drop in two files and keep
   the names; see "Why the photo is never cropped" below for what they need
   to be.

Two rules worth keeping if you rewrite the questions. Both buttons are styled
identically, and no taunt should name the correct answer; between them, the
card never tells her which way to go before she has played.

## Changing the words

Everything she reads is in the `CONFIG` object at the top of `script.js`.
Nothing else needs touching.

| Key | What it controls |
| --- | --- |
| `defaultName` | Name shown when the link has no `?to=` |
| `from` | Your name, signed at the end |
| `gate.bubble` | What the puppy says on the first screen |
| `gate.hint` | The small nudge at the bottom of the first screen |
| `thanks.bubble` | What he says after she taps |
| `thanks.line` | The rain line, fading in under his bubble |
| `thanks.lineDelay` | When that line appears after the tap |
| `thanks.hold` | How long he stays happy before the note appears |
| `note.paragraphs` | The letter, one string per paragraph |
| `greeting` | The Happy Birthday screen |
| `intro` | The game-show announcement and its Deploy button |
| `questions[]` | The questions, buttons, taunts and replies |
| `maxNoAttempts` | How many tries before "No" gives up |
| `noSurrender` | Fallback line, only used if a question has fewer taunts than that |
| `congrats` | The win screen, and `congrats.hold` for how long it stays |
| `wish` | The last question, its text box and its send button |
| `finale` | The closing message |
| `music.enabled` | Set `false` to remove the tune entirely |

There is deliberately no "reply on WhatsApp" button. You are the one sending
her the link, so a button asking her to open a chat she is already in was just
clutter on her screen.

### The last question

Whatever she types into "Send it to Universe!" never leaves her phone and is
never shown again — not on the closing screen, not anywhere. There is no
backend here, so **you will not see what she wrote.** The send is the point.

### The three tunes

`birthday` for the greeting and the closing screen, `quiz` for the
announcement, `calm` behind the questions. All three are synthesised in
`script.js`; none of them is the Kaun Banega Crorepati theme, which is owned by
Celador/Sony and cannot be hosted here.

They are all written at A3 or above. An earlier draft put the suspense cue on a
low bass line, which measured fine on headphones and was almost inaudible on a
phone, whose speaker reproduces very little below ~250Hz.

### Question difficulty

Each question has a `mode`:

- `tease` — "No" wobbles, changes its mind, but stays put
- `flee` — "No" teleports away the instant she reaches for it
- `chaos` — as above, plus it hops and spins on its own

It surrenders after `maxNoAttempts` tries, so she can never get stuck.

---

## Running it locally

```bash
cd /Users/rahulshah/Birthday
python3 -m http.server 8899
```

Open `http://127.0.0.1:8899/?to=Rajvi`.

To try it on your phone, bind to your network and use your Mac's LAN IP:

```bash
python3 -m http.server 8899 --bind 0.0.0.0
ipconfig getifaddr en0
```

Worth doing at least once — the runaway button behaves differently under a
thumb than under a mouse.

---

## Files

```
index.html    scenes, meta tags
styles.css    layout, the full-bleed puppy, the fleeing button
script.js     CONFIG, scene manager, particles, the shy button, the tune
assets/       puppy-ask.jpg, puppy-thanks.jpg, og-image.jpg
robots.txt    keeps it out of search results
.nojekyll     stops GitHub Pages running the files through Jekyll
```

---

## Why the photo is never cropped

A tall phone, a portrait tablet and a wide laptop are wildly different shapes,
so the obvious approach — `object-fit: cover` — quietly slices a different
amount off each one. An earlier version tried to outrun that by shipping four
hand-cut crops per shot and picking between them with `<picture>`. It still cut
the puppy's nose off in a short wide window, because each crop was itself
already tight, and no crop of a 3:4 photo can hold a whole dog at 21:9. The
arithmetic simply forbids it.

So the crops are gone. Each shot is now one untouched file, drawn twice:

- the **front** copy is `object-fit: contain`, which by definition never cuts
  anything, so the entire puppy is on screen at every window shape;
- the **back** copy is the same file blown up, blurred and dimmed under
  `object-fit: cover`, filling whatever the front copy cannot reach.

Same file for both, so it costs one download. On a phone the two shapes nearly
match and the backdrop is invisible; on an ultrawide it reads as a soft wash
either side, and the bubble sits in that space instead of on his face. The test
suite sweeps twelve shapes from 9:21 to 21:9 and asserts on each that no edge
of the photo leaves the window.

To swap in a different animal, drop two 3:4 photos in as `puppy-ask.jpg` and
`puppy-thanks.jpg`. There is nothing to re-cut and no focal point to tune.

---

## Photo credits

Both puppy photos are by [@haberdoedas](https://unsplash.com/@haberdoedas) on
Unsplash, taken thirty seconds apart in one shoot, which is why it is
unmistakably the same dog before and after the tap:

- [Looking up, hopeful](https://unsplash.com/photos/a-cute-golden-retriever-puppy-looking-up-AAwWi6ZB6-I) — the asking shot
- [Looking up, happy](https://unsplash.com/photos/close-up-of-a-golden-retriever-puppy-looking-up-PfF3_rH3AaI) — the reveal shot

The [Unsplash licence](https://unsplash.com/license) allows free use without
permission. Attribution is not required, but it is theirs and worth naming.

The Happy Birthday melody is synthesised with the Web Audio API at runtime, so
there is no audio file to host and nothing extra for her to download.
