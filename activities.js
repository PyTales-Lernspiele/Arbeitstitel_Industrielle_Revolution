// The three work surfaces share the surrounding scene's save and evidence journal.
function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text !== undefined) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function control(label, onClick, className = 'act-action') {
  const item = node('button', label, className);
  item.type = 'button';
  item.addEventListener('click', onClick);
  return item;
}

function statusLine() {
  const item = node('p', '', 'act-status');
  item.setAttribute('role', 'status');
  return item;
}

function hint(title, body) {
  const box = node('details', undefined, 'act-hint');
  box.append(node('summary', title), node('p', body));
  return box;
}

function paper(parent, title, caption) {
  const sheet = node('section', undefined, 'act-sheet');
  sheet.setAttribute('aria-label', title);
  const titleRow = node('div', undefined, 'act-letterhead');
  titleRow.append(node('h3', title), node('span', caption, 'act-imprint'));
  sheet.append(titleRow);
  parent.append(sheet);
  return sheet;
}

function poundsAndPence(pence) {
  const shillings = Math.floor(pence / 12);
  const remainder = pence % 12;
  if (!shillings) return remainder + ' d';
  if (!remainder) return shillings + ' s';
  return shillings + ' s ' + remainder + ' d';
}

const groceries = [
  {
    key: 'bread',
    title: 'Ein Laib Brot',
    price: 4,
    use: 'Für das Abendessen.',
  },
  {
    key: 'oats',
    title: 'Ein Maß Hafer',
    price: 2,
    use: 'Für den Topf morgen früh.',
  },
  {
    key: 'candle',
    title: 'Eine Talgkerze',
    price: 2,
    use: 'Damit wir nach Einbruch der Dunkelheit zählen können.',
  },
];

function shop(host, ctx) {
  const { state } = ctx;
  const bag = (state.drafts.shop ??= { oats: true, candle: true });
  const sheet = paper(host, 'Auf dem Ladentisch', 'Samstag');
  sheet.append(
    node(
      'p',
      'Auf meinem Einkaufszettel ist der Laib schon abgehakt. Die Händlerin schiebt das Hafermaß herüber. Unter der Kerze bleibt ein Fettstrich auf dem Holz.',
    ),
  );
  const ledger = node('div', undefined, 'act-till');
  const label = node('div');
  label.append(node('small', 'In meiner Hand'), node('strong', '6 Pence'));
  const bill = node('div');
  const billAmount = node('strong');
  bill.append(node('small', 'Auf dem Tisch'), billAmount);
  ledger.append(label, bill);
  sheet.append(ledger);

  const items = node('div', undefined, 'act-groceries');
  const toggles = [];
  const feedback = statusLine();
  for (const good of groceries) {
    const row = node('div', undefined, 'act-grocery');
    const entry = node('div');
    entry.append(node('strong', good.title), node('small', good.use));
    row.append(entry, node('span', good.price + ' d', 'act-price'));
    if (good.key === 'bread') {
      row.append(node('span', 'Bestellt', 'act-fixed'));
    } else {
      const toggle = control(
        '',
        () => {
          bag[good.key] = !bag[good.key];
          updateTill();
          ctx.save();
        },
        'act-toggle',
      );
      toggle.dataset.good = good.key;
      row.append(toggle);
      toggles.push([toggle, good]);
    }
    items.append(row);
  }
  function updateTill() {
    const total = 4 + (bag.oats ? 2 : 0) + (bag.candle ? 2 : 0);
    billAmount.textContent = total + ' Pence';
    for (const [toggle, good] of toggles) {
      toggle.textContent = bag[good.key] ? 'Zurücklegen' : 'Dazulegen';
      toggle.setAttribute(
        'aria-label',
        good.title + ' ' + toggle.textContent.toLowerCase(),
      );
      toggle
        .closest('.act-grocery')
        .classList.toggle('act-removed', !bag[good.key]);
    }
    feedback.textContent = {
      8: 'Zwei Pence fehlen. Die Händlerin hält die Hand über Hafer und Kerze. Ich muss ihr zeigen, was hierbleibt.',
      4: 'Zwei Pence bleiben. Für morgen früh kann ich Hafer nehmen oder für heute Abend Licht.',
      6: bag.oats
        ? 'Die Kerze bleibt auf dem Brett. Ich muss Sam bitten, seine Tüte noch vor Einbruch der Dunkelheit zu holen.'
        : 'Die Händlerin leert das Hafermaß zurück in den Sack. Morgen früh teilen wir den Rest vom Brot.',
    }[total];
    return total;
  }
  const pay = control(
    'Einkauf bezahlen',
    () => {
      const total = updateTill();
      if (total !== 6) {
        feedback.textContent =
          total === 8
            ? 'Ich zähle sechs Pence auf das Holz. Die Händlerin schiebt mir die Tüte erst zu, wenn ich Hafer oder Kerze zurücklege.'
            : '„Dir bleiben zwei Pence“, sagt sie. Ich sehe auf das Hafermaß und auf den Docht. Eines davon kann mit.';
        return;
      }
      state.flags.basket = bag.oats ? 'oats' : 'candle';
      ctx.complete(
        bag.oats
          ? 'Für 6 d habe ich Brot und Hafer gekauft. Zum Nachzählen bleibt uns das letzte Tageslicht.'
          : 'Für 6 d habe ich Brot und eine Kerze gekauft. Morgen früh müssen wir den Rest vom Laib teilen.',
      );
    },
    'act-submit',
  );
  sheet.append(items, feedback, pay);
  updateTill();
}

