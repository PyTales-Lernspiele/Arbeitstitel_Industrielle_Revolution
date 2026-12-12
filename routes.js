// Die beiden Wege bewahren jeweils auch eine Lücke in der Erinnerung.
export const routeScenes = {
  werk1: {
    day: 2,
    place: 'Spinnsaal',
    title: 'Ruths Platz an der Reihe',
    image: { caption: 'Ruth an der Spinnreihe', focus: [0.8, 0.58] },
    activity: 'room',
    text: (s) => [
      `Ruth legt meine Finger auf das Holz der Maschine. Noch in den Schuhsohlen spüre ich die Stöße. Ich stehe neben ihr und muss von ihren Lippen lesen. „Hier, ${s.name}. Genau hier stand ich am Donnerstag.“`,
      'Sie hatte dem Schreiber gesagt, Sams Platz sei leer gewesen. Das Wort „leer“ erkenne ich sofort. Es steht auf seinem Zettel. Ich stelle mich dorthin, wo Ruth beim Ansetzen den gerissenen Faden zwischen Daumen und Finger nimmt. Was konnte sie von hier aus überhaupt sehen?',
    ],
    choices: () => [
      {
        label:
          'Mit Ruth zwischen den Reihen warten, bis der Meister weitergeht',
        to: 'werk2',
        flags: { discreet: true },
        note: 'Ruth vertraute mir unter vier Augen an, dass sie nur Sams Platz einsehen konnte.',
      },
      {
        label: 'Ruth am Schreiberpult zeigen lassen, wo sie stand',
        to: 'werk2',
        flags: { discreet: false },
        note: 'Am Pult erklärte Ruth, dass sie nur Sams Platz einsehen konnte. Der Meister hörte ihren Einwand.',
      },
    ],
  },
  werk2: {
    day: 3,
    place: 'An der Werkbank',
    title: 'Ein Ring aus Öl',
    image: { caption: 'George am Maschinenkopf', focus: [0.25, 0.69] },
    question: {
      label: '„George, wer trägt die Wartezeit?“',
      reply:
        '„Wer einen Jungen schickt, muss für ihn geradestehen.“ George legt den Daumen auf den Ölring. „Der Meister wird mich fragen, warum ich ihn habe warten lassen. Sag ihm, ich hatte den Auftrag gegeben.“',
      note: 'George bestätigt, dass auch das Warten am Magazin zu seinem Auftrag gehörte.',
    },
    text: (s) => [
      s.flags.discreet
        ? 'Ein Stück blaues Garn hängt am Griff von Georges Schublade. Ruth hat es gestern darum gebunden, damit ich auch ohne Zuruf die richtige finde. Er löst den Knoten, als ich komme.'
        : 'Gestern am Pult hat Ruth die Hand flach auf das Buch gelegt. „Meinen Satz schreibt Ihr ganz hin.“ Heute muss sie ihre Spulen beim Meister einzeln vorzeigen. Sie nickt zur Werkbank. Mehr wagt sie hier nicht.',
      'George zieht ein Blatt mit einem braunen Ölring aus der Schublade. Neben „Donnerstag, 10 Uhr“ steht „Sam zum Magazin, Öl holen“. Weiter unten lese ich „halb elf, Kanne hier“. Die Rückseite trägt die anderen Bestellungen der Woche. George dreht sie zur Wand.',
      '„Der Magaziner hatte den Schlüssel mit hinuntergenommen. Ich hatte Sam gesagt, er sollte auf ihn warten.“ George wischt sich den Daumen ab. „Halb elf hatte ich mein Öl. Wo der Junge danach war, fragst du jemand anderen.“',
    ],
    choices: () => [
      {
        label: 'Die zwei Zeilen für meine Rechnung abzeichnen',
        to: 'werk3',
        flags: { copiedOrder: true },
        note: 'Private Abschrift des Werkstattzettels. George schickte Sam um zehn ins Magazin und bekam die Kanne um halb elf zurück.',
      },
      {
        label:
          'George bitten, die zwei Zeilen am Auszahlungstisch zu vertreten',
        to: 'werk3',
        flags: { copiedOrder: false },
        note: 'George will den Ölauftrag vertreten, wenn die anderen Bestellungen und Ruths Name geschützt bleiben.',
      },
    ],
  },
  werk3: {
    day: 4,
    place: 'Torbogen',
    title: 'Nur bis an die Schwelle',
    image: { caption: 'Tom im Torbogen', focus: [0.95, 0.37] },
    text: (s) => [
      s.flags.copiedOrder
        ? 'Meine Abschrift riecht nach der Werkbank. George hat gestern das Original neben mein Blatt gehalten und jede Ziffer mit der Nagelkante berührt. Dann hat er mir den stumpfen Bleistift geliehen.'
        : 'George kommt mit bis an den Torbogen. Er trägt nur einen schmalen Streifen Papier bei sich. „Ich darf einen Jungen schicken“, murmelt er. „Ob ich eine halbe Stunde auf Öl warten darf, wird mich der Meister trotzdem fragen.“',
      'Tom schiebt mit dem Schuh den Torriegel aus dem Wasser. „Donnerstag, halb elf. Der Junge ging an mir vorbei. Da hab ich eben den langen Zeiger auf der Sechs gesehen.“ Ob Tom ihn zurückkommen sah? Er schüttelt den Kopf. „Ich hab auch eine Hofseite an meinem Tor. Schreib das dazu. Und lass meinen Namen bei dir.“',
      'George wartet, bis Tom sich wieder umdreht. Ich habe eine halbe Stunde, für die George einstehen kann. Für die andere habe ich einen Jungen auf einer Schwelle. Auf Georges Zettel ist gerade Platz für beide Uhrzeiten und einen Namen.',
    ],
    choices: () => [
      {
        label: 'George nur den Ölauftrag mit seinen Zeiten zeichnen lassen',
        to: 'plan',
        flags: { signed: true },
        note: 'George zeichnet ausschließlich den Ölauftrag von zehn bis halb elf für den Schreiber. Toms Aussage bleibt bei mir.',
      },
      {
        label: 'Den Auftrag ohne Unterschrift in meinem Heft behalten',
        to: 'plan',
        flags: { signed: false },
        note: 'Das Heft enthält den Ölauftrag und den Gang durchs Tor. Kein Zeuge steht mit seinem Namen auf dem Blatt für den Schreiber.',
      },
    ],
  },
  viertel1: {
    day: 2,
    place: 'Gasse am Werkstor',
    title: 'Eine Decke vor dem Tor',
    image: 3,
    activity: 'yard',
    text: (s) => [
      `Ada klemmt sich eine nasse Bettdecke unters Kinn. „${s.name}, wenn du schon dastehst, nimm das andere Ende.“ Das Wasser läuft mir in die Ärmel. Als wir die Decke auf die Leine ziehen, verschwindet das Fabriktor.`,
      '„Letzten Donnerstag war die Leine leer, als dein Sam da drüben vorbeikam.“ Ich stelle mich neben sie. Ada gibt mir zwei Klammern. „Häng sie mal zur Seite. Dann siehst du, was ich gesehen hab.“',
      'Die trockene Decke im Korb soll zu Nell in den Waschhof. Ich kann sie hinübertragen oder hier mit anpacken, bis Nell kommt.',
    ],
    choices: () => [
      {
        label: 'Die trockene Decke zusammenlegen und zu Nell tragen',
        to: 'viertel2',
        flags: { errand: 'decke' },
        note: 'Für Ada trug ich die fertige Decke durch den Durchgang zum Waschhof.',
      },
      {
        label: 'Die nasse Decke mit Ada wenden und mit Nell zurückgehen',
        to: 'viertel2',
        flags: { errand: 'leine' },
        note: 'Ich half Ada an der Leine. Nell zeigte mir beim Heimgehen den Durchgang zum Waschhof.',
      },
    ],
  },
  viertel2: {
    day: 3,
    place: 'Waschhof',
    title: 'Der grüne Knopf',
    image: 15,
    question: {
      label: '„Nell, woher weißt du noch, wie spät es war?“',
      reply:
        '„Die Uhr kann ich von hier nicht sehen.“ Nell deutet auf den Durchgang. „Ada rief mir zu, dass es halb elf war. Bevor es elf schlug, war dein Bruder schon wieder fort.“',
      note: 'Nell sah Sam im Hof. Die Zeitangabe „halb elf“ hatte sie von Ada.',
    },
    text: (s) => [
      s.flags.errand === 'decke'
        ? 'Gestern musste ich die Decke quer nehmen, so schmal ist der Durchgang. Heute finde ich den Hof am speckigen Türgriff wieder. Nell hat die Decke über die Lehne gelegt. „Drunter sitzt meine Kleine. Pass auf die Finger auf.“'
        : 'Gestern hat Nell mich am Arm durch den Durchgang gezogen, als die Bettdecke an der Hauskante hängen blieb. Heute schlüpfe ich allein hindurch. Ihre Kleine baut aus Adas Decke ein Haus über zwei Stühlen.',
      'Ein grüner Knopf rollt unter dem Stuhl hervor. Er ist mit schwarzem Zwirn geflickt. Nell zieht einen Kinderumhang aus dem Korb. An der Seite hängt ein zweiter solcher Knopf. „Hat dein Bruder letzten Donnerstag hier abgegeben. Zwischen halb elf und elf, als ich die Wäsche ausgerungen hab.“',
      'Ich habe den Stoff schon einmal unter Sams Arm gesehen. Er hat mich damals vorbeigelassen, ohne seinen Mantel aufzuknöpfen. Von draußen ruft jemand nach der Wäsche. Nell streckt mir den nassen Arm hin. „Hängst du das Tuch bei Ada auf? Und muss jetzt die ganze Gasse davon erfahren?“',
    ],
    choices: () => [
      {
        label: 'Den Knopf zurückgeben und Ada leise nach den Torzeiten fragen',
        to: 'viertel3',
        flags: { discreet: true },
        note: 'Nell bestätigte mir im Waschhof die Übergabe des Kinderumhangs. Ich behielt ihren Namen für mich.',
      },
      {
        label:
          'Das Tuch aufhängen und in der Gasse nach weiteren Augenzeugen fragen',
        to: 'viertel3',
        flags: { discreet: false },
        note: 'Mit dem Wäschetuch in der Hand fragte ich vor allen nach Sams Weg. Nells Namen schrieb ich nur in mein Heft.',
      },
    ],
  },
  viertel3: {
    day: 4,
    place: 'Gegenüber dem Tor',
    title: 'Die Uhr über der Leine',
    image: 16,
    text: (s) => [
      s.flags.discreet
        ? 'Unter uns bleibt der Platz für einen Satz, den Ada vor anderen heruntergeschluckt hätte. Sie nimmt mich am Ellenbogen genau an die Stelle, an der die Leine an der Mauer hängt.'
        : 'Seit meinem Ruf in der Gasse höre ich meinen Bruder schon von drei Männern beschreiben, die ihn gar nicht kennen. Nell lässt heute den Riegel vor. Ada schickt die Männer mit einer nassen Schürze vom Zaun.',
      'Ada zeigt erst aufs Tor, dann auf die Uhr darüber. „Halb elf habe ich die leere Leine gespannt. Dein Bruder ging hinaus und bog zum Waschhof ab. Um elf kam er wieder hinein. Ich wollte gerade die erste Decke drüberziehen. Frag mich um Gottes willen nicht, was er drinnen gemacht hat.“',
      'Die Wäscheträgerin legt ihre Klammern auf den Sims und nimmt meinen Stift. „Dass ich ihn habe gehen und wiederkommen sehen, kann ich auch dem Schreiber sagen. Aber du weißt, von wem ich noch Wäsche haben will.“ Sie schaut hinauf zu den Fenstern über dem Tor.',
    ],
    choices: () => [
      {
        label:
          'Ada ihre beiden Beobachtungen für den Schreiber zeichnen lassen',
        to: 'plan',
        flags: { signed: true },
        note: 'Ada zeichnet zwei Beobachtungen für den Schreiber. Halb elf hinaus, elf Uhr wieder hinein. Nells Name bleibt im Heft.',
      },
      {
        label: 'Ada den Stift abnehmen und die Zeiten nur für Sam festhalten',
        to: 'plan',
        flags: { signed: false },
        note: 'Adas Torzeiten und Nells Erinnerung bleiben private Notizen. Niemand schuldet dem Schreiber eine öffentliche Aussage.',
      },
    ],
  },
};
