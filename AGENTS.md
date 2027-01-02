# Through the Lens: a guide for AI assistants

This is a portfolio website for photographers who work close up, or in a studio. It's plain HTML, CSS and JavaScript, with nothing to install or build. This guide describes the project. The person you're helping decides what happens to it.

## What to change

| File | Change |
| --- | --- |
| `content.js` | All the words, colours and lists. Nearly everything happens here |
| `photos/` | Their pictures |
| `index.html` | Only the marked lines at the top: the title, the description and the picture for shared links |

Leave the other files alone unless they ask for something `content.js` can't do.

## Three jobs

1. **Review.** Look at what they have and say what fits. Change nothing.
2. **Fill in.** Ask for what's missing, write `content.js`, then run the checker.
3. **Match their colours.** Change the colours in `content.js`, then look at the words on top of them and make sure they're easy to read.

## What to ask for

- Name and one sentence about what they photograph
- Photos in groups, with a name and a paper colour for each group
- A title for each photo
- Email and links

Ask a few questions at a time. If they have a CV, an old site or a folder of work, offer to start from that.

## Rules

- Use only facts they gave you. Leave something out if it's missing. Never invent a client, number, quote, award or date.
- Odile Fenn is made up. Replace every word of it, and every sample picture.
- Describe each picture in `alt`, for people who can't see it. Look at the picture first. If you can't, ask.
- Keep the quotes and commas. If the words contain ' then use "double quotes".
- File names are case-sensitive on a live site: `Photo.JPG` and `photo.jpg` are different files.
- Pick each `colour` from a photo in that group.
- `engraving` follows the name round the lens. Keep it short.
- `cover` is what people see in the glass first. A bright photo with one clear subject works best.

It doesn't suit very wide panoramas, which look small in the lens.

## Every setting

The notes in `content.js` and the tables in README.md explain each setting. This is the full list, from `check.js`. A word with ! has to be filled in. Never guess a word that isn't here.

```js
const KNOWS = {
  name: need, intro: any, start: any, engraving: any, cover: 'file', colour: 'colour', credit: 'yes',
  shoots: list({ id: need, name: need, colour: 'colour', photos: list({ file: 'file!', title: any, alt: any, note: any, credit: any }) }),
  about: group({ title: any, text: any, facts: 'facts', email: 'email', links }),
};
```

## Before you say it's finished

1. Run `node check.js`. A misspelt word, a missing picture and leftover sample text all show up. Fix each one and run it again. Without Node, open the site on the computer and read the yellow box.
2. Look at it: run `python -m http.server` in this folder and open `http://localhost:8000`. Try a phone-sized window too.
3. In `index.html`, the title, description and picture for shared links are theirs. `images/preview.jpg` is a picture of their site.
4. Press every link and the email button.
5. Tell them what is still sample text, and what you couldn't check.

## Ask first

- Before you install anything, or put the site online.
- Never ask for passwords or access keys, and never save them in these files.
