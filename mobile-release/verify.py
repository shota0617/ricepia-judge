"""Check packaged Web files against the exact checkout before uploading."""
from pathlib import Path
import plistlib
import os
import sys
from zipfile import ZipFile

target = Path(sys.argv[1])
if target.is_dir():
    def read(name):
        return (target / name).read_bytes()
else:
    archive = ZipFile(target)
    prefix = {'.aab': 'base/assets/www/', '.apk': 'assets/www/',
              '.ipa': 'Payload/NishioGo.app/Web/'}[target.suffix]

    def read(name):
        return archive.read(prefix + name)

    if target.suffix == '.ipa':
        info = plistlib.loads(archive.read('Payload/NishioGo.app/Info.plist'))
        if (info['CFBundleIdentifier'], info['CFBundleVersion']) != ('jp.ricepia.nishiogo', os.environ['BUILD']):
            sys.exit('Wrong app or build')

for name in ('nishio-go.html', 'nishio-go/min/pixel.js', 'nishio-go/view3d.js'):
    data = read(name)
    if not data or data != (Path('..') / name).read_bytes():
        sys.exit('Unexpected asset ' + name)
html = read('nishio-go.html')
if b'href="nishio-go.html"' not in html or b'href="nishio-go.html?v3d=1"' not in html:
    sys.exit('Missing mode switch')
if b'nishio-go/view3d.js' not in read('nishio-go/min/pixel.js'):
    sys.exit('Missing 3D loader')
print('2D/3D packaged assets verified')