const denominations = [
  { value: 30, stamp: '2/6', name: 'Halbe Krone', unit: '30 d' },
  { value: 12, stamp: '1 s', name: 'Schilling', unit: '12 d' },
  { value: 6, stamp: '6 d', name: 'Sixpence', unit: '6 d' },
  { value: 1, stamp: '1 d', name: 'Penny', unit: '1 d' },
];

function coins(host, ctx, focusHeading = false) {
  const { state } = ctx;
  const purse = (state.drafts.coins ??= { phase: 'pay', counts: {} });
  const gap = purse.phase === 'gap';
  const sheet = paper(
    host,
    gap ? 'Das leere Feld' : 'Die geöffnete Lohntüte',
    'Lohnnotiz · ' + state.name,
  );
  sheet.classList.add('act-wages');
  const tally = node('dl', undefined, 'act-account');
  for (const [key, value] of [
    ['Vereinbart', '60 Stunden zu je 2 d'],
    ['Angeschrieben', '59 Stunden'],
    ['Haushaltsgeld', '9 s 4 d'],
    ['Zum Einkaufen', '6 d'],
  ]) {
    tally.append(node('dt', key), node('dd', value));
  }
  sheet.append(
    tally,
    node(
      'p',
      gap
        ? 'Die ausgezahlten 9 s 10 d liegen wieder beisammen. Ich lege daneben, was noch fehlt, damit alle 60 Stunden bezahlt sind.'
        : 'Ich lege den Betrag aus, der am Zahltag in Sams Tüte war. Der Haushaltsumschlag und mein Einkaufsgeld stammen beide daraus.',
    ),
  );
  const board = node('div', undefined, 'act-coins');
  const counters = [];
  const amount = node('strong');
  const result = statusLine();
  const clear = control(
    'Alle zurücknehmen',
    () => {
      if (!Object.values(purse.counts).some(Boolean)) return;
      purse.counts = {};
      saveSelection();
    },
    'act-clear',
  );
  clear.dataset.clearCoins = '';

  function saveSelection() {
    result.textContent = '';
    updateTotal();
    ctx.save();
  }

  function updateTotal() {
    let total = 0;
    for (const { coin, stack, counter, minus, plus } of counters) {
      const count = purse.counts[coin.value] || 0;
      // Deeper stacks overlap. The counter always shows the exact number.
      const shown = Math.min(count, 6);
      while (stack.childElementCount > shown) stack.lastElementChild.remove();
      while (stack.childElementCount < shown) {
        stack.append(node('span', coin.stamp, 'act-disc'));
      }
      stack.setAttribute(
        'aria-label',
        coin.name + ' auslegen · Anzahl ' + count,
      );
      stack.setAttribute('aria-disabled', String(count === 120));
      counter.textContent = String(count);
      minus.setAttribute('aria-disabled', String(count === 0));
      plus.setAttribute('aria-disabled', String(count === 120));
      total += coin.value * count;
    }
    clear.setAttribute('aria-disabled', String(total === 0));
    amount.textContent = poundsAndPence(total);
    if (total >= 12) amount.textContent += ' (' + total + ' d)';
    return total;
  }
  for (const coin of denominations) {
    const cell = node('div', undefined, 'act-coin-cell');
    const title = node('strong', coin.name);
    const counter = node('span', '0', 'act-counter');
    const alter = (delta) => {
      const next = (purse.counts[coin.value] || 0) + delta;
      if (next < 0 || next > 120) return;
      purse.counts[coin.value] = next;
      saveSelection();
    };
    const stack = control('', () => alter(1), 'act-stack');
    stack.dataset.coin = String(coin.value);
    stack.dataset.stamp = coin.stamp;
    const minus = control('−', () => alter(-1), 'act-step');
    minus.setAttribute('aria-label', coin.name + ' wegnehmen');
    const plus = control('+', () => alter(1), 'act-step');
    plus.setAttribute('aria-label', coin.name + ' dazulegen');
    plus.dataset.add = String(coin.value);
    const stepper = node('div', undefined, 'act-stepper');
    stepper.append(minus, counter, plus);
    cell.append(stack, title, node('small', coin.unit), stepper);
    counters.push({ coin, stack, counter, minus, plus });
    board.append(cell);
  }
  const balance = node('div', undefined, 'act-balance');
  balance.setAttribute('aria-live', 'polite');
  balance.setAttribute('aria-atomic', 'true');
  balance.append(
    node('span', gap ? 'Für die fehlende Zeit' : 'Auf dem Tisch'),
    amount,
  );
  const check = control(
    gap ? 'Fehlbetrag prüfen' : 'Tüteninhalt prüfen',
    () => {
      const actual = updateTotal();
      const target = gap ? 2 : 118;
      if (actual !== target) {
        const difference = Math.abs(actual - target);
        result.textContent =
          (actual < target ? 'Es fehlen ' : 'Zu viel gelegt: ') +
          poundsAndPence(difference) +
          '. ' +
          (gap
            ? 'Wie viele Stunden fehlen in der Zeile? Jede davon ist hier mit 2 d vereinbart.'
            : 'Der Schreiber zählt 59 Stunden zu je 2 d. Zähle für jeden Schilling zwölf Pence.');
        return;
      }
      if (gap) {
        ctx.complete(
          'Lohnnotiz von ' +
            state.name +
            ' · 60 × 2 d = 120 d = 10 s. In der Tüte lagen 118 d = 9 s 10 d. Eine Stunde zu 2 d fehlt.',
        );
      } else {
        purse.phase = 'gap';
        purse.counts = {};
        ctx.save();
        host.replaceChildren();
        coins(host, ctx, true);
      }
    },
    'act-submit',
  );
  const actions = node('div', undefined, 'act-coin-actions');
  actions.append(check, clear);
  sheet.append(
    board,
    balance,
    result,
    actions,
    hint(
      'Schillinge und Pence umrechnen',
      '12 Pence (d) ergeben 1 Schilling (s). 20 Schilling ergeben 1 Pfund (£). Ein Sixpence gilt 6 d, eine halbe Krone 2 s 6 d.',
    ),
    hint(
      'Rechenhilfe aufklappen',
      gap
        ? '60 Stunden × 2 d ergeben 120 d oder 10 s. Ziehe 118 d ab. Lege den Rest in Pennys auf den Tisch.'
        : '9 s 4 d im Umschlag und 6 d im Laden ergeben zusammen 9 s 10 d. Du kannst zum Beispiel mit drei halben Kronen anfangen. Sie sind zusammen 7 s 6 d wert.',
    ),
  );
  updateTotal();
  if (focusHeading) {
    const title = sheet.querySelector('h3');
    title.tabIndex = -1;
    title.focus();
  }
}

