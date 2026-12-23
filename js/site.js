const EMAIL = 'bbabieunab@gmail.com';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = name => `<iconify-icon icon="${name}" aria-hidden="true"></iconify-icon>`;

/* ---------- 3D neon tubes ---------- */
const TUBES_PATH = 'threejs-components@0.0.19/build/cursors/tubes1.min.js';
// Falls back to a second CDN if the first fails or takes longer than 5 seconds.
const loadTubes = () => new Promise((resolve, reject) => {
  let backup;
  const useBackup = () => { backup ||= import(`https://unpkg.com/${TUBES_PATH}`).then(resolve, reject); };
  const timer = setTimeout(useBackup, 5000);
  import(`https://cdn.jsdelivr.net/npm/${TUBES_PATH}`).then(m => { clearTimeout(timer); resolve(m); }, () => { clearTimeout(timer); useBackup(); });
});
// Multicolor is the default. Single colors alternate light and dark shades of one hue, so separate rays stay visible.
const NEON = {
  multi: { power: 300, tubes: ['#ff008a', '#fe8a2e', '#ffe14d', '#53f07a', '#22c8ff', '#8b5cff'], lights: ['#ff3da5', '#ffb02e', '#3dffa0', '#4d8dff'] },
  red: { power: 130, tubes: ['#ff1a2e', '#5c0008', '#ff4a42', '#7a000c', '#ff0a24', '#4a0006', '#ff3038'], lights: ['#ff3a3a', '#ff1a2a', '#ff5a4a', '#ff1a1a'] },
  yellow: { power: 95, tubes: ['#ffd21a', '#5e4200', '#ffe95a', '#7a5600', '#ffc800', '#4a3400', '#ffdf3a'], lights: ['#ffe03a', '#ffcf1a', '#ffe85a', '#ffc400'] },
  green: { power: 95, tubes: ['#1aff55', '#00501a', '#6aff8a', '#006a22', '#0aff3c', '#003f14', '#3aff70'], lights: ['#3aff6a', '#1aff4a', '#5aff8a', '#1aff3c'] },
  blue: { power: 260, tubes: ['#1f7dff', '#001f66', '#4aa8ff', '#002a8a', '#0a5cff', '#001a55', '#2a8fff'], lights: ['#2a8aff', '#1a6bff', '#3aa0ff', '#1a55ff'] },
  purple: { power: 240, tubes: ['#9a3aff', '#2c0066', '#b86aff', '#3a008a', '#8a1fff', '#240055', '#a54dff'], lights: ['#9a3aff', '#8a2aff', '#b05aff', '#7a1aff'] },
  brown: { power: 85, tubes: ['#8a5636', '#24130a', '#b07a52', '#35190c', '#74421f', '#1c0d06', '#9c6642'], lights: ['#ffd9b8', '#ffc79c', '#ffe0c8', '#f5b88c'] }
};
const store = {
  get() { try { return sessionStorage.getItem('neon'); } catch { return null; } },
  set(v) { try { sessionStorage.setItem('neon', v); } catch { /* storage blocked */ } }
};
// A choice follows the visitor between pages, but the opening always starts multicolor.
let neonName = $('.opening') && !location.hash ? 'multi' : store.get();
if (!Object.hasOwn(NEON, neonName)) neonName = 'multi';
let neon = NEON[neonName];
let tubesApp = null;

