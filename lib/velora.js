/*! Velora UI 0.1.0 | MIT | Copyright 2026 VELORA UI contributors */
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
  function init(root = document) {
    for (const node of root.querySelectorAll('[data-v-tabs],[data-v-tilt],[data-v-menu],[data-v-reveal]')) {
      if (initialized.has(node)) continue;
      initialized.add(node);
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
