const story = {
  "title": "Unter der Fabrikuhr",
  "subtitle": "Wer zählt die verlorene Stunde?",
  "period": "Manchester · ab 1833",
  "role": "Du spielst Ellen. In der Baumwollstadt hängt der Wochenlohn deiner Familie von einer Stunde ab, für die sich niemand zuständig fühlt.",
  "intro": "Manchester, 1833. Als Ellen vom Kanal zum Fabriktor läuft, hört sie die Glocke. Ihr jüngerer Bruder Sam ist schon vorgegangen. Heute fehlt sein Name auf der Lohnliste. Zu Hause wird jede Münze für die Miete gebraucht.",
  "images": [
    "Frachtkähne am Kanal zwischen Fabriken.",
    "Arbeiterinnen an Textilmaschinen.",
    "Kinder im Unterricht in einer Industriestadt.",
    "Arbeiterhäuser vor rauchenden Schornsteinen."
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
      "art": 1,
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
          "target": "weg-3"
        },
        {
          "label": "Mit der Spinnerin sprechen",
          "result": "Sie erinnert sich an den Moment, als der Riemen stehenblieb.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Die Kinder ihren Weg erzählen lassen",
          "result": "Sam zeigt dir, wie weit er zwischen Tor und Schulstube laufen muss.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Manchester",
      "title": "Wessen Stunde zählt?",
      "art": 1,
      "text": "Eine Nachbarin will mit dir über die Zeiten der Kinder Buch führen. Der Mechaniker George sucht gleichzeitig eine zweite Person für die Kontrolle der Maschinenstillstände. Beide Aufgaben könnten den fehlenden Lohn erklären.",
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Manchester",
      "title": "Das stehende Rad",
      "art": 1,
      "text": "Mitten in der Schicht steht die Reihe still. Die Arbeiterinnen warten. Der Aufseher will die verlorene Zeit am Abend anhängen. George sucht nach der letzten Wartungsnotiz.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Manchester",
      "title": "Der Stoff mit dem Fehler",
      "art": 1,
      "text": "Ein Händler hält eine Bahn gegen das Fenster. Quer hindurch läuft ein dünner Streifen. Die Werkleitung will den Schaden dem jüngsten Arbeiter anrechnen.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Manchester",
      "title": "Der Auftrag aus Liverpool",
      "art": 0,
      "text": "Ein Brief meldet verspätete Baumwolle. Der Fabrikant will nach Ankunft länger laufen lassen. George zeigt auf die Frachtzeichen aus Amerika. Ohne die Arbeit versklavter Menschen dort käme ein großer Teil dieser Baumwolle nie hier an.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Manchester",
      "title": "Zwei Stunden Unterricht",
      "art": 2,
      "text": "In der Schulstube teilen sich drei Kinder eine Tafel. Auf Sams Zettel stehen für heute schon die vollen Stunden. Der Lehrer kam gerade erst herein.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Manchester",
      "title": "Eine Frage des Alters",
      "art": 2,
      "text": "Ein Mädchen hat keine Bescheinigung bei sich. Der Aufseher will es nach der Größe einer älteren Gruppe zuteilen. Die Mutter kennt die Taufe, aber nicht das Amtsformular.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Manchester",
      "title": "Der Raum hinter der Schenke",
      "art": 2,
      "text": "Ein Lesekreis möchte abends rechnen und lesen üben. Sam würde gern kommen, schläft aber am Tisch ein. Ihr könnt nicht einfach mehr Stunden in seinen Tag packen.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Manchester",
      "title": "Besuch am Tor",
      "art": 3,
      "text": "Der Inspektor kommt ins Viertel. Er hat viele Betriebe zu sehen und wenig Zeit für euren Fall. Auf dem Tisch liegt noch immer die Frage, warum Sam damals ohne Schicht eingetragen wurde.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Manchester",
      "title": "Der Brief an die Zeitung",
      "art": 1,
      "text": "Nach dem Inspektorbesuch will eine Zeitung über die Fabrik berichten. In ihrem Entwurf ist aus Sam ein Kind geworden, das angeblich niemals Unterricht hatte. So einfach war sein Weg nicht.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Die nächste Lohntüte",
      "title": "In der Halle weiterzählen",
      "art": 2,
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
      "chapter": 9,
      "place": "Die nächste Lohntüte",
      "title": "Im Lesekreis bleiben",
      "art": 2,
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
      "chapter": 9,
      "place": "Manchester",
      "title": "Die nächste Lohntüte",
      "art": 2,
      "text": "Am Freitag liegt die Tüte wieder in deiner Hand. Ein Teil der fehlenden Zeit ist bezahlt. Die strittige Stunde steht gesondert auf dem Zettel. Sam kann den Eintrag inzwischen selbst lesen.",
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
    }
  },
  "afterword": {},
  "color": "#3f5058",
  "foil": "#e3b486",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 2
};
