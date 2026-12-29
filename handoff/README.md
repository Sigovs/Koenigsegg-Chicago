# Homepage handoff: header, phone hero, mobile menu

> **Status: waiting for client approval.** Do not put this on the live site until the client has approved the [preview](https://sigovs.github.io/Koenigsegg-Chicago/preview/) and the ticket says so.

This file is for developers and their coding agents. It contains everything needed to reproduce the preview on koenigseggchicago.com (AAN WordPress, theme `aanWordpress`).

## Files

| File | Use |
|---|---|
| [homepage.css](homepage.css) | All styles |
| [homepage-menu.js](homepage-menu.js) | Opens and closes the full-screen menu |
| [gemera-mobile.jpg](gemera-mobile.jpg) | Phone hero photo, 757 x 1274 |

## What changes

1. **Header logo:** the homepage shield is white instead of black. The SVG markup stays the same.
2. **Top gradient:** a dark gradient over the hero photo, underneath the hero text.
3. **Phone hero (up to 767 px):** a tall photo, with the title and button now visible.
4. **Menu (up to 1199 px):** opens full screen. Submenus still use the existing accordion in `main.js`.
5. **Dark strips** under the three full-width photos are removed.

The footer logo is already live. Do not change it. Every rule is scoped to `body.home`, except the scroll lock on `html.kc-menu-open`. Inner pages keep their current header and menu.

## Steps

1. Upload `gemera-mobile.jpg` and set it as the **mobile** image of the Gemera slide (`banner .item img.mobile`). It replaces `/wp-content/uploads/2020/03/gemera_4.jpg`. Keep the desktop image `gemera.png`.
2. Add `homepage.css` **after** all existing theme styles, including `/template/styles/sass.php`. Some rules have the same specificity as the current ones, so the order matters.
3. Load `homepage-menu.js` on the homepage only, just before `</body>`. Do not edit the menu handler in `main.js`: the new script catches the click first and replaces it. Without the script the menu button will not open the menu, so ship the CSS and JS together.
4. Clear the Autoptimize cache and any page cache.

## Check before closing

- [ ] 1440 px: white shield, bright "GEMERA" title, no dark strip under the photo.
- [ ] 768 px: the shield does not touch the title.
- [ ] 390 px: the whole car is visible, title and button sit below it.
- [ ] 390 px: the menu covers the full screen. Models, Service, Multimedia and About Us expand. The X closes it.
- [ ] Keyboard: Enter opens the menu, Escape closes it.
- [ ] No horizontal scroll at 320, 390, 768, 1024, 1440 and 1920 px.
- [ ] An inner page, for example `/contacts.htm`, looks the same as before.

## Roll back

Remove the CSS and JS, set the mobile slide image back to `gemera_4.jpg`, and clear the cache.
