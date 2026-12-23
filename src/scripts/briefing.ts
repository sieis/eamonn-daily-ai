const feature = document.querySelector<HTMLElement>('.feature')!;
const stories = [...feature.querySelectorAll<HTMLElement>('[data-story]')];
const links = document.querySelectorAll<HTMLAnchorElement>('.queue a');
const position = feature.querySelector('.position b');
const levels = document.querySelector('.equalizer')!;
const read = feature.querySelector<HTMLButtonElement>('.read')!;
const initial = Number(feature.dataset.initial);
export let current = initial;

export function toggleReader(open: boolean) {
  const story = stories[current];
  story.querySelector<HTMLElement>('.reader')!.hidden = !open;
  story.classList.toggle('expanded', open);
  read.hidden = open;
  if (open) {
    story.querySelector<HTMLElement>('.reading')!.scrollTop = 0;
    story.querySelector<HTMLButtonElement>('[data-close]')!.focus();
  }
}

read.addEventListener('click', () => toggleReader(true));
feature.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', () => {
    toggleReader(false);
    read.focus();
  });
});

export function show(index: number, updateUrl = true) {
  if (index < 0 || index >= stories.length) return;
  toggleReader(false);
  stories[current].hidden = true;
  links[current].removeAttribute('aria-current');
  current = index;
  const story = stories[index];
  story.hidden = false;
  links[index].setAttribute('aria-current', 'true');
  if (updateUrl) document.dispatchEvent(new Event('shimmer'));
  links[index].append(levels);
  document.body.dataset.tone = String(index % 5);
  const tab = story.querySelector<HTMLElement>('[role=tab][aria-selected=true]');
  if (tab) document.body.style.setProperty('--tone', tab.style.getPropertyValue('--t'));
  if (position) position.textContent = String(index + 1).padStart(2, '0');

  if (updateUrl) {
    // Pin homepage selections to their edition so the URL still works tomorrow.
    const url = location.pathname.startsWith('/articles/')
      ? links[index].pathname + location.search
      : `/days/${feature.dataset.day}/${location.search}#${story.dataset.story}`;
    history.replaceState(null, '', url);
    document.title = story.querySelector('h1')!.textContent + ' — Daily AI';
  }

  document.dispatchEvent(new Event('storychange'));

  if (window.matchMedia('(max-width: 900px), (max-height: 519px)').matches) {
    if (updateUrl) window.scrollTo(0, 0);
  } else {
    links[index].scrollIntoView({ block: 'nearest' });
  }
}

function fromHash() {
  if (!location.hash) return show(initial, false);
  show(stories.findIndex((story) => story.dataset.story === location.hash.slice(1)), false);
}
fromHash();
window.addEventListener('hashchange', fromHash);

document.querySelectorAll<HTMLAnchorElement>('a[data-index]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    show(Number(link.dataset.index));
  });
});

function step(delta: number) {
  show((current + delta + stories.length) % stories.length);
}

document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((button) => {
  button.addEventListener('click', () => step(Number(button.dataset.step)));
});

document.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (event.key === 'Escape' && read.hidden) {
    toggleReader(false);
    read.focus();
    return;
  }
  if (stories.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const moveFocus = stories[current].contains(document.activeElement);
  step(event.key === 'ArrowLeft' ? -1 : 1);
  if (moveFocus) links[current].focus({ preventScroll: true });
});

// Cover art falls forever, at about the bottom ticker's speed (62px a second).
const fall = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const track = target as HTMLElement;
    if (track.offsetHeight) track.style.animationDuration = `${track.offsetHeight / 2 / 62}s`;
  }
});
document.querySelectorAll('.art-track').forEach((track) => fall.observe(track));

// Every few seconds a light glint crosses one section of the desk. The
// interval is irregular so it never lines up with the top strip's flips.
const glintHosts = ['.topline', '.feature article:not([hidden]) .cover', '.feature article:not([hidden]) .notes', '.rundown', '.ticker .window'];
let lastHost = -1;
let glintTimer = setTimeout(glint, 2600);
// Any shimmer, timed or from a click, starts the wait for the next one over,
// so two never land back to back.
function restartGlint() {
  clearTimeout(glintTimer);
  glintTimer = setTimeout(glint, 3800 + Math.random() * 3400);
}
document.addEventListener('shimmer', restartGlint);
function glint() {
  restartGlint();
  if (document.body.classList.contains('paused') || document.hidden) return;
  let pick = Math.floor(Math.random() * glintHosts.length);
  if (pick === lastHost) pick = (pick + 1) % glintHosts.length;
  lastHost = pick;
  const host = document.querySelector(glintHosts[pick]);
  if (!host?.clientWidth) return;
  const shine = document.createElement('span');
  shine.className = 'glint';
  shine.addEventListener('animationend', () => shine.remove());
  host.append(shine);
}
