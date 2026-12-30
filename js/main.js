/* ============================================================================
   MAIN — renders the page, then wires up behaviour.

   Contents
   01. Render
   02. Theme toggle
   03. Header: stuck state
   04. Mobile menu
   05. Active section in nav
   06. Scroll reveal
   07. Detail modal
   ========================================================================== */

import {
  renderHero, renderWork, renderAbout, renderContact, detailMarkup,
} from './render.js?v=2';


/* ============================================================
   01. RENDER
   ============================================================ */
renderHero();
renderWork();
renderAbout();
renderContact();


/* ============================================================
   02. THEME TOGGLE
   The initial value is set by the js/theme.js so the page
   never flashes the wrong colours. This only handles the switch.
   ============================================================ */
const themeToggle = document.getElementById('theme-toggle');

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch (e) {
    /* Private browsing — the choice just will not survive a reload. */
  }
});


/* ============================================================
   03. HEADER — border once scrolled
   ============================================================ */
const header = document.getElementById('header');
const onScroll = () => header?.classList.toggle('is-stuck', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();


/* ============================================================
   04. MOBILE MENU
   ============================================================ */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
  if (!burger || !mobileMenu) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = false;           // must be visible for the transition
  mobileMenu.classList.toggle('is-open', open);
  document.body.classList.toggle('is-locked', open);
  document.querySelectorAll('main, .footer').forEach((node) => { node.inert = open; });

  if (!open) {
    /* Hide it from assistive tech again once the fade has finished. */
    setTimeout(() => {
      if (!mobileMenu.classList.contains('is-open')) mobileMenu.hidden = true;
    }, 240);
  }
}

setMenu(false);

burger?.addEventListener('click', () => {
  setMenu(burger.getAttribute('aria-expanded') !== 'true');
});

mobileMenu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    burger.focus();
  }
});

/* Leaving mobile width with the menu open would otherwise lock scrolling. */
window.matchMedia('(min-width: 900px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});


/* ============================================================
   05. ACTIVE SECTION IN NAV
   ============================================================ */
const navLinks = [...document.querySelectorAll('.nav__link')]
  .filter((link) => link.getAttribute('href').startsWith('#'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (sections.length) {
  /* The last section whose top has passed the middle of the screen; the
     bottom of the page always counts as the last one, the top as none. */
  const mark = () => {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const current = atEnd
      ? sections[sections.length - 1]
      : sections.filter((s) => s.getBoundingClientRect().top < window.innerHeight / 2).pop();
    const id = window.scrollY > 8 && current ? `#${current.id}` : '';
    navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === id));
  };
  window.addEventListener('scroll', mark, { passive: true });
  mark();
}


/* ============================================================
   06. SCROLL REVEAL
   ============================================================ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
  document.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-in'));
} else {
  const revealer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

  document.querySelectorAll('.reveal').forEach((node) => revealer.observe(node));
}


/* ============================================================
   07. DETAIL MODAL
   <dialog> handles the focus trap and Escape natively; this adds
   content, backdrop-click closing and focus restoration.
   ============================================================ */
const modal = document.getElementById('modal');
const modalPanel = document.getElementById('modal-panel');
let lastTrigger = null;

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-detail]');
  if (!trigger || !modal || !modalPanel) return;

  const markup = detailMarkup(trigger.dataset.detail, trigger.dataset.id);
  if (!markup) return;

  lastTrigger = trigger;
  modalPanel.innerHTML = markup;
  modalPanel.scrollTop = 0;
  modal.showModal();
  document.body.classList.add('is-locked');
});

modal?.addEventListener('click', (event) => {
  /* Anywhere outside the panel — including the backdrop — closes it. */
  if (event.target.closest('[data-close]') || !event.target.closest('.modal__panel')) {
    modal.close();
  }
});

modal?.addEventListener('close', () => {
  if (modal.open) return;
  document.body.classList.remove('is-locked');
  if (modalPanel) modalPanel.innerHTML = '';
  lastTrigger?.focus();
  lastTrigger = null;
});