// Watches the real frame rate and lowers the neon's resolution a step at a time on slower devices.
function keepSmooth(three) {
  const steps = [1, .75, .55].filter(r => r < three.maxPixelRatio);
  let frames = 0, since = 0, slow = 0;
  const tick = now => {
    if (!steps.length) return;
    if (document.hidden || !since || now - since > 4000) { since = now; frames = 0; } // first frame, or back from another tab
    frames++;
    if (now - since >= 1500) {
      slow = frames / (now - since) * 1000 < 42 ? slow + 1 : 0;
      since = now; frames = 0;
      if (slow === 2) { // slow for three seconds, not just a hiccup
        three.minPixelRatio = three.maxPixelRatio = steps.shift();
        three.resize();
        slow = 0;
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

async function startTubes() {
  const canvas = $('#tubes');
  // Reduced motion, or a failed load, leaves the CSS gradient in place.
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    const { default: TubesCursor } = await loadTubes();
    tubesApp = TubesCursor(canvas, {
      sleepRadiusX: Math.min(300, innerWidth * .36), // keeps the idle motion on screen on phones
      sleepRadiusY: Math.min(170, innerWidth * .36),
      sleepTimeScale2: 1, // idle motion is a smooth orbit, not a figure eight
      tubes: { count: innerWidth < 768 ? 12 : 16, colors: neon.tubes, lights: { intensity: neon.power, colors: neon.lights } }
    });
    // The library always renders at 2x; cap it so weaker GPUs stay smooth.
    tubesApp.three.minPixelRatio = 1;
    tubesApp.three.maxPixelRatio = innerWidth < 768 ? 1.25 : 1.5;
    tubesApp.three.resize();
    if (opening && tubesApp.bloomPass?.strength) tubesApp.bloomPass.strength.value = 1.1; // softer glow behind the name
    canvas.parentElement.classList.add('live');
    keepSmooth(tubesApp.three);
  } catch (err) {
    console.warn('3D background unavailable, using the gradient instead.', err);
  }
}

function setNeon(name, e) {
  neonName = name;
  neon = NEON[name];
  store.set(name);
  document.documentElement.dataset.neon = name; // the CSS recolors buttons to match
  $$('.neon-name').forEach(el => { el.textContent = name === 'multi' ? 'Multicolor' : name[0].toUpperCase() + name.slice(1); });
  if (!tubesApp) return; // still loading: it starts with this color
  tubesApp.tubes.setColors(neon.tubes);
  tubesApp.tubes.setLightsColors(neon.lights);
  tubesApp.tubes.setLightsIntensity(neon.power);
  if (e?.clientX) { // a ring of the new color spreads from the click
    const ring = document.createElement('i');
    ring.className = 'ring';
    ring.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${neon.tubes[0]}`;
    ring.addEventListener('animationend', () => ring.remove());
    document.body.append(ring);
  }
}
setNeon(neonName);

document.addEventListener('click', e => {
  const button = e.target.closest('[data-next-neon]');
  if (!button && e.target.closest('a, button, input, select, textarea, label, dialog, .panel, .opening')) return;
  if (!button && String(getSelection())) return;
  const names = Object.keys(NEON); // the button, or a tap on empty space, steps to the next color
  setNeon(names[(names.indexOf(neonName) + 1) % names.length], e);
});

/* ---------- Buttons: a light follows the cursor, and a ripple spreads from each press ---------- */
const BUTTONS = '.btn, .chip, .move, .icon-btn, .neon-btn';
const inside = (button, e) => {
  const box = button.getBoundingClientRect();
  return [e.clientX - box.left, e.clientY - box.top];
};
document.addEventListener('pointermove', e => {
  const button = e.target.closest?.(BUTTONS);
  if (!button) return;
  const [x, y] = inside(button, e);
  button.style.setProperty('--mx', `${x}px`);
  button.style.setProperty('--my', `${y}px`);
}, { passive: true });
document.addEventListener('pointerdown', e => {
  const button = e.target.closest?.(BUTTONS);
  if (!button) return;
  const [x, y] = inside(button, e);
  const ripple = document.createElement('i');
  ripple.className = 'ripple';
  ripple.style.cssText = `left:${x}px;top:${y}px`;
  button.append(ripple);
  setTimeout(() => ripple.remove(), 700);
});

/* ---------- Menu and search ---------- */
$$('[data-open]').forEach(b => b.addEventListener('click', () => $('#' + b.dataset.open).showModal()));
$$('dialog').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('[data-close], a')) d.close();
}));

const PAGES = [
  ['Projects', 'All projects', 'work.html', 'projects portfolio'],
  ['About', 'Who I am', 'index.html#about', 'bio physics chennai'],
  ['Education and courses', 'Degrees and training', 'index.html#education', 'msc bsc physics university college qspiders global info edge course'],
  ['Skills', 'Technologies and tools', 'index.html#skills', 'python sql mysql flask django node html css javascript numpy pandas matplotlib seaborn vs code pycharm workbench'],
  ['Contact', 'Email, phone, WhatsApp', 'contact.html', 'hire message location chennai instagram']
];
const searchInput = $('#search-input');
function renderSearch() {
  const q = searchInput.value.trim().toLowerCase();
  const items = [
    ...PAGES,
    ...PROJECTS.map(p => [p.title, p.type, `project.html?p=${p.slug}`, p.tech.join(' ') + ' ' + p.summary])
  ].filter(i => !q || i.join(' ').toLowerCase().includes(q));
  $('#search-results').innerHTML = items.map(([t, d, href]) =>
    `<a class="result" href="${href}"><strong>${esc(t)}</strong><span class="quiet text-sm text-right">${esc(d)}</span></a>`
  ).join('') || `<p class="muted p-3">Nothing matches “${esc(searchInput.value)}”. Try a skill, such as Python.</p>`;
}
searchInput.addEventListener('input', renderSearch);
renderSearch();

// Each project has its own color, used on its card and its page.
const ACCENTS = {
  reva: '#ff3d6e', brown: '#ff9a2e', biren: '#e0a96d', arooran: '#ff6b3d', upgrade: '#ffb52e', aaral: '#8dff3d',
  cake: '#ff4fa3', cart: '#4db5ff', notes: '#a78bff', validation: '#53f07a', rps: '#22d8ff', theme: '#ffe14d'
};

/* ---------- Work page ---------- */
const grid = $('#project-grid');
if (grid) {
  const PAGE_SIZE = 6;
  let filter = 'all', sort = 'featured', limit = PAGE_SIZE;
  const draw = () => {
    const list = PROJECTS.filter(p => filter === 'all' || p.category === filter);
    if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'tech') list.sort((a, b) => b.tech.length - a.tech.length);
    grid.innerHTML = list.slice(0, limit).map((p, i) => `
      <a class="card panel reveal" style="--i:${i};--accent:${ACCENTS[p.slug]}" href="project.html?p=${p.slug}">
        <div class="art">${ART[p.slug]}<span class="art-label"><span>View Case Study</span></span></div>
        <div class="p-6 md:p-8 flex flex-col gap-3 grow">
          <p class="quiet text-sm">${esc(p.type)}</p>
          <h2 class="text-2xl">${esc(p.title)}</h2>
          <p class="muted">${esc(p.summary)}</p>
          <p class="flex flex-wrap gap-2 mt-auto pt-3">${(p.tech.length ? p.tech : ['Business website']).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</p>
        </div>
      </a>`).join('');
    $('#load-more').hidden = list.length <= limit;
    $('#project-count').textContent = `Showing ${Math.min(limit, list.length)} of ${list.length} projects`;
  };
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    filter = b.dataset.filter;
    limit = PAGE_SIZE;
    $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
    draw();
  }));
  $('#sort').addEventListener('change', e => { sort = e.target.value; draw(); });
  $('#load-more').addEventListener('click', () => {
    const next = limit;
    limit = Infinity;
    draw();
    grid.children[next]?.focus();
  });
  // The clicked thumbnail morphs into the project page's hero image.
  grid.addEventListener('click', e => {
    const art = $('.art', e.target.closest('.card') || document.createElement('i'));
    if (art) art.style.viewTransitionName = 'project-art';
  });
  addEventListener('pageshow', () => $$('.art', grid).forEach(a => { a.style.viewTransitionName = ''; }));
  draw();
}

/* ---------- Project page ---------- */
const TECH_ICONS = {
  'Python': 'simple-icons:python', 'Python 3': 'simple-icons:python', 'Flask': 'simple-icons:flask', 'MySQL': 'lucide:database',
  'HTML5': 'simple-icons:html5', 'CSS3': 'simple-icons:css3', 'JavaScript': 'simple-icons:javascript', 'CSS Variables': 'simple-icons:css3',
  'OOP': 'lucide:boxes', 'Data Structures': 'lucide:layers', 'Regex': 'lucide:regex', 'Web Storage': 'lucide:hard-drive',
  'LocalStorage': 'lucide:hard-drive', 'Random Module': 'lucide:dices', 'Game Logic': 'lucide:git-branch', 'State Loops': 'lucide:repeat'
};
const projectRoot = $('#project');
if (projectRoot) {
  const slug = new URLSearchParams(location.search).get('p') || PROJECTS[0].slug;
  const index = PROJECTS.findIndex(p => p.slug === slug);
  if (index < 0) {
    projectRoot.innerHTML = `<div class="max-w-3xl mx-auto px-5 py-32 grid gap-6 justify-items-start"><h1 class="text-5xl">Project not found</h1><p class="muted">That link doesn’t match any project.</p><a class="btn btn-main" href="work.html">See all projects</a></div>`;
  } else {
    const p = PROJECTS[index], next = PROJECTS[(index + 1) % PROJECTS.length];
    document.title = `${p.title} | Banupriya Krishnan`;
    const wrap = 'max-w-6xl mx-auto px-5 md:px-12';
    projectRoot.style.setProperty('--accent', ACCENTS[p.slug]);
    const lead = p.video ? `
      <section class="${wrap} pt-14 md:pt-20 pb-12 md:pb-16">
        <p class="reveal muted text-lg mb-4">${esc(p.type)}</p>
        <h1 class="project-title reveal" style="--i:1">${esc(p.title)}</h1>
        <p class="reveal text-lg md:text-2xl leading-relaxed max-w-3xl mt-7" style="--i:2">${esc(p.summary)}</p>
      </section>
      <div class="solid">
        <section class="${wrap} pb-16 md:pb-24">
          <video class="showcase" src="assets/projects/${p.slug}.mp4" poster="assets/projects/${p.slug}.jpg" aria-label="Walkthrough of the ${esc(p.title)} website" controls muted loop playsinline preload="none"></video>
        </section>` : `
      <section class="project-hero">
        <div class="art">${ART[p.slug]}</div>
        <div class="hero-text ${wrap} w-full pb-14">
          <p class="reveal text-lg font-semibold mb-4">${esc(p.type)}</p>
          <h1 class="project-title reveal" style="--i:1">${esc(p.title)}</h1>
        </div>
      </section>
      <div class="solid">
        <section class="${wrap} py-16 md:py-24 grid md:grid-cols-[2fr_1fr] gap-10 md:gap-16">
          <div><h2 class="text-3xl md:text-4xl mb-6">Overview</h2><p class="muted text-lg md:text-xl leading-relaxed">${esc(p.overview || p.summary)}</p></div>
          <dl class="panel p-6 grid gap-5 content-start">
            <div><dt class="quiet text-sm">Developer</dt><dd class="font-semibold">Banupriya Krishnan</dd></div>
            <div><dt class="quiet text-sm">Area</dt><dd class="font-semibold">${{ web: 'Web Technology', python: 'Python Core' }[p.category]}</dd></div>
            <div><dt class="quiet text-sm">Type</dt><dd class="font-semibold">${esc(p.type)}</dd></div>
          </dl>
        </section>
        `;
    projectRoot.innerHTML = `${lead}${p.video ? '' : `
        <section class="${wrap} pb-16 md:pb-24 grid gap-16 md:gap-24">
          <div class="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div><h2 class="text-3xl md:text-4xl mb-5">Step 01: Architecture</h2><p class="muted text-lg">${esc(p.architecture)}</p></div>
            <ol class="flow panel">${p.flow.map(([a, b]) => `<li><strong>${esc(a)}</strong><br><span class="muted text-sm">${esc(b)}</span></li>`).join('')}</ol>
          </div>
          <div class="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div class="art panel md:order-first order-last">${ART[p.slug]}</div>
            <div><h2 class="text-3xl md:text-4xl mb-5">Step 02: Build</h2><ul class="checks">${p.features.map(f => `<li>${icon('lucide:check')}<span>${esc(f)}</span></li>`).join('')}</ul></div>
          </div>
        </section>
        ${p.demo ? `<section class="${wrap} pb-16 md:pb-24"><h2 class="text-3xl md:text-4xl mb-6">Try it live</h2><div id="demo" class="panel p-5 md:p-10"></div></section>` : ''}
        <section class="${wrap} pb-16 md:pb-24"><h2 class="text-3xl md:text-4xl mb-8">In numbers</h2>
          <dl class="stats grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">${p.facts.map(([n, l]) => `<div class="flex flex-col-reverse justify-end gap-2"><dt class="muted">${esc(l)}</dt><dd class="stat">${esc(n)}</dd></div>`).join('')}</dl>
        </section>
        <section class="${wrap} pb-16 md:pb-24"><h2 class="text-3xl md:text-4xl mb-8">Technology</h2>
          <ul class="flex flex-wrap gap-4">${p.tech.map(t => `<li class="panel px-5 py-4 flex items-center gap-3 font-semibold"><span class="text-2xl flex">${icon(TECH_ICONS[t] || 'lucide:code')}</span>${esc(t)}</li>`).join('')}</ul>
        </section>`}
        <a class="next-project" style="--accent:${ACCENTS[next.slug]}" href="project.html?p=${next.slug}">
          <span class="${wrap} py-14 md:py-20 flex items-center justify-between gap-6">
            <span><span class="quiet block mb-2">Next Project</span><span class="display text-3xl md:text-6xl">${esc(next.title)}</span></span>
            <span class="text-4xl md:text-6xl flex">${icon('lucide:arrow-right')}</span>
          </span>
        </a>
      </div>`;
    if (p.demo) DEMOS()[p.demo]($('#demo'));
  }
}

/* ---------- Live demos ---------- */
function DEMOS() {
  return {
    rps(root) {
      root.innerHTML = `
        <div class="grid justify-items-center gap-6 text-center">
          <p class="flex items-center gap-8"><span>You<br><b class="stat" id="you">0</b></span><span class="quiet">vs</span><span>Computer<br><b class="stat" id="bot">0</b></span></p>
          <div class="flex gap-4">${[['rock', '✊'], ['paper', '✋'], ['scissors', '✌️']].map(([m, e]) => `<button class="move" data-move="${m}" aria-label="${m}">${e}</button>`).join('')}</div>
          <p id="outcome" class="text-lg font-semibold" aria-live="polite">Pick your move to start.</p>
          <button class="btn btn-ghost" id="reset">${icon('lucide:rotate-ccw')}Reset score</button>
        </div>`;
      const beats = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
      const score = { you: 0, bot: 0 };
      const show = text => { $('#you').textContent = score.you; $('#bot').textContent = score.bot; $('#outcome').textContent = text; };
      $$('.move', root).forEach(b => b.addEventListener('click', () => {
        const me = b.dataset.move, bot = Object.keys(beats)[Math.floor(Math.random() * 3)];
        const result = me === bot ? 'It’s a tie.' : beats[me] === bot ? (score.you++, 'You win this round!') : (score.bot++, 'The computer wins this round.');
        show(`You played ${me}, computer played ${bot}. ${result}`);
      }));
      $('#reset').addEventListener('click', () => { score.you = score.bot = 0; show('Pick your move to start.'); });
    },
    validation(root) {
      const fields = [
        ['name', 'Full name', 'text', 'At least 3 characters', v => v.trim().length >= 3],
        ['email', 'Email address', 'email', 'Use the format name@example.com', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
        ['phone', 'Mobile number', 'tel', '10 digits', v => v.replace(/\D/g, '').length === 10],
        ['pass', 'Password', 'password', '8 or more characters, with an uppercase letter and a digit', v => v.length >= 8 && /\d/.test(v) && /[A-Z]/.test(v)]
      ];
      root.innerHTML = `<p class="muted mb-6">Type in each field to see the checks run. Nothing is sent or saved.</p>
        <div class="grid md:grid-cols-2 gap-6">${fields.map(([id, label, type, hint]) => `
        <div class="field"><label for="d-${id}">${label}</label><input class="input" id="d-${id}" type="${type}" autocomplete="off" aria-describedby="h-${id}"><p class="hint" id="h-${id}">${hint}</p></div>`).join('')}</div>`;
      fields.forEach(([id, , , hint, test]) => $(`#d-${id}`).addEventListener('input', e => {
        const h = $(`#h-${id}`), v = e.target.value, ok = test(v);
        h.textContent = v && ok ? '✓ Looks good' : hint;
        h.className = 'hint' + (v ? (ok ? ' ok' : ' bad') : '');
        e.target.setAttribute('aria-invalid', Boolean(v) && !ok);
      }));
    },
    notes(root) {
      const KEY = 'banupriya-demo-notes';
      let notes = ['Revise Flask REST APIs and SQL indexing', 'Explore Pandas data cleaning workflows'];
      try { notes = JSON.parse(localStorage.getItem(KEY)) || notes; } catch { /* storage blocked */ }
      root.innerHTML = `<form class="flex flex-col sm:flex-row gap-3 sm:items-end mb-6"><div class="field grow"><label for="note">New note</label><input class="input" id="note" autocomplete="off" required maxlength="200"></div><button class="btn btn-main">${icon('lucide:plus')}Add note</button></form>
        <div class="field mb-6"><label for="find">Search notes</label><input class="input" id="find" type="search"></div>
        <ul id="notes" class="grid md:grid-cols-2 gap-3"></ul>`;
      const draw = () => {
        const q = $('#find').value.toLowerCase();
        $('#notes').innerHTML = notes.map((n, i) => n.toLowerCase().includes(q) ? `<li class="note"><span>${esc(n)}</span><button class="icon-btn" data-del="${i}" aria-label="Delete note: ${esc(n)}">${icon('lucide:trash')}</button></li>` : '').join('')
          || `<li class="muted">${q ? 'No notes match your search.' : 'No notes yet. Add one above.'}</li>`;
      };
      const save = () => { try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch { /* storage blocked */ } draw(); };
      $('form', root).addEventListener('submit', e => {
        e.preventDefault();
        const v = $('#note').value.trim();
        if (!v) return;
        notes.unshift(v); $('#note').value = ''; $('#find').value = ''; save();
      });
      $('#find').addEventListener('input', draw);
      $('#notes').addEventListener('click', e => {
        const b = e.target.closest('[data-del]');
        if (b) { notes.splice(+b.dataset.del, 1); save(); }
      });
      draw();
    }
  };
}

