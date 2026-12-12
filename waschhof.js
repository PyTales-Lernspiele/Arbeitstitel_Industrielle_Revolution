const positions = [
  { id: 'left', label: 'Links', offset: -30 },
  { id: 'middle', label: 'Mitte', offset: 26 },
  { id: 'right', label: 'Rechts', offset: 81 },
];

export function mountYard(host, ctx) {
  const draft = (ctx.state.drafts.yard ??= { position: 'middle' });
  const yard = document.createElement('section');
  yard.className = 'yard';
  yard.setAttribute('aria-label', 'Adas Wäscheleine');
  yard.innerHTML = `
    <p class="yard-instruction">Zieh die Decke zur Seite oder wähle einen Platz an der Leine. Was sieht Ada von hier aus?</p>
    <div class="yard-stage" aria-hidden="true">
      <img src="bilder/szene-4.webp" alt="" draggable="false">
      <div class="yard-rope"></div>
      <div class="yard-quilt"><div class="yard-fabric"></div></div>
    </div>
    <div class="yard-places" role="group" aria-label="Decke aufhängen"></div>
    <p class="yard-observation" role="status" aria-atomic="true"></p>
    <button type="button" class="primary" data-yard="record" hidden>Beobachtung eintragen</button>`;
  host.replaceChildren(yard);

  const stage = yard.querySelector('.yard-stage');
  const quilt = yard.querySelector('.yard-quilt');
  const places = yard.querySelector('.yard-places');
  const observation = yard.querySelector('.yard-observation');
  const record = yard.querySelector('[data-yard="record"]');
  record.addEventListener('click', () => {
    ctx.complete(
      'An Adas Leine sah ich die Fabrikuhr über der Decke. Bei freier Sicht kann Ada den Weg durchs Tor beobachten. Sams Platz im Spinnsaal liegt hinter der Mauer.',
    );
  });

  function hang(position) {
    const changed = draft.position !== position.id;
    draft.position = position.id;
    quilt.style.left = position.offset + '%';
    for (const button of places.children) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.yard === position.id),
      );
    }
    if (position.id === 'middle') {
      observation.textContent =
        'Über dem Saum sehe ich die Uhr. Ob unter ihr jemand durch den Bogen geht, kann ich durch die schwere Decke nicht erkennen.';
    } else {
      const side = position.id === 'left' ? 'links' : 'rechts';
      observation.textContent = `Die Decke hängt ${side}. Ich sehe die Uhr und jeden, der durchs Tor geht. „Und drinnen?“, frage ich. Ada lacht. „Schau, wie weit du kommst.“ Mein Blick endet an der Backsteinwand.`;
      draft.observed = true;
    }
    record.hidden = !draft.observed;
    if (changed) ctx.save();
  }

  for (const position of positions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.yard = position.id;
    button.textContent = position.label;
    button.addEventListener('click', () => hang(position));
    places.append(button);
  }
  hang(positions.find((place) => place.id === draft.position) ?? positions[1]);

  // Follow the pointer on the rope. A vertical swipe still scrolls the page.
  let grab;
  quilt.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    grab = event.clientX - quilt.getBoundingClientRect().left;
    quilt.setPointerCapture(event.pointerId);
    quilt.classList.add('is-moving');
  });
  quilt.addEventListener('pointermove', (event) => {
    if (!quilt.hasPointerCapture(event.pointerId)) return;
    const x = event.clientX - grab - stage.getBoundingClientRect().left;
    quilt.style.left =
      Math.max(-30, Math.min(81, (100 * x) / stage.clientWidth)) + '%';
  });
  quilt.addEventListener('lostpointercapture', () => {
    quilt.classList.remove('is-moving');
    const offset = parseFloat(quilt.style.left);
    const nearest = positions.reduce((a, b) =>
      Math.abs(a.offset - offset) <= Math.abs(b.offset - offset) ? a : b,
    );
    hang(nearest);
  });
}
