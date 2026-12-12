const stations = [
  {
    id: 'magazin',
    label: 'Magazin',
    title: 'Hinter der Bretterwand',
    detail:
      'Ein Henkel stößt gegen meine Finger, als ich die Tür aufdrücke. Auf der Bank stehen zwei Ölkannen. Durch den offenen Türspalt sehe ich das Rad am Kopf der Maschine. Als ich nach rechts trete, ist es verschwunden.',
    sight:
      'Vom Türspalt zum Maschinenkopf. Die Bretter verdecken die Spinnreihe.',
    sound:
      'Durch die Wand dringt ein gleichmäßiges Stampfen. Einzelne Wörter gehen darin unter.',
  },
  {
    id: 'tom',
    label: 'Tor',
    title: 'Tom am Durchgang',
    detail:
      'Tom stellt sich neben den Türpfosten. „Hier muss jeder an mir vorbei.“ Ich trete an seine Stelle. Unter dem Sturz sehe ich die Straße. Drehe ich mich um, verdeckt die lange Maschine den Boden am anderen Ende des Saals.',
    sight:
      'Wer durch dieses Tor geht, kommt dicht an Tom vorbei. Den Maschinenkopf kann er von hier aus kaum einsehen.',
    sound:
      'Die Tritte im Durchgang sind nah. Einen Zuruf vom Maschinenkopf könnte Tom keinem Menschen zuordnen.',
  },
  {
    id: 'george',
    label: 'Maschinenkopf',
    title: 'Georges Platz am Rad',
    detail:
      'George lässt mich an seine Stelle. Durch die Gasse neben dem Rad kann ich bis an die Magazintür schauen. „Warte.“ Ruth sagt etwas. Ich sehe ihren Mund, aber das letzte Wort muss sie mir vom anderen Ende der Reihe mit der Hand zeigen.',
    sight:
      'Der schmale Gang verbindet Rad und Magazintür. Spindeln und Pfosten verdecken den Durchgang zum Tor.',
    sound:
      'Hier schlagen Riemen auf die Scheibe. Für ein Gespräch muss ich nahe an George heran.',
  },
  {
    id: 'ruth',
    label: 'Spinnreihe',
    title: 'Ruth zwischen den Fäden',
    detail:
      'Ruth hält mir ein gerissenes Ende hin. Ich verliere es fast zwischen all den weißen Fäden. Als ich den Blick hebe, endet die Reihe an einer Bretterwand. Die Tür des Magazins liegt dahinter. „Du siehst noch weniger, wenn du auf deine Finger schaust.“',
    sight:
      'Vor Ruth liegen die Spindeln. Die Magazintür befindet sich hinter der Bretterwand.',
    sound:
      'Ruth hört, ob die Reihe läuft. Wer am anderen Ende mit George spricht, kann sie dabei kaum verstehen.',
  },
];

const findings = [
  {
    id: 'gegenbeweis',
    label:
      '„Von der Spinnreihe aus hätte Ruth jeden Gang ins Magazin sehen müssen.“',
    feedback:
      'Ich stelle mich noch einmal neben Ruth. Vor mir sind die Spindeln und die geschlossene Bretterwand. Erst um die Ecke könnte ich in die Tür sehen.',
  },
  {
    id: 'sichtgrenze',
    label:
      '„Ruth kann für die Spinnreihe sprechen. Wer hinter der Magazinwand war, konnte sie von dort aus weder sehen noch am Gespräch erkennen.“',
    feedback:
      'Ich zeichne die Bretterwand in mein Heft. Zwei Menschen können am selben Vormittag aufrichtig von verschiedenen Dingen erzählen.',
  },
  {
    id: 'ganzezeit',
    label:
      '„Vom Tor aus kann Tom bestätigen, wer die ganze Zeit am Maschinenkopf stand.“',
    feedback:
      'Ich halte mich am Torpfosten fest. Tom hat hier den Durchgang vor sich. Der Maschinenkopf liegt hinter der langen Reihe. Ein Blick durchs Tor füllt keine ganze Stunde.',
  },
];

const roomNote =
  'Raumskizze · Ruths Blick endet an der Magazinwand. Am Maschinenkopf übertönt der Riemen ein Gespräch aus der Ferne. Tom kann den Durchgang bezeugen.';

function make(tag, className, value) {
  const node = document.createElement(tag);
  node.className = className;
  if (value) node.textContent = value;
  return node;
}

