# Koenigsegg Chicago: logo update

**Download all files:** https://sigovs.github.io/Koenigsegg-Chicago/

**Live preview:** https://sigovs.github.io/Koenigsegg-Chicago/preview/

![Homepage header preview](homepage-header-preview.png)

<img src="homepage-mobile-preview.png" width="390" alt="Homepage preview on a phone">

| Where | File | Status |
|---|---|---|
| Footer | [footer-shield-white.png](logos/footer-shield-white.png) | Live on koenigseggchicago.com |
| Header | [header-shield-white.svg](logos/header-shield-white.svg) | Preview only, waiting for approval |
| Social media | [social-avatar-white-on-black-1080.png](logos/social-avatar-white-on-black-1080.png) | Ready for the client to upload |

## Header change

The homepage CSS is in the `<style id="kc-header-dark">` block in [preview/index.html](preview/index.html):

- white shield instead of black
- dark gradient over the top of the hero photo, underneath the hero text
- smaller shield on tablet and phone
- taller phone hero: larger car, with the title and button that were hidden before
- full-screen menu on phones and tablets (needs the `<script id="kc-menu">` block as well)
- dark strips under the full-width photos removed

To apply it on the live site, add the block to the theme CSS after the existing styles, then clear the Autoptimize cache.

The preview is a static copy of the homepage only. Its other links open the live site.
