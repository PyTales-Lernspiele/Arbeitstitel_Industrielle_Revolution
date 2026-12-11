const story = {
  "title": "Unter der Fabrikuhr",
  "subtitle": "Wer zählt die verlorene Stunde?",
  "period": "Manchester · 1833–1834",
  "role": "Manchester · ab 1833 · Eine spielbare historische Erzählung",
  "intro": "Sams Lohntüte liegt offen auf dem Tisch. „Hier fehlt meine Stunde“, sagt er. Ellen kann nachzählen, wie viele Münzen fehlen. Ob die Familie das Geld bekommt, hängt aber davon ab, wo Sam war und wer es bezeugen kann. Am nächsten Zahltag braucht sie mehr als eine Vermutung.",
  "images": [
    "Frachtkähne am Kanal zwischen Fabriken.",
    "Arbeiterinnen an Textilmaschinen.",
    "Kinder im Unterricht in einer Industriestadt.",
    "Arbeiterhäuser vor rauchenden Schornsteinen.",
    "Die Baumwollfabrik am Kanal.",
    "Ein Mechaniker und Arbeiterinnen an einer ruhenden Maschine.",
    "Die Schichtabrechnung am Tisch des Schreibers.",
    "Der Weg von der Fabrik zur Schule.",
    "Schiefertafeln in einer Unterrichtsstunde.",
    "Eine Arbeiterfamilie an ihrem Küchentisch.",
    "Ellen und Sam betrachten den Lohn.",
    "Eine stillstehende Reihe von Spinnmaschinen.",
    "Sam zeigt den Schulweg durch die Industriestadt.",
    "Zwei Geschwister prüfen eine Abrechnung mit einem Schreiber."
  ],
  "sources": [
    [
      "UK Parliament",
      "The 1833 Factory Act",
      "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/",
      ""
    ],
    [
      "Science and Industry Museum Manchester",
      "Baumwolle, Technik und Stadtgeschichte",
      "https://www.scienceandindustrymuseum.org.uk/",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Die Uhr über dem Tor",
      "title": "Den Pförtner fragen",
      "art": 1,
      "text": "Er erinnert sich an Sams nassen Mantel. In welche Abteilung der Junge ging, weiß er nicht.",
      "note": "Textilfabriken prägten Manchester und sein Umland. Lohn, Arbeitszeit und Kinderarbeit wurden zu politischen Streitfragen.",
      "choices": [
        {
          "label": "Die Abteilungen abgehen",
          "result": "Eine Spinnerin hat Sam an der Spule gesehen.",
          "target": "weg-1"
        },
        {
          "label": "Die Ankunft schriftlich festhalten",
          "result": "Der Pförtner bestätigt wenigstens die Zeit am Tor.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Die Uhr über dem Tor",
      "title": "Die Lohntüte öffnen",
      "art": 1,
      "text": "In der Tüte fehlt genau eine Schicht, doch daneben steht zusätzlich ein Abzug. Deine Mutter kann die Kürzel nicht lesen.",
      "note": "Textilfabriken prägten Manchester und sein Umland. Lohn, Arbeitszeit und Kinderarbeit wurden zu politischen Streitfragen.",
      "choices": [
        {
          "label": "Mit einer älteren Arbeiterin rechnen",
          "result": "Sie trennt den Abzug für Material vom fehlenden Zeitlohn.",
          "target": "weg-1"
        },
        {
          "label": "Den Zahltag vergleichen",
          "result": "Ein Nachbar zeigt seine Tüte. Bei ihm steht die Schicht unter dem folgenden Tag.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Manchester",
      "title": "Die Uhr über dem Tor",
      "art": 10,
      "text": "Manchester, 1833. Als Ellen vom Kanal zum Fabriktor läuft, hört sie die Glocke. Ihr jüngerer Bruder Sam ist schon vorgegangen. Heute fehlt sein Name auf der Lohnliste. Zu Hause wird jede Münze für die Miete gebraucht.",
      "note": "Textilfabriken prägten Manchester und sein Umland. Lohn, Arbeitszeit und Kinderarbeit wurden zu politischen Streitfragen.",
      "choices": [
        {
          "label": "Den Pförtner fragen",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Die Lohntüte öffnen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Der Lohn eines Kindes",
      "title": "Die einzelnen Abzüge lesen",
      "art": 3,
      "text": "Eine Kürzung wird mit Material begründet. Ein anderer Betrag stammt aus einem Vorschuss für Kohle.",
      "note": "Stücklohn, Zeitlohn und Abzüge unterschieden sich nach Betrieb und Tätigkeit. Nomineller Lohn allein zeigt den Lebensstandard kaum.",
      "choices": [
        {
          "label": "Den Vorschuss herausrechnen",
          "result": "Du siehst, welcher Teil des Lohns längst als Wärme im Ofen angekommen ist.",
          "target": "weg-2"
        },
        {
          "label": "Nach dem Materialbeleg fragen",
          "result": "Der Schreiber muss erklären, wer den Schaden zugeordnet hat.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Der Lohn eines Kindes",
      "title": "Die Preise am Kanal vergleichen",
      "art": 3,
      "text": "Der Kohlenhändler nennt einen günstigeren Preis, wenn ihr mehr auf einmal kauft. Mutter hat nur Geld für eine kleine Menge.",
      "note": "Stücklohn, Zeitlohn und Abzüge unterschieden sich nach Betrieb und Tätigkeit. Nomineller Lohn allein zeigt den Lebensstandard kaum.",
      "choices": [
        {
          "label": "Den Wochenbedarf berechnen",
          "result": "Eine große Lieferung wäre billiger, aber jetzt nicht bezahlbar.",
          "target": "weg-2"
        },
        {
          "label": "Mit der Nachbarin zusammen bestellen",
          "result": "Ihr teilt die Menge und müsst das Gewicht beim Abladen genau vergleichen.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Manchester",
      "title": "Der Lohn eines Kindes",
      "art": 3,
      "text": "Am Abend ordnet Mutter Sams alte Lohntüten. Auf einer ist der Bruttobetrag höher, trotzdem blieb weniger für die Familie. Der Zimmerwirt fragt schon wieder nach der Miete.",
      "note": "Stücklohn, Zeitlohn und Abzüge unterschieden sich nach Betrieb und Tätigkeit. Nomineller Lohn allein zeigt den Lebensstandard kaum.",
      "choices": [
        {
          "label": "Die einzelnen Abzüge lesen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Die Preise am Kanal vergleichen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Wessen Stunde zählt?",
      "title": "In der Spinnerei mit George bleiben",
      "art": 1,
      "text": "George zeigt dir eine Maschine, die gestern eine Stunde stillstand. Stillstand erscheint in keinem Arbeiterlohn, wenn er als Verspätung gilt.",
      "note": "Der Factory Act von 1833 regelte Kinderarbeit in vielen Textilfabriken und schuf eine staatliche Fabrikinspektion.",
      "choices": [
        {
          "label": "Die Zeiten an der Uhr notieren",
          "result": "George nimmt dich bei der nächsten Überprüfung mit.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Mit der Spinnerin sprechen",
          "result": "Sie erinnert sich an den Moment, als der Riemen stehenblieb.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Wessen Stunde zählt?",
      "title": "Den Kindern zur Schule folgen",
      "art": 1,
      "text": "Sam hat eine Schulbescheinigung in der Tasche. Ob die Stunden tatsächlich stattfanden, lässt sich an dem Blatt kaum erkennen.",
      "note": "Der Factory Act von 1833 regelte Kinderarbeit in vielen Textilfabriken und schuf eine staatliche Fabrikinspektion.",
      "choices": [
        {
          "label": "Die Lehrerin nach dem Tag fragen",
          "result": "Du vereinbarst mit ihr, die nächste Woche zu vergleichen.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Die Kinder ihren Weg erzählen lassen",
          "result": "Sam zeigt dir, wie weit er zwischen Tor und Schulstube laufen muss.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Manchester",
      "title": "Wessen Stunde zählt?",
      "art": 1,
      "text": "Im Frühjahr 1834 liegt die erste strittige Abrechnung noch immer bei deiner Mutter. Neue Regeln für Kinderarbeit sind in Kraft. Eine Nachbarin will die Zeiten der Kinder verfolgen; der Mechaniker George sucht Hilfe beim Abgleich mit den Zeiten der Maschinen. Beide Wege könnten erklären, wie das fehlende Geld verschwand.",
      "note": "Der Factory Act von 1833 regelte Kinderarbeit in vielen Textilfabriken und schuf eine staatliche Fabrikinspektion.",
      "choices": [
        {
          "label": "In der Spinnerei mit George bleiben",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Den Kindern zur Schule folgen",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Das stehende Rad",
      "title": "Den Eintrag suchen",
      "art": 1,
      "text": "Im Schrank liegen Hefte nach Kalenderwochen. Der Eintrag erwähnt einen Riemen, aber keinen Zeitpunkt.",
      "note": "Dampfkraft und Transmissionen ermöglichten gemeinsamen Antrieb. Ein Defekt konnte viele Arbeitsplätze zugleich betreffen.",
      "choices": [
        {
          "label": "Die Uhrzeit durch Zeugen ergänzen",
          "result": "Zwei Frauen bestätigen die Unterbrechung vor der Pause.",
          "target": "weg-4"
        },
        {
          "label": "Den Maschinentyp ergänzen",
          "result": "George erkennt, welche Reihe von der Störung betroffen war.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Das stehende Rad",
      "title": "Bei den Wartenden bleiben",
      "art": 1,
      "text": "Eine Arbeiterin wird nach Stück bezahlt. Auch ohne eigenen Fehler schrumpft ihr Tagesverdienst.",
      "note": "Dampfkraft und Transmissionen ermöglichten gemeinsamen Antrieb. Ein Defekt konnte viele Arbeitsplätze zugleich betreffen.",
      "choices": [
        {
          "label": "Ihre Stückzahl vor und nachher zählen",
          "result": "Du kannst den Ausfall anhand fertiger Spulen erklären.",
          "target": "weg-4"
        },
        {
          "label": "Einen gemeinsamen Bericht vereinbaren",
          "result": "Mehrere Frauen nennen denselben Beginn der Pause.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Manchester",
      "title": "Das stehende Rad",
      "art": 1,
      "text": "Deine erste Aufschlüsselung liegt beim Schreiber. Jetzt steht eine andere Reihe still. Ihr könnt prüfen, ob der Betrieb beim zweiten Mal wieder denselben Fehler macht. Mary zeigt auf die stehende Welle. Der Aufseher will die verlorene Zeit an den Tag anhängen.",
      "note": "Dampfkraft und Transmissionen ermöglichten gemeinsamen Antrieb. Ein Defekt konnte viele Arbeitsplätze zugleich betreffen.",
      "choices": [
        {
          "label": "Den Eintrag suchen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Bei den Wartenden bleiben",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Die Eltern erhalten ein Werkzeug, mit dem sie weitere Tüten prüfen können.",
        "bogen-0-10:1": "Georges Name steht unter dem Teil, den er selbst geprüft hat."
      },
      "previousText": "Mitten in der Schicht steht die Reihe still. Die Arbeiterinnen warten. Der Aufseher will die verlorene Zeit am Abend anhängen. George sucht nach der letzten Wartungsnotiz."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Der Stoff mit dem Fehler",
      "title": "Die Garne vergleichen",
      "art": 1,
      "text": "Auf einer Spule ist der Faden merklich ungleichmäßig. Die Lieferung lässt sich am Knoten erkennen.",
      "note": "Qualitätskontrollen beeinflussten Löhne und Verkaufspreise. Verantwortung für Ausschuss war umstritten.",
      "choices": [
        {
          "label": "Ein Muster zurückbehalten",
          "result": "Der Fehler bleibt auch nach dem Verkauf des übrigen Stoffes sichtbar.",
          "target": "weg-5"
        },
        {
          "label": "Eine erfahrene Weberin fragen",
          "result": "Sie zeigt dir, dass der Streifen bei jeder Drehung wiederkehrt.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Der Stoff mit dem Fehler",
      "title": "Die Rechnung anhalten",
      "art": 1,
      "text": "Sam fürchtet den Abzug schon an diesem Freitag. Der Schreiber braucht einen Grund für eine Frist.",
      "note": "Qualitätskontrollen beeinflussten Löhne und Verkaufspreise. Verantwortung für Ausschuss war umstritten.",
      "choices": [
        {
          "label": "George als Zeugen nennen",
          "result": "Der Schreiber lässt die Spalte bis zur Besichtigung offen.",
          "target": "weg-5"
        },
        {
          "label": "Teilbeträge auseinanderrechnen",
          "result": "Ein Teil des angeblichen Fehlbetrags gehört zur vorigen Lieferung.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Manchester",
      "title": "Der Stoff mit dem Fehler",
      "art": 1,
      "text": "Ein Stofffehler bringt Sam erneut in Verdacht. Die Notiz über die ausgefallene Stunde zeigt, dass mehrere Menschen und Maschinen an einer Bahn beteiligt waren. Im Stoff läuft ein dünner Streifen. Ein Händler verlangt Ersatz, und der jüngste Arbeiter soll zahlen.",
      "note": "Qualitätskontrollen beeinflussten Löhne und Verkaufspreise. Verantwortung für Ausschuss war umstritten.",
      "choices": [
        {
          "label": "Die Garne vergleichen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Die Rechnung anhalten",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Ein Händler hält eine Bahn gegen das Fenster. Quer hindurch läuft ein dünner Streifen. Die Werkleitung will den Schaden dem jüngsten Arbeiter anrechnen."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Der Auftrag aus Liverpool",
      "title": "Mit dem Lagerhalter rechnen",
      "art": 0,
      "text": "Er kann die Restbestände auf mehrere Schichten verteilen. Für jede Schicht bleiben weniger Spulen.",
      "note": "Britische Baumwollindustrie war eng mit Plantagenwirtschaft und Sklaverei in den USA verbunden. Die Abschaffung im britischen Empire beseitigte diese Verflechtung nicht.",
      "choices": [
        {
          "label": "Die vorhandenen Ballen abzählen",
          "result": "Das neue Blatt nennt Mengen statt bloßer Lieferhoffnungen.",
          "target": "weg-9"
        },
        {
          "label": "Die Frachtzeichen abschreiben",
          "result": "Dein Bericht führt vom Fabriktor bis zum Hafen und zur Herkunft der Ware.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Der Auftrag aus Liverpool",
      "title": "Mit den Familien beraten",
      "art": 0,
      "text": "Eine kurze Schicht bedeutet weniger Lohn. Eine lange Nachtschicht lässt kaum Zeit für Schlaf.",
      "note": "Britische Baumwollindustrie war eng mit Plantagenwirtschaft und Sklaverei in den USA verbunden. Die Abschaffung im britischen Empire beseitigte diese Verflechtung nicht.",
      "choices": [
        {
          "label": "Den Vorschuss erfragen",
          "result": "Einige Familien überbrücken die Lücke, müssen aber später zurückzahlen.",
          "target": "weg-9"
        },
        {
          "label": "Eine feste Ankündigungszeit verlangen",
          "result": "Die Familien erfahren künftig wenigstens am Vortag, wann das Tor öffnet.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Manchester",
      "title": "Der Auftrag aus Liverpool",
      "art": 0,
      "text": "Eure Aufzeichnungen unterscheiden inzwischen Arbeitszeit und Stillstand. Nun bleibt die Maschine stehen, weil aus Liverpool keine Baumwolle ankommt. Der Lieferweg reicht weit über Manchester hinaus. Der Brief aus Liverpool meldet eine verspätete Lieferung. Er verweist auch auf eine Lieferkette, die von versklavten Menschen auf amerikanischen Plantagen abhing.",
      "note": "Britische Baumwollindustrie war eng mit Plantagenwirtschaft und Sklaverei in den USA verbunden. Die Abschaffung im britischen Empire beseitigte diese Verflechtung nicht.",
      "choices": [
        {
          "label": "Mit dem Lagerhalter rechnen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Mit den Familien beraten",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Zwei Frauen bestätigen die Unterbrechung vor der Pause.",
        "weg-3-0:1": "George erkennt, welche Reihe von der Störung betroffen war.",
        "weg-3-1:0": "Du kannst den Ausfall anhand fertiger Spulen erklären.",
        "weg-3-1:1": "Mehrere Frauen nennen denselben Beginn der Pause."
      },
      "previousText": "Ein Brief meldet verspätete Baumwolle. Der Fabrikant will nach Ankunft länger laufen lassen. George zeigt auf die Frachtzeichen aus Amerika. Ohne die Arbeit versklavter Menschen dort käme ein großer Teil dieser Baumwolle nie hier an."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Zwei Stunden Unterricht",
      "title": "Mit der Lehrerin zählen",
      "art": 2,
      "text": "Sie unterrichtet zwei Gruppen hintereinander. Der Aufseher hat ihre Zeiten zusammengezogen.",
      "note": "Das Gesetz von 1833 koppelte für bestimmte Altersgruppen Fabrikarbeit und Schulbesuch. Durchsetzung und Unterrichtsqualität blieben unterschiedlich.",
      "choices": [
        {
          "label": "Getrennte Blätter anlegen",
          "result": "Jetzt lässt sich jede Gruppe einer Zeit zuordnen.",
          "target": "weg-7"
        },
        {
          "label": "Die Ankunft der Kinder notieren",
          "result": "Du zeigst, wie viel vom Unterricht auf dem Weg verloren geht.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Zwei Stunden Unterricht",
      "title": "Sam beim Lesen helfen",
      "art": 2,
      "text": "Die Buchstaben seines Namens erkennt er. Bei Stunden und Schicht verwechselt er zwei Ziffern.",
      "note": "Das Gesetz von 1833 koppelte für bestimmte Altersgruppen Fabrikarbeit und Schulbesuch. Durchsetzung und Unterrichtsqualität blieben unterschiedlich.",
      "choices": [
        {
          "label": "Seinen Stundenplan zeichnen",
          "result": "Sam kann den Weg durch den Tag nun selbst erklären.",
          "target": "weg-7"
        },
        {
          "label": "Die Tafel teilen",
          "result": "Ein zweites Kind liest mit und entdeckt einen Fehler auf seinem eigenen Blatt.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Manchester",
      "title": "Zwei Stunden Unterricht",
      "art": 2,
      "text": "Nachdem ihr Sams Weg zum ersten Mal rekonstruiert habt, will die Lehrerin wissen, ob die übrigen Kinder dieselben Minuten verlieren. Eure Beobachtung wird an einer weiteren Gruppe geprüft. Drei Kinder teilen eine Tafel. Auf Sams Zettel stehen die Stunden bereits als erledigt, bevor der Unterricht begonnen hat.",
      "note": "Das Gesetz von 1833 koppelte für bestimmte Altersgruppen Fabrikarbeit und Schulbesuch. Durchsetzung und Unterrichtsqualität blieben unterschiedlich.",
      "choices": [
        {
          "label": "Mit der Lehrerin zählen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Sam beim Lesen helfen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Sam kann künftig selbst nachlesen, was über seine Zeit bestätigt wurde.",
        "bogen-1-10:1": "Mehrere Familien können später sehen, ob sich derselbe Fehler wiederholt."
      },
      "previousText": "In der Schulstube teilen sich drei Kinder eine Tafel. Auf Sams Zettel stehen für heute schon die vollen Stunden. Der Lehrer kam gerade erst herein."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Eine Frage des Alters",
      "title": "Mit der Mutter zur Pfarrei gehen",
      "art": 2,
      "text": "Der Geistliche muss mehrere Einträge mit gleichem Nachnamen unterscheiden.",
      "note": "Altersnachweise waren bei der Durchsetzung von Arbeitszeitgrenzen wichtig. Die staatliche Zivilregistrierung begann in England und Wales 1837.",
      "choices": [
        {
          "label": "Den Namen der Eltern vergleichen",
          "result": "Ihr findet einen passenden Taufeintrag und lasst ihn abschreiben.",
          "target": "weg-8"
        },
        {
          "label": "Eine Zeugin dazuholen",
          "result": "Die Nachbarin erinnert sich an die Geburt und hilft beim Eingrenzen.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Eine Frage des Alters",
      "title": "Den Aufseher um Aufschub bitten",
      "art": 2,
      "text": "Ohne Arbeit fehlt der Familie Geld. Eine falsch lange Schicht kann das Kind erschöpfen.",
      "note": "Altersnachweise waren bei der Durchsetzung von Arbeitszeitgrenzen wichtig. Die staatliche Zivilregistrierung begann in England und Wales 1837.",
      "choices": [
        {
          "label": "Die kürzere Gruppe vorschlagen",
          "result": "Das Mädchen arbeitet kürzer, bis der Nachweis eintrifft.",
          "target": "weg-8"
        },
        {
          "label": "Eine schriftliche Frist verlangen",
          "result": "Die Mutter weiß jetzt, bis wann sie einen Beleg braucht.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Manchester",
      "title": "Eine Frage des Alters",
      "art": 2,
      "text": "Der Schulzettel hilft Sam. Ein anderes Kind hat nicht einmal einen brauchbaren Altersnachweis. Dieselbe Regel entscheidet deshalb für zwei Kinder ganz verschieden. Der Aufseher möchte ein Mädchen nach seiner Größe einer älteren Gruppe zuteilen. Die Mutter erinnert sich an die Taufe.",
      "note": "Altersnachweise waren bei der Durchsetzung von Arbeitszeitgrenzen wichtig. Die staatliche Zivilregistrierung begann in England und Wales 1837.",
      "choices": [
        {
          "label": "Mit der Mutter zur Pfarrei gehen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Den Aufseher um Aufschub bitten",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Ein Mädchen hat keine Bescheinigung bei sich. Der Aufseher will es nach der Größe einer älteren Gruppe zuteilen. Die Mutter kennt die Taufe, aber nicht das Amtsformular."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Der Raum hinter der Schenke",
      "title": "Den Sonntag prüfen",
      "art": 2,
      "text": "Der Wirt bietet den Raum am freien Nachmittag. Manche Familien brauchen die Kinder gerade dann zu Hause.",
      "note": "Arbeiterbildung stützte sich auch auf Vereine, Lesekreise und gegenseitige Hilfe.",
      "choices": [
        {
          "label": "Eine kurze Stunde verabreden",
          "result": "Sam kommt ausgeruht und ist zum Abendessen zurück.",
          "target": "weg-9"
        },
        {
          "label": "Material zum Mitnehmen machen",
          "result": "Auch Kinder ohne freien Nachmittag bekommen Buchstaben zum Üben.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Der Raum hinter der Schenke",
      "title": "Die ältere Gruppe ansprechen",
      "art": 2,
      "text": "Eine Weberin kann rechnen, ein Heizer liest gut. Beide haben verschiedene freie Abende.",
      "note": "Arbeiterbildung stützte sich auch auf Vereine, Lesekreise und gegenseitige Hilfe.",
      "choices": [
        {
          "label": "Die Aufgaben verteilen",
          "result": "Jede Person übernimmt einen überschaubaren Teil.",
          "target": "weg-9"
        },
        {
          "label": "Paarweise lernen",
          "result": "Sam hat künftig eine vertraute Person, der er eine Frage stellen kann.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Manchester",
      "title": "Der Raum hinter der Schenke",
      "art": 2,
      "text": "Sam liest inzwischen seine eigenen Zettel. Nach der Arbeit wollen andere Familien wissen, wie er das gelernt hat. Die fehlenden Stunden Schlaf werden dabei zum nächsten Konflikt. In der Schenke gibt es einen freien Raum. Sam würde gern lesen, schläft aber nach einer langen Schicht fast im Sitzen ein.",
      "note": "Arbeiterbildung stützte sich auch auf Vereine, Lesekreise und gegenseitige Hilfe.",
      "choices": [
        {
          "label": "Den Sonntag prüfen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Die ältere Gruppe ansprechen",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Jetzt lässt sich jede Gruppe einer Zeit zuordnen.",
        "weg-6-0:1": "Du zeigst, wie viel vom Unterricht auf dem Weg verloren geht.",
        "weg-6-1:0": "Sam kann den Weg durch den Tag nun selbst erklären.",
        "weg-6-1:1": "Ein zweites Kind liest mit und entdeckt einen Fehler auf seinem eigenen Blatt."
      },
      "previousText": "Ein Lesekreis möchte abends rechnen und lesen üben. Sam würde gern kommen, schläft aber am Tisch ein. Ihr könnt nicht einfach mehr Stunden in seinen Tag packen."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Besuch am Tor",
      "title": "Eine Zeitlinie vorlegen",
      "art": 3,
      "text": "Vom ersten Glockenschlag bis zur Auszahlung ordnest du Belege nach Zeit. Eine Stunde bleibt strittig.",
      "note": "Inspektoren sollten die Regeln kontrollieren. Aussagen von Beschäftigten und die Bücher des Betriebs konnten voneinander abweichen.",
      "choices": [
        {
          "label": "Die Lücke offen benennen",
          "result": "Der Inspektor vermerkt eine offene Frage statt eines falschen Schlusses.",
          "target": "weg-10"
        },
        {
          "label": "Sam selbst sprechen lassen",
          "result": "Er nennt den Weg zur Schulstube, den die Bücher nicht zeigen.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Besuch am Tor",
      "title": "Die Familien zusammenbringen",
      "art": 3,
      "text": "Eine Frau fürchtet um ihre Stelle. Ein anderer Vater will vor allen sprechen. Ihr müsst entscheiden, wie Namen in den Bericht gelangen.",
      "note": "Inspektoren sollten die Regeln kontrollieren. Aussagen von Beschäftigten und die Bücher des Betriebs konnten voneinander abweichen.",
      "choices": [
        {
          "label": "Nur mit Einverständnis zitieren",
          "result": "Eine wichtige Beobachtung bleibt anonym und muss durch weitere Belege gestützt werden.",
          "target": "weg-10"
        },
        {
          "label": "Zwei freiwillige Sprecher wählen",
          "result": "Niemand muss vor den Besitzer treten, der das nicht möchte.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Manchester",
      "title": "Besuch am Tor",
      "art": 3,
      "text": "Euer privater Streit um eine Tüte erreicht jetzt den Menschen, der die neuen Fabrikregeln kontrollieren soll. Er wird nur einen Teil eurer Unterlagen in der kurzen Besuchszeit lesen. Der Inspektor nimmt sich nur kurz Zeit. Er kennt weder eure Familie noch Sams Weg durch den Tag.",
      "note": "Inspektoren sollten die Regeln kontrollieren. Aussagen von Beschäftigten und die Bücher des Betriebs konnten voneinander abweichen.",
      "choices": [
        {
          "label": "Eine Zeitlinie vorlegen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Die Familien zusammenbringen",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Deine Notizen zur Hallenuhr geben dem Inspektor einen Zeitpunkt, den er mit dem Lohnbuch vergleichen kann.",
        "weg-2-0:1": "Die Spinnerin erinnert sich an die Unterbrechung aus eigener Anschauung. Du hast gelernt, warum ihre Aussage neben dem Buch gehört.",
        "weg-2-1:0": "Die Lehrerin kann für Unterrichtszeit sprechen. Du kannst ergänzen, wie lange Sam zwischen Tor und Schule unterwegs war.",
        "weg-2-1:1": "Sams Beschreibung seines Weges unterscheidet sich von einer fertigen Schulbescheinigung. Der Inspektor wird beide Angaben brauchen."
      },
      "previousText": "Der Inspektor kommt ins Viertel. Er hat viele Betriebe zu sehen und wenig Zeit für euren Fall. Auf dem Tisch liegt noch immer die Frage, warum Sam damals ohne Schicht eingetragen wurde."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Der Brief an die Zeitung",
      "title": "Sam den Entwurf vorlesen",
      "art": 1,
      "text": "Er erinnert sich deutlich an die Tafel und an die Zeit, die ihm auf dem Weg verloren ging.",
      "note": "Zeitungsberichte konnten Missstände sichtbar machen. Zuspitzung konnte zugleich die Erfahrung einzelner Menschen verzerren.",
      "choices": [
        {
          "label": "Seine Korrektur aufnehmen",
          "result": "Der Bericht benennt schlechten Zugang statt völlig fehlenden Unterrichts.",
          "target": "weg-11"
        },
        {
          "label": "Seinen Namen zurückhalten",
          "result": "Seine Geschichte bleibt beschreibbar, ohne ihn im Betrieb kenntlich zu machen.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Der Brief an die Zeitung",
      "title": "Den Bericht mit den Zeiten vergleichen",
      "art": 1,
      "text": "Der Satz über lange Arbeit stimmt für manche Tage, nicht für alle Wochen gleich.",
      "note": "Zeitungsberichte konnten Missstände sichtbar machen. Zuspitzung konnte zugleich die Erfahrung einzelner Menschen verzerren.",
      "choices": [
        {
          "label": "Eine Beispielwoche drucken",
          "result": "Die Leser können die Zahlen nachrechnen.",
          "target": "weg-11"
        },
        {
          "label": "Die Unterschiede erklären",
          "result": "Der Text macht sichtbar, warum ein Durchschnitt den schlimmsten Tag verdeckt.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Der Brief an die Zeitung",
      "title": "Die alten Abzüge aus der Tüte beilegen",
      "art": 1,
      "text": "Eure erste Rechnung liegt noch in der Küchenschublade. Der Zeitungstext nennt einen Gesamtbetrag als Strafe. Tatsächlich war darin ein Vorschuss für Kohle enthalten. Gerade deshalb lohnt die genaue Trennung.",
      "note": "Zeitungsberichte konnten Missstände sichtbar machen. Zuspitzung konnte zugleich die Erfahrung einzelner Menschen verzerren.",
      "choices": [
        {
          "label": "Die Zahlen öffentlich korrigieren",
          "result": "Die Kritik am unbelegten Abzug bleibt bestehen und wird genauer.",
          "target": "weg-11"
        },
        {
          "label": "Der Redaktion eine Rechnung zeigen",
          "result": "Der Redakteur kann selbst nachzählen, wie viel am Ende wirklich fehlte.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Manchester",
      "title": "Der Brief an die Zeitung",
      "art": 1,
      "text": "Nach dem Besuch hat jemand die Geschichte von Sam weitergetragen. Beim Lesen merkst du, dass aus einer genauen Beobachtung ein falscher Zeitungsbericht werden kann. Im Zeitungsentwurf hat Sam angeblich nie eine Schule besucht. Er selbst erkennt sich in dieser Geschichte nicht wieder.",
      "note": "Zeitungsberichte konnten Missstände sichtbar machen. Zuspitzung konnte zugleich die Erfahrung einzelner Menschen verzerren.",
      "choices": [
        {
          "label": "Sam den Entwurf vorlesen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Den Bericht mit den Zeiten vergleichen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die alten Abzüge aus der Tüte beilegen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Nach dem Inspektorbesuch will eine Zeitung über die Fabrik berichten. In ihrem Entwurf ist aus Sam ein Kind geworden, das angeblich niemals Unterricht hatte. So einfach war sein Weg nicht."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Die nächste Lohntüte",
      "title": "In der Halle weiterzählen",
      "art": 13,
      "text": "George hängt eine neue Tafel neben die Uhr. Ihr könnt selbst bestimmen, welchen Unterschied sie sichtbar macht.",
      "note": "Reformen veränderten Fabrikarbeit schrittweise. Ein einzelner Bescheid konnte weder Kinderarmut noch Abhängigkeit vom Lohn beenden.",
      "choices": [
        {
          "label": "Stillstand getrennt anschreiben",
          "result": "Bei der nächsten Unterbrechung zählt die Uhr für alle gleich.",
          "target": "schluss-0"
        },
        {
          "label": "Abzüge mit Gründen eintragen",
          "result": "Die Arbeiterinnen können die neue Lohntüte mit dem Eintrag vergleichen.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Die nächste Lohntüte",
      "title": "Im Lesekreis bleiben",
      "art": 13,
      "text": "Sam rückt dir einen Stuhl hin. Andere Familien bringen eigene Zettel mit, die sie kaum entziffern können.",
      "note": "Reformen veränderten Fabrikarbeit schrittweise. Ein einzelner Bescheid konnte weder Kinderarmut noch Abhängigkeit vom Lohn beenden.",
      "choices": [
        {
          "label": "Eine offene Rechenstunde beginnen",
          "result": "Aus deiner einzelnen Tüte entsteht eine regelmäßige gegenseitige Hilfe.",
          "target": "schluss-1"
        },
        {
          "label": "Eine Abschrift für jede Familie machen",
          "result": "Die Zettel wandern zurück in die Küchen, wo die Entscheidungen über die Miete fallen.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Manchester",
      "title": "Die nächste Lohntüte",
      "art": 13,
      "text": "Eine Zahlung ist da, doch über den Rest muss der Schreiber noch entscheiden. Jetzt zählt der Nachweis, den ihr in der Maschinenhalle oder auf dem Schulweg tatsächlich gewonnen habt. Sam bringt die Unterlagen zum Schreiber. Diesmal kann er selbst lesen, was neben seiner Arbeitszeit steht.",
      "note": "Reformen veränderten Fabrikarbeit schrittweise. Ein einzelner Bescheid konnte weder Kinderarmut noch Abhängigkeit vom Lohn beenden.",
      "choices": [
        {
          "label": "In der Halle weiterzählen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Im Lesekreis bleiben",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "George nimmt dich bei der nächsten Überprüfung mit.",
        "weg-2-0:1": "Sie erinnert sich an den Moment, als der Riemen stehenblieb.",
        "weg-2-1:0": "Du vereinbarst mit ihr, die nächste Woche zu vergleichen.",
        "weg-2-1:1": "Sam zeigt dir, wie weit er zwischen Tor und Schulstube laufen muss."
      },
      "previousText": "Am Freitag liegt die Tüte wieder in deiner Hand. Ein Teil der fehlenden Zeit ist bezahlt. Die strittige Stunde steht gesondert auf dem Zettel. Sam kann den Eintrag inzwischen selbst lesen."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 5,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Die Lücke zwischen zwei Glocken",
      "text": "George zieht eine Uhr aus der Westentasche. „Wer hat die Reihe wieder angefahren?“ Die Spinnerin sagt, Sam habe Spulen gebracht, während die Welle stillstand. Der Lohnschreiber hat nur laufende Maschinen gezählt. Deine Familie braucht am Freitag den Unterschied zwischen anwesend und bezahlt.",
      "choices": [
        {
          "label": "Die Spinnerin den Stillstand beschreiben lassen",
          "result": "Sie erinnert sich an die helle Wolle, die auf dem Boden liegen blieb.",
          "target": "bogen-0-1"
        },
        {
          "label": "Sams Auftrag suchen",
          "result": "Im Materialheft steht ein Gang zu Georges Werkbank, aber keine Uhrzeit.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 5,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Zwei Spuren im Lärm",
      "text": "George möchte mit dir die Werkstattbücher vergleichen. Spinnerin Mary glaubt, dass nur die fertigen Spulen zeigen, was während der Pause geschah. Die Werkstatt liegt zwei Stockwerke entfernt. Du kannst im entscheidenden Teil der Schicht nur bei einer Person bleiben.",
      "choices": [
        {
          "label": "In Georges Werkstatt gehen",
          "result": "Du nimmst die Nummer der betroffenen Reihe mit.",
          "target": "bogen-0-2"
        },
        {
          "label": "Bei Mary an der Spinnreihe bleiben",
          "result": "Mary stellt einen leeren Korb für die noch zu prüfenden Spulen bereit.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 5,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Die falsche Nummer",
      "text": "George hat am selben Tag zwei Aufträge angenommen. Im Heft ist beim oberen Eintrag die letzte Ziffer verwischt. Ein Auftrag wäre für Sams Reihe ein Beleg, der andere beträfe einen anderen Stock. Da hilft auch der beste Wille des Mechanikers wenig.",
      "choices": [
        {
          "label": "Die Werkstattzettel nach dem Stock ordnen",
          "result": "Ein zweiter Eintrag nennt ausdrücklich das Erdgeschoss und scheidet aus.",
          "target": "bogen-0-3"
        },
        {
          "label": "Den ausgewechselten Gegenstand suchen",
          "result": "Am abgelegten Stück steht die Nummer der Reihe noch in Kreide.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 5,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Der Laufbursche",
      "text": "Ein anderer Junge brachte George damals das fehlende Material. Er fürchtet, man könne ihm die Zeit vom Lohn abziehen, wenn er vor der Leitung spricht. Du kennst diesen Blick von Sam. George wartet mit der Feder über dem Heft.",
      "choices": [
        {
          "label": "Seine Beobachtung ohne Namensnennung prüfen",
          "result": "George gleicht sie mit dem Materialausgang ab, ohne dem Kind eine Zusage abzupressen.",
          "target": "bogen-0-4"
        },
        {
          "label": "Eine Aussage bei Mary anbieten",
          "result": "Bei einer vertrauten Arbeiterin kann der Junge selbst entscheiden, was er sagen möchte.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 6,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Die Stunde im Werkstattbuch",
      "text": "George zeichnet eine Klammer neben den Auftrag. Er kann bescheinigen, wie lange er arbeitete, aber er hat Sam nur kurz gesehen. Die ganze verlorene Stunde damit zu erklären wäre bequem. Es würde bei der ersten Rückfrage zusammenbrechen.",
      "choices": [
        {
          "label": "Georges Zeitspanne genau begrenzen",
          "result": "Sein Beleg trägt die Unterbrechung, während Sams übrige Wege offenbleiben.",
          "target": "bogen-0-8"
        },
        {
          "label": "Zwei getrennte Zeilen anlegen",
          "result": "Die Rechnung für die Reparatur wird nicht mit dem Anwesenheitsbeleg verwechselt.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 11,
      "note": "Mechanische Spinnerei erforderte auch Transport, Wartung und Hilfsarbeit. Fertige Stückzahlen allein bilden solche Arbeit kaum ab.",
      "place": "Manchester",
      "title": "Ein Korb voller Spulen",
      "text": "Mary lässt die erste Schicht die volle Reihe abtragen. Beim Stillstand wurden volle Spulen abgewickelt und leere gebracht. Das sah nach Warten aus, war aber Arbeit. Doch welche Arbeit gehörte zu Sams Auftrag und welche zu Marys Stücklohn?",
      "choices": [
        {
          "label": "Die Arbeitsgänge einzeln benennen",
          "result": "Mary kann ihren eigenen Anteil belegen, ohne Sams Botengang aufzublähen.",
          "target": "bogen-0-6"
        },
        {
          "label": "Die Körbe nach Arbeitsplatz ordnen",
          "result": "Eine zweite Spinnerin erkennt den Korb, den Sam während der Pause gebracht hat.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 5,
      "note": "Mechanische Spinnerei erforderte auch Transport, Wartung und Hilfsarbeit. Fertige Stückzahlen allein bilden solche Arbeit kaum ab.",
      "place": "Manchester",
      "title": "Ein Faden in fremder Farbe",
      "text": "Am untersten Spulenkern hängt ein blauer Faden. Diese Reihe verarbeitete helle Baumwolle. Mary glaubt, der Korb sei von einer anderen Maschine gekommen. Wenn du das zugibst, verliert deine beste Zahl ihre scheinbare Eindeutigkeit.",
      "choices": [
        {
          "label": "Den Korb aus der Rechnung nehmen",
          "result": "Eine kleinere, dafür sicher zugeordnete Menge bleibt übrig.",
          "target": "bogen-0-7"
        },
        {
          "label": "Die Nachbarreihe befragen",
          "result": "Dort fehlte am Vormittag tatsächlich ein Korb. Sam hat ihn mit zurückgebracht.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 5,
      "note": "Mechanische Spinnerei erforderte auch Transport, Wartung und Hilfsarbeit. Fertige Stückzahlen allein bilden solche Arbeit kaum ab.",
      "place": "Manchester",
      "title": "Der Preis des Wartens",
      "text": "Marys Nachbarin weiß nun, dass Sam anwesend war. Sie verlor selbst Stücklohn, als die Arbeit stockte. „Dein Bruder bekommt vielleicht seinen Lohn. Und wer fragt nach meinem?“ Dein Bericht kann die beiden Fälle verbinden, ohne ihnen dieselbe Ursache zuzuschreiben.",
      "choices": [
        {
          "label": "Beide Lohnarten getrennt ausrechnen",
          "result": "Die Frauen sehen, warum eine Stunde für jedes Familienbudget anders ausfällt.",
          "target": "bogen-0-8"
        },
        {
          "label": "Mary ihre Rechnung selbst vorlegen lassen",
          "result": "Deine Unterlagen gewinnen eine zweite Stimme, und Mary behält die Kontrolle über ihren Fall.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 6,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Die Zeile am Freitag",
      "text": "Vor dem Schreiber liegen deine Belege. „Das gehört in die nächste Woche“, murmelt er. Zu Hause ist die Miete jetzt fällig. Du kannst einen Vorschuss verlangen oder eine datierte Bestätigung. Der Vorschuss hilft heute, bindet euch aber an die nächste Auszahlung.",
      "choices": [
        {
          "label": "Eine datierte Bestätigung verlangen",
          "result": "Der Schreiber legt sich auf einen Prüftermin fest, ohne die Schuld mit einem Vorschuss zu vermischen.",
          "target": "bogen-0-9"
        },
        {
          "label": "Einen gekennzeichneten Vorschuss annehmen",
          "result": "Die Miete wird leichter. Auf dem Zettel ist festgehalten, dass Sams Anspruch noch geprüft wird.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Sein Beleg trägt die Unterbrechung, während Sams übrige Wege offenbleiben.",
        "bogen-0-4:1": "Die Rechnung für die Reparatur wird nicht mit dem Anwesenheitsbeleg verwechselt.",
        "bogen-0-7:0": "Die Frauen sehen, warum eine Stunde für jedes Familienbudget anders ausfällt.",
        "bogen-0-7:1": "Deine Unterlagen gewinnen eine zweite Stimme, und Mary behält die Kontrolle über ihren Fall."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 10,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Sam liest die Klammer",
      "text": "Am Abend entziffert Sam die Zahlen. Seine Finger bleiben an zwei Strichen hängen. „Wenn ich in der Halle bin und das Rad steht, wessen Stunde ist das?“ Die Frage hinter der Rechnung betrifft alle Kinder seiner Reihe. Eine ältere Arbeiterin hört mit.",
      "choices": [
        {
          "label": "Ihr den Beleg für den nächsten Stillstand zeigen",
          "result": "Ab morgen führen auch andere die Unterbrechungen mit Datum.",
          "target": "bogen-0-10"
        },
        {
          "label": "Sam selbst seine Aufgabe benennen lassen",
          "result": "Er nennt Botengänge und Anwesenheit künftig getrennt und verständlich.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 6,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Manchester",
      "title": "Die erste Abschrift",
      "text": "George legt dir eine saubere Seite hin. Die Werkleitung kann später bestreiten, was Menschen erinnern. Doch auch eine Abschrift ist nur so gut wie ihre Herkunft. Wem gibst du die erste Fassung der aufgeschlüsselten Stunde?",
      "choices": [
        {
          "label": "Eine Abschrift an die Familien geben",
          "result": "Die Eltern erhalten ein Werkzeug, mit dem sie weitere Tüten prüfen können.",
          "target": "weg-3"
        },
        {
          "label": "Die Werkstatt um Gegenzeichnung bitten",
          "result": "Georges Name steht unter dem Teil, den er selbst geprüft hat.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "In der arbeitsteiligen Baumwollproduktion standen Zeitlohn und Stücklohn nebeneinander. Eine Maschinenpause wirkte sich je nach Aufgabe anders aus.",
      "place": "Die verschwundene Stunde",
      "title": "Die offene Klammer",
      "text": "Am Zahltag legt Sam dem Schreiber Georges Werkstatteintrag hin. Die Klammer bestätigt die Reparaturzeit. Für die Minuten vor dem Botengang reicht sie nicht. Sam fragt dich leise, ob er lieber einen kleineren sicheren Anspruch vorbringt oder die ganze fehlende Stunde offenhält.",
      "choices": [
        {
          "label": "Den belegten Teil einfordern",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Eine weitere Gegenzeichnung suchen",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Die Eltern erhalten ein Werkzeug, mit dem sie weitere Tüten prüfen können.",
        "bogen-0-10:1": "Georges Name steht unter dem Teil, den er selbst geprüft hat."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Mechanische Spinnerei erforderte auch Transport, Wartung und Hilfsarbeit. Fertige Stückzahlen allein bilden solche Arbeit kaum ab.",
      "place": "Die verschwundene Stunde",
      "title": "Marys letzter Korb",
      "text": "Mary bringt ihre Stückliste mit. Sam hat für den Gang zwischen den Reihen gearbeitet; Mary verlor durch den Stillstand fertige Spulen. Im alten Lohnbuch war beides nur eine einzige leere Zeile. Der Schreiber bietet einen kleinen Ausgleich an, wenn nur ein Name erscheint.",
      "choices": [
        {
          "label": "Auf getrennten Ansprüchen bestehen",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Den sicheren Kinderlohn annehmen und Marys Anspruch beilegen",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Die Eltern erhalten ein Werkzeug, mit dem sie weitere Tüten prüfen können.",
        "bogen-0-10:1": "Georges Name steht unter dem Teil, den er selbst geprüft hat."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 12,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Das Kind zwischen den Türen",
      "text": "Die Schulglocke hat geschlagen, doch Sam ist noch nicht auf seiner Bank. „Er war bei uns“, sagt der Pförtner. Die Lehrerin schüttelt den Kopf. Zwischen ihren beiden Aussagen liegt ein ganzer Arbeitsweg. Für genau diese Zeit wurde der Lohn gekürzt.",
      "choices": [
        {
          "label": "Den Weg mit Sam langsam gehen",
          "result": "Er zeigt eine Seitentür, an der er auf die Erlaubnis zum Verlassen der Halle warten muss.",
          "target": "bogen-1-1"
        },
        {
          "label": "Den Tag aus seinem Gedächtnis ordnen",
          "result": "Ein Halt am Tor fällt ihm wieder ein, den kein Schulzettel nennt.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Die Schiefertafel oder die Uhr",
      "text": "Die Lehrerin möchte die doppelte Buchung im Klassenheft aufklären. Ein Fabrikmädchen namens Jane meint, schon der Weg zur Schule werde falsch gerechnet. Wenn du Jane begleitest, verpasst du den Beginn der nächsten Unterrichtsstunde.",
      "choices": [
        {
          "label": "In der Schule die doppelte Liste prüfen",
          "result": "Die Lehrerin hebt einen Platz zwischen ihren beiden Gruppen für dich auf.",
          "target": "bogen-1-2"
        },
        {
          "label": "Mit Jane den ganzen Weg zurücklegen",
          "result": "Du stellst dich mit ihr an die Tür, ehe die Glocke zur Schule ruft.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 8,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Die vorab geschriebene Stunde",
      "text": "Im Heft ist die kommende Stunde bereits unterschrieben. Die Lehrerin erklärt, dass der Schreiber die Listen am Morgen abholt. Unterschreibt sie erst nach der Stunde, gelten die Kinder im Betrieb als unentschuldigt. Das Verfahren macht selbst ehrliche Einträge unbrauchbar.",
      "choices": [
        {
          "label": "Eine vorläufige Anmeldung vereinbaren",
          "result": "Die endgültige Bestätigung soll erst die tatsächliche Stunde nennen.",
          "target": "bogen-1-3"
        },
        {
          "label": "Die beiden Formulare trennen",
          "result": "Eine Erlaubnis zum Gehen kann nicht mehr als Beweis für Unterricht gelten.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 8,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Ein Kind zu viel",
      "text": "Die ältere Gruppe hat einen gleichnamigen Schüler. Auf der Sammelliste scheint er gleichzeitig an zwei Orten zu sein. Die Lehrerin bittet dich um Hilfe, will aber kein Kind vor der Klasse beschuldigen.",
      "choices": [
        {
          "label": "Die Haushalte unterscheiden",
          "result": "Die Adresse klärt, dass zwei Kinder denselben Vornamen tragen.",
          "target": "bogen-1-4"
        },
        {
          "label": "Mit beiden Gruppen nacheinander sprechen",
          "result": "Sam erinnert sich an verschiedene Aufgaben. Die Stunden lassen sich trennen.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 8,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Die Kreide am Türrahmen",
      "text": "Als die nächste Gruppe ankommt, setzt die Lehrerin einen kleinen Strich an die Tafel. Jetzt könntest du den Bericht fertig machen. Gerade da wird ein Kind wegen einer Bestellung aus der Stunde geholt. Ein vollständiger Besuch ist also mehr als ein Strich beim Kommen.",
      "choices": [
        {
          "label": "Die Unterbrechung mitnotieren",
          "result": "Zum ersten Mal enthält die Rechnung auch die verlorenen Minuten im Unterricht.",
          "target": "bogen-1-8"
        },
        {
          "label": "Die Lehrerin um eine Endzeit bitten",
          "result": "Eine zweite Uhrzeit macht künftige Abweichungen sichtbar.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 7,
      "note": "Die Erzählung verdichtet Vollzugsprobleme der frühen Fabrikaufsicht. Die Familie und ihr einzelner Lohnstreit sind fiktiv.",
      "place": "Manchester",
      "title": "Das Tor klemmt",
      "text": "Jane ist früh da, aber die Spinnreihe wird später abgelöst. Die Kinder dürfen das Gebäude erst gemeinsam verlassen. Der Weg beginnt auf dem Stundenplan zehn Minuten früher als in Wirklichkeit.",
      "choices": [
        {
          "label": "Den Zeitpunkt am offenen Tor merken",
          "result": "Deine Beobachtung beginnt dort, wo die Kinder tatsächlich losgehen können.",
          "target": "bogen-1-6"
        },
        {
          "label": "Die Frau an der Reihe fragen",
          "result": "Sie erklärt, warum sie die Kinder nicht früher aus ihren Arbeitsaufgaben lösen konnte.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 12,
      "note": "Die Erzählung verdichtet Vollzugsprobleme der frühen Fabrikaufsicht. Die Familie und ihr einzelner Lohnstreit sind fiktiv.",
      "place": "Manchester",
      "title": "Der Umweg am Kanal",
      "text": "Eine Ladung versperrt den Übergang. Der kurze Weg auf dem Papier führt heute über nasse Bohlen, die Jane meidet. Sie wählt die nächste Brücke. Sam wurde beim letzten Mal für denselben Umweg getadelt.",
      "choices": [
        {
          "label": "Den sicheren Weg abschreiten",
          "result": "Die Zahl der Minuten lässt sich mit dem gedruckten Plan vergleichen.",
          "target": "bogen-1-7"
        },
        {
          "label": "Den Fuhrmann nach den Liefertagen fragen",
          "result": "Ihr könnt erklären, warum der Weg gerade an bestimmten Tagen länger dauert.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 8,
      "note": "Die Erzählung verdichtet Vollzugsprobleme der frühen Fabrikaufsicht. Die Familie und ihr einzelner Lohnstreit sind fiktiv.",
      "place": "Manchester",
      "title": "Der Lehrer an der Schwelle",
      "text": "Jane kommt nach dem ersten Satz der Lesestunde an. Der Lehrer will ihr Verspätung eintragen. Du warst vom Tor an mit ihr. Dein Wort erklärt diesen einen Morgen; für alle Wochentage reicht es noch nicht.",
      "choices": [
        {
          "label": "Für diesen Morgen einstehen",
          "result": "Jane erhält eine genaue Ankunftszeit mit dem Hinweis auf die Schichtablösung.",
          "target": "bogen-1-8"
        },
        {
          "label": "Eine Woche lang getrennt erfassen lassen",
          "result": "Die Klasse kann wiederkehrende Verzögerungen künftig von Einzelfällen unterscheiden.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 6,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Der unerwartete Abzug",
      "text": "Der Schreiber will Sams Schulstunde als unentschuldigte Abwesenheit abziehen. Vor ihm liegt nur der Eintritt ins Gebäude. Deine Notizen erzählen, wo das Kind hinmusste. Die Familie braucht jetzt eine Zahlung, während die Schule erst morgen wieder öffnet.",
      "choices": [
        {
          "label": "Eine vorläufige Auszahlung beantragen",
          "result": "Der Schreiber gibt einen Teil frei und erwartet den Schulbeleg nachträglich.",
          "target": "bogen-1-9"
        },
        {
          "label": "Eine schriftliche Prüfung verlangen",
          "result": "Die Forderung bleibt offen und ist erstmals mit einem Datum versehen.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Zum ersten Mal enthält die Rechnung auch die verlorenen Minuten im Unterricht.",
        "bogen-1-4:1": "Eine zweite Uhrzeit macht künftige Abweichungen sichtbar.",
        "bogen-1-7:0": "Jane erhält eine genaue Ankunftszeit mit dem Hinweis auf die Schichtablösung.",
        "bogen-1-7:1": "Die Klasse kann wiederkehrende Verzögerungen künftig von Einzelfällen unterscheiden."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 9,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Die Mutter am Spülbecken",
      "text": "Mutter trocknet die Hände und betrachtet die Schulzeiten. Für sie ist eine Stunde, in der Sam nichts verdient, zunächst eine Stunde ohne Brot. Sam liest ihr den Vermerk zum ersten Mal selbst vor. Für einen Augenblick sind Schule und Lohn im selben Satz hörbar.",
      "choices": [
        {
          "label": "Sam den Brief an den Schreiber diktieren lassen",
          "result": "Der Brief verwendet seine eigenen Worte für den Weg zwischen den Türen.",
          "target": "bogen-1-10"
        },
        {
          "label": "Gemeinsam das Haushaltsgeld zählen",
          "result": "Die fehlende Stunde wird als konkreter Betrag neben Brot und Kohle sichtbar.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 8,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Manchester",
      "title": "Der zweite Schulzettel",
      "text": "Noch vor der nächsten Auszahlung legt die Lehrerin einen neuen Zettel vor. Zwei freie Felder sollen Abgang und Ankunft festhalten. Ihr müsst entscheiden, wer die zweite Ausfertigung braucht, falls es wieder Streit um einen Tag gibt.",
      "choices": [
        {
          "label": "Die Kopie bei der Familie lassen",
          "result": "Sam kann künftig selbst nachlesen, was über seine Zeit bestätigt wurde.",
          "target": "weg-6"
        },
        {
          "label": "Ein Vergleichsheft in der Schule anlegen",
          "result": "Mehrere Familien können später sehen, ob sich derselbe Fehler wiederholt.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Die Schulvorschriften des Factory Act von 1833 wurden schrittweise umgesetzt. Bescheinigungen und tatsächlicher Unterricht konnten auseinanderfallen.",
      "place": "Die verschwundene Stunde",
      "title": "Zwei Zeiten an der Tafel",
      "text": "Sams Lehrerin trägt Anfang und Ende seiner Stunde ein. Der Fabrikschreiber hatte dieselbe Stunde als Fehlen gezählt. Nun muss er sich zu einem echten Widerspruch äußern. Andere Kinder warten vor der Tür mit ähnlichen Zetteln.",
      "choices": [
        {
          "label": "Zuerst Sams Eintrag berichtigen lassen",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Die Zettel mehrerer Kinder vergleichen",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Sam kann künftig selbst nachlesen, was über seine Zeit bestätigt wurde.",
        "bogen-1-10:1": "Mehrere Familien können später sehen, ob sich derselbe Fehler wiederholt."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Die Erzählung verdichtet Vollzugsprobleme der frühen Fabrikaufsicht. Die Familie und ihr einzelner Lohnstreit sind fiktiv.",
      "place": "Die verschwundene Stunde",
      "title": "Der Weg über die zweite Brücke",
      "text": "Jane und Sam stehen zusammen vor dem Schreiber. Auf dem Plan liegen Tor und Schule dicht beieinander. Eure Zeiten zeigen, dass der Weg mit Ablösung und Umweg länger war. Der Fall betrifft die nächste Schicht ebenso wie die erste Tüte.",
      "choices": [
        {
          "label": "Den tatsächlichen Weg in die Planung aufnehmen",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Die verlorenen Minuten für Sam abrechnen",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Sam kann künftig selbst nachlesen, was über seine Zeit bestätigt wurde.",
        "bogen-1-10:1": "Mehrere Familien können später sehen, ob sich derselbe Fehler wiederholt."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Die zweite Uhr",
      "text": "Neben dem Tor hängt jetzt eine Tafel für Stillstände. Sam weiß, an wen er sich bei einer fehlenden Stunde wenden kann. Lohn und Arbeitszeit bleiben umkämpft."
    },
    "ende-1": {
      "title": "Die lesbare Tüte",
      "text": "Du bringst die Erfahrung aus der Halle mit an den Tisch des Lesekreises. Eine Rechnung ist leichter anzugreifen, wenn die Betroffenen sie selbst lesen können."
    },
    "ende-2": {
      "title": "Die Zeit der Kinder",
      "text": "Der Stundenplan aus Sams Schule hängt nun neben den Schichten. Die Wege dazwischen verschwinden nicht länger ganz aus der Rechnung."
    },
    "ende-3": {
      "title": "Ein Platz an der Tafel",
      "text": "Sam schiebt eine zweite Schiefertafel über den Tisch. Wer heute lesen lernt, kann morgen die eigene Lohntüte prüfen. Den Verlust einer Schicht ersetzt das allein noch nicht."
    },
    "epilog-0-0": {
      "title": "Der nachgezahlte Anteil",
      "text": "Für die bestätigte Zeit bekommt Sam Geld. Neben der restlichen Lücke steht ein Fragezeichen. Er kann seiner Mutter zum ersten Mal selbst erklären, woher jede Münze kommt."
    },
    "epilog-0-1": {
      "title": "Die Rechnung bleibt lesbar",
      "text": "Die Tüte ist heute leichter, als ihr gehofft habt. Der Schreiber darf die fehlende Zeit aber nicht mehr als erledigt streichen. George hat seine Beobachtung unterschrieben."
    },
    "epilog-1-0": {
      "title": "Zwei Namen unter der Uhr",
      "text": "Der Schreiber legt zwei Vorgänge an. Sams Familie muss länger warten, doch Marys verlorener Lohn verschwindet nicht unter dem Namen eines Kindes."
    },
    "epilog-1-1": {
      "title": "Sams eigene Tüte",
      "text": "Sam bringt seinen belegten Anteil heim. Mary behält die Kopie der Stückliste für ihre eigene Verhandlung. Die beiden Arbeitsgänge bleiben auch nach der Auszahlung auseinanderzuhalten."
    },
    "epilog-2-0": {
      "title": "Die Stunde erhält einen Namen",
      "text": "Aus der unentschuldigten Fehlzeit wird bestätigte Unterrichtszeit. Die Familie erhält eine korrigierte Abrechnung und kann endlich sehen, welche Arbeit noch unbezahlt ist."
    },
    "epilog-2-1": {
      "title": "Die zweite Spalte",
      "text": "Die Schule behält eine Vergleichsliste. Für die nächsten Kinder wird der gleiche Fehler früher erkennbar, auch wenn ihre Familien auf Geld noch warten müssen."
    },
    "epilog-3-0": {
      "title": "Jane kommt an",
      "text": "Eine frühere Ablösung gibt Jane Zeit für den sicheren Weg. Sams alte Forderung bleibt im Buch; für kommende Tage ist eine andere Rechnung möglich geworden."
    },
    "epilog-3-1": {
      "title": "Die Uhr am Tor",
      "text": "Im Lohnbuch steht eine berichtigte Zeit. Sam bekommt sein Geld für den belegten Botengang und liest die Zahlen zu Hause selbst vor. Der umständliche Schulweg bleibt eine Aufgabe für die Erwachsenen."
    }
  },
  "afterword": {},
  "color": "#3f5058",
  "foil": "#e3b486",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Die verschwundene Stunde",
  "goal": "Belegen, wo Sam in seiner fehlenden Lohnstunde war und wer für welche Zeit einstehen kann.",
  "coverArt": 10,
  "acts": [
    "Die fehlende Stunde",
    "Die Spur in der Spinnerei",
    "Der Weg zur Schulbank",
    "Wer trägt die Kosten?",
    "Der Fall vor dem Inspektor",
    "Sams eigener Beleg"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
