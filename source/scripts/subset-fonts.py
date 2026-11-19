"""Build matching, licensed webfonts for both the website and intake pages."""
from pathlib import Path
from shutil import copyfile
from fontTools import subset
from fontTools.ttLib import TTFont
root = Path(__file__).resolve().parent.parent
sources = [p for folder in ('src', 'public/acquisition', 'public/experience')
           for p in (root / folder).rglob('*')
           if p.suffix in {'.js', '.jsx', '.css', '.html'}]
text = ''.join(p.read_text() for p in sources)
text += ''.join(chr(i) for i in range(32, 127))
required = {ord(c) for c in text if '\u3400' <= c <= '\u9fff'}
for weight, filename in [('Regular', 'regular'), ('Medium', 'medium')]:
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['*']
    font = subset.load_font(str(root / 'scripts/assets' / f'NotoSansSC-{weight}.otf'), options)
    worker = subset.Subsetter(options=options)
    worker.populate(text=text)
    worker.subset(font)
    target = root / 'src/fonts' / f'axisx-{filename}.woff2'
    subset.save_font(font, str(target), options)
    copyfile(target, root / 'public/acquisition' / target.name)
    missing = required - set(TTFont(target).getBestCmap())
    assert not missing, 'Missing website characters: ' + ''.join(map(chr, sorted(missing)))
    print(f'{target.name}: {target.stat().st_size:,} bytes; {len(required)} Chinese characters covered')
# Give Latin punctuation and technical labels consistent proportional / mono metrics.
for source, name in [('NotoSansLatin-Regular.ttf', 'axisx-latin'),
                     ('NotoSansLatin-Bold.ttf', 'axisx-latin-bold'),
                     ('NotoSansMono-Regular.ttf', 'axisx-mono')]:
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['*']
    font = subset.load_font(str(root / 'scripts/assets' / source), options)
    worker = subset.Subsetter(options=options)
    worker.populate(text=text)
    worker.subset(font)
    target = root / 'src/fonts' / (name + '.woff2')
    subset.save_font(font, str(target), options)
    copyfile(target, root / 'public/acquisition' / target.name)
    print(f'{target.name}: {target.stat().st_size:,} bytes')
