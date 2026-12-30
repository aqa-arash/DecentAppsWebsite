# Decent apps website

The website for Decent PDF, Decent Weather, Decent Cards, Decent Room Planner, Decent Office and Segue. Plain HTML, no trackers, nothing loaded from other servers.

## Change something

All texts and links are in `content.mjs`, the look is in `assets/style.css`. After changing `content.mjs`, write the pages again and commit them:

    node build.mjs

- **App is in the store:** put its Google Play address into `store`. The button appears by itself.
- **Contact and PayPal address:** at the top of `content.mjs`.

## Publish

On GitHub: Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`. The site then appears at https://aqa-arash.github.io/DecentAppsWebsite/.