const shifts = {
  werk: {
    documents: [
      [
        'George · Werkstattzettel',
        'Um zehn gab ich Sam die leere Ölkanne. Um halb elf nahm ich die volle zurück. Beide Zeiten stehen bei der Reparatur.',
      ],
      [
        'Tom · am Tor',
        'Als der große Zeiger unten stand, ging Sam hinaus. Wohin er ging, konnte ich vom Tor aus nicht sehen.',
      ],
    ],
    legs: [
      {
        answer: 'oil',
        source: 'george',
        choices: [
          ['oil', 'Werkstatt → Magazin → Werkstatt'],
          ['spindle', 'Die ganze Zeit an der Spinnreihe'],
          ['open', 'Weg offenlassen'],
        ],
      },
      {
        answer: 'open',
        source: 'tom',
        choices: [
          ['store', 'Eine zweite Kanne aus dem Magazin holen'],
          ['spindle', 'Die ganze Zeit an der Spinnreihe'],
          ['open', 'Durch das Tor hinaus, weiteres Ziel offen'],
        ],
      },
    ],
    sources: [
      ['george', 'George und der Werkstattzettel'],
      ['tom', 'Toms Blick vom Tor'],
      ['pay', 'Der Betrag in der Lohntüte'],
    ],
    corrections: [
      'George hat die leere Kanne ausgegeben und die volle wieder empfangen. Sein Zettel hält beide Zeiten fest.',
      'Toms Blick reicht bis zum Tor. Die Lohntüte sagt nichts über Sams Ziel auf der Straße.',
    ],
    signed:
      'George hat die Abschrift über den Ölauftrag gezeichnet. Toms Beobachtung behalte ich im Heft.',
    private:
      'Für den Schreiber trägt diese Abschrift keine Unterschrift. Georges und Toms Namen bleiben in meinem Heft.',
    note: '10.00–10.30 Uhr · Ölauftrag zwischen Werkstatt und Magazin. 10.30 Uhr · Sam ging hinaus. Sein Ziel bleibt in dieser Spur offen.',
  },
  viertel: {
    documents: [
      [
        'Ada · gegenüber vom Tor',
        'Um halb elf sah ich Sam herauskommen. Beim Elferschlag war er wieder am Tor. Von den Maschinen sehe ich hier nichts.',
      ],
      [
        'Nell · am Waschhof',
        'Dein Bruder hat den Kinderumhang letzten Donnerstag hier abgegeben. Zwischen halb elf und elf, als ich die Wäsche ausgerungen hab.',
      ],
    ],
    legs: [
      {
        answer: 'open',
        source: 'ada',
        choices: [
          ['spindle', 'Die ganze Zeit an der Spinnreihe'],
          ['yard', 'Die ganze Zeit am Waschhof'],
          ['open', 'Hinter dem Tor, Arbeitsplatz offen'],
        ],
      },
      {
        answer: 'yard',
        source: 'both',
        choices: [
          ['store', 'Vom Tor direkt ins Magazin'],
          ['yard', 'Tor → Waschhof → Tor'],
          ['open', 'Weg vollständig offenlassen'],
        ],
      },
    ],
    sources: [
      ['ada', 'Ada kann nur den Torweg sehen'],
      ['both', 'Ada am Tor und Nell am Waschhof'],
      ['pay', 'Der Betrag in der Lohntüte'],
    ],
    corrections: [
      'Ada sieht den Weg vor dem Tor. Über Sams Arbeit drinnen hat sie keine eigene Beobachtung.',
      'Nell kann den Besuch beschreiben. Für die Zeiten am Tor brauchst du außerdem Adas Beobachtung.',
    ],
    signed:
      'Ada erlaubt mir, ihre Torzeiten vorzuzeigen. Nells Geschichte über den Umhang bleibt zwischen uns.',
    private:
      'Die Aussagen von Ada und Nell bleiben vertraulich in meinem Heft.',
    note: '10.00–10.30 Uhr · Arbeitsplatz offen. 10.30–11.00 Uhr · Sam ging vom Tor zum Waschhof und zurück.',
  },
};

