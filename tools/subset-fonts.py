"""Re-subset the site's serif font after changing on-page text.

Usage:  pip install fonttools brotli
        python tools/subset-fonts.py <NotoSerifCJKsc-Black.otf> <NotoSerifCJKsc-Bold.otf>
(Download the SC .otf files from https://github.com/notofonts/noto-cjk/tree/main/Serif/OTF/SimplifiedChinese)
"""
import sys, pathlib
from fontTools import subset
root = pathlib.Path(__file__).resolve().parent.parent / 'dist'
text = ''.join((root / f).read_text(encoding='utf-8') for f in
               ['movements.mjs', 'index.html', 'poster.mjs', 'chrome.mjs', 'recordings.mjs', 'portraits.json', 'plates.mjs'])
chars = {c for c in text if ord(c) >= 0x20} | {chr(c) for c in range(0x20, 0x7f)} | set('·—–“”‘’《》〈〉、，。：；！？（）…/')
for src, weight in zip(sys.argv[1:3], ['900', '700']):
    opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['*']; opts.name_IDs = ['*']
    font = subset.load_font(src, opts)
    s = subset.Subsetter(opts); s.populate(text=''.join(chars)); s.subset(font)
    subset.save_font(font, root / 'fonts' / f'serif-sc-{weight}.woff2', opts)
    print('wrote serif-sc-' + weight, len(chars), 'chars')
