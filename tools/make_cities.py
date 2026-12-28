"""Builds ../cities.js: position and weather for every city over 100,000 people, plus sights and
landscapes for the ones in cities.txt.

Usage: python3 make_cities.py DATA_FOLDER     (same downloads and packages as make_facts.py)

A line in cities.txt is "country City: landscape #kinds|... ; Wikipedia article=Shown name #kinds|...".
A destination that is not a city is "country Name (kind, Town)/Other name/...: ",
where the kind is shown in the app and the town is the one used for distance and weather. Kinds, "=" and "*" work as in places.txt. Run this again after changing countries.js.
"""
import json, math, re, unicodedata, zipfile
from make_facts import DATA, ROOT, weather
from make_places import HERE, look_up, place_row, title

SMALLEST = 100_000
REGIONS = {'GB.ENG': 'gb-eng', 'GB.SCT': 'gb-sct', 'GB.WLS': 'gb-wls', 'GB.NIR': 'gb-nir', 'ES.53': 'ic', 'PT.23': 'pt-20', 'PT.10': 'pt-30'}
# One character per number: (value - lowest) counts along this list. app.js has the same list.
SIGNS = ''.join(chr(i) for i in range(35, 127) if chr(i) not in '\\`|$')
COLDEST = -40


def norm(s):   # the same as norm() in app.js
    s = re.sub('[\u0300-\u036f]', '', unicodedata.normalize('NFD', s)).lower().replace('&', ' and ')
    s = re.sub(r'[\W_]+', ' ', s).strip()
    return re.sub('^st ', 'saint ', re.sub('^the ', '', s))


def main():
    js = open(f'{ROOT}/countries.js', encoding='utf8').read()
    countries = dict(re.findall(r'^  \["([^"]+)", ?"([^"]+)"\]', js, re.M))
    taken = {norm(n) for n in countries.values()} | {norm(n) for n in re.findall(r'"([^"]+)"', js.split('ALIASES')[1])}
    rows = [line.split('\t') for line in zipfile.ZipFile(f'{DATA}/cities500.zip').read('cities500.txt').decode().splitlines()]
    rows.sort(key=lambda f: -int(f[14]))
    where = lambda f: REGIONS.get(f'{f[8]}.{f[10]}', f[8].lower())

    chosen, used, extra = [], set(), {}      # (label, country, row, other names)
    names, kinds = {}, {}
    for f in rows:
        for n in {norm(f[1]), norm(f[2]), *map(norm, f[3].split(','))}:
            names.setdefault((where(f), n), []).append(f)
    for line in open(f'{HERE}/cities.txt', encoding='utf8').read().splitlines():
        head, sights = line.split(' ; ')
        head, views = head.split(': ')
        code, name = head.split(' ', 1)
        special = re.fullmatch(r'(.+) \((\w+), (.+?)\)(?:/(.+))?', name)
        if special:
            name, kind, town, others = special.groups()
            f = names.get((code, norm(town)), [None])[0]
            if not f:
                print('NO TOWN', code, name, town)
                continue
            kinds[name] = kind.capitalize()
            chosen.append((name, code, f, others.split('/') if others else []))
            taken.add(norm(name))
            taken.update(map(norm, others.split('/') if others else []))
            if norm(name) == norm(town):
                used.add(f[0])
            extra[name] = (views.split('|'), sights.split('|'))
            continue
        f = names[code, norm(name)][0]
        if int(f[14]) < SMALLEST:
            print('small:', name, f[1], f[14])
        latin = {norm(n): n for n in [f[1], *f[3].split(',')] if re.fullmatch(r"('s-)?[A-ZÀ-Þ][A-Za-zÀ-ɏ .-]{3,}", n)}
        chosen.append((name, code, f, [n for k, n in latin.items() if k != norm(name)]))
        used.add(f[0]); taken.add(norm(name))
        extra[name] = (views.split('|'), sights.split('|'))
    dropped = []
    for f in rows:
        if int(f[14]) < SMALLEST or f[0] in used or f[7] in ('PPLX', 'PPLH', 'PPLQ', 'PPLW') or re.match(r'(Paris|Lyon|Marseille) \d', f[1]):
            continue
        code, label = where(f), f[1]
        if code not in countries:
            print('unknown country', code, label)
            continue
        for option in (label, f'{label}, {f[10]}' if code == 'us' else f'{label}, {countries[code]}'):
            if norm(option) not in taken and '|' not in option:
                taken.add(norm(option))
                chosen.append((option, code, f, []))
                break
        else:
            dropped.append(label)
    print(len(dropped), 'left out because of the same name in the same country:', ', '.join(dropped[:60]))

    position = {name: (name, float(f[4]), float(f[5])) for name, _, f, _ in chosen}
    climate = weather(position)
    known, lines = {norm(n) for n, *_ in chosen} | {norm(n) for n in countries.values()}, []
    for name, code, f, others in chosen:
        signs = ''.join(SIGNS[v - low] for v, low in [*((t, COLDEST) for t in climate[name][0]), *((d, 0) for d in climate[name][1])]) if name in climate else ''
        others = [n for n in others if norm(n) not in known]
        known.update(map(norm, others))
        lines.append('|'.join([name, code + ('~' + kinds[name] if name in kinds else ''), f'{float(f[4]):.2f}', f'{float(f[5]):.2f}', signs, ';'.join(others)]).rstrip('|'))
    found = look_up(sorted({title(x) for _, sights in extra.values() for x in sights}))
    places = {'@' + n: [r for r in (place_row(x, found) for x in sights) if r] for n, (_, sights) in extra.items()}
    views = {'@' + n: [v.split(' #') for v in vs] for n, (vs, _) in extra.items()}
    table = lambda d: '{\n' + ',\n'.join(f'  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in d.items()) + ',\n}'
    with open(f'{ROOT}/cities.js', 'w', encoding='utf8') as out:
        out.write('// Made by tools/make_cities.py. Do not edit by hand.\n'
                  '// name|country, then ~ and what it is if not a city|latitude|longitude|12 daytime highs and 12 counts of rainy days, one sign each|other names\n'
                  'const CITIES = `' + '\n'.join(lines) + '`;\n\n'
                  f'Object.assign(PLACES, {table(places)});\n\nObject.assign(LANDSCAPES, {table(views)});\n')
    print(len(lines), 'cities; no weather:', sum(n not in climate for n in position), '; fewest sights:', min(map(len, places.values())))


if __name__ == '__main__':
    main()
