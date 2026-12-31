# Сборка после правок: python build.py  (обновляет офлайн-кэш и Subtix-offline.html)
import re, glob, hashlib, json
h = open('index.html', encoding='utf-8').read()
files = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'] + glob.glob('*.css') + sorted(glob.glob('js/*.js'))
ver = hashlib.md5(b''.join(open(f, 'rb').read() for f in files[1:])).hexdigest()[:8]
open('sw.js', 'w').write(f"""const C='subtix-{ver}';
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll({json.dumps(files)})).then(()=>skipWaiting()));
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('subtix-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
onfetch=e=>e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request)));
""")
read = lambda f: open(f, encoding='utf-8').read()
one = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>' + read(m[1]) + '</style>', h)
one = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + read(m[1]) + '</script>', one)
one = re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n?', '', one)
open('Subtix-offline.html', 'w', encoding='utf-8').write(one)