/* ---------- Contact form: opens WhatsApp or the visitor's email app ---------- */
// Shown whenever a visitor writes by email or WhatsApp, from the form or from any link.
function sayThanks(app, name = '') {
  $('#thanks-title').textContent = name ? `Thank you, ${name}!` : 'Thank you!';
  $('#thanks-next').textContent = app === 'whatsapp' ? 'Your message is ready in WhatsApp. Press send there so it reaches me.' : 'Your message is ready in your email app. Press send there so it reaches me.';
  $$('dialog[open]').forEach(d => d.close());
  $('#thanks').showModal();
}
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="mailto:"], a[href^="https://wa.me/"]');
  if (link) sayThanks(link.protocol === 'mailto:' ? 'email' : 'whatsapp');
});

const contactForm = $('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(contactForm));
    const body = `Hi Banupriya, I'm writing about: ${f.type}\n\n${f.message}\n\nName: ${f.name}\nEmail: ${f.email}${f.phone ? `\nPhone: ${f.phone}` : ''}`;
    if (e.submitter?.value === 'email') {
      $('#form-status').textContent = `Opening your email app. If nothing happens, write to ${EMAIL}.`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${f.type}: ${f.name}`)}&body=${encodeURIComponent(body)}`;
    } else {
      $('#form-status').textContent = 'WhatsApp is opening in a new tab. Press send there so your message reaches me.';
      window.open(`https://wa.me/918056862946?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
    }
    sayThanks(e.submitter?.value === 'email' ? 'email' : 'whatsapp', f.name.trim().split(/\s+/)[0]);
  });
}
$('#save-contact')?.addEventListener('click', () => {
  const card = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Krishnan;Banupriya;;;', 'FN:Banupriya Krishnan', 'TITLE:Full-Stack Developer', 'TEL;TYPE=CELL:+918056862946', `EMAIL:${EMAIL}`, 'END:VCARD', ''].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([card], { type: 'text/vcard' }));
  a.download = 'Banupriya-Krishnan.vcf';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$('#copy-email')?.addEventListener('click', async e => {
  const label = $('span', e.currentTarget);
  try { await navigator.clipboard.writeText(EMAIL); label.textContent = 'Copied'; } catch { label.textContent = EMAIL; }
  setTimeout(() => { label.textContent = 'Copy email'; }, 2500);
});

/* ---------- Opening: name and role over playable neon. A tap opens the home page. ---------- */
const opening = $('.opening');
if (opening) {
  const inner = $('.hero-inner');
  const enter = () => {
    if (opening.classList.contains('gone')) return;
    opening.classList.add('gone');
    inner.inert = false;
  };
  if (location.hash) { // links such as index.html#home skip the opening
    opening.classList.add('skip');
    enter();
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
    root.style.scrollBehavior = '';
  } else {
    inner.inert = true;
    opening.addEventListener('click', e => {
      if (e.target.closest('[data-next-neon]')) return;
      enter();
      history.replaceState(null, '', '#home'); // so Back and refresh return here, not to the opening
      $('#main').focus({ preventScroll: true });
    });
    addEventListener('hashchange', enter);
  }
}

/* ---------- Projects button: the list stays hidden until it is clicked ---------- */
const projectList = $('#project-list');
$$('[data-projects]').forEach(b => b.addEventListener('click', () => {
  const show = b.dataset.projects === 'show' || projectList.hidden;
  projectList.hidden = !show;
  $$('[data-projects]').forEach(x => x.setAttribute('aria-expanded', show));
  $('[data-projects=toggle]').textContent = show ? 'Hide Projects' : 'Show Projects';
  if (show) $('#projects').scrollIntoView();
}));

startTubes();
