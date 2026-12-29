# Travel destination chooser

List countries or cities, score each from 1 to 5 on distance, cost, weather, beauty and special places, and the highest total wins.

Open `index.html` in a browser. There is nothing to install or build.

- **Decide together:** click a box and pick a number (or type 1–5 on a selected box).
- **Everyone votes:** set the number of people, click a box, and pass the screen around. The box gets the average, rounded to the nearest half.

Entries are remembered in your browser. Categories are listed at the top of `app.js`; the table layout in `style.css` expects five.

Turn on "Suggest scores" for suggested scores. Those for weather, beauty and special places follow what you tick under "What do you like?"; the letters after "#" in `tools/landscapes.txt` and `tools/places.txt` say which kinds each item is (`TASTES` in `app.js`). The other rules are in `ADVICE` in `app.js` and in the table at the bottom of the page; change both together.

Click a column heading to sort by it (highest first; click again to reverse). On phones, use "Sort by" above the list.

Choose where you travel from and in which month, and the app shows the distance, the price level compared with home and the usual weather. These facts are in `facts.js`, made by `tools/make_facts.py` from GeoNames (CC BY 4.0), World Bank (CC BY 4.0) and CRU TS 4.10 (ODbL) data; `facts.js` is therefore available under the ODbL.

Beauty shows each country's main landscapes and special places suggests a few sights. Edit `tools/landscapes.txt` and `tools/places.txt`, then run `tools/make_places.py` to rebuild `places.js`; it checks every place on Wikidata (CC0).

Cities over 100,000 people, and the popular ones in `tools/cities.txt`, are in `cities.js`, made by `tools/make_cities.py` from the same data. Only those in `cities.txt` have landscapes and special places. That file also has islands and regions, such as `nl Texel (island, Den Burg)`; the town in brackets is used for distance and weather.

Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT). Fonts: Josefin Sans and Figtree (OFL). All are included, with their licences; the flag files have a fixed width and height added.

## Installing on a phone

Open https://gchrupala.github.io/Travel-destination/ on the phone, then:

- **Android (Chrome):** tap "Install the app" under the table, or menu > "Add to Home screen".
- **iPhone (Safari):** Share > "Add to Home Screen".

After the first visit it also works without internet. When you change the files, people see the new version the second time they open the app.

Hosting is GitHub Pages: Settings > Pages > "Deploy from a branch", folder `/ (root)`. There is no build step.
