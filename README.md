# dylanholveyfitness.com

Static site for Dylan Holvey Fitness, built with [Astro](https://astro.build). It outputs plain HTML and CSS plus a small script for the menu, scroll reveals and parallax.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build in dist/
```

`dist/` can be hosted on any static host (Cloudflare Pages, Netlify and so on).

## Where things are

- `src/data/site.ts`: links, testimonials, services copy and every placeholder
- `src/components/`: one file per page section, with its own styles
- `src/styles/global.css`: colors, fonts, buttons and the reveal animation
- `src/scripts/motion.ts`: scroll reveals and parallax (off when a visitor prefers reduced motion)

## Before launch

All of these are in `src/data/site.ts`:

- [ ] Real client quotes, names, results and the client count (anything in `[brackets]`)
- [ ] `phone`: example screens in "The tools you need to succeed". Confirm with Dylan that they match what clients really get
- [ ] `signupAction`: form endpoint from Dylan's email tool. Until it is set, the form tells visitors nothing was sent
- [ ] `instagramUrl`: Dylan's profile link
- [ ] `testimonialsUrl`: once the Testimonials page exists, this turns on "Read more client stories"
- [ ] `coachingUrl`, `aboutUrl`, `blogUrl`: these point at the current WordPress site. Build the new pages before moving the domain, or these links will break
