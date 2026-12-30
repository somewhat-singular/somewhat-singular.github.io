# Somewhat Singular: website

https://somewhat-singular.github.io/

`index.html` is the home page, with one card per app. Each app is a static folder next to it.

## Add an app

1. Put the app in its own folder, for example `my-app/`, with a picture named `card.svg`.
2. In `index.html`, copy the "Tainted" `<li class="card">`, put it before "More to come", then change the number, picture, links and text.
3. In the app, copy the `<nav class="brand">` bar from `tainted/index.html` and its styles from `tainted/app.css`: it leads back to the cards.
4. In the footer of the app, state the licence of its code, data, fonts and styles, and put the licence files in its folder.
5. In the `<head>` of the app, add `<script src="../analytics.js" defer></script>`, and link to `../privacy.html` in its footer.

`tainted/` is generated from https://github.com/somewhat-singular/tainted with `make site`. Do not edit it by hand.
Its own licences are in that folder. The Poppins font is under the SIL Open Font License, see `fonts/Poppins-OFL.txt`.

`open-weight-brief/` is generated too. Do not edit it by hand. Its licences are in its folder and its footer.

## Analytics

`analytics.js` asks for consent, then loads Google Analytics through Tag Manager. It never loads on a local copy. `privacy.html` explains it and lets visitors change their choice: keep the two in step.

## License
The code in this repository is licensed under the MIT License (see LICENSE).
Text and images are not covered by that license:
© 2026 Somewhat Singular. All rights reserved.
