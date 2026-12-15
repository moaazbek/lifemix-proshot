# LIFE MIX PROSHOT: QR landing page

A static, mobile-first page for customers who scan the QR code on a bottle.
Plain HTML, CSS and JavaScript: no build step, server or external dependency.

```
index.html      page structure
style.css       design
script.js       carousel, links and notices
config.js       ← everything you update later
assets/images/  spark, ruby, bloom, gold, morning (.webp)
```

## 1. Product images

The five advertising images are in `assets/images/`, exactly as supplied
(1122 × 1402 px). To change one later, save the new image over the old file with
exactly the same name: `spark`, `ruby`, `bloom`, `gold` or `morning`, ending in
`.webp`.

Use WebP at 4:5 and keep files under about 400 KB, since customers load them on
mobile data. Images are never cropped: one with another ratio is shown whole
inside the 4:5 frame.

To convert a PNG or JPG:

```bash
cwebp -q 84 spark.png -o assets/images/spark.webp
```

## 2. Publish on GitHub Pages

1. Create a repository on GitHub, for example `lifemix-proshot`. With a free
   account it must be **Public**.
2. Choose **Add file → Upload files** and drag in `index.html`, `style.css`,
   `script.js`, `config.js`, `README.md` and the whole `assets` folder. Commit.
3. Open **Settings → Pages**. Under **Source** choose **Deploy from a branch**,
   then branch **main** and folder **/ (root)**. Save.
4. The address appears on the same page shortly after:
   `https://USERNAME.github.io/lifemix-proshot/`

All paths are relative, so the page works under any repository name.

**Moving to the company domain:** enter it under **Settings → Pages → Custom
domain**, follow GitHub's DNS instructions, then turn on **Enforce HTTPS**. Also
fill in the `og:image` line in `index.html`, which gives shared links a picture.

> **QR codes are permanent once printed.** Print the code with the final company
> domain, or with a redirect address the company controls, not the temporary
> `github.io` address.

## 3. Update links and contact details

Edit `config.js` only (on GitHub: open the file, click the pencil, commit).
Put each value between the quotation marks:

```js
videos: {
  sparkVideoUrl: "https://www.instagram.com/reel/XXXXXXXXXXX/",
```

- **Links** must be complete and start with `https://`.
- **WhatsApp** uses the international format, for example `"90XXXXXXXXXX"`.
  Spaces, `+` and a leading `0` are cleaned up.
- **Empty or mistyped links are safe.** The visitor sees a short Turkish notice
  instead of a broken page.

Texts, colours, slide order and timing are in the same file, each with a comment.

## 4. Still needed from the company

- [x] Five final advertising images
- [ ] `sparkVideoUrl`
- [ ] `rubyVideoUrl`
- [ ] `bloomVideoUrl`
- [ ] `goldVideoUrl`
- [ ] `morningVideoUrl`
- [ ] `whatsappNumber`
- [ ] `instagramUrl`
- [ ] `facebookUrl`
- [ ] `websiteUrl`
- [ ] Official logo, if there is one (the header currently uses plain type)
- [ ] Official domain, for the QR code and `og:image`

## 5. Good to know

- **Timing:** slides change every 5 seconds. The timer restarts after a manual
  change and pauses while a visitor touches, hovers over or tabs through the
  carousel, or when the browser tab is hidden.
- **Reduced motion:** for visitors who ask their device for less motion, the
  carousel starts paused and can be started with the play button.
- **Fonts** come from the visitor's device, so nothing is downloaded. Lettering
  differs slightly between iPhone and Android.