function field(label, key, options, draft, ctx) {
  const container = node('label', undefined, 'act-field');
  const title = node('span', label);
  const input = node('select');
  input.dataset.field = key;
  input.append(new Option('Auswählen …', ''));
  for (const [value, text] of options) input.append(new Option(text, value));
  input.value = draft[key] || '';
  input.addEventListener('change', () => {
    draft[key] = input.value;
    input.removeAttribute('aria-invalid');
    ctx.save();
  });
  container.append(title, input);
  return { container, input };
}

function plan(host, ctx) {
  const { state } = ctx;
  const draft = (state.drafts.plan ??= {});
  const data = shifts[state.route];
  const sheet = paper(
    host,
    'Mein Schichtplan',
    'Donnerstag vor der Auszahlung',
  );
  const transcripts = node('dl', undefined, 'act-testimony');
  for (const [name, words] of data.documents) {
    transcripts.append(node('dt', name), node('dd', '„' + words + '“'));
  }
  sheet.append(
    transcripts,
    node(
      'p',
      'Ich trage für jede halbe Stunde ein, welchen Weg ich belegen kann und wer ihn gesehen hat. Für einen blinden Fleck darf eine Zeile offenbleiben.',
    ),
  );
  const controls = [];
  data.legs.forEach((leg, index) => {
    const row = node('fieldset', undefined, 'act-plan-leg');
    row.append(
      node('legend', index === 0 ? '10.00 – 10.30 Uhr' : '10.30 – 11.00 Uhr'),
    );
    const way = field('Weg', 'way' + index, leg.choices, draft, ctx);
    const source = field('Aussage', 'source' + index, data.sources, draft, ctx);
    controls.push([way.input, source.input]);
    row.append(way.container, source.container);
    sheet.append(row);
  });
  const result = statusLine();
  const consent = state.flags.signed ? data.signed : data.private;
  sheet.append(node('p', consent, 'act-privacy'));
  const check = control(
    'Schichtplan prüfen',
    () => {
      for (let index = 0; index < data.legs.length; index++) {
        const [way, source] = controls[index];
        const leg = data.legs[index];
        const wrong =
          way.value !== leg.answer
            ? way
            : source.value !== leg.source
              ? source
              : null;
        if (wrong) {
          result.textContent =
            (index === 0 ? 'Erste' : 'Zweite') +
            ' halbe Stunde: ' +
            data.corrections[index];
          wrong.setAttribute('aria-invalid', 'true');
          wrong.focus();
          return;
        }
      }
      ctx.complete(data.note + ' ' + consent);
    },
    'act-submit',
  );
  sheet.append(result, check);
}

export function mountActivity(id, host, ctx) {
  host.replaceChildren();
  if (id === 'shop') shop(host, ctx);
  else if (id === 'coins') coins(host, ctx);
  else if (id === 'plan') plan(host, ctx);
}
