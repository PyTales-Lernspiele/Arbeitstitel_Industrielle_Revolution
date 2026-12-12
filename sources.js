const documents = 'https://www.gutenberg.org/files/43211/43211-h/43211-h.htm';
const edition =
  'A. E. Bland, P. A. Brown und R. H. Tawney (Hg.), English Economic History: Select Documents, 1914';

export const sources = [
  {
    scenes: ['shop', 'verhandlung', 'ende'],
    title: 'Was kosteten fünf Minuten Verspätung?',
    kind: 'Parlamentarische Untersuchung · Lohnabzug',
    claim:
      '1832 fragte ein Unterhausausschuss Samuel Coulson nach der Arbeit seiner Töchter. Er sagte, ihnen sei schon nach fünf Minuten Verspätung ein Viertel abgezogen worden. Für eine Woche mit den kürzeren Arbeitszeiten nannte er drei Schilling je Tochter. Bei den längeren Zeiten kamen nur siebeneinhalb Pence hinzu.',
    scope:
      'Coulson sprach über seine Familie in Leeds. Sams Lohnsatz, seine 60 vereinbarten Stunden, der Zettel des Schreibers und die Preise im Laden sind für diese Geschichte entworfen.',
    url: documents + '#Page_511',
    linkLabel:
      'Report on Factory Children’s Labour, 1831–32, Bd. XV, Fragen 5056–5058 und 5080–5082',
    edition,
  },
  {
    scenes: [
      'route',
      'werk2',
      'werk3',
      'viertel2',
      'viertel3',
      'sam',
      'verhandlung',
    ],
    title: 'Warum zögert eine Zeugin?',
    kind: 'Parlamentarische Untersuchung · Aussage und Risiko',
    claim:
      'Als der Aufseher seine Tochter geschlagen hatte, wollte Coulson ihn zur Rede stellen. Vor dem Ausschuss gab der Vater die Bitte der Tochter wieder: „do not go to the overlooker, for if you do we shall lose our work.“ Sie fürchtete um die Arbeit mehrerer Familienmitglieder.',
    scope:
      'Der Vater erzählt, was die Tochter ihm sagte. Das Protokoll dokumentiert ihre Befürchtung. Ob der Aufseher sie tatsächlich entlassen hätte, bleibt offen.',
    url: documents + '#Page_512',
    linkLabel:
      'Report on Factory Children’s Labour, 1831–32, Bd. XV, Frage 5073',
    edition,
  },
  {
    scenes: ['coins', 'werk2'],
    title: 'Ein Stück Stoff, ein Wochenverdienst',
    kind: 'Parlamentarische Untersuchung · Lohnformen',
    claim:
      'James Kay, Fabrikant in Bury, las 1812 die wechselnden Sätze für ein Stück derselben Tuchsorte aus seinen Büchern vor. Jeremiah Bury aus Stockport gab vor demselben Ausschuss geschätzte Wochenverdienste für Weber und Spinner an.',
    scope:
      'Ein Stücksatz bezeichnet den Betrag für eine festgelegte Arbeitsmenge. Ein Wochenverdienst bezeichnet den Ertrag einer Woche. In Sams fiktiver Rechnung lässt sich für seinen Hilfsdienst ein Zeitanteil berechnen. Kays Stücksätze stammen aus anderen Jahren und Tätigkeiten.',
    url:
      documents + '#Depression_of_Wages_and_Its_Causes_in_the_Cotton_Industry',
    linkLabel:
      'Report of Committee on Orders in Council, 1812, Bd. III, S. 218 und 267–272',
    edition,
  },
  {
    scenes: ['plan', 'ende'],
    title: 'Wer durfte im November 1835 wie lange arbeiten?',
    kind: 'Gesetzestext · Factory Act 1833',
    claim:
      'In Baumwollfabriken durften seit Januar 1834 keine Kinder unter neun arbeiten. § VIII führte die Grenze von neun Stunden täglich und 48 wöchentlich stufenweise ein. Im November 1835 galt sie für Kinder unter zwölf, ab 1836 auch für Zwölfjährige. Für die älteren Jugendlichen unter 18 lagen die Grenzen grundsätzlich bei zwölf Stunden am Tag und 69 in der Woche.',
    scope:
      'Das Gesetz bezog sich auf bestimmte Textilbetriebe, mit eigenen Ausnahmen etwa für Seide. §§ XVII–XVIII sahen vier Inspektoren mit Zutrittsrecht vor. Aus diesen Vorschriften folgt noch kein Befund darüber, wie lange eine bestimmte Person arbeitete oder welchen Lohn sie bekam.',
    url: documents + '#Factory_Act',
    linkLabel:
      '3 & 4 Will. IV c. 103, §§ I–II, VI–VIII, XVII–XX · Edition S. 594–596',
    edition,
  },
  {
    scenes: ['ende'],
    title: 'Was geschah bei Verstößen?',
    kind: 'Wirtschafts- und Sozialgeschichte · Durchsetzung',
    claim:
      'Der Historiker Edward P. Cheyney berichtet von Strafverfolgungen und Verurteilungen unter dem Gesetz von 1833. Die Inspektoren schätzten für ihr erstes Dienstjahr rund 56.000 Kinder zwischen neun und dreizehn Jahren in den Fabriken ihres Aufsichtsbereichs.',
    scope:
      'Die Schätzung betrifft das Aufsichtsgebiet insgesamt. Aus der Zahl lässt sich weder die Häufigkeit von Verstößen noch die Arbeitszeit der Kinder einer einzelnen Fabrik ablesen.',
    url: 'https://www.gutenberg.org/files/21660/21660-h/21660-h.htm#page255',
    linkLabel:
      'E. P. Cheyney, An Introduction to the Industrial and Social History of England, § 69, S. 255',
  },
  {
    scenes: ['viertel1', 'viertel2', 'viertel3'],
    title: 'Die Gassen hinter dem Tor',
    kind: 'Parlamentarische Untersuchung · Manchester',
    claim:
      'Der Arzt John Robertson beschrieb 1840 für den Ausschuss zur Gesundheit der Städte dicht hintereinander gebaute Häuserreihen und Kellerwohnungen in Manchester. Er berichtete zugleich von Fortschritten beim Pflastern und Entwässern einzelner Straßen.',
    scope:
      'Der Bericht entstand fünf Jahre nach der Spielwoche. Er gibt den Blick eines Arztes auf verschiedene Stadtteile wieder. Waschhof, Laden, Werk und ihre Wege sind erfunden.',
    url:
      documents +
      '#Description_of_the_Condition_of_Manchester_by_John_Robertson_Surgeon',
    linkLabel:
      'Report of Committee on Health of Towns, 1840, Bd. XI, Anhang II, S. 221–222',
    edition,
  },
  {
    scenes: ['werk1'],
    title: 'Was lässt sich am Maschinenkopf wahrnehmen?',
    kind: 'Technische Forschung · Baumwollspinnerei',
    claim:
      'Der Maschinenbauingenieur Joseph Nasmith verglich 1890 ältere Spindeln mit neueren. Bei den Spinnmaschinen von 1834 nannte er bis zu 4.500 Umdrehungen in der Minute und beschrieb stärkere Schwingungen als bei den späteren Modellen.',
    scope:
      'Nasmith schreibt rückblickend über die Technik. Der Grundriss, die hörbaren Riemenschläge und die Reichweite der Stimmen im Spiel gehören zur Rekonstruktion dieses erdachten Betriebs.',
    url: 'https://github.com/GITenberg/Modern-Cotton-Spinning-Machinery-Its-principles-and-construction_57586/blob/804738d4fb3dc0d15a712cbcf8454bfbf0c5bbe4/57586-0.txt#L445-L452',
    linkLabel:
      'J. Nasmith, Modern Cotton Spinning Machinery, 1890, Kap. I, § 9',
  },
  {
    scenes: ['werk1'],
    title: 'Den Antrieb während des Laufens reinigen',
    kind: 'Gesetzestext · Factory Act 1844',
    claim:
      'Neun Jahre nach Sams Zahltag untersagte § XX Kindern und Jugendlichen, das laufende Antriebsgetriebe zu reinigen. § XXI schrieb Schutzvorrichtungen für bestimmte Antriebsteile vor.',
    scope:
      'Diese Bestimmungen galten erst 1844. Die Skizze des Betriebs im Spiel veranschaulicht einen erfundenen Grundriss und die Wahrnehmung der Figuren.',
    url: documents + '#Factory_Acta',
    linkLabel: '7 & 8 Vict. c. 15, §§ XX–XXI · Edition S. 612–613',
    edition,
  },
  {
    id: 'outlook',
    scenes: ['ende'],
    title: 'Wann kamen die zehn Stunden?',
    kind: 'Wirtschafts- und Sozialgeschichte · Rückblick',
    claim:
      '1844 dehnte sich die Arbeitszeitbegrenzung in den erfassten Fabriken auf erwachsene Frauen aus. Erst 1847 verabschiedete das Parlament den Ten Hours Act für Frauen und Jugendliche. Das war zwölf Jahre nach der Spielwoche.',
    scope:
      'Der Historiker Edward P. Cheyney beschreibt auch, wie die Arbeitsabläufe von Männern, Frauen und Kindern zusammenhingen. Für erwachsene Männer sah das Gesetz von 1847 keine eigene Zehnstundengrenze vor.',
    url: 'https://www.gutenberg.org/files/21660/21660-h/21660-h.htm#page256',
    linkLabel:
      'E. P. Cheyney, An Introduction to the Industrial and Social History of England, § 69, S. 255–256',
  },
  {
    scenes: ['coins', 'shop'],
    title: 'Zwölf Pence ergeben einen Schilling',
    kind: 'Historische Rechnungsforschung · Recheneinheiten',
    claim:
      'Im englischen Rechnungssystem ergeben zwölf Pence einen Schilling und zwanzig Schilling ein Pfund. So lassen sich eine Lohntüte und ihre einzelnen Münzen im gleichen Maß zählen.',
    scope:
      'Jesse Sadler erklärt die englische Einteilung in seinem Forschungsmanuskript zur Auswertung historischer Rechnungsbücher. Das Verhältnis der Einheiten allein verrät noch nichts über die Kaufkraft.',
    url: 'https://github.com/jessesadler/debkeepr-article/blob/96e3592cfd447b6cb7fd1a3f4b5863c6df10367c/README.md#L8',
    linkLabel:
      'J. Sadler, Analyzing and Visualizing Non-Decimal Currencies, Abstract',
  },
  {
    scenes: ['coins'],
    title: 'Welche Münzen liegen auf dem Tisch?',
    kind: 'Numismatik · Prägungen von William IV.',
    claim:
      'Llewellynn Jewitts Münzkatalog verzeichnet für William IV. unter anderem die silberne Halbkrone, Schillinge und Sixpences sowie den kupfernen Penny. Ein Sixpence zählt sechs Pence, eine Halbkrone zwei Schilling und sechs Pence.',
    scope:
      'Das Spiel stellt die Münzen als beschriftete Rechenstücke dar. Ihre Kaufkraft ist eine andere Frage als ihr Nennwert.',
    url: 'https://github.com/GITenberg/English-Coins-and-Tokens-with-a-Chapter-on-Greek-and-Roman-Coins_51302/blob/98c0f734eae8dcd29d64dcaa5522ab57c145a7bf/51302-0.txt#L2852-L2870',
    linkLabel:
      'L. Jewitt, English Coins and Tokens, 1886, Abschnitt „William IV. (1830 to 1837.)“',
  },
];
