# Through the Lens: a 3D portfolio for photographers

**[Try it live](https://blvckmen.github.io/lens-portfolio/)**, on a phone or a computer.

A free portfolio website that puts a camera lens in your visitors' hands. Your name is engraved around the front. They look in, the blades open, and your photo is there, out of focus. Turn the ring and it snaps sharp.

![A large black camera lens on an orange background, with a jellyfish visible through the glass](images/preview.jpg)

![Looking into the lens: a blurred orange shape on blue, inside a ring of engraved distances](images/preview-focus.jpg)

- **A working lens.** Nine aperture blades close between photos. The engraved scale turns as you focus.
- **Blur that behaves like light.** Bright points spread into soft discs, as they do in a real lens.
- **Nobody gets stuck.** If a visitor doesn't touch it, the lens focuses by itself in a moment.
- **Your colours.** Each shoot has its own background, and the words change to stay readable on it.
- **One file to edit.** Your words and photos are listed in `content.js`. You don't need to know any 3D.
- **Made for thumbs.** Swipe up to look through the lens, drag to focus, then swipe for the next photo.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. People without 3D get the same photos on a well-made ordinary page.
- **No build step, no tracking**, and nothing loaded from other sites.

It suits product, fashion, food and close-up photography. Odile Fenn, the photographer in the example, is made up. The photos are real, and their photographers are listed in [PHOTOS.md](PHOTOS.md).

## Make it yours

1. Press **Use this template** at the top of this page, or download the ZIP.
2. Put your photos in the `photos` folder. JPEGs about 1800 pixels on the long side are ideal. Upright ones work too.
3. Open `content.js` in any text editor. Change the name and words, and list your photos. Start each shoot with a strong one.
4. Change the marked lines at the top of `index.html`. Search engines and shared links read those. One of them is the picture people see when your link is shared: put your own address there, and your own picture in `images/preview.jpg`.
5. Delete the example photos and `PHOTOS.md`.

**If something's wrong,** a yellow box tells you what: a picture that can't be found, a misspelt word, or a name left over from the example. Only you see it, on your own computer. With Node installed, `node check.js` gives the same list.

### Or let an AI assistant do it

Open the project in any AI assistant that can edit files, and paste this. It has its own guide in `AGENTS.md`.

```
Read AGENTS.md in this project, then help me make this portfolio mine.
Ask me for what you need, a few questions at a time. Use only what I tell you: don't invent clients, numbers, quotes or awards.
When you've finished, run the checker and tell me what's still sample text.
```

### See it on your computer

Browsers don't let 3D scenes read photos from a folder, so double-clicking `index.html` shows the ordinary page version. To see the lens, run this in the folder and open http://localhost:8000:

```sh
python -m http.server
```

If the page says there's a mistake in `content.js`, undo your last change. It's nearly always a missing comma or quote.

### Add a photo

```js
{ file: 'photos/my-photo.jpg', title: 'Its name', alt: 'What it shows', note: 'For a client, 2026' },
```

Write `alt` for people who can't see the photo. Each photo has its own link, such as `yoursite.com/#petals-2`, and so does each shoot: `yoursite.com/#petals`.

### Controls

| To do this | Do this |
| --- | --- |
| Focus | Drag around the lens, scroll, or press the up and down arrows |
| Next or previous | The buttons, or the left and right arrows |
| Go back to the lens | Press Escape, or your name |

### Protect your photos

Anything on a website can be copied, whatever the page does to stop it. Upload only sizes you're happy to share.

## Put it online for free

**GitHub Pages:** in your copy, open Settings, then Pages. Under "Deploy from a branch", choose `main` and save. Your address appears there after a minute or two.

**Netlify, Vercel or Cloudflare Pages:** connect your copy. There is no build command, and the folder to publish is the main one.

## The files

| File | What it does |
| --- | --- |
| `content.js` | Everything you write. The only file you need to edit |
| `check.js` | Finds mistakes in `content.js` while you're editing |
| `AGENTS.md` | A guide for AI assistants |
| `index.html` | The page, and the text search engines read |
| `style.css` | Words and buttons |
| `viewfinder.js` | The controls, links and the page version |
| `lens.js` | The lens, focusing, light and camera |
| `lib/` | three.js |

On slower devices the lens lowers its own quality. To test one level, add `?quality=0`, `1` or `2` to the address. To see the page version, add `?page`.

## Licence

The code is MIT. Use it for anything, paid work included, and keep the `LICENSE` file with it. You can remove the "Design by" link: set `credit: false` in `content.js`.

The example photos are CC0. It includes [three.js](https://threejs.org), under the MIT licence in `lib/three-LICENSE.txt`, and the [National Park](https://github.com/benhoepner/National-Park) typeface, under the SIL Open Font License in `fonts/LICENSE.txt`.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
