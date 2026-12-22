from html.parser import HTMLParser
from pathlib import Path

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


class Checker(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.errors = []

    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append((tag, self.getpos()))

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack:
            self.errors.append(f"Unexpected </{tag}> at {self.getpos()}")
            return
        top, pos = self.stack.pop()
        if top != tag:
            self.errors.append(f"Expected </{top}> (opened {pos}) but found </{tag}> at {self.getpos()}")


html = Path(__file__).resolve().parent.parent.joinpath("src", "index.template.html").read_text(encoding="utf-8")
# The template has placeholder scripts/CSS but no raw closing script inside them.
checker = Checker()
checker.feed(html)
if checker.stack:
    checker.errors.append("Unclosed tags: " + ", ".join(f"<{t}> at {p}" for t, p in checker.stack))
if checker.errors:
    print("\n".join(checker.errors))
    raise SystemExit(1)
print("HTML tag balance passed.")
