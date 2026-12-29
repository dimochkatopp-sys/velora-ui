import {readFileSync,writeFileSync} from 'node:fs';
const read = file => readFileSync(new URL(file,import.meta.url),'utf8').replaceAll('\r\n','\n');
const template = name => read('templates/'+name+'.html')
  .replace('<link rel="stylesheet" href="../lib/velora.css">','<!--style-->')
  .replace('<script src="../lib/velora.js"></script>','<!--script-->');
const bundle = {css:read('lib/velora.css'),js:read('lib/velora.js'),license:read('LICENSE'),forma:template('forma'),lino:template('lino')};
const parts = {LIB:bundle.css,JS:bundle.js,DEMO:read('demo/site.css'),ART:read('demo/sculpture.js'),APP:read('demo/catalog.js'),DATA:JSON.stringify(bundle).replaceAll('<','\\u003c')};
const html = read('demo/index.html').replace(/\/\*([A-Z]+)\*\//g,(_,name)=>parts[name]);
writeFileSync(new URL('index.html',import.meta.url),html);
