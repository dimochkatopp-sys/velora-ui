/*! Velora UI 0.2.0 | MIT | Copyright 2026 VELORA UI contributors */
(() => {
  'use strict';
  const initialized = new WeakSet();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let sequence = 0;
  function uid() {
    let id;
    do { id = 'velora-' + ++sequence; } while (document.getElementById(id));
    return id;
  }
  function tabs(root) {
    const list = root.querySelector('[role=tablist]');
    if (!list) return;
    const items = [...list.querySelectorAll('button')];
    const panels = [...root.querySelectorAll(':scope > [data-v-panel]')];
    if (!items.length || panels.length !== items.length) return;
    function select(index) {
      items.forEach((item, i) => {
        item.setAttribute('aria-selected', String(index === i));
        item.tabIndex = index === i ? 0 : -1;
        panels[i].hidden = index !== i;
      });
    }
    items.forEach((item, i) => {
      const panel = panels[i];
      item.id ||= uid();
      panel.id ||= uid();
      panel.tabIndex = 0;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', item.id);
      item.setAttribute('role', 'tab');
      item.setAttribute('aria-controls', panel.id);
      item.addEventListener('click', () => select(i));
      item.addEventListener('keydown', event => {
        const n = items.length;
        const next = {ArrowRight: (i+1)%n, ArrowLeft: (i+n-1)%n, Home: 0, End: n-1}[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        select(next);
        items[next].focus();
      });
    });
    select(Math.max(0, items.findIndex(item => item.getAttribute('aria-selected') === 'true')));
  }

  function tilt(node) {
    const reset = () => {
      node.style.removeProperty('--v-rx');
      node.style.removeProperty('--v-ry');
    };
    node.addEventListener('pointermove', e => {
      if (reduced.matches || e.pointerType === 'touch') return reset();
      const box = node.getBoundingClientRect();
      node.style.setProperty('--v-rx', (0.5-(e.clientY-box.top)/box.height)*17+'deg');
      node.style.setProperty('--v-ry', ((e.clientX-box.left)/box.width-0.5)*22+'deg');
    });
    node.addEventListener('pointerleave', reset);
    node.addEventListener('pointercancel', reset);
  }

  function menu(node) {
    const toggle = node.querySelector('[data-v-toggle]');
    const links = node.querySelector('[data-v-links]');
    if (!toggle || !links) return;
    links.id ||= uid();
    toggle.setAttribute('aria-controls', links.id);
    function set(open) {
      toggle.setAttribute('aria-expanded', String(open));
      node.classList.toggle('v-open', open);
    }
    set(false);
    node.classList.add('v-ready');
    toggle.onclick = () => set(!node.classList.contains('v-open'));
    links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    node.addEventListener('keydown', e => {
      if (e.key === 'Escape' && node.classList.contains('v-open')) {
        set(false);
        toggle.focus();
      }
    });
    node.addEventListener('focusout', e => { if (!node.contains(e.relatedTarget)) set(false); });
  }

  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.remove('v-waiting');
      observer.unobserve(entry.target);
    }
  });
  function reveal(node) {
    if (!observer || reduced.matches) return;
    node.classList.add('v-waiting');
    observer.observe(node);
  }
  // Controls are scoped to one example so multiple copies can share a page.
  function widget(root) {
    const find = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    const input = find('input,textarea');
    const output = find('output');
    const button = find('button');
    function bind(render) {
      root.addEventListener('input', render);
      root.addEventListener('change', render);
      root.closest('form')?.addEventListener('reset', () => queueMicrotask(render));
      render();
    }

    switch (root.dataset.vWidget) {
      case 'compare':
        bind(() => {
          root.style.setProperty('--v-split', input.value + '%');
          input.setAttribute('aria-valuetext',input.value + '% before');
        });
        break;
      case 'slides': {
        const slides = all('blockquote');
        let index = 0;
        function show(step) {
          index = (index + step + slides.length) % slides.length;
          slides.forEach((slide, i) => { slide.hidden = i !== index; });
          output.textContent = (index+1) + ' / ' + slides.length;
        }
        find('[data-prev]').onclick = () => show(-1);
        find('[data-next]').onclick = () => show(1);
        show(0);
        break;
      }
      case 'dialog':
        button.onclick = () => find('dialog').showModal();
        find('[data-close]').onclick = () => find('dialog').close();
        break;
      case 'toast': {
        let timer;
        button.onclick = () => {
          clearTimeout(timer);
          output.textContent = button.dataset.message;
          timer = setTimeout(() => { output.textContent = ''; }, 3200);
        };
        break;
      }
      case 'checklist':
        bind(() => {
          const count = all(':checked').length;
          const progress = find('progress');
          progress.max = all('input').length;
          progress.value = count;
          output.textContent = count + ' of ' + progress.max + ' complete';
        });
        break;
      case 'range':
        bind(() => { output.textContent = input.value + ' ' + (root.dataset.unit || ''); });
        break;
      case 'counter':
        bind(() => { output.textContent = input.value.length + ' / ' + input.maxLength; });
        break;
      case 'password':
        button.onclick = () => {
          const reveal = input.type === 'password';
          input.type = reveal ? 'text' : 'password';
          button.textContent = reveal ? 'Hide' : 'Show';
        };
        break;
      case 'filter':
        bind(() => {
          const term = input.value.trim().toLowerCase();
          const rows = all('li');
          for (const row of rows) row.hidden = !row.textContent.toLowerCase().includes(term);
          output.textContent = rows.every(row => row.hidden) ? 'No matches' : '';
        });
        break;
      case 'quantity':
        for (const control of all('button')) {
          control.onclick = () => {
            if (control.hasAttribute('data-minus')) input.stepDown();
            else input.stepUp();
            input.dispatchEvent(new Event('input',{bubbles:true}));
            input.dispatchEvent(new Event('change',{bubbles:true}));
          };
        }
        bind(() => {
          find('[data-minus]').disabled = input.valueAsNumber <= Number(input.min);
          find('[data-plus]').disabled = input.valueAsNumber >= Number(input.max);
        });
        break;
      case 'estimate':
        bind(() => {
          const sum = all('input:checked').reduce((total, item) => total + Number(item.value), Number(root.dataset.base));
          output.textContent = sum + ' ' + root.dataset.unit;
        });
        break;
      case 'variants':
        bind(() => {
          const choice = find('option:checked');
          root.style.setProperty('--v-product', choice.dataset.color);
          output.textContent = choice.dataset.price;
        });
        break;
      case 'coupon':
        button.onclick = async () => {
          try {
            await navigator.clipboard.writeText(input.value);
            output.textContent = 'Code copied';
          } catch {
            input.focus();
            input.select();
            output.textContent = 'Code selected. Copy it manually.';
          }
        };
        break;
      case 'file':
        bind(() => { output.textContent = input.files[0]?.name || 'No file selected'; });
        break;
      case 'number': {
        let frame;
        const target = Number(output.dataset.target);
        function play() {
          cancelAnimationFrame(frame);
          const start = performance.now();
          function tick(now) {
            const t = reduced.matches ? 1 : Math.min(1, Math.max(0,(now-start)/1000));
            output.textContent = Math.round(target * (1-(1-t)**3));
            if (t < 1) frame = requestAnimationFrame(tick);
          }
          tick(start);
        }
        button.onclick = play;
        if ('IntersectionObserver' in window) {
          const watcher = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { watcher.disconnect(); play(); }
          });
          watcher.observe(root);
        }
        break;
      }
      case 'flip':
        root.onclick = () => {
          const flipped = root.getAttribute('aria-pressed') !== 'true';
          root.setAttribute('aria-pressed',String(flipped));
          find('[data-front]').setAttribute('aria-hidden',String(flipped));
          find('[data-back]').setAttribute('aria-hidden',String(!flipped));
        };
        break;
      case 'banner':
        button.onclick = () => {
          find('[data-banner]').hidden = true;
          find('[data-restore]').hidden = false;
          find('[data-restore]').focus();
        };
        find('[data-restore]').onclick = () => {
          find('[data-restore]').hidden = true;
          find('[data-banner]').hidden = false;
          button.focus();
        };
        break;
    }
  }

  function init(root = document) {
    for (const node of root.querySelectorAll('[data-v-tabs],[data-v-tilt],[data-v-menu],[data-v-reveal],[data-v-widget]')) {
      if (initialized.has(node)) continue;
      initialized.add(node);
      if (node.hasAttribute('data-v-widget')) widget(node);
      if (node.hasAttribute('data-v-tabs')) tabs(node);
      if (node.hasAttribute('data-v-tilt')) tilt(node);
      if (node.hasAttribute('data-v-menu')) menu(node);
      if (node.hasAttribute('data-v-reveal')) reveal(node);
    }
  }
  window.Velora = { init, reveal };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
