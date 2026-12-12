"""Browserprüfung: python tests/test_spiel.py (Python-Paket playwright + Chromium)."""

import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re
import shutil
import threading
import unittest

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


class Spieltest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.url = os.environ.get("SPIEL_URL")
        if not cls.url:
            repo = Path(__file__).resolve().parents[1]
            handler = functools.partial(QuietHandler, directory=repo.parent)
            server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
            cls.addClassCleanup(server.server_close)
            threading.Thread(target=server.serve_forever, daemon=True).start()
            cls.addClassCleanup(server.shutdown)
            cls.url = f"http://127.0.0.1:{server.server_port}/{repo.name}/"
        playwright = sync_playwright().start()
        cls.addClassCleanup(playwright.stop)
        cls.browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM") or shutil.which("chromium")
        )
        cls.addClassCleanup(cls.browser.close)

    def start_browser(self, width=1280, keyboard=False):
        self.keyboard = keyboard
        self.errors = []
        context = self.browser.new_context(
            viewport={"width": width, "height": 780},
            reduced_motion="reduce",
            locale="de-DE",
            has_touch=width <= 400,
        )
        self.addCleanup(context.close)
        self.page = context.new_page()
        self.page.set_default_timeout(4000)
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.page.on("response", lambda r: self.errors.append(f"{r.status} {r.url}")
                     if r.status >= 400 and r.url.startswith(self.url) else None)
        self.page.goto(self.url)
        self.game = self.page.locator("#game")
        self.addCleanup(lambda: self.assertEqual(self.errors, []))

    def scene(self, name):
        expect(self.game).to_have_attribute("data-scene", name)
        self.assertTrue(self.page.evaluate(
            "document.documentElement.scrollWidth <= window.innerWidth"
        ), f"Horizontales Scrollen in {name}")
        for img in self.game.locator("img:visible").all():
            img.wait_for(state="visible")
            expect(img).to_have_js_property("complete", True)
            self.assertGreater(img.evaluate("img => img.naturalWidth"), 0)

    def tab_to(self, target):
        expect(target).to_have_count(1)
        for _ in range(150):
            if target.evaluate("el => el === document.activeElement"):
                return
            self.page.keyboard.press("Tab")
        self.fail(f"Mit Tab nicht erreichbar: {target}")

    def activate(self, target):
        if self.keyboard:
            self.tab_to(target)
            self.page.keyboard.press("Enter")
        else:
            target.click()

    def button(self, pattern):
        return self.page.get_by_role("button", name=re.compile(pattern, re.I))

    def press(self, pattern):
        self.activate(self.button(pattern))

    def room(self):
        expect(self.game.locator(".room-quiz")).to_be_hidden()
        self.picture("bilder/spinnsaal.webp")
        for station in ["george", "ruth", "tom", "magazin"]:
            pin = self.game.locator(f'button[data-station="{station}"]')
            self.activate(pin)
            expect(pin).to_have_attribute("aria-pressed", "true")
            expect(self.game.locator(".room-facts dt")).to_have_text(["Sicht", "Geräusch"])
        self.press("Sichtlinie einblenden")
        expect(self.button("Sichtlinie ausblenden")).to_have_attribute("aria-pressed", "true")
        self.page.reload()
        self.scene("werk1")
        expect(self.game.locator(".room-count")).to_have_text("4 von 4 Plätzen untersucht")
        correct = self.game.locator('button[data-finding="sichtgrenze"]')
        wrong = self.game.locator('button[data-finding]:not([data-finding="sichtgrenze"])')
        self.activate(wrong.first)
        expect(self.game.locator(".room-record")).to_be_hidden()
        self.activate(correct)
        self.activate(self.button("Raumnotiz eintragen"))

    def go(self, destination, choice=0):
        self.activate(self.game.locator(f'button[data-to="{destination}"]').nth(choice))
        self.scene(destination)

    def yard(self):
        record = self.game.locator('[data-yard="record"]')
        expect(record).to_be_hidden()
        left = self.game.locator('[data-yard="left"]')
        if self.keyboard:
            self.activate(left)
        else:
            quilt = self.game.locator(".yard-quilt")
            quilt.scroll_into_view_if_needed()
            box = quilt.bounding_box()
            x = box["x"] + box["width"] / 2
            y = box["y"] + box["height"] / 2
            self.page.mouse.move(x, y)
            self.page.mouse.down()
            self.page.mouse.move(x - box["width"], y, steps=5)
            self.page.mouse.up()
        expect(left).to_have_attribute("aria-pressed", "true")
        expect(self.game.locator(".yard-observation")).to_contain_text("Backsteinwand")
        self.page.reload()
        self.scene("viertel1")
        expect(left).to_have_attribute("aria-pressed", "true")
        self.activate(self.game.locator('[data-yard="middle"]'))
        expect(self.game.locator(".yard-observation")).to_contain_text("schwere Decke")
        self.activate(self.game.locator('[data-yard="right"]'))
        expect(self.game.locator(".yard-observation")).to_contain_text("rechts")
        self.activate(record)
        expect(self.game.locator(".evidence")).to_contain_text("Adas Leine")

    def shopping(self, leave):
        self.press("Einkauf bezahlen")
        expect(self.game.locator(".act-status")).to_contain_text("sechs Pence")
        other = "candle" if leave == "oats" else "oats"
        self.activate(self.game.locator(f'[data-good="{leave}"]'))
        self.activate(self.game.locator(f'[data-good="{other}"]'))
        self.press("Einkauf bezahlen")
        expect(self.game.locator(".act-status")).to_contain_text("Dir bleiben zwei Pence")
        self.activate(self.game.locator(f'[data-good="{other}"]'))
        self.press("Einkauf bezahlen")
        self.go("coins")

    def count_wages(self, name):
        expect(self.game.locator(".act-imprint")).to_contain_text(name)
        stack = self.game.locator('[data-coin="12"]')
        self.activate(stack)
        expect(stack.locator(".act-disc")).to_have_count(1)
        expect(self.game.locator(".act-balance")).to_contain_text("12 d")
        self.activate(self.game.locator("[data-clear-coins]"))
        expect(stack.locator(".act-disc")).to_have_count(0)
        for label in ["Schillinge und Pence umrechnen", "Rechenhilfe aufklappen"]:
            summary = self.game.locator("summary", has_text=label)
            self.activate(summary)
            expect(summary.locator("..")).to_have_attribute("open", "")
        self.press("Tüteninhalt prüfen")
        expect(self.game.locator(".act-status")).to_contain_text("Es fehlen")
        for value, quantity in [(30, 3), (12, 2), (6, 1)]:
            for _ in range(quantity):
                self.activate(self.game.locator(f'[data-add="{value}"]'))
        self.page.reload()
        self.scene("coins")
        expect(self.game.locator(".act-balance")).to_contain_text("120 d")
        self.press("Tüteninhalt prüfen")
        expect(self.game.locator(".act-status")).to_contain_text("Zu viel")
        self.press("Sixpence wegnehmen")
        for _ in range(4):
            self.activate(self.game.locator('[data-add="1"]'))
        self.press("Tüteninhalt prüfen")
        expect(self.game.get_by_role("heading", name="Das leere Feld")).to_be_focused()
        self.activate(self.game.locator("summary", has_text="Rechenhilfe aufklappen"))
        self.press("Fehlbetrag prüfen")
        expect(self.game.locator(".act-status")).to_contain_text("Es fehlen 2 d")
        self.activate(self.game.locator('[data-add="1"]'))
        self.activate(self.game.locator('[data-add="1"]'))
        self.press("Fehlbetrag prüfen")
        self.go("route")

    def select_value(self, key, value):
        field = self.game.locator(f'select[data-field="{key}"]')
        if self.keyboard:
            self.tab_to(field)
            options = field.locator("option").evaluate_all("opts => opts.map(opt => opt.value)")
            self.page.keyboard.press("Home")
            for _ in range(options.index(value)):
                self.page.keyboard.press("ArrowDown")
        else:
            field.select_option(value)
        expect(field).to_have_value(value)

    def plan(self, route):
        first, witness, second, corroboration = {
            "werk": ("oil", "george", "open", "tom"),
            "viertel": ("open", "ada", "yard", "both"),
        }[route]
        self.press("Schichtplan prüfen")
        expect(self.game.locator('[data-field="way0"]')).to_be_focused()
        self.select_value("way0", first)
        self.select_value("source0", "pay")
        self.press("Schichtplan prüfen")
        expect(self.game.locator('[data-field="source0"]')).to_have_attribute("aria-invalid", "true")
        self.select_value("source0", witness)
        self.select_value("way1", second)
        self.select_value("source1", corroboration)
        self.page.reload()
        self.scene("plan")
        expect(self.game.locator('[data-field="source1"]')).to_have_value(corroboration)
        self.press("Schichtplan prüfen")
        self.go("sam")

    def story_route(self, route, choices, replay=False):
        if not replay:
            self.go(route + "1")
        if route == "werk":
            self.room()
        else:
            self.yard()
        self.go(route + "2", choices[0])
        if choices[0] == 0:
            self.activate(self.game.locator(".witness summary"))
            expect(self.game.locator(".witness p")).to_be_visible()
            self.page.reload()
            expect(self.game.locator(".witness p")).to_be_visible()
        self.go(route + "3", choices[1])
        self.go("plan", choices[2])
        extra = "Auf den Schlüssel" if route == "werk" else "Für die Uhr"
        if choices[0] == 0:
            expect(self.game).to_contain_text(extra)
        else:
            expect(self.game).not_to_contain_text(extra)
        self.plan(route)

    def test_arbeitsmittel_vor_dem_spiel(self):
        self.start_browser(keyboard=True)
        for label, content in [("Schichtplan", "10.30"), ("Lohnrechnung", "12 Pence")]:
            opener = self.game.get_by_role("button", name=re.compile(label))
            self.activate(opener)
            expect(self.page.get_by_role("dialog")).to_contain_text(content)
            self.page.keyboard.press("Escape")
            expect(opener).to_be_focused()
        room_button = self.game.get_by_role("button", name=re.compile("Fabrikraum"))
        self.activate(room_button)
        dialog = self.page.get_by_role("dialog")
        for station in ["magazin", "tom", "george", "ruth"]:
            self.activate(dialog.locator(f'button[data-station="{station}"]'))
        self.activate(dialog.locator('[data-finding="sichtgrenze"]'))
        expect(dialog.locator(".room-record")).to_be_hidden()
        self.page.keyboard.press("Escape")
        expect(room_button).to_be_focused()
        self.scene("cover")
        self.page.reload()
        self.scene("cover")

    def test_unterschriebener_oelauftrag(self):
        self.through("werk", (0, 0, 0), 0, "nachzahlung", keyboard=True)

    def test_neustart_nur_mit_bestaetigung(self):
        self.start_browser(width=375)
        self.game.get_by_role("textbox").fill("Mina")
        self.press("Geschichte beginnen")
        self.scene("shop")
        panel = self.panel("journal")
        self.press("Neue Geschichte beginnen")
        expect(self.button("Zurück zum Notizbuch")).to_be_focused()
        self.press("Zurück zum Notizbuch")
        expect(panel).to_contain_text("Aufzeichnungen von Mina")
        self.press("Neue Geschichte beginnen")
        self.press("Löschen und neu beginnen")
        self.scene("cover")
        self.page.reload()
        self.scene("cover")
        expect(self.game.get_by_role("textbox")).to_have_value("Ellen")

    def test_alle_entscheidungen(self):
        """Alle Kombinationen der Erzähloptionen zusätzlich zu den UI-Durchläufen."""
        self.start_browser()
        runs = self.page.evaluate("""async () => {
          const { scenes, endingFor, endings } = await import('./story.js');
          const { routeScenes } = await import('./routes.js');
          const chapters = {...scenes, ...routeScenes};
          const results = [];
          function play(scene, s, choices, day) {
            if (scene === 'ende') {
              const ending = endingFor(s);
              results.push([s.route, choices, s.flags.discreet, ending, endings[ending].title]);
              return;
            }
            const chapter = chapters[scene];
            if (day > chapter.day || scene in choices) throw Error(scene);
            if (chapter.text(s).join('').includes('undefined')) throw Error(scene);
            if (chapter.message && !chapter.message(s).includes(s.name)) throw Error('Name');
            chapter.choices(s).forEach((choice, index) => play(choice.to,
              {...s, route: choice.route || s.route, flags: {...s.flags, ...choice.flags}},
              {...choices, [scene]: index}, chapter.day));
          }
          for (const basket of ['oats','candle'])
            play('shop', {flags: {basket}, name: 'Moira'}, {basket}, 0);
          return results;
        }""")
        self.assertEqual(len(runs), 128)
        for route, sequence, discreet, ending, title in runs:
            with self.subTest(route=route, choices=sequence):
                self.assertEqual(route, "werk" if sequence["route"] == 0 else "viertel")
                self.assertEqual(discreet, sequence["werk1" if route == "werk" else "viertel2"] == 0)
                signed = sequence[route + "3"] == 0
                if sequence["verhandlung"] == 1:
                    expected = "heft"
                elif route == "werk":
                    expected = "nachzahlung" if signed else "pruefung"
                else:
                    expected = "tore" if signed else "offen"
                self.assertEqual(ending, expected)
                self.assertTrue(title)

    def test_vertraulicher_oelauftrag_mobil(self):
        self.through("werk", (1, 1, 1), 0, "pruefung", width=320)

    def test_unterschriebene_torzeiten_mobil(self):
        self.through("viertel", (0, 0, 0), 0, "tore", width=390)

    def test_vertrauliche_torzeiten(self):
        self.through("viertel", (1, 1, 1), 0, "offen")

    def test_private_aufzeichnung(self):
        self.through("werk", (0, 1, 0), 1, "heft")

    def test_private_aufzeichnung_im_viertel(self):
        self.through("viertel", (0, 1, 0), 1, "heft")

    def panel(self, trigger):
        opener = self.page.locator("#" + trigger)
        self.activate(opener)
        panel = self.page.get_by_role("dialog")
        expect(panel).to_be_visible()
        self.assertTrue(panel.evaluate("el => el.scrollWidth <= el.clientWidth"))
        return panel

    def close_panel(self, trigger):
        self.page.keyboard.press("Escape")
        expect(self.page.get_by_role("dialog")).to_have_count(0)
        expect(self.page.locator("#" + trigger)).to_be_focused()

    def picture(self, source):
        figure = self.game.locator(".picture-open")
        self.assertGreater(figure.bounding_box()["width"], 200)
        self.activate(figure)
        full = self.page.locator(".full-picture")
        expect(full).to_be_visible()
        expect(full).to_have_attribute("src", source)
        ratio = "img => Math.abs(img.width - img.height * img.naturalWidth / img.naturalHeight)"
        self.assertLess(full.evaluate(ratio), 2)
        self.press("Details ansehen")
        window = self.page.locator(".picture-window")
        expect(window).to_be_focused()
        self.assertTrue(window.evaluate("el => el.scrollWidth > el.clientWidth"))
        self.assertLess(full.evaluate(ratio), 2)
        self.press("Ganzes Bild zeigen")
        self.page.keyboard.press("Escape")
        expect(figure).to_be_focused()

    def through(self, route, choices, filing, ending, width=1280, keyboard=False):
        self.start_browser(width, keyboard)
        self.scene("cover")
        field = self.game.get_by_role("textbox")
        expect(field).to_have_value("Ellen")
        name = "Mina" if choices[0] == 0 else "Ellen"
        if keyboard:
            self.tab_to(field)
            self.page.keyboard.press("Control+a")
            self.page.keyboard.type(name)
        elif name != "Ellen":
            field.fill(name)
        self.activate(self.game.get_by_role("button", name=re.compile("beginnen", re.I)))
        self.scene("shop")
        expect(self.game).to_contain_text(name)
        self.picture("bilder/szene-14.webp")
        sources = self.panel("sources")
        expect(sources.locator(".source-group").first).to_contain_text("Ladentisch")
        self.close_panel("sources")
        self.shopping("oats" if choices[0] == 0 else "candle")
        self.count_wages(name)
        panel = self.panel("journal")
        expect(panel).to_contain_text("Lohnnotiz von " + name)
        expect(panel).to_contain_text("118 d")
        self.activate(panel.get_by_role("button", name=re.compile("Schichtplan")))
        expect(panel).to_contain_text("10.30")
        self.press("Zum Notizbuch")
        expect(panel).to_contain_text("Aufzeichnungen von " + name)
        self.close_panel("journal")
        self.story_route(route, choices)
        self.go("verhandlung", choices[1])
        expect(self.game.locator(".sam-letter")).to_contain_text("Für " + name + " –")
        discreet = choices[0 if route == "werk" else 1] == 0
        expect(self.game).to_contain_text("Ich komme mit." if discreet else "Sams Mantel bleibt am Haken.")
        desk = 17 if discreet else 13
        expect(self.game.locator(".picture-open img")).to_have_attribute("src", f"bilder/szene-{desk}.webp")
        self.go("ende", filing)
        expect(self.game).to_have_attribute("data-ending", ending)
        self.page.reload()
        self.scene("ende")
        expect(self.game).to_have_attribute("data-ending", ending)
        afterword = self.game.locator("summary", has_text="Ausblick")
        self.activate(afterword)
        expect(afterword.locator("..")).to_contain_text("1833")
        check = self.game.locator(".evidence-check")
        for i, clue in [(0, "Obergrenze"), (2, "Leeds"), (1, "118 Pence")]:
            self.activate(check.get_by_role("button").nth(i))
            expect(check.get_by_role("status")).to_contain_text(clue)
        panel = self.panel("sources")
        expect(panel.locator(".source-group").first).to_contain_text(self.game.locator("h1").inner_text())
        expect(panel.locator(".source-entry")).to_have_count(11)
        self.assertGreater(panel.get_by_role("link").count(), 1)
        for link in panel.get_by_role("link").all():
            self.assertTrue(link.get_attribute("href").startswith("https://"))
        self.close_panel("sources")
        if keyboard:
            self.press("Den Weg durchs Viertel spielen")
            self.scene("viertel1")
            notes = self.panel("journal")
            expect(notes).to_contain_text("Lohnnotiz von " + name)
            expect(notes).not_to_contain_text("George")
            self.close_panel("journal")
            self.story_route("viertel", (1, 1, 1), replay=True)
            self.go("verhandlung")
            self.go("ende")
            self.page.reload()
            self.scene("ende")
            expect(self.game).to_have_attribute("data-ending", "offen")
            expect(self.game.locator(".pay-record")).to_have_count(2)
            expect(self.game.locator(".pay-total")).to_contain_text(["9 s 11 d", "9 s 10 d"])
            expect(self.game.locator(".joined-clues")).to_contain_text("10.30–11.00")
            self.press("Den Weg im Betrieb spielen")
            self.scene("werk1")
            expect(self.game.locator(".room-quiz")).to_be_hidden()
            return
        self.press("Noch einmal spielen")
        self.scene("cover")


if __name__ == "__main__":
    unittest.main(verbosity=2)
