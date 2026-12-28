"""Builds ../facts.js: reference city, monthly weather and price level for every country.

Usage: python3 make_facts.py DATA_FOLDER     (needs: pip install numpy netCDF4)

Put these downloads in DATA_FOLDER first:
  countryInfo.txt, cities500.zip   https://download.geonames.org/export/dump/
  prices.json                      https://api.worldbank.org/v2/country/all/indicator/PA.NUS.PRVT.PLI?format=json&date=2019:2025&per_page=3000
  cru_ts4.10.<decade>.<v>.dat.nc.gz  https://crudata.uea.ac.uk/cru/data/hrg/  for v = tmx, wet and decades 1991.2000, 2001.2010, 2011.2020
"""
import gzip, json, math, os, re, sys, unicodedata, zipfile
from concurrent.futures import ProcessPoolExecutor
import netCDF4
import numpy as np

DATA = sys.argv[1]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DECADES = ['1991.2000', '2001.2010', '2011.2020']
YEARS = ['2025', '2024', '2021']     # prices are only ever compared within one year
MAX_KM = 60                          # furthest a weather grid cell may be from the city

# Places that are not countries of their own, and cities more useful than the listed capital
CITY = {'gb-eng':('GB','London'),
        'gb-sct':('GB','Edinburgh'),
        'gb-wls':('GB','Cardiff'),
        'gb-nir':('GB','Belfast'),
        'es-ct':('ES','Barcelona'),
        'es-ga':('ES','Santiago de Compostela'),
        'es-pv':('ES','Bilbao'),
        'ic':('ES','Las Palmas de Gran Canaria'),
        'pt-20':('PT','Ponta Delgada'),
        'pt-30':('PT','Funchal'),
        'iq-kr':('IQ','Erbil'),
        'sh-ac':('SH','Georgetown'),
        'sh-hl':('SH','Jamestown'),
        'bq-bo':('BQ','Kralendijk'),
        'bq-se':('BQ','Oranjestad'),
        'sh-ta':('SH','Edinburgh of the Seven Seas'),
        'il':('IL','Tel Aviv'),
        'ps':('PS','Ramallah'),
        'ms':('MS','Brades')}
FIXED = {'eh': ('Laayoune', 27.1536, -13.2033), 'tk': ('Nukunonu', -9.2, -171.85)}
LABEL = {'us': 'Washington, D.C.', 'mv': 'Malé', 'mn': 'Ulaanbaatar', 'ag': "St. John's", 'to': "Nuku'alofa", 'gg': 'St Peter Port'}


def norm(s):
    return re.sub('[^a-z]', '', unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower())


def cities(codes):
    capital = {}
    for line in open(f'{DATA}/countryInfo.txt', encoding='utf8'):
        if line[0] != '#':
            f = line.split('\t')
            capital[f[0]] = f[5]
    by_name, capitals = {}, {}
    for line in zipfile.ZipFile(f'{DATA}/cities500.zip').read('cities500.txt').decode().splitlines():
        f = line.split('\t')
        city = (int(f[14]), f[1], float(f[4]), float(f[5]))
        by_name.setdefault((f[8], norm(f[2])), []).append(city)
        if f[7] == 'PPLC':
            capitals.setdefault(f[8], []).append(city)
    out = {}
    for code in codes:
        if code in FIXED:
            out[code] = FIXED[code]
            continue
        country, name = CITY.get(code) or (code.upper(), capital.get(code.upper(), ''))
        found = capitals.get(country, []) if code not in CITY else []
        if len(found) != 1:
            found = by_name[country, norm(name)]
        _, name, lat, lon = max(found)
        out[code] = (LABEL.get(code, name), lat, lon)
    return out


def monthly_sum(job):
    var, decade = job
    raw = gzip.open(f'{DATA}/cru_ts4.10.{decade}.{var}.dat.nc.gz').read()
    grid = netCDF4.Dataset('memory', memory=raw)
    assert grid['lat'][0] == -89.75 and grid['lon'][0] == -179.75
    return var, grid[var][:].filled(np.nan).reshape(10, 12, 360, 720).sum(0)


def weather(places):
    """Average daytime high and days with rain per month, 1991-2020, from the nearest land cell."""
    mean = {}
    with ProcessPoolExecutor(3) as pool:
        for var, total in pool.map(monthly_sum, [(v, d) for v in ('tmx', 'wet') for d in DECADES]):
            mean[var] = mean.get(var, 0) + total / 30
    land = ~np.isnan(mean['tmx'][0] + mean['wet'][0])
    out = {}
    for code, (_, lat, lon) in places.items():
        row, col = int((lat + 90) * 2), int((lon + 180) * 2)
        near = []
        for i in range(max(row - 2, 0), min(row + 3, 360)):
            for j in range(col - 3, col + 4):
                if land[i, j % 720]:
                    dx = (j / 2 - 179.75 - lon) * math.cos(math.radians(lat))
                    near.append((111 * math.hypot(i / 2 - 89.75 - lat, dx), i, j % 720))
        if near and min(near)[0] <= MAX_KM:
            _, i, j = min(near)
            out[code] = [[round(float(x)) for x in mean[v][:, i, j]] for v in ('tmx', 'wet')]
    return out


def prices():
    out = {}
    for x in json.load(open(f'{DATA}/prices.json'))[1]:
        if x['value'] is not None and x['date'] in YEARS:
            out.setdefault(x['country']['id'].lower(), {})[x['date']] = round(x['value'], 1)
    return out


if __name__ == '__main__':
    codes = re.findall(r'^  \["([^"]+)",', open(f'{ROOT}/countries.js', encoding='utf8').read(), re.M)
    places = cities(codes)
    climate, price = weather(places), prices()
    lines, no_price = [], []
    for code in codes:
        name, lat, lon = places[code]
        fact = {'city': name, 'at': [round(lat, 2), round(lon, 2)]}
        if code in climate:
            fact['high'], fact['rain'] = climate[code]
        # Regions such as Scotland use the price level of the country they belong to
        parent = 'es' if code == 'ic' else code.split('-')[0]
        parent = 'jg' if code in ('je', 'gg') else parent     # Channel Islands
        if parent in price:
            fact['price'] = price[parent]
            if parent != code:
                fact['priceOf'] = 'Channel Islands' if parent == 'jg' else parent
        else:
            no_price.append(code)
        lines.append(f'  {json.dumps(code)}: {json.dumps(fact, ensure_ascii=False, separators=(",", ":"))}')
    with open(f'{ROOT}/facts.js', 'w', encoding='utf8') as f:
        f.write('// Made by tools/make_facts.py. Do not edit by hand.\n'
                '// high: average daytime high in °C, rain: days with rain, per month (January first), 1991-2020\n'
                '// price: household price level, United States = 100\n'
                'const FACTS = {\n' + ',\n'.join(lines) + ',\n};\n')
    print(len(lines), 'places; no weather:', [c for c in codes if c not in climate], 'no prices:', no_price)
