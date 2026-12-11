/* A fictional pay week, Saturday 14 to Saturday 21 November 1835. */
export const days = [
  'Samstag',
  'Sonntag',
  'Montag',
  'Dienstag',
  'Mittwoch',
  'Donnerstag',
  'Freitag',
  'Samstag',
];

export const images = [
  'Am Kanal zwischen den Fabriken',
  'An der Spinnreihe',
  'Eine Schulstunde',
  'Im Arbeiterviertel',
  'Die Fabrik am Kanal',
  'Am Maschinenkopf',
  'Am Pult des Schreibers',
  'Der Weg durch das Viertel',
  'Im Schulzimmer',
  'Am Küchentisch',
  'Sam und seine Schwester mit der Lohntüte',
  'Im Spinnsaal',
  'Die Geschwister im Viertel',
  'Mit dem Lohnzettel beim Schreiber',
];

const next = (label, to) => [{ label, to }];

export const scenes = {
  shop: {
    day: 0,
    place: 'Der Laden am Kanal',
    title: 'Was auf dem Ladentisch bleibt',
    image: 10,
    text: (s) => [
      'Zu Hause hält Sam den Mund seiner Lohntüte offen. „Eine Stunde fehlt.“ Ich fahre mit dem Finger unter dem letzten Strich entlang. Mein Bruder ist sechzehn. Er kann selbst zählen. Ausgerechnet heute hat er mich darum gebeten.',
      '„Nach dem Einkauf rechne ich mit dir.“ Für Miete, Kohle und die anderen Ausgaben liegen neun Schilling und vier Pence unter Mutters Tasse. Ich stecke die restlichen sechs Pence ein.',
      'Im Laden wickelt Frau Bell einen Laib in Papier. „Hafer und ein Licht wie sonst, ' +
        s.name +
        '?“ Sie hat die Kerze schon abgeschnitten. Hinter mir schließt jemand die Tür.',
    ],
    activity: 'shop',
    choices: () => next('Mit dem Einkauf nach Hause', 'coins'),
  },
  coins: {
    day: 1,
    place: 'Unser Küchentisch',
    title: 'Die Tüte von gestern',
    image: 9,
    text: (s) => [
      s.flags.basket === 'candle'
        ? 'Die Kerze reicht zum Lesen. Beim Frühstück kratzt Sam vergebens am Boden der Haferbüchse. Ich schiebe ihm die dickere Brotscheibe hin.'
        : 'Der Hafer ist aufgequollen. Gestern Abend mussten wir die Zahlen bis zum Morgen liegen lassen. Jetzt hält Sam das Blatt ans Fenster.',
      '„Da, ' +
        s.name +
        '.“ Er zeigt auf sein Zeichen neben den Stunden. Wir legen das Haushaltsgeld und die sechs ausgegebenen Pence auf dem Papier noch einmal zusammen. Mein Versprechen gilt der ganzen Tüte.',
      'Auf Sams Wochenzettel stehen sechzig vereinbarte Stunden Hilfsarbeit zu je zwei Pence. In der Lohnspalte hat der Schreiber nur neunundfünfzig gezählt. „Donnerstag, zehn bis elf“, lese ich. Neben der Spinnreihe steht ein Strich.',
    ],
    activity: 'coins',
    choices: () => next('Den Donnerstag ins Heft nehmen', 'route'),
  },
  route: {
    day: 1,
    place: 'Auf der Türschwelle',
    title: 'Wen frage ich zuerst?',
    image: 12,
    text: (s) => [
      'Sam knickt die Ecke um, auf der mein Name steht. „Nimm das Blatt mit, ' +
        s.name +
        '. Aber sag keinem, ich wäre die ganze Stunde am Platz gewesen.“',
      'Morgen vor der Arbeit kann ich mit Ruth in den Spinnsaal. Oder ich trage Ada ihre Sachen durch den Hof. Ruth kennt mich von der Spinnreihe, Ada von der Wäscheleine. Diesmal möchte ich wissen, wer meinen Bruder mit eigenen Augen gesehen hat.',
    ],
    choices: () => [
      {
        label: 'Mit Ruth in die Spinnerei gehen',
        detail: 'Im Betrieb · Auftrag, Lärm und Werkstattbuch',
        to: 'werk1',
        route: 'werk',
      },
      {
        label: 'Ada im Viertel zur Hand gehen',
        detail: 'Vor dem Tor · Botengänge, Wäsche und eine Rückkehr',
        to: 'viertel1',
        route: 'viertel',
      },
    ],
  },
  plan: {
    day: 5,
    place: 'Bei der Fabrikuhr',
    title: 'Zwei Hälften einer Stunde',
    image: 4,
    text: (s) => [
      s.route === 'werk'
        ? 'Auf dem Fensterbrett rolle ich meinen Zettel auseinander. Von Georges Regal bis zum Tor kann ich Sam folgen. Hinter dem Tor reißt die Spur ab.'
        : 'Die Pflastersteine auf dem Weg zum Waschhof kenne ich jetzt fast auswendig. Aus dem Innern der Fabrik habe ich nur das Geräusch der Maschinen gehört.',
      'Ich zeichne den Donnerstag der vorigen Woche auf, den 12. November. An den Rand schreibe ich, von wem jede Beobachtung stammt. Wo niemand von uns war, lasse ich Platz.',
    ],
    activity: 'plan',
    choices: () => next('Sam meinen Plan zeigen', 'sam'),
  },
  sam: {
    day: 6,
    place: 'In unserer Küche',
    title: 'Der rote Saum',
    image: 10,
    text: (s) => [
      s.route === 'werk'
        ? '„Das mit George stimmt“, sagt Sam, als er die erste Hälfte sieht. Dann legt er zwei Finger auf die leere zweite. „Hier war ich bei Nell.“'
        : 'Sam fährt den Weg zum Waschhof nach. „Den hast du.“ Er tippt auf das leere Stück davor. „George hatte mich ins Magazin geschickt. Die volle Ölkanne war schwerer, als sie aussah.“',
      'Aus dem Nähkorb hängt ein roter Faden. Ich erkenne ihn plötzlich. Letzten Winter, als Sam Fieber hatte, hatte Nell ihrer Kleinen den Umhang ausgezogen und ihn über Sams Knie gelegt. Ich hatte ihn am Saum geflickt. Seitdem lag er bei uns.',
      '„Ihre Tochter saß drüben bei einer Nachbarin. Im Regen konnte Nell sie so dünn nicht heimholen. Ich hatte Nell versprochen, ihr den Umhang zum Waschhof zu bringen.“ Sam hat dafür um halb elf das Tor passiert. Um elf war er zurück.',
      '„Du hast mich die ganze Stunde suchen lassen.“ Er sieht mich an. „Du hast gesagt, du würdest nachrechnen. Ich wollte wissen, ob das auch gilt, wenn ich selbst hinausgegangen bin.“ Ich schiebe ihm das Heft hin. Zum ersten Mal liest er mit dem Finger unter meiner Schrift.',
    ],
    choices: () => [
      {
        label: '„Was darf ich morgen daraus vorlesen?“',
        to: 'verhandlung',
        flags: { asked: true },
        note: 'Ich habe Sam gefragt, was morgen von seiner Geschichte zu hören sein darf.',
      },
      {
        label: 'Ihm eine Abschrift über den Tisch schieben',
        to: 'verhandlung',
        flags: { asked: false },
        note: 'Eine Abschrift liegt bei Sam. Seine eigenen Worte gehören ihm.',
      },
    ],
  },
  verhandlung: {
    message: (s) =>
      s.flags.discreet
        ? 'Für ' +
          s.name +
          ' – Warte nach der Glocke auf mich. Ich sage die halbe Stunde selbst an. Lass den Umhang daheim. Dein Sam'
        : 'Für ' +
          s.name +
          ' – Nimm die Rechnung mit, wenn du willst. Was ich dir über den Umhang erzählt habe, bleibt hier bei uns. Sam',
    day: 7,
    place: 'Vor dem Lohnpult',
    title: 'Wessen Wort auf dem Blatt steht',
    image: 13,
    text: (s) => [
      s.flags.discreet
        ? 'Sam knöpft den Mantel zu. „Du hast gefragt, bevor du jemanden genannt hast. Ich komme mit. Ich sage dem Schreiber selbst, wann ich draußen war. Von Nell erzähle ich ihm nichts.“ Er tritt vor mir an das Pult.'
        : 'Sams Mantel bleibt am Haken. „Am Tor wurde schon genug über mich geredet. Zeig deine Zahlen, wenn du willst. Meine Geschichte erzähle ich dort heute nicht.“ Ich hatte geglaubt, er würde mitkommen. Seinen Platz in der Schlange kann ich ihm nicht freihalten.',
      s.flags.asked
        ? 'Ich habe seine Antwort auf die Innenseite des Umschlags geschrieben, wo nur ich sie lesen kann.'
        : 'In Sams Abschrift ist zwischen den beiden halben Stunden jetzt ein dicker Bleistiftstrich.',
      s.route === 'werk'
        ? s.flags.signed
          ? 'George hat den Auftrag mit seinem Zeichen bestätigt. Für die halbe Stunde drinnen steht ein Penny auf dem Spiel.'
          : 'Die Abschrift nennt die ausgegebene Ölkanne. Ohne Georges Zeichen kann der Schreiber darin noch keinen Lohnauftrag erkennen.'
        : s.flags.signed
          ? 'Adas Zeichen bestätigt den Ausgang und die Rückkehr. Was Sam vor halb elf drinnen verdiente, steht auf einem anderen Blatt.'
          : 'Die beiden Torzeiten stehen in meinem Heft. Ada hat mir erlaubt, von den Zeiten zu sprechen. Ihr Name bleibt bei mir.',
      'Vor mir klappt das Lohnbuch auf. Der Schreiber hält die Feder über die Zeile vom vergangenen Donnerstag.',
    ],
    choices: (s) => [
      {
        label:
          s.route === 'werk'
            ? 'Die halbe Stunde Werkstattarbeit vorlegen'
            : 'Die beiden Torzeiten vorlegen',
        to: 'ende',
        flags: { filed: true },
      },
      {
        label: 'Den Zettel vorerst in unserem Heft behalten',
        to: 'ende',
        flags: { filed: false },
      },
    ],
  },
};

