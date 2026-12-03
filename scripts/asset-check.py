"""Decode all project images with Pillow and verify responsive sizes and source proportions."""
from pathlib import Path
from PIL import Image
from hashlib import sha256
import json
root = Path(__file__).resolve().parents[1]
assets = root / 'public/assets'
results = []
for path in sorted(assets.rglob('*')):
    if path.suffix.lower() not in ('.webp','.jpg','.jpeg','.png'): continue
    with Image.open(path) as im:
        im.load()
        w,h=im.size
    ok = w > 0 and h > 0
    if path.parent.name=='derived':
        stem, width = path.stem.rsplit('-',1)
        original=assets/'official'/f'{stem}.webp'
        with Image.open(original) as im:
            ow,oh=im.size
        ok = ok and w==int(width) and abs(h-oh*w/ow)<=1
    results.append({'asset':str(path.relative_to(root)), 'width':w, 'height':h,'size_bytes':path.stat().st_size,'sha256':sha256(path.read_bytes()).hexdigest(),'pass':ok})
output=root/'qa-output';output.mkdir(exist_ok=True)
(output/'asset-results.json').write_text(json.dumps({'scope':'Pillow image decoding and responsive dimension checks, not browser rendering','results':results},indent=2)+'\n')
print(f'{sum(r["pass"] for r in results)}/{len(results)} assets decoded; all responsive dimensions checked against original aspect ratios.')
for r in results: print(r['asset'],r['width'],r['height'],'PASS' if r['pass'] else 'FAIL')
if not results or not all(r['pass'] for r in results): raise SystemExit(1)