function control(className, label, action) {
  const node = make('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

export function mountRoom(host, ctx) {
  const { state, explore = false } = ctx;
  const key = explore ? 'roomExplore' : 'room';
  const drafts = (state.drafts ??= {});
  const draft = (drafts[key] ??= { seen: [], selected: null, solved: false });
  const room = make('section', 'mill-room');
  room.setAttribute('aria-label', 'Untersuchung im Spinnsaal');
  const lead = make(
    'p',
    'room-instruction',
    'Ich gehe die vier Plätze ab. Von wo aus lässt sich eine Aussage überprüfen?',
  );
  const stage = make('div', 'room-stage');
  const picture = make('img', 'room-plate');
  picture.src = new URL('./bilder/spinnsaal.webp', import.meta.url).href;
  picture.alt =
    'Spinnsaal mit Maschinenkopf vorn links und Spinnreihe rechts. Hinter einer Bretterwand links liegt das Magazin. Das Tor liegt hinten rechts.';
  picture.width = 1536;
  picture.height = 1024;
  const sightLayer = make('div', 'room-sight');
  sightLayer.setAttribute('aria-hidden', 'true');
  stage.append(picture, sightLayer);

  const info = make('div', 'room-info');
  info.setAttribute('aria-live', 'polite');
  info.setAttribute('aria-atomic', 'true');
  const progress = make('span', 'room-count');
  const quiz = make('section', 'room-quiz');
  const quizControls = make('div', 'room-answers');
  const feedback = make('p', 'room-feedback');
  feedback.setAttribute('role', 'status');
  const record = control('room-record', 'Raumnotiz eintragen', () =>
    ctx.complete(roomNote),
  );
  const mapControls = make('div', 'room-map-tools');
  const toggle = control('room-toggle', 'Sichtlinie einblenden', () => {
    const active = toggle.getAttribute('aria-pressed') !== 'true';
    toggle.setAttribute('aria-pressed', String(active));
    toggle.textContent = active
      ? 'Sichtlinie ausblenden'
      : 'Sichtlinie einblenden';
    stage.classList.toggle('show-sight', active);
  });
  toggle.setAttribute('aria-pressed', 'false');
  mapControls.append(progress, toggle);

  function describe(station) {
    if (!station) {
      info.replaceChildren(
        make(
          'p',
          'room-initial',
          'Einen der vier markierten Arbeitsplätze wählen.',
        ),
      );
      return;
    }
    const head = make('h3', 'room-station-name', station.title);
    const copy = make('p', 'room-copy', station.detail);
    const facts = make('dl', 'room-facts');
    for (const [label, value] of [
      ['Sicht', station.sight],
      ['Geräusch', station.sound],
    ]) {
      facts.append(make('dt', '', label), make('dd', '', value));
    }
    info.replaceChildren(head, copy, facts);
  }

  function updateStation() {
    const selected = stations.find((station) => station.id === draft.selected);
    for (const node of stage.querySelectorAll('.room-pin')) {
      const current = node.dataset.station === selected?.id;
      node.setAttribute('aria-pressed', String(current));
      node.classList.toggle(
        'visited',
        draft.seen.includes(node.dataset.station),
      );
    }
    progress.textContent = draft.seen.length + ' von 4 Plätzen untersucht';
    toggle.disabled = !selected;
    sightLayer.dataset.station = selected?.id || '';
    describe(selected);
    quiz.hidden = draft.seen.length < stations.length;
  }

  for (const [index, station] of stations.entries()) {
    const pin = control('room-pin', '', () => {
      draft.selected = station.id;
      if (!draft.seen.includes(station.id)) draft.seen.push(station.id);
      updateStation();
      ctx.save();
    });
    pin.dataset.station = station.id;
    pin.setAttribute('aria-label', station.title);
    const pinNumber = make('span', 'room-pin-number', String(index + 1));
    const pinLabel = make('span', 'room-pin-label', station.label);
    pin.append(pinNumber, pinLabel);
    stage.append(pin);
  }

  function showFinding(id) {
    const finding = findings.find((entry) => entry.id === id);
    feedback.textContent = finding?.feedback || '';
    feedback.hidden = !finding;
    feedback.classList.toggle('recorded', draft.solved);
    for (const button of quizControls.children) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.finding === id),
      );
      button.disabled = draft.solved && button.dataset.finding !== id;
    }
    record.hidden = explore || !draft.solved;
  }

  for (const finding of findings) {
    const option = control('room-answer', finding.label, () => {
      draft.finding = finding.id;
      draft.solved = finding.id === 'sichtgrenze';
      showFinding(finding.id);
      ctx.save();
    });
    option.dataset.finding = finding.id;
    quizControls.append(option);
  }
  quiz.append(
    make('h3', 'room-station-name', 'Was darf in meine Notiz?'),
    make(
      'p',
      'room-copy',
      'Ruth hat am Magazin niemanden gesehen. Ich prüfe, welche Folgerung ihr Arbeitsplatz zulässt.',
    ),
    quizControls,
    feedback,
    record,
  );
  room.append(lead, stage, mapControls, info, quiz);
  host.replaceChildren(room);
  updateStation();
  showFinding(draft.finding);
}
