// All motion for the page runs on one clock: gsap.ticker drives Lenis, ScrollTrigger and the hands.
// Motion verb: "wave hello". Things arrive with a small tilt and settle.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'power3.out';
const reduced = () => !document.documentElement.classList.contains('motion');

let lenis: Lenis | null = null;

export function initMotion() {
  header();
  if (reduced()) {
    navSpy();
    return;
  }
  smoothScroll();
  navSpy();
  intro();
  reveals();
  pops();
  weeks();
  stage();
  finalMark();
  // Fonts and lazy images change heights: refresh once everything has settled.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- Smooth scroll on the GSAP clock ---------- */
function smoothScroll() {
  lenis = new Lenis({ autoRaf: false, lerp: 0.11, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Header: hide on the way down, return on the way up; phone menu; anchors ---------- */
function header() {
  const el = document.querySelector<HTMLElement>('[data-header]');
  if (!el) return;
  const btn = el.querySelector<HTMLButtonElement>('[data-menu]');
  const setOpen = (open: boolean) => {
    el.classList.toggle('is-open', open);
    btn?.setAttribute('aria-expanded', String(open));
  };
  btn?.addEventListener('click', () => setOpen(!el.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  // In-page anchors: close the menu, scroll smoothly (or jump under reduced motion), move focus.
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!target) return;
      e.preventDefault();
      setOpen(false);
      const focus = () => {
        const heading = target.querySelector<HTMLElement>('h2, h1') ?? target;
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      };
      if (lenis) lenis.scrollTo(target, { offset: -8, duration: 1.2, onComplete: focus });
      else { target.scrollIntoView(); focus(); }
      history.replaceState(null, '', id);
    });
  });

  let last = 0;
  const onScroll = (y: number) => {
    el.classList.toggle('is-scrolled', y > 8);
    const down = y > last && y > 240;
    if (!el.classList.contains('is-open')) el.classList.toggle('is-hidden', down);
    last = y;
  };
  if (reduced()) window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  else ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => onScroll(self.scroll()) });
  el.addEventListener('focusin', () => el.classList.remove('is-hidden'));
}

/* ---------- Current section in the nav ---------- */
function navSpy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
  const set = (id: string | null) =>
    links.forEach((l) => (l.dataset.nav === id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) set(`#${e.target.id}`); }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  ['how', 'season', 'price', 'faq'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- Hero intro: lines wave in, the Tomato block sweeps under "a crew", the photo unmasks ---------- */
function intro() {
  const items = gsap.utils.toArray<HTMLElement>('.hero [data-intro]');
  const hl = document.querySelector<HTMLElement>('[data-hl]');
  const media = document.querySelector<HTMLElement>('[data-intro-media]');
  const frame = media?.querySelector<HTMLElement>('[data-photo-frame]');
  const badge = media?.querySelector<HTMLElement>('[data-pop]');
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.fromTo(items, { autoAlpha: 0, y: 36, rotate: 2.5, transformOrigin: '0% 100%' }, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.9, stagger: 0.07 }, 0.05);
  if (hl) tl.fromTo(hl, { '--hl': 0 }, { '--hl': 1, duration: 0.7, ease: 'power3.inOut' }, 0.35);
  if (frame) tl.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.1, ease: 'power3.inOut' }, 0.1);
  if (frame) tl.fromTo(frame.querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1.4 }, 0.1);
  if (badge) tl.fromTo(badge, { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.8)' }, 0.85);
}

/* ---------- Section reveals ---------- */
function reveals() {
  const els = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  gsap.set(els, { autoAlpha: 0, y: 28, rotate: 1.2, transformOrigin: '0% 100%' });
  ScrollTrigger.batch(els, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.8, ease: EASE, stagger: 0.06, overwrite: true }),
  });
  // Photos outside the hero unmask as they arrive.
  gsap.utils.toArray<HTMLElement>('[data-photo]').forEach((ph) => {
    if (ph.closest('.hero')) return;
    const frame = ph.querySelector<HTMLElement>('[data-photo-frame]');
    const img = frame?.querySelector('img');
    if (!frame) return;
    gsap.fromTo(frame, { clipPath: 'inset(12% 6% 12% 6% round 22px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'none',
      scrollTrigger: { trigger: ph, start: 'top 95%', end: 'top 45%', scrub: true },
    });
    if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: ph, start: 'top 95%', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Icon badges pop out of their corner ---------- */
function pops() {
  gsap.utils.toArray<HTMLElement>('[data-photo] [data-pop]').forEach((b) => {
    if (b.closest('.hero')) return;
    gsap.fromTo(b, { scale: 0, rotate: -40 }, {
      scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.8)',
      scrollTrigger: { trigger: b, start: 'top 85%', once: true },
    });
  });
}

/* ---------- The season fills in, week by week ---------- */
function weeks() {
  const list = document.querySelector('[data-weeks]');
  if (!list) return;
  const fills = list.querySelectorAll('[data-fill]');
  const nums = list.querySelectorAll('.week__num');
  const badges = list.querySelectorAll('[data-pop]');
  const metas = list.querySelectorAll('.week__meta');
  gsap.set(fills, { scaleY: 0 });
  gsap.set(nums, { autoAlpha: 0, y: 16 });
  gsap.set(badges, { scale: 0, rotate: -40 });
  gsap.set(metas, { autoAlpha: 0, y: 12 });
  const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: 'top 80%', once: true } });
  tl.to(fills, { scaleY: 1, duration: 0.7, ease: 'power3.inOut', stagger: 0.09 })
    .to(nums, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.09 }, 0.25)
    .to(badges, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.09 }, 0.35)
    .to(metas, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.09 }, 0.3);
}

