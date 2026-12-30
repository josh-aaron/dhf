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

## Test site

Every push to `main` is built and put on GitHub Pages at <https://josh-aaron.github.io/dhf/> (`.github/workflows/pages.yml`). Search engines are asked not to list any address except dylanholveyfitness.com.

## Where things are

- `src/data/site.ts`: links, testimonials, services copy and every placeholder
- `src/components/`: one file per page section, with its own styles
- `src/styles/global.css`: colors, fonts, buttons and the reveal animation
- `src/scripts/motion.ts`: scroll reveals and parallax (off when a visitor prefers reduced motion)

## Before launch

All of these are in `src/data/site.ts`:

- [ ] Real client quotes, names, results and the client count (anything in `[brackets]`)
- [ ] `coaching`: the app screen in "Everything you need to succeed" is Trainerize's own marketing image. Get their OK to use it, or replace it with a screenshot from Dylan's account
- [ ] `coaching.lead`: confirm with Dylan that support is one-on-one
- [ ] `signupAction`: form endpoint from Dylan's email tool. Until it is set, the form tells visitors nothing was sent
- [ ] `instagramUrl`: Dylan's profile link
- [ ] `testimonialsUrl`: once the Testimonials page exists, this turns on "Read more client stories"
- [ ] `coachingUrl`, `aboutUrl`, `blogUrl`: these point at the current WordPress site. Build the new pages before moving the domain, or these links will break

## App screen and icons

- `src/assets/trainerize/goals.png` is cropped from the [App Store listing](https://apps.apple.com/app/id516851502) for ABC Trainerize, with the sample avatar swapped for one from their [features page](https://www.trainerize.com/features/).
- `src/icons/` holds duotone icons from [Phosphor](https://phosphoricons.com) (MIT license, included in the folder).
