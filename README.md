# Travel destination chooser

List countries, score each from 1 to 5 on distance, cost, weather, beauty and special places, and the highest total wins.

Open `index.html` in a browser. There is nothing to install or build.

- **Decide together:** click a box and pick a number (or type 1–5 on a selected box).
- **Everyone votes:** set the number of people, click a box, and pass the screen around. The box gets the average, rounded to the nearest half.

Entries are remembered in your browser. Categories are listed at the top of `app.js`; the table layout in `style.css` expects five.

Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT). Font: EB Garamond (OFL). Both are included, with their licences; the flag files are edited to stretch across the country box.

## Chrome extension

The folder is also a Chrome extension; its toolbar button opens the app in a tab. To try it, go to `chrome://extensions`, turn on Developer mode, choose "Load unpacked" and select this folder. To make the file for the Chrome Web Store (raise `version` in `manifest.json` for each update):

    zip -r travel-destination.zip manifest.json background.js index.html style.css app.js countries.js flags fonts icons
