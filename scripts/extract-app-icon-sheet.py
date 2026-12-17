"""Extract the supplied SVG without flattening or rebuilding its paths.

The map supplies reviewed family names; groups keep stable source clip IDs.
Run from the project root. Originals, masks and source-sized drawings stay intact.
"""
import copy
import json
import re
from pathlib import Path
from lxml import etree as E

NS = 'http://www.w3.org/2000/svg'
SOURCE = Path('src/assets/icons/Icons.svg')
DEST = Path('src/components/icons/sheet')
MAP = Path('scripts/icon-sheet-map.json')


def extract():
    root = E.parse(str(SOURCE)).getroot()
    nodes = {n.get('id'): n for n in root.iter() if n.get('id')}
    groups = [g for g in root if g.tag == f'{{{NS}}}g']
    entries = []
    for index, group in enumerate(groups):
        clip_id = group.get('clip-path')[5:-1]
        rect = nodes[clip_id][0]
        translation = re.search(r'translate\(([-\d.]+)[ ,]+([-\d.]+)\)', rect.get('transform'))
        width, height = float(rect.get('width')), float(rect.get('height'))
        if translation:
            x, y = map(float, translation.groups())
            if 'rotate(90)' in rect.get('transform'):
                x -= height
                width, height = height, width
        else:
            a, b, c, d, tx, ty = map(float, rect.get('transform')[7:-1].split())
            points = [(a*u+c*v+tx, b*u+d*v+ty) for u,v in [(0,0),(width,0),(0,height),(width,height)]]
            x, y = min(p[0] for p in points), min(p[1] for p in points)
            width, height = max(p[0] for p in points)-x, max(p[1] for p in points)-y
            width, height = round(width, 4), round(height, 4)
        entries.append(dict(index=index, sourceId=clip_id, x=x, y=y, width=width, height=height))

    # Nearby drawings on a single row represent one size set. Do not merge
    # rows (outline and flattened paths often live on separate rows).
    parents = list(range(len(entries)))

    def find(i):
        while parents[i] != i:
            i = parents[i]
        return i

    for i, a in enumerate(entries):
        for j in range(i):
            b = entries[j]
            if abs(a['x'] - b['x']) < 300 and abs(a['y'] - b['y']) < 22:
                parents[find(i)] = find(j)
    spatial = {}
    for e in entries:
        spatial.setdefault(find(e['index']), []).append(e)
    families = {}
    for region in spatial.values():
        current = []
        sizes = set()
        for e in sorted(region, key=lambda x: x['index']):
            size = int(e['width'])
            if size in sizes:
                families[current[0]['index']] = current
                current, sizes = [], set()
            current.append(e)
            sizes.add(size)
        if current:
            families[current[0]['index']] = current
    mapping = json.loads(MAP.read_text()) if MAP.exists() else {}
    catalog = []
    for family in sorted(families.values(), key=lambda f: min(e['index'] for e in f)):
        first = min(e['index'] for e in family)
        key = f'sheet-{first:03d}'
        config = mapping.get(key, {})
        name = config.get('name', key)
        variant = config.get('variant', 'outline')
        variants = {}
        for entry in family:
            index = entry['index']
            svg = E.Element(f'{{{NS}}}svg', nsmap={None: NS}, viewBox=f"0 0 {entry['width']:g} {entry['height']:g}", fill='none')
            translated = E.SubElement(svg, f'{{{NS}}}g', transform=f"translate({-entry['x']:g} {-entry['y']:g})")
            artwork = copy.deepcopy(groups[index])
            translated.append(artwork)
            # Resolve every referenced definition transitively, including masks.
            seen = {node.get('id') for node in artwork.iter() if node.get('id')}
            references = re.findall(r'url\(#([^)]+)\)', E.tostring(artwork).decode())
            defs = E.SubElement(translated, f'{{{NS}}}defs')
            while references:
                ref = references.pop()
                if ref in seen or ref not in nodes:
                    continue
                seen.add(ref)
                node = copy.deepcopy(nodes[ref])
                defs.append(node)
                references.extend(re.findall(r'url\(#([^)]+)\)', E.tostring(node).decode()))
            if not len(defs):
                translated.remove(defs)
            # Change only monochrome drawing colours, never mask/clip colours.
            if not config.get('brand', False):
                for node in artwork.iter():
                    if any(a.tag in (f'{{{NS}}}mask', f'{{{NS}}}defs', f'{{{NS}}}clipPath') for a in node.iterancestors()):
                        continue
                    for attr in ('fill', 'stroke'):
                        if node.get(attr) in ('black', '#000000', '#000', '#010035'):
                            node.set(attr, 'currentColor')
            folder = DEST / str(int(entry['width']))
            folder.mkdir(parents=True, exist_ok=True)
            filename = f'{key}-{index:03d}.svg'
            path = folder / filename
            path.write_bytes(E.tostring(svg))
            entry['file'] = f'{int(entry["width"])}/{filename}'
            # A duplicated size remains an explicit source alternative.
            size_key = str(int(entry['width']))
            variants.setdefault(size_key, []).append(entry['file'])
        catalog.append(dict(id=key, name=name, variant=variant, confirmed=bool(config), brand=config.get('brand', False), sizes=variants, groups=family))
    DEST.mkdir(parents=True, exist_ok=True)
    (DEST / 'inventory.json').write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n')
    print(f'{len(entries)} groups, {len(catalog)} size sets; all source paths retained')


if __name__ == '__main__':
    extract()