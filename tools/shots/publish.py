#!/usr/bin/env python3
"""out/<lang>/<theme>/*.png -> docs/public/custom-api/shots/<lang>/<theme>/*.webp, and the marks -> components/byok/jietu.json"""
import json, os, glob
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); docs = os.path.join(here, '..', '..', 'docs')
dst = os.path.join(docs, 'public', 'custom-api', 'shots')
table = os.path.join(docs, '.vitepress', 'theme', 'components', 'byok', 'jietu.json')

def save(job):
    src, to = job
    # only what was photographed since the last run
    if os.environ.get('ALL') or not os.path.exists(to) or os.path.getmtime(src) > os.path.getmtime(to):
        Image.open(src).convert('RGB').save(to, 'WEBP', quality=70, method=4)

if __name__ == '__main__':
    allmarks = json.load(open(table)) if os.path.exists(table) else {}  # a run of some parts only adds to it
    jobs = []
    for mf in sorted(glob.glob(os.path.join(here, 'out', '*', '*', 'marks.json'))):
        theme_dir = os.path.dirname(mf); theme = os.path.basename(theme_dir); lang = os.path.basename(os.path.dirname(theme_dir))
        os.makedirs(os.path.join(dst, lang, theme), exist_ok=True)
        for name, m in json.load(open(mf)).items():
            src = os.path.join(theme_dir, name + '.png')
            if not os.path.exists(src): continue
            jobs.append((src, os.path.join(dst, lang, theme, name + '.webp')))
            allmarks.setdefault(lang, {}).setdefault(theme, {})[name] = {'w': m['w'], 'h': m['h'], 'marks': [{k: m2[k] for k in ('x', 'y', 'w', 'h', 'n')} for m2 in m['marks']]}
    with ProcessPoolExecutor(6) as pool: list(pool.map(save, jobs, chunksize=8))
    json.dump(allmarks, open(table, 'w'), ensure_ascii=False, separators=(',', ':'))
    print({l: {t: len(v) for t, v in th.items()} for l, th in allmarks.items()})
