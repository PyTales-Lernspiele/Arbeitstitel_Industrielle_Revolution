import { days, scenes, images, endings, endingFor } from './story.js';
import { routeScenes } from './routes.js';
import { mountActivity } from './activities.js';
import { mountRoom } from './room.js';
import { sources } from './sources.js';
import { icon } from './icons.js';

const chapters = { ...scenes, ...routeScenes };
const key = 'pytales:fabrikuhr:lohnwoche:1';
const game = document.querySelector('#game');
const panel = document.querySelector('#panel');
const panelBody = document.querySelector('#panelBody');
const materials = [
  {
    id: 'plan',
    label: 'Schichtplan',
    caption: 'Zeiten & Aussagen',
    icon: 'clock',
  },
  {
    id: 'coins',
    label: 'Lohnrechnung',
    caption: 'Schilling & Pence',
    icon: 'coins',
  },
  {
    id: 'room',
    label: 'Fabrikraum',
    caption: 'Orte & Sichtlinien',
    icon: 'mill',
  },
];

function fresh(name = 'Ellen') {
  return {
    scene: 'cover',
    name,
    route: null,
    flags: {},
    drafts: {},
    notes: [],
    completed: {},
  };
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(key));
    if (
      s &&
      typeof s.name === 'string' &&
      (chapters[s.scene] || ['cover', 'ende'].includes(s.scene)) &&
      Array.isArray(s.notes) &&
      s.flags &&
      s.drafts &&
      s.completed
    )
      return s;
  } catch {
    /* The game can also run without local storage. */
  }
  return fresh();
}
let state = load();
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* In-memory play remains available. */
  }
}
function el(tag, cls = '', value) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
}
function btn(label, cls, act) {
  const b = el('button', cls, label);
  b.type = 'button';
  b.addEventListener('click', act);
  return b;
}
function photo(id) {
  const img = el('img');
  img.src = 'bilder/szene-' + id + '.webp';
  img.alt = images[id];
  img.width = 627;
  img.height = 627;
  return img;
}
function openPanel(title, ...nodes) {
  document.querySelector('#panelTitle').textContent = title;
  panelBody.replaceChildren(...nodes);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
function addNote(text) {
  if (text) state.notes.push({ day: chapters[state.scene]?.day ?? 0, text });
}
function change(to) {
  state.scene = to;
  const message = chapters[to]?.message?.(state);
  if (message) addNote(message);
  save();
  render(true);
}
function showSources() {
  const intro = el(
    'p',
    'dialog-intro',
    'Die Geschwister, ihre Fabrik und die Lohnzettel sind erfunden. Die Arbeitswoche, Preise und der Satz von zwei Pence dienen der Rechnung. Die Bilder sind heutige Illustrationen. Diese Quellen zeigen, was sich historisch belegen lässt.',
  );
  const entries = sources.map((s) => {
    const a = el('article', 'source-entry');
    a.append(
      el('small', 'eyebrow', s.kind),
      el('h3', '', s.title),
      el('p', '', s.claim),
      el('p', 'source-scope', s.scope),
    );
    const link = el('a', 'source-link', s.linkLabel || 'Fundstelle lesen');
    link.href = s.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    a.append(link);
    if (s.edition) a.append(el('p', 'source-edition', s.edition));
    return a;
  });
  openPanel('Quellen und Spielwelt', intro, ...entries);
}
function showJournal() {
  const notebook = el('div', 'journal');
  notebook.append(
    el('p', 'eyebrow', 'Privates Heft · Manchester 1835'),
    el('h3', '', state.name + 's Notizbuch'),
  );
  if (!state.notes.length)
    notebook.append(
      el(
        'p',
        '',
        'Hier bewahre ich auf, was ich selbst nachgerechnet, gesehen und von anderen erfahren habe.',
      ),
    );
  state.notes.forEach((n) => {
    const entry = el('article', 'journal-entry');
    entry.append(
      el('small', 'eyebrow', days[n.day] + ' · ' + (14 + n.day) + '. November'),
      el('p', '', n.text),
    );
    notebook.append(entry);
  });
  notebook.append(
    el('h3', 'journal-tools-title', 'Meine Arbeitsmittel'),
    materialCards(false),
  );
  openPanel('Notizbuch', notebook);
}
function showMaterial(id) {
  if (id === 'room') {
    const host = el('div');
    openPanel('Im Spinnsaal', host);
    mountRoom(host, { state, save, explore: true });
    return;
  }
  const done = state.completed[id];
  const body = el('div', 'material-info');
  if (id === 'coins') {
    body.append(
      el('p', 'eyebrow', 'Währung der Spielrechnung'),
      el('h3', '', 'Schilling und Pence'),
    );
    const table = el('dl', 'currency');
    for (const [a, b] of [
      ['1 Pfund (£)', '20 Schilling'],
      ['1 Schilling (s)', '12 Pence'],
      ['1 Penny (d)', '2 Halfpennies'],
    ]) {
      table.append(el('dt', '', a), el('dd', '', b));
    }
    body.append(
      table,
      el(
        'p',
        '',
        'Der Betrag 9 s 10 d bedeutet neun Schilling und zehn Pence. Ich rechne die Schilling in Pence um, bevor ich die Beträge addiere.',
      ),
    );
  } else {
    body.append(
      el('p', 'eyebrow', 'Donnerstag · 12. November'),
      el('h3', '', 'Zwischen zehn und elf Uhr'),
    );
    const observations =
      state.route === 'werk'
        ? [
            'George schickt Sam ins Magazin.',
            'Die Kanne ist zurück. Tom sieht Sam hinausgehen.',
            'Rückweg unbekannt.',
          ]
        : [
            'Arbeitsplatz unbekannt.',
            'Ada sieht Sam zum Waschhof gehen. Nell nimmt den Umhang entgegen.',
            'Ada sieht Sam durchs Tor zurückkehren.',
          ];
    ['10.00', '10.30', '11.00'].forEach((time, i) => {
      const r = el('div', 'time-entry');
      r.append(
        el('b', '', time + ' Uhr'),
        el('span'),
        el('i', '', done ? observations[i] : '…'),
      );
      body.append(r);
    });
    if (!done)
      body.append(
        el(
          'p',
          '',
          'Nach den Gesprächen ordne ich im Schichtplan Wege und Aussagen. Eine Lücke darf offenbleiben.',
        ),
      );
  }
  if (done) body.append(el('p', 'evidence-note', done));
  openPanel(id === 'coins' ? 'Lohnrechnung' : 'Schichtplan', body);
}
function materialCards(full) {
  const div = el('div', 'materials' + (full ? ' large' : ''));
  for (const m of materials) {
    const b = btn('', 'material-card', () => showMaterial(m.id));
    const graphic = el('span', 'material-symbol');
    graphic.append(icon(m.icon));
    const words = el('span', 'material-words');
    words.append(el('strong', '', m.label), el('small', '', m.caption));
    b.append(graphic, words, icon('arrow'));
    div.append(b);
  }
  return div;
}
function locationLine(value) {
  const p = el('p', 'location');
  p.append(icon('pin'), document.createTextNode(value));
  return p;
}
function wageSlip() {
  const wrap = el('div', 'slip-wrap');
  const slip = el('div', 'wage-slip');
  slip.setAttribute('aria-hidden', 'true');
  const line = el('div', 'slip-head');
  line.append(el('b', '', 'LOHNZETTEL'), el('span', '', '12. XI. 1835'));
  const detail = el('div', 'slip-details');
  detail.append(el('span', '', '10 bis 11 Uhr'), el('em', '', '− 2 d'));
  slip.append(line, detail);
  wrap.append(slip);
  return wrap;
}
function cover() {
  const hero = el('section', 'cover');
  const words = el('div', 'cover-words');
  words.append(locationLine('Manchester · November 1835'));
  const title = el('h1', 'cover-title');
  title.append(el('span', '', 'Unter der'), el('em', '', 'Fabrikuhr'));
  words.append(title);
  words.append(
    el('p', 'cover-sub', 'In Sams Lohntüte fehlt eine Stunde.'),
    el(
      'p',
      'cover-copy',
      'Ich habe meinem Bruder versprochen nachzurechnen. Doch zuerst muss ich mit dem Geld, das uns bleibt, einkaufen gehen.',
    ),
  );
  const form = el('form', 'start-form');
  const label = el('label', 'name-label', 'Mein Name');
  label.htmlFor = 'player-name';
  const field = el('div', 'name-field');
  const input = el('input');
  input.id = 'player-name';
  input.name = 'name';
  input.maxLength = 32;
  input.value = state.name;
  input.autocomplete = 'off';
  field.append(input, icon('quill'));
  const play = el('button', 'primary', 'Geschichte beginnen');
  play.type = 'submit';
  play.append(icon('arrow'));
  form.append(label, field, play);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    state.name = input.value.trim() || 'Ellen';
    change('shop');
  });
  words.append(form);
  const plate = el('figure', 'cover-art');
  const img = photo(10);
  img.fetchPriority = 'high';
  plate.append(img, wageSlip());
  const caption = el('figcaption', 'plate-label');
  caption.append(el('i'), document.createTextNode('Am Küchentisch · Zahltag'));
  plate.append(caption);
  hero.append(words, plate);
  const shelf = el('section', 'tool-shelf');
  const h = el('h2', 'section-rule', 'Meine Arbeitsmittel');
  h.append(el('span'));
  shelf.append(h, materialCards(true));
  game.append(hero, shelf);
}
function week(day) {
  const bar = el('div', 'week');
  const name = el('div', 'week-label');
  name.append(icon('book'), el('span', '', 'Meine Lohnwoche'));
  const list = el('ol', 'week-days');
  list.setAttribute('aria-label', 'Verlauf der Lohnwoche');
  days.forEach((v, i) => {
    const li = el(
      'li',
      i === day ? 'current' : i < day ? 'past' : '',
      v.slice(0, 2),
    );
    li.setAttribute('aria-label', v + ', ' + (14 + i) + '. November');
    if (i === day) li.setAttribute('aria-current', 'step');
    list.append(li);
  });
  bar.append(name, list);
  return bar;
}
function choices(scene, host) {
  const div = el('div', 'choices');
  for (const c of scene.choices(state)) {
    const b = btn('', 'choice', () => {
      addNote(c.note);
      if (c.route) state.route = c.route;
      Object.assign(state.flags, c.flags);
      change(c.to);
    });
    b.dataset.to = c.to;
    const words = el('span');
    words.append(el('strong', '', c.label));
    if (c.detail) words.append(el('small', '', c.detail));
    b.append(words, icon('arrow'));
    div.append(b);
  }
  host.append(div);
}
function evidence(text) {
  const wrap = el('aside', 'evidence');
  wrap.append(icon('check'));
  const body = el('div');
  body.append(el('small', 'eyebrow', 'In meinem Notizbuch'), el('p', '', text));
  wrap.append(body);
  return wrap;
}
function renderTask(scene, host) {
  const id = scene.activity;
  function finished(focus) {
    host.replaceChildren(evidence(state.completed[id]));
    choices(scene, host);
    if (focus) {
      host.tabIndex = -1;
      host.focus();
    }
  }
  if (state.completed[id]) {
    finished(false);
    return;
  }
  const ctx = {
    state,
    save,
    complete(note) {
      if (state.completed[id]) return;
      addNote(note);
      state.completed[id] = note;
      save();
      finished(true);
    },
  };
  if (id === 'room') mountRoom(host, ctx);
  else mountActivity(id, host, ctx);
}
function sceneFrame(day, place, title, img, paragraphs) {
  game.append(week(day));
  const grid = el('div', 'scene-layout');
  const left = el('article', 'scene-copy');
  left.append(
    el('p', 'location', days[day] + ' · ' + (day + 14) + '. November 1835'),
    el('h1', 'scene-title', title),
  );
  paragraphs.forEach((p) => left.append(el('p', 'narration', p)));
  const side = el('aside', 'scene-side');
  const fig = el('figure', 'scene-figure');
  const stations = {
    werk1: ['Ruth an der Spinnreihe', '67% 54%'],
    werk2: ['George am Maschinenkopf', '23% 68%'],
    werk3: ['Tom im Torbogen', '98% 24%'],
  };
  const station = stations[state.scene];
  if (station) {
    const crop = el('div', 'station-crop'),
      portrait = el('img');
    portrait.src = 'bilder/spinnsaal.webp';
    portrait.alt = station[0];
    portrait.style.objectPosition = station[1];
    crop.append(portrait);
    fig.append(crop, el('figcaption', '', station[0]));
  } else fig.append(photo(img), el('figcaption', '', place));
  const tools = btn('', 'field-notes', showJournal);
  tools.append(icon('book'), el('span', '', 'Mein Notizbuch'), icon('arrow'));
  side.append(fig, tools);
  grid.append(left, side);
  game.append(grid);
  return left;
}
function playScene() {
  const s = chapters[state.scene];
  const article = sceneFrame(s.day, s.place, s.title, s.image, s.text(state));
  if (s.message) {
    const letter = el('aside', 'sam-letter');
    letter.append(
      el('small', 'eyebrow', 'Sams Nachricht am Morgen'),
      el('p', '', s.message(state)),
    );
    article.querySelector('.narration').before(letter);
  }
  if (!s.activity) {
    choices(s, article);
    return;
  }
  const host = el('div', 'activity-host');
  if (s.activity === 'room') game.append(host);
  else article.append(host);
  renderTask(s, host);
}
function ending() {
  const id = endingFor(state);
  game.dataset.ending = id;
  const e = endings[id];
  const article = sceneFrame(7, 'Auf dem Heimweg', e.title, 12, [
    e.text,
    state.flags.discreet
      ? 'Draußen nimmt Sam das Heft aus meiner Hand. Unter die Geschichte vom Waschhof setzt er selbst seinen Namen. „Die Seite bleibt bei uns“, sagt er.'
      : 'Zu Hause wartet Sam an der Tür. Ich gebe ihm den Zettel, ohne ihn vorzulesen. Er setzt sich mit mir an den Tisch und holt seinen eigenen Stift.',
    state.flags.basket === 'candle'
      ? 'Die Kerze vom letzten Samstag ist nur noch ein Stummel. Wir drücken ihn zum Schreiben in eine Untertasse.'
      : 'Sam bringt den leeren Haferbeutel mit. Zwischen zwei Lagen Papier hält er unsere losen Zettel beisammen.',
  ]);
  const after = el('details', 'afterword');
  after.append(el('summary', '', 'Ausblick · Was die Fabrikgesetze änderten'));
  after.append(
    el(
      'p',
      '',
      'Im November 1835 begrenzte das Gesetz von 1833 die Arbeitszeit eines Sechzehnjährigen wie Sam in einer Baumwollfabrik auf zwölf Stunden täglich und 69 in der Woche. Ob Sam im Magazin gearbeitet hatte und wer ihm dafür einen Penny schuldete, klärte dieses Stundenlimit nicht.',
    ),
  );
  const later = sources.find((s) => s.id === 'outlook');
  if (later) after.append(el('p', '', later.claim));
  after.append(btn('Belege nachlesen', 'text-button', showSources));
  article.append(
    after,
    btn('Unsere Aufzeichnungen lesen', 'choice', showJournal),
    btn('Noch einmal spielen', 'primary replay', () => {
      state = fresh(state.name);
      save();
      render(true);
    }),
  );
}
function render(focus = false) {
  game.dataset.scene = state.scene;
  delete game.dataset.ending;
  game.replaceChildren();
  if (state.scene === 'cover') cover();
  else if (state.scene === 'ende') ending();
  else playScene();
  document.title =
    (state.scene === 'cover'
      ? 'Unter der Fabrikuhr'
      : game.querySelector('h1').textContent + ' · Unter der Fabrikuhr') +
    ' · PyTales';
  if (focus) {
    const h = game.querySelector('h1');
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
for (const spot of document.querySelectorAll('[data-icon]'))
  spot.append(icon(spot.dataset.icon));
document.querySelector('#journal').addEventListener('click', showJournal);
document.querySelector('#sources').addEventListener('click', showSources);
panel.querySelector('.close').addEventListener('click', () => panel.close());
panel.addEventListener('click', (e) => {
  if (e.target === panel) panel.close();
});
render();
