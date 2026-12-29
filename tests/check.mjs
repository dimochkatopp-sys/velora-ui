import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
const read = file=>readFileSync(new URL('../'+file,import.meta.url),'utf8').replaceAll('\r\n','\n');
const before=read('index.html');
await import('../build.mjs');
const page=read('index.html');
assert.equal(page,before,'Run node build.mjs and commit the regenerated catalog.');
const scripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,4);
for(const [,source] of scripts) new Script(source);
assert.ok(!page.includes('/*DATA*/'));
const markup = page.replace(/<script>[\s\S]*?<\/script>/g,'');
assert.doesNotMatch(markup,/<script src=|<link rel="stylesheet"/);
for(const name of ['forma','lino']) {
  const template=read('templates/'+name+'.html');
  assert.match(template,/data-v-menu/);
  assert.match(template,/\.\.\/lib\/velora\.js/);
  assert.match(template,/\.\.\/lib\/velora\.css/);
}
assert.ok(page.includes('MIT License'));
assert.ok(page.includes('prefers-reduced-motion'));
console.log('Catalog matches the sources. Inline scripts parse and both templates reference the local library.');
