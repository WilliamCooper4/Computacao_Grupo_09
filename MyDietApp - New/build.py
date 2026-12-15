import os,re,base64,mimetypes
os.chdir('src')
assert os.system("""node -e "process.stdout.write(require('node:module').stripTypeScriptTypes(require('fs').readFileSync('app.ts','utf8')))" > app.js""")==0
css=open('style.css').read()
js=open('app.js').read()
html=open('index.html').read().replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script src="app.js"></script>','<script>'+js+'</script>')
import json
assets={f:'data:'+mimetypes.guess_type(f)[0]+';base64,'+base64.b64encode(open(f,'rb').read()).decode() for f in os.listdir() if f.endswith(('.svg','.png','.ttf'))}
html=html.replace('url(font.ttf)','url('+assets.pop('font.ttf')+')').replace('const img =','const img =').replace('src="${file}"','src="${assets[file]}"').replace('<script>','<script>const assets='+json.dumps(assets)+';\n')
open('../Alimentos.html','w').write(html+'<!--'+open('OFL.txt').read()+'-->')