export function endingFor(s) {
  if (!s.flags.filed) return 'heft';
  if (s.route === 'werk') return s.flags.signed ? 'nachzahlung' : 'pruefung';
  return s.flags.signed ? 'tore' : 'offen';
}

export const endings = {
  nachzahlung: {
    title: 'Ein Penny auf dem Pult',
    text: 'Der Schreiber legt neben die gestrichene Stunde einen neuen Eintrag. „Öl aus dem Magazin, auf Georges Auftrag. Eine halbe Stunde.“ Ein Penny rollt über das Holz. Meine Hand fängt ihn auf. Die andere Hälfte bleibt ohne Lohn. Auf meinem Blatt standen zwei fehlende Pence. Erst jetzt weiß ich, welchen davon ich belegen konnte.',
  },
  pruefung: {
    title: 'Die offene Zeile',
    text: 'Der Schreiber findet die Ölkanne im Magazinbuch, aber keinen Empfänger mit Namen. Er setzt einen Haken an den Rand. Am Montag will er die Materialausgabe mit dem Werkstattbuch vergleichen. Heute kommt kein Penny in die Tüte. Ich nehme das Datum für die Prüfung mit, bevor er das Buch zuklappt.',
  },
  tore: {
    title: 'Zwei Zeiten im Lohnbuch',
    text: 'Neben Adas Zeichen schreibt der Schreiber „hinaus halb elf, zurück elf“. Den Strich für die volle Stunde versieht er mit einem Fragezeichen. Am Montag soll das Magazinbuch auf den Tisch. Bis dahin bleibt unser Geld beim Betrieb. Die Sachen vom Waschhof haben im Lohnbuch keinen Namen bekommen.',
  },
  offen: {
    title: 'Der Rand meines Heftes',
    text: 'Der Schreiber möchte wissen, wer am Tor gestanden hat. Ich lasse den Namen auf meiner Zunge liegen. Er streicht nichts aus. In meiner Tasche bleiben zwei Uhrzeiten, in der Tüte fehlt das Geld. Als ich Ada auf dem Heimweg sehe, kann ich ihr ins Gesicht sagen, wer ihr Blatt gelesen hat.',
  },
  heft: {
    title: 'Eine Zeile für uns beide',
    text: 'Ich falte das Blatt, bevor der Schreiber die Feder aufsetzt. Der alte Eintrag bleibt stehen. Zu Hause ziehe ich zwei Spalten für die kommende Woche. Sam schreibt seine Aufträge diesmal selbst hinein. Wir haben keinen Penny zurückbekommen. Aber ich muss nicht mehr durch fremde Türen gehen, um zu erfahren, was mein Bruder mir sagen wollte.',
  },
};
