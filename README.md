# Vibio Tech site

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

**Paul's profile** opens when someone clicks his photo in the hero. It's a LinkedIn-style panel with his pitch, his three Google AI course certificates as floating 3D cards with "Verify credential" links, and his app Signal A.I. To add another certificate, copy one `<li class="cert">` block in `index.html` (search `PAUL'S PROFILE`) and swap its picture (in `assets/certs/`), name, date and verify address. You can link straight to it with `#paul`; the blog byline does this. While it's open, the 3D background and every looping animation underneath pause.

**Belusa's profile** works the same way (her hero photo, or any link to `#belusa`). Its featured work is the depth swarm: two pictures (`assets/depth-swarm/*.webp`) turned into 3D point clouds by an AI depth model that runs in the visitor's browser (raw WebGL2 + onnxruntime-web). Its source is in `depth-swarm/` (the 8 engine files are kept verbatim); after changing it, run `npm install` once and then `npm run build` in that folder, which writes `assets/depth-swarm/`. The engine loads only when her profile opens; the 27 MB depth model is downloaded from Hugging Face on first use and cached by the browser.

**Selected work** (`#work`, under "Work that earned its keep.") shows the Mirror Hall (`assets/showcase/hall.js`): a ring of project cards over black reflective water; drag to turn it, click a card to bring it to the front, click the front card to follow its link. The cards are the hidden `.hall-list` in `index.html` (title, link or note, picture in `assets/showcase/`); the last card plays a tunnel fly-through (artworks in `assets/showcase/tunnel/`) with "Your next website starts here". The HUD uses the site's own type (Inter + Fragment Mono). The module and three.js load only when the section comes near, and it renders only while it is on screen.

The **blog** lives at `/blog/`. Each article is its own fast, static page, with no 3D background and no animation.

## Run it locally

The main page is one HTML file with no build step. Serve the folder with any static server, for example:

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

## Writing for the blog

Articles are Markdown text files in `blog/posts/`. A small script turns them into web pages; it needs Node.js and nothing else.

1. Copy `blog/posts/_template.md` to a new file. The file name becomes the address: `shopify-vs-wordpress.md` is published at `/blog/shopify-vs-wordpress/`.
2. Fill in the top block (title, description, date, author, tags) and write the article underneath. The template shows every format: headings, lists, tables, quotes, images and links.
3. Remove `draft: true` when it's ready, then build:

   ```
   node blog/build.mjs
   ```

4. Check it locally, then commit and push. The build also refreshes the blog list, the RSS feed (`blog/feed.xml`), `sitemap.xml` and `robots.txt`.

Notes:

- **Images** go in `blog/images/`; write them as `images/name.jpg`.
- **Links to the main page** start with a slash: `/#pricing`. Links to another article use its address: `other-article/`.
- **Colours and fonts** come from `index.html`. After changing the palette there, run the build again so the blog matches.
- **Warnings:** the build warns when a title is too long for Google, a description is too short or too long, or an author isn't listed.
- **Renamed or deleted articles:** the build removes their old pages.
- **Authors** are set in `AUTHORS` at the top of `blog/build.mjs`, with their photos.

## Replace before launch

- [x] **Name and logo**: the name is **Vibio Tech** (title, nav, footer, JSON-LD, blog `SITE_NAME`, legal pages). The mark is one SVG `<symbol id="glyph">` traced from the logo; the blog template and the legal pages carry an inline copy of the same path.
- [ ] **Coffee Roastery card**: the card plays `assets/showcase/coffee-roastery.mp4` (made in Higgsfield, 8 s loop, about 400 KB; any `.hall-list` item can take a `data-video`, with its `data-img` shown until the clip can play and for reduced motion). When that site exists, add its link and drop "coming soon".
- [ ] **What each plan includes**: the prices are set; check the feature lists on the three cards, and the matching lines in the SEO copy and JSON-LD.
- [ ] **Results numbers and client quotes** ("Client name") in the Results section.
- [ ] **SEO copy promises**: timelines, payment milestones, support after launch and platforms in the FAQ should match how you actually work.
- [ ] **"booking february / 2 slots left"** in the hero and nav.
- [ ] **Audit form**: it only shows "Sent" and does not send anything yet. Connect it to a form backend or email tool.
- [ ] **Social and legal links** in the footer, and "Your City" in the legal line.
- [ ] **Search engines**: remove the `<meta name="robots" content="noindex, nofollow">` line once the content is real. Until then, Google won't index the page or its SEO copy. For the blog, set `INDEXABLE = true` in `blog/build.mjs` and rebuild.
- [ ] **Own domain**: when the site moves off `pv00039.github.io/studio-site`, change `SITE_URL` in `blog/build.mjs` and rebuild, so the sitemap, feed and article addresses point to the new domain. `robots.txt` only works at the root of a domain, so it starts working then. Add the domain to Google Search Console and submit `sitemap.xml`.
- [ ] **First article**: `blog/posts/how-much-does-a-small-business-website-cost.md` quotes your three plans and the "reply within 24 hours" promise. Update it if the plans change.

**Privacy** (`privacy/`), **Terms** (`terms/`) and **Cookies** (`cookies/`) are hand-written pages styled like the blog (they reuse `blog/tokens.css` and `blog/blog.css`). They are drafts: every amber `<mark class="todo">` is a detail still to fill in (legal name, address, contact email, governing law…), and all three should be checked by a lawyer before launch. Update the Cookies page whenever a tool that stores data (analytics, a booking calendar) is added.
