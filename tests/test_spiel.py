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

    def story_route(self, route, choices):
        self.go(route + "1")
        if route == "werk":
            self.room()
        self.go(route + "2", choices[0])
        self.go(route + "3", choices[1])
        self.go("plan", choices[2])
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
        return panel

    def close_panel(self, trigger):
        self.page.keyboard.press("Escape")
        expect(self.page.get_by_role("dialog")).to_have_count(0)
        expect(self.page.locator("#" + trigger)).to_be_focused()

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
        self.shopping("oats" if choices[0] == 0 else "candle")
        self.count_wages(name)
        panel = self.panel("journal")
        expect(panel).to_contain_text("Lohnnotiz von " + name)
        expect(panel).to_contain_text("118 d")
        self.close_panel("journal")
        self.story_route(route, choices)
        self.go("verhandlung", choices[1])
        expect(self.game.locator(".sam-letter")).to_contain_text("Für " + name + " –")
        discreet = choices[0 if route == "werk" else 1] == 0
        expect(self.game).to_contain_text("Ich komme mit." if discreet else "Sams Mantel bleibt am Haken.")
        self.go("ende", filing)
        expect(self.game).to_have_attribute("data-ending", ending)
        self.page.reload()
        self.scene("ende")
        expect(self.game).to_have_attribute("data-ending", ending)
        afterword = self.game.locator("summary", has_text="Ausblick")
        self.activate(afterword)
        expect(afterword.locator("..")).to_contain_text("1833")
        panel = self.panel("sources")
        self.assertGreater(panel.get_by_role("link").count(), 1)
        for link in panel.get_by_role("link").all():
            self.assertTrue(link.get_attribute("href").startswith("https://"))
        self.close_panel("sources")
        self.press("Noch einmal spielen")
        self.scene("cover")


if __name__ == "__main__":
    unittest.main(verbosity=2)
