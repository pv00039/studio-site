# Studio site (starting example)

An immersive, single-page website for a two-person web-design studio, built to turn first visits into booked calls. It is a work in progress: the name, colours, project shots and some numbers are still placeholders.

**Live preview:** https://pv00039.github.io/studio-site/

The design is based on the [getlayers.ai](https://getlayers.ai/templates) "Relay" template, with a portfolio, founder photos and US-focused SEO copy added.

## What's on the page

1. **Hero** with a "visitor → booked call" funnel, a WebGL particle stream, and the founders (Paul V. and Belusa T.) under the buttons
2. **Work**: three framed portfolio cards side by side, with a soft reflection underneath (a swipeable row on tablets and phones)
3. **Services**: three animated cards (speed, approvals, booked calls)
4. **Statement** plate
5. **Process**: two people, six weeks, fixed date
6. **Results** with client quotes
7. **Pricing**: three fixed-price plans ($1,400 / $3,800 / $8,000)
8. **Footer** with a free video-audit form
9. **SEO copy** for US search: services, industries, how pricing works and a 10-question FAQ, plus matching structured data (JSON-LD) in `<head>`

## Run it locally

It's one HTML file with no build step. Serve the folder with any static server, for example:

```
python -m http.server 5178
```

then open http://localhost:5178. Three.js and Lenis load from a CDN, so you need an internet connection.

## Trying colours

A palette switcher sits at the bottom left: lime, cobalt, ember, violet, mint and pearl. The page remembers your last choice. You can also link straight to one:

```
?palette=cobalt
```

Once a palette is chosen, set it as the default and delete the switcher (search `index.html` for `PALETTES` and `class="palette"`).

## Graphics load

The particle stream picks its quality from the visitor's machine:

- **Full**: dedicated graphics cards and Apple Silicon.
- **Light**: fewer particles and a half-resolution glow. Used on built-in Intel and AMD graphics, phones, tablets and any window under 900 px wide. A full-quality stream that can't hold about 40 fps also drops to light on its own.
- **Still**: one frame, redrawn only while scrolling. Used when the browser has no graphics acceleration.

Every never-ending animation runs on one shared beat: up to 60–72 fps while someone uses the page, and about 30 fps after 5 seconds without input. These are the stream, the funnel's live packets, the looping cards and the breathing dot. Scrolling and cursor effects always run at full speed.

To compare modes on one machine, add `?gfx=full`, `?gfx=low` or `?gfx=still` to the URL.

## Replace before launch

- [ ] **Name and logo**: "Studio" is a placeholder everywhere (title, nav, footer, and the `name` in the JSON-LD in `<head>`). The logo is one SVG `<symbol id="glyph">`, so swapping it updates every copy.
- [ ] **Project screenshots**: `assets/work/01.jpg` to `03.jpg` (3:2, about 1500×1000). Until they exist, a drawn placeholder shows. Also set each card's link (`href`), name and category.
- [ ] **What each plan includes**: the prices are set; check the feature lists on the three cards, and the matching lines in the SEO copy and JSON-LD.
- [ ] **Results numbers and client quotes** ("Client name") in the Results section.
- [ ] **SEO copy promises**: timelines, payment milestones, support after launch and platforms in the FAQ should match how you actually work.
- [ ] **"booking february / 2 slots left"** in the hero and nav.
- [ ] **Audit form**: it only shows "Sent" and does not send anything yet. Connect it to a form backend or email tool.
- [ ] **Social and legal links** in the footer, and "Your City" in the legal line.
- [ ] **Search engines**: remove the `<meta name="robots" content="noindex, nofollow">` line once the content is real. Until then, Google won't index the page or its SEO copy.
