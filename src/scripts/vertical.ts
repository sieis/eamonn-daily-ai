import { current, show, toggleReader } from './briefing';

// The view lives in the URL (?view=vertical) so it can be bookmarked or used
// as an OBS source. BaseLayout applies it before first paint.
const root = document.documentElement;
const roomy = matchMedia('(min-width: 901px) and (min-height: 520px)');
const vertical = document.querySelector<HTMLElement>('.vertical')!;
const script = vertical.querySelector<HTMLElement>('.script')!;
const caption = vertical.querySelector<HTMLElement>('.caption')!;
const segments = vertical.querySelectorAll('.segments i');
const slides = vertical.querySelectorAll<HTMLElement>('[data-slide]');
const scripts = [...script.querySelectorAll<HTMLElement>('[data-slide]')]
  .map((slide) => [...slide.querySelectorAll<HTMLElement>('[data-beat]')]);
let beat = 0;

const active = () => root.dataset.view === 'vertical' && roomy.matches;

function cue(index: number) {
  scripts[current][beat]?.removeAttribute('aria-current');
  beat = index;
  const line = scripts[current][beat];
  line.setAttribute('aria-current', 'true');
  const tone = line.closest('section')!.style.getPropertyValue('--t');
  caption.style.setProperty('--t', tone);
  caption.querySelector('h3')!.textContent = line.dataset.beat!;
  const text = caption.querySelector('p')!;
  text.textContent = line.textContent;
  const length = line.textContent!.length;
  text.className = length > 260 ? 'tiny' : length > 170 ? 'small' : length > 100 ? 'medium' : '';
  if (!active()) return;
  // Keep the line being read in the upper third, with the start of a story at the top.
  const offset = line.getBoundingClientRect().top - script.getBoundingClientRect().top;
  script.scrollTo({
    top: beat ? script.scrollTop + offset - script.clientHeight * .3 : 0,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

function sync() {
  scripts.flat().forEach((line) => line.removeAttribute('aria-current'));
  slides.forEach((slide) => { slide.hidden = Number(slide.dataset.slide) !== current; });
  segments.forEach((segment, i) => segment.classList.toggle('on', i <= current));
  cue(0);
}
sync();
document.addEventListener('storychange', sync);

function move(delta: number) {
  const next = beat + delta;
  if (scripts[current][next]) return cue(next);
  // Run on into the neighbouring story, but stop at either end of the edition.
  if (!scripts[current + delta]) return;
  show(current + delta);
  if (delta < 0) cue(scripts[current].length - 1);
}

scripts.forEach((lines) => lines.forEach((line, i) => line.addEventListener('click', () => cue(i))));

function toggleView() {
  const on = root.dataset.view !== 'vertical';
  if (on) root.dataset.view = 'vertical';
  else delete root.dataset.view;
  const url = new URL(location.href);
  if (on) url.searchParams.set('view', 'vertical');
  else url.searchParams.delete('view');
  history.replaceState(null, '', url);
  toggleReader(false);
  if (on) cue(beat);
  document.querySelector<HTMLElement>(`${on ? '.vertical' : '.masthead'} [data-view-toggle]`)?.focus({ preventScroll: true });
}
document.querySelectorAll('[data-view-toggle]').forEach((button) => button.addEventListener('click', toggleView));

// These reuse the full view's own buttons.
vertical.querySelectorAll<HTMLElement>('[data-press]').forEach((button) => {
  const target = document.querySelector<HTMLElement>(button.dataset.press!);
  button.hidden = !target || (target.id === 'fullscreen' && !document.fullscreenEnabled);
  button.addEventListener('click', () => target?.click());
});

let zoom = Number(localStorage.getItem('prompter-zoom')) || 1;
const applyZoom = () => vertical.style.setProperty('--zoom', String(zoom));
applyZoom();
vertical.querySelectorAll<HTMLElement>('[data-zoom]').forEach((button) => {
  button.addEventListener('click', () => {
    zoom = Math.min(1.8, Math.max(.6, Math.round((zoom + Number(button.dataset.zoom)) * 10) / 10));
    localStorage.setItem('prompter-zoom', String(zoom));
    applyZoom();
    cue(beat);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (event.key.toLowerCase() === 'v' && roomy.matches) return toggleView();
  // Page keys too: presentation clickers send those.
  const delta = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[event.key];
  if (!delta || !active()) return;
  event.preventDefault();
  move(delta);
});
