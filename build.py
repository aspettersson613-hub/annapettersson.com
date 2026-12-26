"""Puts the website together in docs/, which is the folder GitHub Pages serves.

  portfolio/  the main page, its text (tools.js) and pictures
  samples/    the two sample apps

Run it after changing anything:  python3 build.py
"""
import re, shutil
from pathlib import Path
here = Path(__file__).parent; out = here / 'docs'
# The address people visit. To move to your own domain, put it here, e.g. DOMAIN = 'annapettersson.com'
DOMAIN = ''
URL = f'https://{DOMAIN}/' if DOMAIN else 'https://aspettersson613-hub.github.io/annapettersson.com/'
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(here / 'portfolio', out)
for n in ('dashboard', 'vanity'): shutil.copytree(here / 'samples' / n, out / n)

def edit(path, pairs):
    s = path.read_text('utf8')
    for a, b in pairs:
        assert a in s, a
        s = s.replace(a, b)
    path.write_text(s, 'utf8')

# On claude.ai the pages link to each other as artifacts. On the website they are folders.
DASH, VAN, HOME = ('https://claude.ai/artifact/' + i for i in ('JQZQiXShR1qVcJmfv7R3c8', 'AHcVscv95eNB7aEjbyV4QM', '8SGid7Re95GLyRaws685gr'))
edit(out / 'tools.js', [(DASH, 'dashboard/'), (VAN, 'vanity/')])

def head(page, title, desc, img, icon):
    p = out / page; s = p.read_text('utf8')
    s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s)
    url = URL + page.replace('index.html', '')
    s = s.replace('</title>', f'''</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<link rel="icon" type="image/svg+xml" href="{icon}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:type" content="website"><meta property="og:url" content="{url}">
<meta property="og:image" content="{URL}{img}"><meta name="twitter:card" content="summary_large_image">''', 1)
    p.write_text(s, 'utf8')
head('index.html', 'Anna Pettersson', 'Strategy Consultant who builds AI tools that keep your life on track.', 'img/share.png', 'img/icon.svg')
for n, t, d, i in (('dashboard', 'Productivity Dashboard (sample)', 'A sample dashboard with a made-up calendar and inbox. Try it, then copy the prompt to make your own.', 'dash'), ('vanity', 'My Vanity (sample)', 'A sample makeup and skincare organizer. Try it, then copy the prompt to make your own.', 'vanity')):
    edit(out / n / 'make.js', [(HOME, '../'), (' target="_blank" rel="noopener">Read the story', '>Read the story')])
    head(f'{n}/index.html', t, d, f'img/share-{i}.png', f'../img/{i}-icon.svg')
shutil.copytree(here / 'extra', out, dirs_exist_ok=True)
edit(out / '404.html', [('href="/"', f'href="{URL}"')])
if DOMAIN: (out / 'CNAME').write_text(DOMAIN + '\n')
(out / '.nojekyll').write_text('')
print('Built', sum(f.is_file() for f in out.rglob('*')), 'files')
