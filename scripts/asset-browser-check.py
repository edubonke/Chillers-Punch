"""Independent Chromium decode test for shipped image assets. Not an app preview.
Requires Python Playwright and a locally installed Chromium browser (CHROMIUM_PATH optional).
Serves only the project's public folder on a random loopback port, no external requests.
"""
import functools, hashlib, http.server, json, os, pathlib, shutil, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(QuietHandler,directory=str(PUBLIC)))
threading.Thread(target=server.serve_forever,daemon=True).start()
origin = f'http://127.0.0.1:{server.server_port}'
results=[]
try:
    with sync_playwright() as p:
        executable = os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('chromium-browser')
        browser = p.chromium.launch(executable_path=executable,headless=True,args=['--no-sandbox'])
        page = browser.new_page()
        page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
        page.goto(origin+'/robots.txt')
        for file in sorted((PUBLIC/'assets').rglob('*')):
            if file.suffix.lower() not in ('.webp','.jpg','.jpeg','.png'): continue
            relative = file.relative_to(PUBLIC).as_posix()
            result = page.evaluate('''async url => {const image = new Image(); image.src = url; try {await image.decode(); return {ok:true,width:image.naturalWidth,height:image.naturalHeight};} catch(error){return {ok:false,error:String(error)};}}''',origin+'/'+relative)
            if '-240.webp' in relative: result['ok'] = result['ok'] and result.get('width')==240
            if '-360.webp' in relative: result['ok'] = result['ok'] and result.get('width')==360
            results.append({'asset':relative,'bytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),**result})
        version = browser.version
        browser.close()
finally:
    server.shutdown(); server.server_close()
output = ROOT/'qa-output';output.mkdir(exist_ok=True)
report = {'scope':'Local image decoding only; the React application was not rendered.', 'browser':version,'results':results}
(output/'asset-browser-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(f'Chromium {version}: {sum(r["ok"] for r in results)}/{len(results)} assets decoded and expected derivative widths matched.')
for result in results: print(result['asset'],result.get('width'),result.get('height'), 'PASS' if result['ok'] else 'FAIL')
if not results or any(not r['ok'] for r in results): raise SystemExit(1)
