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
- [ ] `phone`: the app screens in "The tools you need to succeed" are Trainerize's own marketing images. Get their OK to use them, or replace them with screenshots from Dylan's account
- [ ] `signupAction`: form endpoint from Dylan's email tool. Until it is set, the form tells visitors nothing was sent
- [ ] `instagramUrl`: Dylan's profile link
- [ ] `testimonialsUrl`: once the Testimonials page exists, this turns on "Read more client stories"
- [ ] `coachingUrl`, `aboutUrl`, `blogUrl`: these point at the current WordPress site. Build the new pages before moving the domain, or these links will break

## App screens

The images in `src/assets/trainerize/` are cropped from images ABC Trainerize has published:

| File | Source |
| --- | --- |
| `workout.png` (sample name changed to Steph) | [April 2026 product update](https://www.trainerize.com/blog/wp-content/uploads/2026/04/Water-log-page.png) |
| `meal-plan.png`, `meal-plan-macros.png` | [April 2026 product update](https://www.trainerize.com/blog/wp-content/uploads/2026/04/Frame.png) |
| `home.png` (sample name removed; the site adds its own) | [November 2025 app update](https://www.trainerize.com/blog/wp-content/uploads/2025/11/Main-dash.png) |
| `client-avatar.png` | [Features page](https://www.trainerize.com/features/) |
| `goals.png` (avatar swapped for `client-avatar.png`) | [App Store listing](https://apps.apple.com/app/id516851502) |

The messages on the Direct Access screen are example text in `src/data/site.ts`, styled like the app's message cards.
