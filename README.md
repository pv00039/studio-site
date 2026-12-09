# Studio site (starting example)

An immersive, single-page website for a two-person web-design studio, built to turn first visits into booked calls. It is a work in progress: the name, colours, copy, numbers and photos are all placeholders.

**Live preview:** https://pv00039.github.io/studio-site/

The design is based on the [getlayers.ai](https://getlayers.ai/templates) "Relay" template, with a portfolio section and a team section added.

## What's on the page

1. **Hero** with a live "visitor → booked call" funnel and a WebGL particle stream
2. **Platforms** strip (Figma, Webflow, Framer, Next.js, Shopify, …)
3. **Work**: five portfolio cards that stack as you scroll
4. **Services**: three animated cards (speed, approvals, booked calls)
5. **Statement** plate
6. **Process**: two people, six weeks, fixed date
7. **Results** with client quotes
8. **Team**: two photo cards
9. **Pricing** with a page-count slider and three plans
10. **Footer** with a free video-audit form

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

## Replace before launch

- [ ] **Name and logo**: "Studio" is a placeholder everywhere (title, nav, footer). The logo is one SVG `<symbol id="glyph">`, so swapping it updates every copy.
- [ ] **Project screenshots**: `assets/work/01.jpg` to `05.jpg` (16:10, about 1600×1000). Until they exist, a drawn placeholder shows.
- [ ] **Team photos**: `assets/team/you.jpg` and `assets/team/partner.jpg` (4:5, about 1200×1500), plus names, roles and city.
- [ ] **Project copy and results**, the numbers in the Results section, and the client quotes ("Client name").
- [ ] **Prices**: in the `PLANS` table in the script and on the three plan cards.
- [ ] **"booking february / 2 slots left"** in the hero and nav.
- [ ] **Audit form**: it only shows "Sent" and does not send anything yet. Connect it to a form backend or email tool.
- [ ] **Social and legal links** in the footer.
- [ ] **Search engines**: remove the `<meta name="robots" content="noindex, nofollow">` line once the content is real.
