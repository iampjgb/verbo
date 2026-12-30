import base64, glob, io, sys
from PIL import Image
O = sys.argv[1]; K = ['home', 'read', 'library', 'maps', 'map', 'memorize', 'player', 'own-add', 'own', 'own-open']
for tag, w, per in (('phone', 390, 5), ('wide', 700, 3)):
    for th in ('eink', 'dark'):
        im = [Image.open(f'{O}/{tag}-{th}-{k}.png').convert('RGB') for k in K if glob.glob(f'{O}/{tag}-{th}-{k}.png')]
        im = [i.resize((w, i.height * w // i.width), Image.LANCZOS) for i in im]; h = max(i.height for i in im); S = Image.new('RGB', ((w + 12) * per, (h + 12) * -(-len(im) // per)), '#888')
        for n, i in enumerate(im): S.paste(i, (n % per * (w + 12), n // per * (h + 12)))
        o = io.BytesIO(); S.save(o, 'JPEG', quality=78); b = base64.b64encode(o.getvalue()).decode()
        print(f'PIC {tag}-{th} BEGIN'); [print('PIC', b[k:k + 4000]) for k in range(0, len(b), 4000)]; print(f'PIC {tag}-{th} END', flush=True)
