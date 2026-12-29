const examples = [
  ['Arrow button','Elements','fly','Hover or focus the link. Change the destination to your contact page.',
   '<a class="v-btn" href="#contact">Start a project <span aria-hidden="true">↗</span></a>'],
  ['Tilt card','Motion','pass','Move a pointer across the pass. On touch screens the card remains still.',
   '<div class="v-pass" data-v-tilt>\n  <strong>Velora®</strong>\n  <small>MEMBER &nbsp; / &nbsp; 0028</small>\n</div>'],
  ['Segmented tabs','Elements','tabs','Click a plan or use the arrow, Home and End keys. Keep the buttons and panels in the same order.',
   `<div data-v-tabs>
  <div role="tablist" aria-label="Billing period">
    <button type="button">Monthly</button>
    <button type="button">Yearly</button>
  </div>
  <div data-v-panel><strong>$24</strong> per month</div>
  <div data-v-panel><strong>$216</strong> per year · Save 25%</div>
</div>`],
  ['FAQ accordion','Blocks','faq','Native details elements keep working without JavaScript.',
   `<div class="v-faq">
  <details><summary>Can I use it for clients?</summary><p>Yes. Keep the copyright and MIT license notice with the code.</p></details>
  <details><summary>Do I need a framework?</summary><p>No. Use the HTML directly.</p></details>
</div>`],
  ['Scroll reveal','Motion','reveal','Content slides into place once it enters the viewport. Reduced motion keeps the text visible.',
   '<div class="v-reveal" data-v-reveal>Made to<br>move.</div>'],
  ['Responsive menu','Blocks','menu','The menu follows its container width. Press Escape to close the compact version. Replace the sample anchors.',
   `<nav data-v-menu aria-label="Site">
  <div class="v-bar">
    <strong>Forma</strong>
    <button type="button" data-v-toggle>Menu</button>
    <div data-v-links><a href="#work">Work</a><a href="#contact">Contact</a></div>
  </div>
</nav>`],
  ['Contact form','Blocks','contact','The preview validates locally. Replace the submit handler with your form endpoint before launch.',
   `<form class="v-form" onsubmit="event.preventDefault();this.querySelector('output').textContent='Demo only. Nothing was sent.'">
  <label>Email<input name="email" type="email" autocomplete="email" required></label>
  <label>Message<textarea rows="2" name="message" required></textarea></label>
  <button class="v-btn">Send message <span aria-hidden="true">↗</span></button>
  <output></output>
</form>`],
  ['Pricing card','Blocks','price','Replace the example offer and point the link to your booking flow.',
   `<article class="v-price">
  <p>Studio session</p>
  <strong>€180</strong>
  <p>90 minutes · 12 edited photos</p>
  <a class="v-btn" href="#booking">Book a session <span aria-hidden="true">↗</span></a>
</article>`]
];
const $ = selector => document.querySelector(selector);
const dialog = $('dialog'), inside = $('#inside'), tools = $('#tools');
const head = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">';
const style = '<style>/*\n'+bundle.license+'*/\n'+bundle.css+'</style>';
const script = '<script>'+bundle.js+'<\/script>';
function standalone(item) {
  return head+'<title>'+item[0]+'</title>'+style+'<style>body{display:grid;place-items:center;min-height:100svh;margin:0;padding:16px;box-sizing:border-box;background:#f4f3ef}</style></head>\n<body>\n'+item[4]+'\n'+script+'\n</body></html>';
}
function action(label,fn,cls='outline') {
  const button = document.createElement('button');
  button.textContent = label;
  button.className = cls;
  button.onclick = fn;
  return button;
}
function download(name,content) {
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([content],{type:'application/octet-stream'}));
  link.download=name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function modal(title,description,code) {
  $('#modal-title').textContent=title;
  tools.replaceChildren();
  inside.replaceChildren();
  if(description) {
    const p=document.createElement('p');
    p.textContent=description;
    inside.append(p);
  }
  if(code) {
    const pre=document.createElement('pre');
    pre.tabIndex=0;
    pre.textContent=code;
    inside.append(pre);
    const copy=action('Copy code',async()=>{
      try {
        await navigator.clipboard.writeText(code);
        copy.textContent='Copied ✓';
      } catch {
        const range=document.createRange();
        range.selectNodeContents(pre);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        copy.textContent='Selected · Ctrl/Cmd+C';
      }
    },'v-btn');
    tools.append(copy);
  }
  dialog.showModal();
  dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover')) dialog.close();};
function docs() {
  modal('Get started','Save the CSS, JavaScript and license next to your HTML file. Paste this example into the page, then replace the link with any snippet from the catalog.',
    '<link rel="stylesheet" href="velora.css">\n<script src="velora.js" defer><\/script>\n\n'+examples[0][4]);
  for (const [label,name,content] of [['CSS','velora.css',bundle.css],['JS','velora.js',bundle.js],['License','LICENSE.txt',bundle.license]]) {
    tools.append(action('Save '+label,()=>download(name,content)));
  }
  const note=document.createElement('p');
  note.textContent='To skip setup, choose Code on a component and download its HTML page. Set --v-accent and --v-on-accent in your CSS to adjust button colors.';
  inside.append(note);
}
document.querySelectorAll('[data-docs]').forEach(b=>b.onclick=docs);
$('[data-license]').onclick=()=>modal('MIT License','',bundle.license);
function caption(name,label,fn) {
  const row=document.createElement('div');
  row.className='row caption';
  const h=document.createElement('h3');
  h.textContent=name;
  const b=action(label,fn,'code');
  b.setAttribute('aria-label',name+' '+label);
  row.append(h,b);
  return row;
}
let timer;
function notify(msg) {
  $('#notice').textContent=msg;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#notice').textContent='',2700);
}
for (const item of examples) {
  const [name,category,key,tip,markup]=item;
  const card=document.createElement('article');
  const box=document.createElement('div');
  box.className='preview '+key;
  box.innerHTML=markup;
  box.querySelectorAll('a').forEach(a=>a.onclick=e=>{
    e.preventDefault();
    notify('Demo link · '+a.getAttribute('href'));
  });
  if(key==='reveal') box.append(action('↻ Replay',()=>Velora.reveal(box.firstElementChild),'replay'));
  card.dataset.category=category;
  card.append(box,caption(name,'</> Code',()=>{
    modal(name,tip+' Snippets use velora.css and velora.js.',markup);
    tools.append(action('Download HTML',()=>download(key+'.html',standalone(item))),action('Setup',docs));
  }));
  $('#cards').append(card);
}
Velora.init();
const search=$('.search input'), filters=[...document.querySelectorAll('.filters button')];
function filter() {
  const category=filters.find(b=>b.getAttribute('aria-pressed')==='true').textContent;
  let count=0;
  for (const card of $('#cards').children) {
    const text=card.querySelector('h3').textContent+' '+card.dataset.category;
    card.hidden=(category!=='All' && category!==card.dataset.category) || !text.toLowerCase().includes(search.value.trim().toLowerCase());
    if(!card.hidden) count++;
  }
  $('#count').textContent=count+' / '+examples.length+' SHOWN';
  $('.empty').hidden=count>0;
}
filters.forEach(b=>b.onclick=()=>{
  filters.forEach(other=>other.setAttribute('aria-pressed',String(b===other)));
  filter();
});
search.oninput=filter;
$('#reset').onclick=()=>{search.value='';filters[0].click();search.focus();};
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!dialog.open&&!e.target.matches('input,textarea')&&!e.ctrlKey&&!e.metaKey&&!e.altKey) {
    e.preventDefault();
    search.focus();
  }
});
filter();
for(const [key,name] of [['forma','Forma · Design studio'],['lino','Lino · Coffee bar']]) {
  const content=bundle[key].replace('<!--style-->',style).replace('<!--script-->',script);
  function frame(live) {
    const el=document.createElement('iframe');
    el.title=name;
    el.setAttribute('sandbox','allow-scripts');
    el.srcdoc=content;
    if(live) el.className='live';
    else {el.tabIndex=-1;el.setAttribute('aria-hidden','true');el.inert=true;}
    return el;
  }
  function preview() {
    modal(name,'Sample content. Replace the contact details before publishing.');
    inside.append(frame(true));
    tools.append(action('Download HTML',()=>download(key+'.html',content),'v-btn'));
  }
  const card=document.createElement('article');
  const box=document.createElement('div');
  box.className='frame';
  const open=action('',preview,'');
  open.setAttribute('aria-label','Open '+name);
  box.append(frame(false),open);
  card.append(box,caption(name,'Preview ↗',preview));
  $('#layouts').append(card);
}
