"""Builds ../places.js from places.txt and landscapes.txt.

Usage: python3 make_places.py

places.txt lists English Wikipedia article titles per country ("Title=Name" shows another name, "*" marks a
World Heritage site that Wikidata does not label as one). Each is looked up on Wikidata
(https://query.wikidata.org) for its description and World Heritage status, and to check that it
exists and lies in the right country. Anything doubtful is printed.

The letters after "#" say what kind of place or landscape it is, for the suggested scores. They are
listed under TASTES in ../app.js. No letters means it fits none of them.
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def read(name):
    lines = open(f'{HERE}/{name}', encoding='utf8').read().splitlines()
    return {code: items.split('|') for code, items in (line.split(': ', 1) for line in lines)}


def query(sparql):
    r = subprocess.run(['curl', '-sS', '--fail', '-m', '60', 'https://query.wikidata.org/sparql', '-A', 'travel-facts-builder/1.0',
                        '-H', 'Accept: application/sparql-results+json', '--data-urlencode', f'query={sparql}'],
                       capture_output=True, text=True, check=True)
    return [{k: v['value'] for k, v in row.items()} for row in json.loads(r.stdout)['results']['bindings']]


def look_up(titles):
    found = {}
    for i in range(0, len(titles), 60):
        names = ' '.join(json.dumps(t, ensure_ascii=False) + '@en' for t in titles[i:i + 60])
        for r in query('''SELECT ?n ?iso ?d ?w ?h WHERE { hint:Query hint:optimizer "None". VALUES ?n { %s }
            ?a schema:name ?n; schema:isPartOf <https://en.wikipedia.org/>; schema:about ?i.
            OPTIONAL { ?i wdt:P17 ?c. OPTIONAL { ?c wdt:P297 ?code } BIND(IF(?c = wd:Q55, "NL", ?code) AS ?iso) } OPTIONAL { ?i wdt:P757 ?w }
            OPTIONAL { ?i wdt:P1435 ?h FILTER(?h = wd:Q9259) } OPTIONAL { ?i wdt:P361 ?whole. ?whole wdt:P757 ?h2 }
            OPTIONAL { ?i schema:description ?d FILTER(LANG(?d) = "en") } }''' % names):
            place = found.setdefault(r['n'], {'in': set(), 'about': r.get('d', ''), 'heritage': bool({'w', 'h', 'h2'} & r.keys())})
            place['in'].add(r.get('iso', '').lower())
    return found


def short(text):
    if len(text) > 90:
        text = re.split(r'[;,] | \(', text[:90])[0] if re.search(r'[;,] | \(', text[20:90]) else text[:90].rsplit(' ', 1)[0] + '…'
    return text[:1].upper() + text[1:]


def label(title):
    return re.sub(r' \([^)]*\)$', '', title).split(', ')[0]


def title(item):
    return re.split('=| #', item.lstrip('*'))[0]


def place_row(item, found):
    t, p = title(item), found.get(title(item))
    if not p:
        return None
    text, _, kinds = item.partition(' #')
    heritage = p['heritage'] or item[0] == '*' or re.search('(?<!tentative )world heritage', p['about'], re.I)
    return [text.partition('=')[2] or label(t), t, short(p['about']), int(bool(heritage)), kinds]


if __name__ == '__main__':
    places, landscapes = read('places.txt'), read('landscapes.txt')
    found = look_up(sorted({title(t) for ts in places.values() for t in ts}))
    out = []
    for code, titles in places.items():
        rows = []
        for item in titles:
            row = place_row(item, found)
            if not row:
                print('NOT FOUND', code, item)
                continue
            p = found[row[1]]
            if ('es' if code == 'ic' else code.split('-')[0]) not in p['in']:
                print('COUNTRY?', code, '|', row[1], '|', p['in'], '|', p['about'])
            if not p['about'] or 'disambiguation' in p['about']:
                print('DESCRIPTION?', code, '|', row[1], '|', p['about'])
            rows.append(row)
        out.append(f'  {json.dumps(code)}: {json.dumps(rows, ensure_ascii=False)}')
    views = [f'  {json.dumps(c)}: {json.dumps([x.split(' #') for x in v], ensure_ascii=False)}' for c, v in landscapes.items()]
    with open(f'{HERE}/../places.js', 'w', encoding='utf8') as f:
        f.write('// Made by tools/make_places.py from places.txt and landscapes.txt. Do not edit by hand.\n'
                '// [name, English Wikipedia article, description, 1 if World Heritage, kinds]; [landscape, kinds]\n'
                'const PLACES = {\n' + ',\n'.join(out) + ',\n};\n\nconst LANDSCAPES = {\n' + ',\n'.join(views) + ',\n};\n')
    print(len(found), 'places found')
