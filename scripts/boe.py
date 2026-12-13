"""Extrae artículos de un texto consolidado del BOE ya descargado.
Uso: python3 scripts/boe.py BOE-A-2015-11430 59 55 56
"""
import re, sys, html
ruta = f'.tmp/boe/{sys.argv[1]}.html'
t = open(ruta, encoding='utf-8', errors='replace').read()
# Fecha de la última actualización
m = re.search(r'(ltima actualizaci[oó]n[^<]{0,80})', t)
if m: print('##', html.unescape(m.group(1)))
bloques = re.split(r'(?=<h5 class="articulo">)', t)
for art in sys.argv[2:]:
    pat = re.compile(r'<h5 class="articulo">\s*Art[ií]culo\s+' + re.escape(art) + r'[\.\s]', re.I)
    hits = [b for b in bloques if pat.match(b)]
    if not hits:
        print(f'--- Artículo {art}: NO ENCONTRADO'); continue
    b = hits[0]
    b = re.split(r'<h4|<div class="bloque".{0,40}?id="(?:dd|df|da|dt|ti|ca|se)', b)[0]
    b = re.sub(r'<blockquote.*?</blockquote>', '', b, flags=re.S)
    b = re.sub(r'<p class="(nota_pie|linkSubir|bloque)[^"]*".*?</p>', '', b, flags=re.S)
    b = re.sub(r'<(br|/p|/h5|/li)[^>]*>', '\n', b)
    b = re.sub(r'<[^>]+>', '', b)
    b = html.unescape(b)
    b = re.sub(r'\n\s*\n+', '\n', b).strip()
    print(f'--- {b[:4000]}\n')
