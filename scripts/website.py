"""The website's content, from palette.toml, programs.toml and the READMEs of the ports."""
import html
import json
import math
import posixpath
import re
import tomllib

from samples import PARTS, SAMPLES


# Markdown

def link(target, base):
    """Where a link in a README leads on the website."""
    if re.match(r"https?:|#", target):
        return target
    path = posixpath.normpath(posixpath.join(base, target))
    if m := re.fullmatch(r"ports/([\w-]+)", path):
        return "#" + m[1]
    return path


def inline(text, base):
    kept = []

    def keep(m):
        kept.append(f"<code>{html.escape(m[1], quote=False)}</code>")
        return f"\0{len(kept) - 1}\0"
    text = html.escape(re.sub(r"`([^`]+)`", keep, text), quote=False)
    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: f'<a href="{html.escape(link(m[2], base))}">{m[1]}</a>', text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    return re.sub("\0(\\d+)\0", lambda m: kept[int(m[1])], text)


def to_html(text, base):
    out, lines, i = [], text.strip().splitlines(), 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("```"):
            end = lines.index("```", i + 1)
            out.append(f"<pre><code>{html.escape(chr(10).join(lines[i + 1:end]), quote=False)}</code></pre>")
            i = end + 1
        elif m := re.match(r"(#+) (.+)", line):
            out.append(f"<h{len(m[1])}>{inline(m[2], base)}</h{len(m[1])}>")
            i += 1
        elif line.startswith("- ") or line.startswith("|"):
            some = []
            while i < len(lines) and lines[i].startswith(line[0]):
                some.append(lines[i])
                i += 1
            if line[0] == "-":
                out.append("<ul>" + "".join(f"<li>{inline(s[2:], base)}</li>" for s in some) + "</ul>")
            else:
                row = lambda s, tag: "<tr>" + "".join(f"<{tag}>{inline(c.strip(), base)}</{tag}>" for c in s.strip("|").split("|")) + "</tr>"
                out.append(f"<table><thead>{row(some[0], 'th')}</thead><tbody>{''.join(row(s, 'td') for s in some[2:])}</tbody></table>")
        else:
            if line and not line.startswith("<!--"):
                out.append(f"<p>{inline(line, base)}</p>")
            i += 1
    return "\n".join(out)


# Code

def coloured(sample):
    span = lambda part, text, more="": f'<span class="{part}{more}">{html.escape(text, quote=False)}</span>'

    def plain(text):
        return "".join(span("punctuation", s) if re.fullmatch(r"[(){}\[\],;:.]+", s) else span("operator", s) if re.fullmatch(r"[=+\-*/<>!&|?]+", s)
                       else html.escape(s, quote=False) for s in re.split(r"([(){}\[\],;:.]+|[=+\-*/<>!&|?]+)", text) if s)
    out = []
    for bit in re.split(r"(«\w [^»]*»)", sample):
        out.append(span(PARTS[bit[1]], bit[3:-1], " defined" if bit[1] in "FT" else "") if bit.startswith("«") else plain(bit))
    return "".join(out)


# Content

def content(root, source, flavours, words, contrast, forms, fail):
    groups = tomllib.loads((root / "programs.toml").read_text(encoding="utf-8"))
    listed = [n for g in groups.values() for n in g]
    folders = {p.name for p in (root / "ports").iterdir() if p.is_dir()}
    if set(listed) != folders or len(listed) != len(folders):
        fail("programs.toml and ports/ do not name the same programs:", *sorted(set(listed) ^ folders))
    ports = []
    for group, names in groups.items():
        for n, (about, more) in names.items():
            readme = root / "ports" / n / "README.md"
            lines = readme.read_text(encoding="utf-8").strip().splitlines() if readme.exists() else [""]
            if not lines[0].startswith("# "):
                fail(f"ports/{n}/README.md needs a title")
            files = sorted(p.relative_to(root).as_posix() for p in (root / "ports" / n).rglob("*") if p.is_file() and p.name not in ("README.md", ".DS_Store"))
            # site.js puts these into the page as they are.
            if any(c in text for text in (lines[0][2:], about, *files) for c in '<>&"'):
                fail(f"ports/{n}: its title, its line in programs.toml and its file names must be without < > & and \"")
            ports.append({"id": n, "name": lines[0][2:], "group": group, "about": about, "words": more, "how": to_html("\n".join(lines[1:]), f"ports/{n}"), "files": files})
    colours = []
    for n, c in source["colours"].items():
        used = [part for part, slot in source["code"].items() if slot == n and not part.startswith("heading")]
        colours.append({"id": n, "slot": c["slot"], "hue": "kanji" in c and not n.startswith(("ink", "ground")), "used": used}
                       | {f.name: {"hex": f.slots[n], **{k: v for k, v in forms(f.slots[n]).items() if k != "hex"}, "contrast": math.floor(contrast(f.slots[n], f.terminal) * 100) / 100,
                                   **{k: words(c, k, f.name) for k in ("japanese", "kanji", "about")},
                                   "roles": [r for r, slot in source["roles"][f.name].items() if slot == n]} for f in flavours})
    # By day the background of code is not one of the slots.
    extra = [{"id": "terminal", "role": True, "slot": "", "hue": False, "used": []}
             | {f.name: {"hex": f.terminal, **{k: v for k, v in forms(f.terminal).items() if k != "hex"}, "contrast": 1, "japanese": "", "kanji": "",
                         "about": "the background of code and terminals", "roles": ["terminal"]} for f in flavours if f.terminal not in f.slots.values()}]
    return {"groups": list(groups), "ports": ports, "colours": colours, "extra": extra, "code": {k: v for k, v in source["code"].items() if not k.startswith("heading")},
            "samples": {k: coloured(v.strip()) for k, v in SAMPLES.items()}}


def script(data, made):
    return f"// {made}.\nwindow.UKIYO = {json.dumps(data, ensure_ascii=False, indent=1)}\n"