/* ---------- Signature: twelve strangers become one crew ---------- */
// One driver (scroll progress p, 0..1) moves the hands, the three lines and the week counter.
const SCATTER: [number, number][] = [
  [0.08, 0.12], [0.62, 0.04], [0.9, 0.22], [0.3, 0.3], [0.74, 0.42], [0.04, 0.55],
  [0.46, 0.62], [0.94, 0.66], [0.18, 0.86], [0.6, 0.9], [0.84, 0.96], [0.36, 0.02],
];

function stage() {
  const root = document.querySelector<HTMLElement>('[data-stage]');
  const field = root?.querySelector<HTMLElement>('[data-field]');
  if (!root || !field) return;
  const hands = [...field.querySelectorAll<HTMLElement>('.stage__hand')];
  const beats = [...root.querySelectorAll<HTMLElement>('[data-beat]')];
  const week = root.querySelector<HTMLElement>('[data-week]');
  const lerp = gsap.utils.interpolate;
  const colour = gsap.utils.interpolate('#f7f2ea', '#ff4d2e');
  const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

  let W = 0, H = 0, R = { x: 0, y: 0, w: 0, h: 0 }, base = 64, phone = false;
  const layout = () => {
    W = field.clientWidth; H = field.clientHeight; phone = W < 861;
    R = phone
      ? { x: W * 0.06, y: H * 0.56, w: W * 0.88, h: H * 0.38 }
      : { x: W * 0.5, y: H * 0.14, w: W * 0.44, h: H * 0.72 };
    base = Math.min(R.w / 4.4, R.h / 3.3);
    hands.forEach((h) => { h.style.setProperty('--hand', `${base}px`); });
  };
  layout();

  const posA = (i: number) => {
    const [u, v] = SCATTER[i];
    return { x: R.x + u * (R.w - base * 0.5), y: R.y + v * (R.h - base * 0.5), s: 0.42 + ((i * 7) % 5) * 0.05 };
  };
  const posB = (i: number) => {
    // One plan: everybody falls in line behind it (two rows on a phone).
    const cols = phone ? 6 : 12, row = Math.floor(i / cols), col = i % cols;
    const s = (R.w / cols) / base * 0.86;
    const rows = phone ? 2 : 1;
    const y = R.y + R.h / 2 - (rows * base * s) / 2 + row * base * s * 1.1;
    return { x: R.x + col * (R.w / cols), y, s };
  };
  const posC = (i: number) => {
    // The crew: a tight 4 x 3.
    const col = i % 4, row = Math.floor(i / 4), s = 0.92, cell = base * 1.02;
    const gw = cell * 4, gh = cell * 3;
    return { x: R.x + (R.w - gw) / 2 + col * cell, y: R.y + (R.h - gh) / 2 + row * cell, s };
  };

  let p = 0;
  let active = false;
  const render = (time: number) => {
    hands.forEach((h, i) => {
      const d = i * 0.012;
      const t1 = smooth((p - 0.06 - d) / 0.3);
      const t2 = smooth((p - 0.52 - d) / 0.3);
      const a = posA(i), b = posB(i), c = posC(i);
      const x = lerp(lerp(a.x, b.x, t1), c.x, t2);
      const y = lerp(lerp(a.y, b.y, t1), c.y, t2);
      const s = lerp(lerp(a.s, b.s, t1), c.s, t2);
      // Idle: strangers drift more, the crew barely breathes.
      const amp = 9 * (1 - t2) * (1 - t1 * 0.6) + 1.5;
      const ix = Math.sin(time * 0.6 + i * 1.7) * amp;
      const iy = Math.cos(time * 0.8 + i * 2.3) * amp;
      h.style.transform = `translate3d(${x + ix}px, ${y + iy}px, 0) scale(${s})`;
      h.style.color = colour(t2);
      h.style.opacity = String(0.42 + 0.58 * Math.max(t2, t1 * 0.35));
    });
  };

  ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom bottom',
    invalidateOnRefresh: true,
    onRefresh: layout,
    onToggle: (self) => { active = self.isActive; },
    onUpdate: (self) => {
      p = self.progress;
      const idx = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
      beats.forEach((b, i) => b.classList.toggle('is-on', i <= idx));
      if (week) week.textContent = `Week ${Math.min(8, 1 + Math.floor(p * 8.4))} of 8`;
    },
  });
  // Keep breathing while the stage is anywhere near the viewport.
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (self) => { active = self.isActive; render(gsap.ticker.time); } });
  render(0);
  gsap.ticker.add((time) => { if (active) render(time); });
}

/* ---------- Final call: the mark waves in and keeps a slow bob ---------- */
function finalMark() {
  const el = document.querySelector<HTMLElement>('[data-final-mark] .mark');
  if (!el) return;
  gsap.fromTo(el, { y: 80, autoAlpha: 0 }, {
    y: 0, autoAlpha: 1, duration: 1, ease: EASE,
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    onComplete: () => { gsap.to(el, { y: -14, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }); },
  });
}
