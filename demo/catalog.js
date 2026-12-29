const examples = [
  ['Arrow button','Elements','fly','Hover or focus the link. Change the destination to your contact page.',
   '<a class="v-btn" href="#contact">Start a project <span aria-hidden="true">↗</span></a>'],
  ['Tilt card','Motion','pass','Move a pointer across the pass. On touch screens the card remains still.',
   '<div class="v-pass" data-v-tilt>\n  <strong>Velora</strong>\n  <small>MEMBER &nbsp; / &nbsp; 0028</small>\n</div>'],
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
</article>`],
  ["Before & after","Motion","compare","Drag the slider or use arrow keys to compare two views. Replace the landscape layers with images of equal size and add meaningful descriptions.",
   `<div class="v-compare" data-v-widget="compare">
  <div class="v-scene" aria-hidden="true"></div>
  <div class="v-scene v-before" aria-hidden="true"></div>
  <span>Before</span><span>After</span>
  <input type="range" min="0" max="100" value="44" aria-label="Compare monochrome and color landscapes">
</div>`],
  ["Review carousel","Blocks","slides","Move through sample quotes at your own pace. Publish only verified reviews with permission.",
   `<section class="v-box" data-v-widget="slides" aria-label="Sample reviews">
  <div aria-live="polite">
    <blockquote>“We updated the menu before the first coffee was served.”<cite>Sample · Café</cite></blockquote>
    <blockquote>“It’s easy to browse our work on a phone.”<cite>Sample · Studio</cite></blockquote>
    <blockquote>“The booking link is finally easy to find.”<cite>Sample · Salon</cite></blockquote>
  </div>
  <div class="v-line">
    <button type="button" class="v-icon" data-prev aria-label="Previous review">←</button>
    <output></output>
    <button type="button" class="v-icon" data-next aria-label="Next review">→</button>
  </div>
</section>`],
  ["Modal dialog","Elements","dialog","Open the dialog and close it with Escape or the button. The browser manages focus.",
   `<div data-v-widget="dialog">
  <button type="button" class="v-btn">View details <span aria-hidden="true">↗</span></button>
  <dialog class="v-box" aria-label="Delivery details">
    <strong>Delivery details</strong>
    <p>Local delivery takes 2–3 working days.</p>
    <button type="button" class="v-btn" data-close>Got it</button>
  </dialog>
</div>`],
  ["Toast notification","Elements","toast","Use a short, nonessential status message. It clears after 3.2 seconds.",
   `<div data-v-widget="toast">
  <button type="button" class="v-btn" data-message="Thanks for trying Velora UI!">Show toast</button>
  <output role="status"></output>
</div>`],
  ["Launch checklist","Blocks","checklist","Check off tasks to update the progress bar. State lasts until the page reloads.",
   `<div class="v-box" data-v-widget="checklist">
  <strong>Ready to launch?</strong>
  <progress aria-label="Tasks completed"></progress>
  <label><input type="checkbox" checked> Review copy</label>
  <label><input type="checkbox"> Test the form</label>
  <label><input type="checkbox"> Check mobile layout</label>
  <output></output>
</div>`],
  ["Budget slider","Forms","range","Use the arrow keys to adjust the amount. Change the range, step and unit in the markup.",
   `<div class="v-box" data-v-widget="range" data-unit="zł">
  <label>Project budget
    <input type="range" name="budget" min="500" max="5000" step="100" value="2200">
  </label>
  <output></output>
</div>`],
  ["Character counter","Forms","counter","The count uses UTF-16 code units to match the browser’s maxlength constraint.",
   `<div class="v-box" data-v-widget="counter">
  <label>Project brief
    <textarea name="brief" rows="3" maxlength="240" placeholder="What are you building?"></textarea>
  </label>
  <output aria-live="off"></output>
</div>`],
  ["Preference switch","Forms","switch","A native checkbox with switch semantics. Use Space to toggle it. Connect it to your settings form to save the preference.",
   `<label class="v-box v-line v-switch">
  Email updates
  <input type="checkbox" name="updates" role="switch" checked>
</label>`],
  ["Password visibility","Forms","password","Use dummy text in the demo. This control only changes how the field is displayed.",
   `<div class="v-box" data-v-widget="password">
  <label>Password
    <input name="password" type="password" autocomplete="new-password" placeholder="Sample text only">
  </label>
  <button type="button" class="v-icon">Show</button>
</div>`],
  ["Searchable list","Elements","filter","Type to filter a local list. This component sends no requests.",
   `<div class="v-box" data-v-widget="filter">
  <input type="search" aria-label="Search services" placeholder="Search services">
  <ul><li>Brand identity</li><li>Web design</li><li>Web development</li></ul>
  <output></output>
</div>`],
  ["Quantity stepper","Commerce","quantity","Adjust quantity from 1 to 12. The buttons use the native min, max and step attributes.",
   `<div class="v-box v-line" data-v-widget="quantity">
  <button type="button" class="v-icon" data-minus aria-label="Remove one">−</button>
  <input type="number" aria-label="Quantity" name="quantity" min="1" max="12" value="1" required>
  <button type="button" class="v-icon" data-plus aria-label="Add one">+</button>
</div>`],
  ["Service estimator","Commerce","estimate","Set a base price and add whole-number extras. This is a local estimate. Recalculate prices on the server for any actual order.",
   `<div class="v-box" data-v-widget="estimate" data-base="799" data-unit="zł">
  <strong>One-page website</strong>
  <label><input type="checkbox" value="200" name="extras"> Extra language · +200 zł</label>
  <label><input type="checkbox" value="150" name="extras"> Photo gallery · +150 zł</label>
  <div class="v-line">Estimate <output></output></div>
</div>`],
  ["Product variants","Commerce","variants","Choose a finish to see the artwork and price change. Replace the example options with your own product data.",
   `<div class="v-box" data-v-widget="variants">
  <div class="v-mug" aria-hidden="true"></div>
  <div class="v-line"><strong>Everyday mug</strong><output></output></div>
  <select name="finish" aria-label="Mug finish">
    <option data-color="#e17348" data-price="59 zł">Terracotta</option>
    <option data-color="#466850" data-price="65 zł">Pine</option>
    <option data-color="#5356aa" data-price="69 zł">Iris</option>
  </select>
</div>`],
  ["Star rating","Forms","rating","Pick a rating with the pointer or arrow keys. Give each rating group a different name when reusing it in one form.",
   `<fieldset class="v-box v-rating">
  <legend>Rate your visit</legend>
  <div class="v-line">
    <label><input type="radio" name="rating" value="1" aria-label="1 of 5"><span aria-hidden="true">★</span></label>
    <label><input type="radio" name="rating" value="2" aria-label="2 of 5"><span aria-hidden="true">★</span></label>
    <label><input type="radio" name="rating" value="3" aria-label="3 of 5"><span aria-hidden="true">★</span></label>
    <label><input type="radio" name="rating" value="4" aria-label="4 of 5"><span aria-hidden="true">★</span></label>
    <label><input type="radio" name="rating" value="5" aria-label="5 of 5"><span aria-hidden="true">★</span></label>
  </div>
</fieldset>`],
  ["Copy coupon","Commerce","coupon","Copy the sample code or select it manually if clipboard access is unavailable.",
   `<div class="v-box" data-v-widget="coupon">
  <strong>Welcome offer</strong>
  <div class="v-line">
    <input aria-label="Example coupon" value="HELLO10" readonly>
    <button type="button" class="v-btn">Copy</button>
  </div>
  <output></output>
</div>`],
  ["Breadcrumbs","Elements","crumbs","Replace the example paths with links to the parent pages. The last item marks the current page.",
   `<nav aria-label="Breadcrumb" class="v-box v-crumbs">
  <ol>
    <li><a href="#shop">Shop</a></li>
    <li><a href="#homeware">Homeware</a></li>
    <li aria-current="page">Mugs</li>
  </ol>
</nav>`],
  ["Order timeline","Commerce","timeline","Move aria-current to the active step as your backend updates the order.",
   `<ol class="v-box v-timeline" aria-label="Order progress">
  <li>Order placed</li>
  <li aria-current="step">In the kitchen</li>
  <li>Ready for pickup</li>
</ol>`],
  ["File picker","Forms","file","Displays the chosen filename locally. Add upload handling and validate files on your server before accepting files.",
   `<label class="v-box v-file" data-v-widget="file">
  <b aria-hidden="true">↑</b>
  Choose a project file
  <input type="file" name="attachment" aria-label="Project file">
  <output></output>
</label>`],
  ["Count up","Motion","number","A whole number animates once in view. Set the same value in data-target and the fallback text.",
   `<div class="v-box" data-v-widget="number">
  <output data-target="128" aria-live="off">128</output>
  <span>Frames</span>
  <button type="button" class="v-icon">↻ Replay</button>
</div>`],
  ["Flip card","Motion","flip","Activate with a click, Enter or Space. The reverse side contains text only.",
   `<button type="button" data-v-widget="flip" aria-pressed="false">
  <span data-front>Studio hours <small>Flip card ↗</small></span>
  <span data-back aria-hidden="true">Mon – Fri <small>09:00 – 17:00</small></span>
</button>`],
  ["Dismissible banner","Blocks","banner","Dismiss or restore an announcement. This example keeps its state in the page only.",
   `<div data-v-widget="banner">
  <div class="v-box v-line" data-banner>
    <span>Free delivery over 150 zł</span>
    <button type="button" class="v-icon" aria-label="Dismiss announcement">×</button>
  </div>
  <button type="button" data-restore class="v-btn" hidden>Restore banner</button>
</div>`],
  ["Appointment slots","Forms","slots","Select an available time. This input does not reserve appointments. Check availability again on the server.",
   `<fieldset class="v-box v-slots">
  <legend>Choose a time</legend>
  <div>
    <label><input type="radio" name="slot" value="09:00"><span>09:00</span></label>
    <label><input type="radio" name="slot" value="10:30" disabled><span>10:30</span></label>
    <label><input type="radio" name="slot" value="12:00" checked><span>12:00</span></label>
    <label><input type="radio" name="slot" value="13:30"><span>13:30</span></label>
    <label><input type="radio" name="slot" value="15:00"><span>15:00</span></label>
    <label><input type="radio" name="slot" value="16:30"><span>16:30</span></label>
  </div>
</fieldset>`]
];
const $ = selector => document.querySelector(selector);
const dialog = $('#catalog-dialog'), inside = $('#inside'), tools = $('#tools');
const head = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">';
const style = '<style>/*\n'+bundle.license+'*/\n'+bundle.css+'</style>';
const palettes = [
  ['Ink','#191919'],['Indigo','#4937aa'],['Pine','#166248'],['Brick','#ae341c'],['Berry','#982952']
];
let choice = 0;
const theme = () => choice ? ':root { --v-accent: '+palettes[choice][1]+'; --v-on-accent: white; }' : '';
const themed = markup => (choice ? '<style>'+theme()+'</style>\n' : '')+markup;
const script = '<script>'+bundle.js+'<\/script>';
function standalone(item) {
  return head+'<title>'+item[0]+'</title>'+style+'<style>body{display:grid;place-items:center;min-height:100svh;margin:0;padding:16px;box-sizing:border-box;background:#f4f3ef}</style></head>\n<body>\n'+themed(item[4])+'\n'+script+'\n</body></html>';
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
const swatches=$('#palette');
function choose(index) {
  choice=index;
  const cards=$('#cards');
  cards.style.setProperty('--v-accent',palettes[index][1]);
  cards.style.setProperty('--v-on-accent','white');
  Array.from(swatches.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
}
palettes.forEach(([name,color],index)=>{
  const swatch=action('',()=>choose(index),'swatch');
  swatch.style.setProperty('--swatch',color);
  swatch.title=name;
  swatch.setAttribute('aria-label',name+' accent');
  swatches.append(swatch);
});
choose(0);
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
  card.id='ui-'+key;
  card.dataset.category=category;
  const anchor=document.createElement('a');
  anchor.href='#'+card.id;
  anchor.textContent=name;
  card.append(box,caption(name,'</> Code',()=>{
    modal(name,tip+' Snippets use velora.css and velora.js.',themed(markup));
    tools.append(action('Download HTML',()=>download(key+'.html',standalone(item))),action('Setup',docs));
  }));
  card.querySelector('h3').replaceChildren(anchor);
  $('#cards').append(card);
}
Velora.init();
const search=$('.search input'), filters=[...document.querySelectorAll('.filters > div:first-child button')];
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
function showLinkedCard() {
  const target=document.getElementById(location.hash.slice(1));
  if(!target || target.parentElement!==$('#cards')) return;
  if(target.hidden) {search.value='';filters[0].click();}
  target.scrollIntoView({block:'center',behavior:'instant'});
}
filter();
window.addEventListener('hashchange',showLinkedCard);
if(location.hash.startsWith('#ui-')) requestAnimationFrame(showLinkedCard);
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
