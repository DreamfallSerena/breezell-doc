#!/usr/bin/env python3
"""out/<lang>/<theme>/*.png -> docs/public/custom-api/shots/<lang>/<theme>/*.webp, and the marks -> components/byok/jietu.json"""
import json, os, glob
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); docs = os.path.join(here, '..', '..', 'docs')
dst = os.path.join(docs, 'public', 'custom-api', 'shots')
allmarks = {}
for mf in sorted(glob.glob(os.path.join(here, 'out', '*', '*', 'marks.json'))):
    theme_dir = os.path.dirname(mf); theme = os.path.basename(theme_dir); lang = os.path.basename(os.path.dirname(theme_dir))
    marks = json.load(open(mf))
    os.makedirs(os.path.join(dst, lang, theme), exist_ok=True)
    for name, m in marks.items():
        src = os.path.join(theme_dir, name + '.png')
        if not os.path.exists(src): continue
        Image.open(src).save(os.path.join(dst, lang, theme, name + '.webp'), 'WEBP', quality=88, method=6)
        allmarks.setdefault(lang, {}).setdefault(theme, {})[name] = {'w': m['w'], 'h': m['h'], 'marks': [{k: m2[k] for k in ('x', 'y', 'w', 'h', 'n')} for m2 in m['marks']]}
json.dump(allmarks, open(os.path.join(docs, '.vitepress', 'theme', 'components', 'byok', 'jietu.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print({l: {t: len(v) for t, v in th.items()} for l, th in allmarks.items()})
