// Schreibmaschinen-Effekt für alle Elemente mit dem Attribut data-type.
// Der Text bleibt die ganze Zeit im Dokument (nur unsichtbar), damit nichts springt
// und Screenreader den vollen Satz lesen. Bei „Bewegung reduzieren“ passiert nichts.
const SPEED = 32; // Millisekunden pro Zeichen

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const prepared = new WeakMap<HTMLElement, HTMLSpanElement[]>();
const running = new WeakMap<HTMLElement, number>();

function prepare(el: HTMLElement) {
  if (prepared.has(el)) return prepared.get(el)!;
  const chars: HTMLSpanElement[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    for (const ch of node.data) {
      const s = document.createElement('span');
      s.className = 'tw-c';
      s.textContent = ch;
      frag.append(s);
      chars.push(s);
    }
    node.replaceWith(frag);
  }
  prepared.set(el, chars);
  return chars;
}

function hide(el: HTMLElement) {
  for (const c of prepare(el)) c.style.opacity = '0';
  el.classList.add('tw-typing');
}

function type(el: HTMLElement, done: () => void = () => {}) {
  const chars = prepare(el);
  const caret = document.createElement('span');
  caret.className = 'tw-caret';
  caret.setAttribute('aria-hidden', 'true');
  let i = 0;
  const step = () => {
    if (i >= chars.length) {
      caret.remove();
      el.classList.remove('tw-typing');
      running.delete(el);
      done();
      return;
    }
    const c = chars[i++];
    c.style.opacity = '';
    c.after(caret);
    running.set(el, window.setTimeout(step, c.textContent === ' ' ? SPEED / 2 : SPEED));
  };
  step();
}

// Mehrere Zeilen im selben Kasten nacheinander tippen, nicht gleichzeitig
const chains = new WeakMap<Element, Promise<void>>();
function queue(el: HTMLElement) {
  const group = el.parentElement ?? el;
  const prev = chains.get(group) ?? Promise.resolve();
  const next = prev.then(() => new Promise<void>((res) => type(el, res)));
  chains.set(group, next);
}

if (!reduce) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      queue(e.target as HTMLElement);
    }
  }, { rootMargin: '0px 0px -10% 0px' });

  const arm = (el: HTMLElement) => {
    clearTimeout(running.get(el));
    if (el.parentElement) chains.delete(el.parentElement);
    el.querySelector('.tw-caret')?.remove();
    hide(el);
    io.observe(el);
  };

  document.querySelectorAll<HTMLElement>('[data-type]').forEach(arm);
  // Fenster und Zwischenschritte: beim erneuten Öffnen wieder von vorn tippen
  document.addEventListener('typewriter:reset', (e) => {
    (e.target as HTMLElement).querySelectorAll<HTMLElement>('[data-type]').forEach(arm);
  });
}
