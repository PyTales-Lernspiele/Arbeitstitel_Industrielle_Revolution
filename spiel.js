import { days, scenes, images, endings, endingFor } from './story.js';
import { routeScenes } from './routes.js';
import { mountActivity } from './activities.js';
import { mountRoom } from './room.js';
import { mountYard } from './waschhof.js';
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
  img.width = 950;
  img.height = 950;
  return img;
}
function openPanel(title, ...nodes) {
  document.querySelector('#panelTitle').textContent = title;
  panelBody.replaceChildren(...nodes);
  if (!panel.open) panel.showModal();
  else panel.querySelector('.close').focus({ preventScroll: true });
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
  const relevant = [];
  const remaining = [];
  for (const s of sources) {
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
    if (s.scenes.includes(state.scene)) relevant.push(a);
    else remaining.push(a);
  }
  const entries = [intro];
  if (relevant.length) {
    const current = game.querySelector('.scene-title').textContent;
    entries.push(
      el('p', 'source-group', 'Zur Szene „' + current + '“'),
      ...relevant,
      el('p', 'source-group', 'Weitere Quellen'),
    );
  }
  openPanel('Quellen und Spielwelt', ...entries, ...remaining);
}
function showJournal() {
  const notebook = el('div', 'journal');
  notebook.append(
    el('p', 'eyebrow', 'Privates Heft · Manchester 1835'),
    el('h3', '', 'Aufzeichnungen von ' + state.name),
  );
  if (!state.notes.length)
    notebook.append(
      el(
        'p',
        '',
        'Hier bewahre ich auf, was ich selbst nachgerechnet, gesehen und von anderen erfahren habe.',
      ),
    );
  for (const n of state.notes) {
    const entry = el('article', 'journal-entry');
    entry.append(
      el('small', 'eyebrow', days[n.day] + ' · ' + (14 + n.day) + '. November'),
      el('p', '', n.text),
    );
    notebook.append(entry);
  }
  if (state.scene === 'ende') notebook.append(payRecord(state));
  notebook.append(
    el('h3', 'journal-tools-title', 'Meine Arbeitsmittel'),
    materialCards(false),
  );
  if (state.scene !== 'cover') {
    notebook.append(
      btn('Neue Geschichte beginnen …', 'text-button new-game', confirmRestart),
    );
  }
  openPanel('Notizbuch', notebook);
}
function confirmRestart() {
  const warning = el(
    'p',
    'dialog-intro',
    'Wenn du neu beginnst, werden der Name und alle bisherigen Aufzeichnungen auf diesem Gerät gelöscht.',
  );
  const cancel = btn('Zurück zum Notizbuch', 'choice', showJournal);
  const restart = btn(
    'Löschen und neu beginnen',
    'text-button new-game',
    () => {
      panel.close();
      state = fresh();
      save();
      render(true);
    },
  );
  openPanel('Neu beginnen?', warning, cancel, restart);
  cancel.focus();
}
function showMaterial(id, fromJournal) {
  function display(title, body) {
    if (!fromJournal) return openPanel(title, body);
    const back = btn('Zum Notizbuch', 'text-button', showJournal);
    back.prepend(icon('back'));
    openPanel(title, back, body);
  }
  if (id === 'room') {
    const host = el('div');
    display('Im Spinnsaal', host);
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
  display(id === 'coins' ? 'Lohnrechnung' : 'Schichtplan', body);
}
function materialCards(full) {
  const div = el('div', 'materials' + (full ? ' large' : ''));
  for (const m of materials) {
    const b = btn('', 'material-card', () => showMaterial(m.id, !full));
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
  else if (id === 'yard') mountYard(host, ctx);
  else mountActivity(id, host, ctx);
}
function showPicture(img, caption, station) {
  const full = img.cloneNode();
  full.className = 'full-picture';
  if (station) {
    full.alt = 'George am Rad, Ruth vor der Spinnreihe und Tom im Torbogen.';
    full.classList.add('room-detail');
  }
  const viewport = el('div', 'picture-window');
  viewport.append(full);
  const zoom = btn('Details ansehen', 'text-button', () => {
    const enlarged = viewport.classList.toggle('enlarged');
    zoom.textContent = enlarged ? 'Ganzes Bild zeigen' : 'Details ansehen';
    if (enlarged) {
      viewport.tabIndex = 0;
      const [x, y] = station?.focus || [0.5, 0.5];
      viewport.scrollLeft = full.clientWidth * x - viewport.clientWidth / 2;
      viewport.scrollTop = full.clientHeight * y - viewport.clientHeight / 2;
      viewport.focus({ preventScroll: true });
    } else viewport.removeAttribute('tabindex');
  });
  viewport.setAttribute('role', 'region');
  viewport.setAttribute(
    'aria-label',
    'Bildausschnitt mit Pfeiltasten oder durch Wischen verschieben',
  );
  openPanel(caption, zoom, viewport);
}
function scenePicture(id, place) {
  const station = typeof id === 'object' ? id : null;
  const caption = station?.caption || place;
  const fig = el('figure', 'scene-figure');
  const frame = btn('', 'picture-open', () =>
    showPicture(img, caption, station),
  );
  frame.setAttribute('aria-label', 'Bild vergrößern · ' + caption);
  const img = station ? el('img') : photo(id);
  if (station) {
    img.src = 'bilder/spinnsaal.webp';
    img.alt = caption;
    const crop = el('div', 'station-crop');
    crop.append(img);
    frame.append(crop);
  } else {
    frame.setAttribute('aria-description', img.alt);
    frame.append(img);
  }
  frame.append(icon('zoom'));
  fig.append(frame, el('figcaption', '', caption));
  return fig;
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
  const fig = scenePicture(img, place);
  const tools = btn('', 'field-notes', showJournal);
  tools.append(icon('book'), el('span', '', 'Mein Notizbuch'), icon('arrow'));
  side.append(fig, tools);
  grid.append(left, side);
  game.append(grid);
  return left;
}
function witnessQuestion(question) {
  const answer = el('details', 'witness');
  const prompt = el('summary');
  prompt.append(
    el('small', 'eyebrow', 'Nachfragen'),
    el('span', '', question.label),
  );
  answer.append(prompt, el('p', '', question.reply));
  answer.open = state.flags.followedUp === true;
  // Store the clue before the deferred details toggle, even on an immediate reload.
  prompt.addEventListener('click', () => {
    if (answer.open || state.flags.followedUp || !answer.isConnected) return;
    state.flags.followedUp = true;
    addNote(question.note);
    save();
  });
  return answer;
}
function playScene() {
  const s = chapters[state.scene];
  const img = typeof s.image === 'function' ? s.image(state) : s.image;
  const article = sceneFrame(s.day, s.place, s.title, img, s.text(state));
  if (s.question) article.append(witnessQuestion(s.question));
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
function payRecord(run) {
  const id = endingFor(run);
  const card = el('section', 'pay-record');
  const document = run.route === 'werk' ? 'Ölauftrag' : 'Torzeiten';
  const signature = run.route === 'werk' ? 'George' : 'Ada';
  let proof = document + ' ohne Unterschrift';
  if (!run.flags.filed) proof = 'Die Aufzeichnung blieb privat';
  else if (run.flags.signed)
    proof = document + ' mit dem Zeichen von ' + signature;
  const title = el(
    'h3',
    '',
    run.route === 'werk' ? 'Im Betrieb' : 'Im Viertel',
  );
  const total = id === 'nachzahlung' ? '9 s 11 d' : '9 s 10 d';
  const balance = el('p', 'pay-total', total);
  balance.append(
    el(
      'span',
      '',
      id === 'nachzahlung' ? '1 Penny nachgezahlt' : 'Keine Nachzahlung',
    ),
  );
  card.append(
    title,
    el('p', '', proof),
    el(
      'p',
      '',
      run.flags.discreet ? 'Sam sprach selbst am Pult.' : 'Sam blieb zu Hause.',
    ),
    balance,
  );
  return card;
}
function compareRoutes() {
  const sheet = el('section', 'week-result');
  const previous = state.previous;
  sheet.append(
    el(
      'h2',
      'section-rule',
      previous
        ? 'Zwei Wege, dieselbe Stunde'
        : 'Lohn für die Woche bis zum 14. November',
    ),
  );
  const records = el('div', 'week-records');
  const runs = previous ? [previous, state] : [state];
  for (const run of runs) records.append(payRecord(run));
  sheet.append(records);
  if (previous) {
    const clues = el('dl', 'joined-clues');
    for (const [time, result] of [
      [
        '10.00–10.30',
        'Georges Zettel verbindet Sam mit einem Auftrag. Ruth sah einen leeren Platz, während Sam im Magazin wartete.',
      ],
      [
        '10.30–11.00',
        'Toms Blick endet am Tor. Ada sah Sam gehen und zurückkommen. Nell kann erklären, weshalb er am Waschhof war.',
      ],
    ])
      clues.append(el('dt', '', time), el('dd', '', result));
    sheet.append(clues);
  }
  return sheet;
}
function switchRoute() {
  const next = fresh(state.name);
  next.route = state.route === 'werk' ? 'viertel' : 'werk';
  next.previous = { route: state.route, flags: state.flags };
  next.flags.basket = state.flags.basket;
  next.completed = { shop: state.completed.shop, coins: state.completed.coins };
  next.notes = state.notes.filter((note) => note.day <= 1);
  state = next;
  change(state.route + '1');
}
function weighEvidence() {
  const box = el('section', 'evidence-check');
  const label = el('h3', '', 'Was lässt sich über Sam belegen?');
  const feedback = el('p');
  feedback.setAttribute('role', 'status');
  const answers = [
    [
      'Der Factory Act sagt, wie viele Stunden Sam wirklich gearbeitet hat.',
      'Das Gesetz setzt eine Obergrenze. Wie lang Sam tatsächlich am Werk war, müsstest du etwa mit einem Zeitbuch und Aussagen aus seiner Fabrik prüfen.',
    ],
    [
      'Die Lohntüte zeigt, wie viele Stunden der Schreiber bezahlt hat.',
      'Ja. Bei den vereinbarten zwei Pence je Stunde stehen 118 Pence für 59 bezahlte Stunden. Um die fehlende Stunde zu erklären, brauchst du auch die Menschen am Tor und im Betrieb.',
    ],
    [
      'Coulsons Aussage beweist, dass der Schreiber Sam für eine Verspätung bestraft hat.',
      'Coulson sprach über seine Töchter in Leeds. Sein Bericht belegt, dass es solche Abzüge gab. Für die Ursache von Sams Lücke in Manchester brauchst du einen Beleg aus seiner eigenen Fabrik.',
    ],
  ];
  box.append(label);
  for (const [claim, response] of answers) {
    const option = btn(claim, 'choice', () => {
      for (const b of box.querySelectorAll('button'))
        b.setAttribute('aria-pressed', String(b === option));
      feedback.textContent = response;
    });
    option.setAttribute('aria-pressed', 'false');
    box.append(option);
  }
  box.append(feedback);
  return box;
}
function ending() {
  const id = endingFor(state);
  game.dataset.ending = id;
  const e = endings[id];
  const article = sceneFrame(
    7,
    state.flags.discreet ? 'Auf dem Heimweg' : 'Wieder zu Hause',
    e.title,
    state.flags.discreet ? 12 : 9,
    [
      e.text,
      state.flags.discreet
        ? 'Draußen nimmt Sam das Heft aus meiner Hand. Unter die Geschichte vom Waschhof setzt er selbst seinen Namen. „Die Seite bleibt bei uns“, sagt er.'
        : 'Zu Hause wartet Sam an der Tür. Ich gebe ihm den Zettel, ohne ihn vorzulesen. Er setzt sich mit mir an den Tisch und holt seinen eigenen Stift.',
      state.flags.basket === 'candle'
        ? 'Die Kerze vom letzten Samstag ist nur noch ein Stummel. Wir drücken ihn zum Schreiben in eine Untertasse.'
        : 'Sam bringt den leeren Haferbeutel mit. Zwischen zwei Lagen Papier hält er unsere losen Zettel beisammen.',
    ],
  );
  article.append(compareRoutes());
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
  after.append(
    weighEvidence(),
    btn('Belege nachlesen', 'text-button', showSources),
  );
  const otherRoute = btn(
    state.route === 'werk'
      ? 'Den Weg durchs Viertel spielen'
      : 'Den Weg im Betrieb spielen',
    'primary',
    switchRoute,
  );
  otherRoute.append(icon('arrow'));
  article.append(
    after,
    btn('Unsere Aufzeichnungen lesen', 'choice', showJournal),
    el(
      'p',
      'second-route',
      'Am Montag wieder einsteigen und beide Abrechnungen vergleichen. Einkauf und Lohnrechnung bleiben im Heft.',
    ),
    otherRoute,
    btn('Noch einmal spielen', 'text-button replay', () => {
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
