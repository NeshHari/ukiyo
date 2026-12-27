"""The ports: one function for each file.

    @port("bat", "{id}.tmTheme")
    def bat(f): return "..."

`f` is a flavour: f.shu, f.ground, f.selected and f.code.keyword hold #rrggbb. {id} becomes ukiyo-night
or ukiyo-day. The first argument is the folder in ports/.
"""
import json

PORTS = []
MADE = ""
# Handwritten files
BY_HAND = ["neovim/lua/ukiyo/init.lua"]


def port(folder, file, both=False):
    """With `both`, the function gets both flavours and makes one file."""
    def keep(make):
        PORTS.append((folder, file, both, make))
        return make
    return keep


def all_of(flavours, made):
    global MADE
    MADE = made
    out = {}
    for folder, file, both, make in PORTS:
        for f in [None] if both else flavours:
            text = make(*flavours) if both else make(f)
            out[f"{folder}/{file if both else file.format(id=f.id, name=f.name)}"] = text if text.endswith("\n") else text + "\n"
    return out


def made():
    return MADE


def bare(h):
    return h[1:]


def triple(h):
    return [int(h[i:i + 2], 16) for i in (1, 3, 5)]


def sgr(h):
    return "38;2;" + ";".join(map(str, triple(h)))


def ansi(f):
    """The sixteen terminal colours. By day, black is pale and white is dark."""
    black, grey, white, bright = (f.layer3, f.mist1, f.ink2, f.ink1) if f.light else (f.layer2, f.mist3, f.ink3, f.ink1)
    return [black, f.shu, f.matcha, f.kincha, f.gunjo, f.sakura, f.seiji, white,
            grey, f.shu, f.matcha, f.kincha, f.gunjo, f.fuji, f.mizu, bright]


# Terminals

@port("ghostty", "{id}")
def ghostty(f):
    return "\n".join([f"# {f.title}. {MADE}", *(f"palette = {i}={h}" for i, h in enumerate(ansi(f))),
                      f"background = {bare(f.terminal)}", f"foreground = {bare(f.text)}",
                      f"cursor-color = {bare(f.hada)}", f"cursor-text = {bare(f.terminal)}",
                      f"selection-background = {bare(f.selected)}", f"selection-foreground = {bare(f.text)}",
                      f"split-divider-color = {bare(f.line)}"])


NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]


@port("kitty", "{id}.conf")
def kitty(f):
    return f"""# {f.title}. {MADE}
foreground {f.text}
background {f.terminal}
selection_foreground {f.text}
selection_background {f.selected}
cursor {f.hada}
cursor_text_color {f.terminal}
url_color {f.code.escape}
active_border_color {f.focus}
inactive_border_color {f.line}
bell_border_color {f.urgent}
active_tab_foreground {f.on_accent}
active_tab_background {f.accent}
inactive_tab_foreground {f.soft}
inactive_tab_background {f.hover}
tab_bar_background {f.raised}
""" + "\n".join(f"color{i} {h}" for i, h in enumerate(ansi(f)))


@port("alacritty", "{id}.toml")
def alacritty(f):
    a = ansi(f)
    rows = lambda from_: "\n".join(f'{n} = "{h}"' for n, h in zip(NAMES, a[from_:from_ + 8]))
    return f"""# {f.title}. {MADE}
[colors.primary]
background = "{f.terminal}"
foreground = "{f.text}"

[colors.cursor]
text = "{f.terminal}"
cursor = "{f.hada}"

[colors.vi_mode_cursor]
text = "{f.terminal}"
cursor = "{f.accent}"

[colors.selection]
text = "{f.text}"
background = "{f.selected}"

[colors.search.matches]
foreground = "{f.on_accent}"
background = "{f.second}"

[colors.search.focused_match]
foreground = "{f.on_accent}"
background = "{f.accent}"

[colors.footer_bar]
foreground = "{f.text}"
background = "{f.hover}"

[colors.normal]
{rows(0)}

[colors.bright]
{rows(8)}"""


@port("foot", "{id}.ini")
def foot(f):
    a = ansi(f)
    return "\n".join([f"# {f.title}. {MADE}", f"[colors-{'light' if f.light else 'dark'}]", f"cursor={bare(f.terminal)} {bare(f.hada)}",
                      f"foreground={bare(f.text)}", f"background={bare(f.terminal)}",
                      f"selection-foreground={bare(f.text)}", f"selection-background={bare(f.selected)}", f"urls={bare(f.code.escape)}",
                      *(f"regular{i}={bare(h)}" for i, h in enumerate(a[:8])), *(f"bright{i}={bare(h)}" for i, h in enumerate(a[8:]))])


# Window managers

def shadow(f):
    return f"{f.shadow}{round(f.shadow_share * 255):02x}"


@port("niri", "{id}.kdl")
def niri(f):
    ring = "\n".join(f'        {k}-color "{v}"' for k, v in (("active", f.focus), ("inactive", f.unfocus), ("urgent", f.urgent)))
    return f"""// {f.title}. {MADE}
layout {{
    background-color "{f.ground}"
    focus-ring {{
{ring}
    }}
    border {{
{ring}
    }}
    tab-indicator {{
        active-color "{f.tab}"
        inactive-color "{f.tab_rest}"
        urgent-color "{f.urgent}"
    }}
    insert-hint {{
        color "{f.accent}60"
    }}
    shadow {{
        color "{shadow(f)}"
    }}
}}
overview {{
    backdrop-color "{f.ground}"
}}
"""


@port("hyprland", "{id}.lua")
def hyprland_lua(f):
    c = lambda h: f'"rgb({bare(h)})"'
    return f"""-- {f.title}. {MADE}
-- For a hyprland.lua: require("{f.id}") after your own hl.config.
hl.config({{
  general = {{ col = {{ active_border = {c(f.focus)}, inactive_border = {c(f.unfocus)} }} }},
  decoration = {{ shadow = {{ color = "rgba({bare(shadow(f))})" }} }},
  group = {{
    col = {{ border_active = {c(f.focus)}, border_inactive = {c(f.unfocus)}, border_locked_active = {c(f.urgent)}, border_locked_inactive = {c(f.unfocus)} }},
    groupbar = {{ col = {{ active = {c(f.tab)}, inactive = {c(f.tab_rest)}, locked_active = {c(f.urgent)}, locked_inactive = {c(f.tab_rest)} }}, text_color = {c(f.text)} }},
  }},
  misc = {{ background_color = {c(f.ground)} }},
}})
"""


@port("hyprland", "{id}.conf")
def hyprland_conf(f):
    c = lambda h: f"rgb({bare(h)})"
    named = "\n".join(f"${n} = {c(h)}" for n, h in f.slots.items())
    return f"""# {f.title}. {MADE}
{named}
$accent = {c(f.accent)}
$second = {c(f.second)}

general {{
    col.active_border = {c(f.focus)}
    col.inactive_border = {c(f.unfocus)}
}}
decoration {{
    shadow {{
        color = rgba({bare(shadow(f))})
    }}
}}
group {{
    col.border_active = {c(f.focus)}
    col.border_inactive = {c(f.unfocus)}
    col.border_locked_active = {c(f.urgent)}
    col.border_locked_inactive = {c(f.unfocus)}
    groupbar {{
        col.active = {c(f.tab)}
        col.inactive = {c(f.tab_rest)}
        col.locked_active = {c(f.urgent)}
        col.locked_inactive = {c(f.tab_rest)}
        text_color = {c(f.text)}
    }}
}}
misc {{
    background_color = {c(f.ground)}
}}
"""


def xmonad(f, module):
    slots = "\n".join(f'{n} = "{h}"' for n, h in f.slots.items())
    names = {"ground": "ground", "raised": "raised", "surface": "surface", "text": "text", "soft": "soft", "faint": "faint", "accent": "accent",
             "second": "second", "onAccent": "on_accent", "focusedBorder": "focus", "normalBorder": "unfocus", "tab": "tab", "tabRest": "tab_rest", "urgent": "urgent"}
    roles = "\n".join(f'{n} = "{getattr(f, r)}"' for n, r in names.items())
    return f"""-- | {f.title}. {MADE}
module {module} where

-- The palette.
{", ".join(f.slots)} :: String
{slots}

-- What the colours are for.
{", ".join(names)} :: String
{roles}
"""


@port("xmonad", "UkiyoNight.hs", both=True)
def xmonad_night(night, day):
    return xmonad(night, "UkiyoNight")


@port("xmonad", "UkiyoDay.hs", both=True)
def xmonad_day(night, day):
    return xmonad(day, "UkiyoDay")


# GTK

def gtk_colours(f):
    """The names that libadwaita and adw-gtk3 share."""
    out = {"accent_bg_color": f.accent, "accent_fg_color": f.on_accent, "accent_color": f.accent}
    for name, colour in (("window", f.ground), ("headerbar", f.ground), ("sidebar", f.ground), ("secondary_sidebar", f.ground),
                         ("view", f.surface), ("card", f.surface), ("dialog", f.surface), ("popover", f.surface)):
        out[f"{name}_bg_color"], out[f"{name}_fg_color"] = colour, f.text
        if colour == f.ground and name != "window":
            out[f"{name}_backdrop_color"] = colour
    for name, colour in (("destructive", f.error), ("error", f.error), ("warning", f.warning), ("success", f.success)):
        out[f"{name}_bg_color"], out[f"{name}_fg_color"], out[f"{name}_color"] = colour, f.on_accent, colour
    return out


# Opacity of secondary labels, by day more than libadwaita's 55%
DIM = {False: "0.55", True: "0.67"}


def gtk4_rules(f, space=""):
    names = "".join(f"{space}  --{k.replace('_', '-')}: {v};\n" for k, v in gtk_colours(f).items())
    return f"{space}:root {{\n{names}{space}}}\n{space}.dim-label, .dimmed {{\n{space}  opacity: {DIM[f.light]};\n{space}}}\n"


@port("gtk", "gtk-4.0/{id}.css")
def gtk4(f):
    return f"/* {f.title}. {MADE} */\n{gtk4_rules(f)}"


@port("gtk", "gtk-4.0/ukiyo.css", both=True)
def gtk4_both(night, day):
    return (f"/* Ukiyo, which follows the system's light or dark style. {MADE} */\n{gtk4_rules(day)}"
            f"@media (prefers-color-scheme: dark) {{\n{gtk4_rules(night, '  ')}}}\n")


@port("gtk", "gtk-3.0/{id}.css")
def gtk3(f):
    return (f"/* {f.title}, for adw-gtk3. {MADE} */\n" + "".join(f"@define-color {k} {v};\n" for k, v in gtk_colours(f).items())
            + f".dim-label {{\n  opacity: {DIM[f.light]};\n}}\n")


# Shells and prompts

@port("fish", "{id}.theme")
def fish(f):
    keys = {"normal": f.text, "command": f.gunjo, "keyword": f.fuji, "param": f.ink2, "option": f.seiji, "quote": f.matcha,
            "redirection": f.sakura, "end": f.kaki, "error": f.error, "comment": f.comment, "operator": f.sakura, "escape": f.sakura,
            "autosuggestion": f.faint, "cancel": f.error, "cwd": f.accent, "cwd_root": f.error, "user": f.seiji, "host": f.gunjo,
            "host_remote": f.kaki, "status": f.error}
    out = [f"# name: '{f.title}'", f"# preferred_background: {bare(f.terminal)}", f"# {MADE}", ""]
    out += [f"fish_color_{k} {bare(v)}" for k, v in keys.items()]
    out += ["fish_color_valid_path --underline", f"fish_color_selection --background={bare(f.selected)}",
            f"fish_color_search_match --background={bare(f.selected)}", f"fish_color_history_current {bare(f.accent)} --bold",
            f"fish_pager_color_progress {bare(f.comment)}", f"fish_pager_color_prefix {bare(f.accent)} --bold",
            f"fish_pager_color_completion {bare(f.text)}", f"fish_pager_color_description {bare(f.comment)}",
            f"fish_pager_color_selected_background --background={bare(f.hover)}"]
    return "\n".join(out)


@port("zsh", "{id}.zsh")
def zsh(f):
    styles = {"default": f.text, "unknown-token": f.error, "reserved-word": f.fuji, "alias": f.gunjo, "suffix-alias": f.gunjo,
              "global-alias": f.gunjo, "builtin": f.gunjo, "function": f.gunjo, "command": f.gunjo, "precommand": f.fuji, "hashed-command": f.gunjo,
              "commandseparator": f.kaki, "autodirectory": f.second, "globbing": f.sakura, "history-expansion": f.sakura,
              "single-hyphen-option": f.seiji, "double-hyphen-option": f.seiji, "back-quoted-argument-delimiter": f.sakura,
              "single-quoted-argument": f.matcha, "double-quoted-argument": f.matcha, "dollar-quoted-argument": f.matcha,
              "dollar-double-quoted-argument": f.kaki, "back-double-quoted-argument": f.sakura, "back-dollar-quoted-argument": f.sakura,
              "assign": f.text, "redirection": f.sakura, "comment": f.comment, "arg0": f.gunjo}
    out = [f"# {f.title}, for zsh-syntax-highlighting and zsh-autosuggestions. {MADE}", "typeset -gA ZSH_HIGHLIGHT_STYLES"]
    out += [f"ZSH_HIGHLIGHT_STYLES[{k}]='fg={v}'" for k, v in styles.items()]
    out += ["ZSH_HIGHLIGHT_STYLES[path]='underline'", f"ZSH_AUTOSUGGEST_HIGHLIGHT_STYLE='fg={f.faint}'"]
    return "\n".join(out)


@port("starship", "{id}.toml")
def starship(f):
    names = {"black": f.line, "red": f.error, "green": f.success, "yellow": f.warning, "blue": f.gunjo, "purple": f.fuji, "cyan": f.seiji, "white": f.text,
             "bright-black": f.comment, "bright-red": f.akane, "bright-green": f.matcha, "bright-yellow": f.kaki, "bright-blue": f.hanada,
             "bright-purple": f.sakura, "bright-cyan": f.mizu, "bright-white": f.text}
    own = f.slots | {"accent": f.accent, "second": f.second, "on_accent": f.on_accent, "soft": f.soft}
    return (f"# {f.title}. {MADE}\n[palettes.{f.id}]\n# starship's own names\n" + "".join(f"{k} = '{v}'\n" for k, v in names.items())
            + "# Ukiyo's\n" + "".join(f"{k} = '{v}'\n" for k, v in own.items()))


@port("fzf", "{id}")
def fzf(f):
    keys = {"bg+": f.hover, "fg": f.text, "fg+": f.text, "hl": f.second, "hl+": f.accent, "pointer": f.accent, "prompt": f.accent, "marker": f.second,
            "spinner": f.second, "header": f.soft, "info": f.comment, "border": f.line, "label": f.text, "gutter": f.terminal, "query": f.text,
            "separator": f.line, "scrollbar": f.faint}
    items = list(keys.items())
    return "\n".join(f"--color={','.join(f'{k}:{v}' for k, v in items[i:i + 6])}" for i in range(0, len(items), 6))


@port("ls-colors", "{id}")
def ls_colors(f):
    b = lambda h: "1;" + sgr(h)
    keys = {"rs": "0", "no": sgr(f.text), "fi": sgr(f.text), "di": b(f.second), "ln": sgr(f.seiji), "mh": "0", "pi": sgr(f.kaki), "so": sgr(f.sakura),
            "do": sgr(f.sakura), "bd": sgr(f.kaki), "cd": sgr(f.kaki), "or": sgr(f.error), "mi": sgr(f.error), "su": sgr(f.error), "sg": sgr(f.error),
            "tw": b(f.second), "ow": b(f.second), "st": b(f.second), "ex": sgr(f.matcha)}
    kinds = [(f.kincha, "jpg jpeg png gif webp avif heic svg tiff bmp ico xcf psd"), (f.fuji, "mp4 mkv webm mov avi m4v mp3 flac wav ogg opus m4a aac"),
             (f.kaki, "zip tar gz tgz xz txz bz2 zst 7z rar deb rpm iso dmg"), (f.gunjo, "pdf epub doc docx odt xls xlsx ods ppt pptx odp"),
             (f.comment, "log tmp bak swp old orig lock pyc o")]
    for colour, ends in kinds:
        keys |= {f"*.{e}": sgr(colour) for e in ends.split()}
    return ":".join(f"{k}={v}" for k, v in keys.items())


# Listing, searching, reading

@port("eza", "{id}.yml")
def eza(f):
    plain = lambda **k: {n: {"foreground": h} for n, h in k.items()}
    bold = lambda h: {"foreground": h, "is_bold": True}
    parts = {
        "filekinds": plain(normal=f.text, symlink=f.seiji, pipe=f.kaki, block_device=f.kaki, char_device=f.kaki, socket=f.sakura, special=f.sakura,
                           executable=f.matcha) | {"directory": bold(f.second), "mount_point": bold(f.second)},
        "perms": plain(user_read=f.ink2, user_write=f.kincha, user_execute_file=f.matcha, user_execute_other=f.matcha, group_read=f.soft, group_write=f.kincha,
                       group_execute=f.matcha, other_read=f.comment, other_write=f.error, other_execute=f.matcha, special_user_file=f.sakura,
                       special_other=f.sakura, attribute=f.comment),
        "size": plain(major=f.kaki, minor=f.kaki, number_byte=f.soft, number_kilo=f.soft, number_mega=f.ink2, number_giga=f.kincha, number_huge=f.kaki,
                      unit_byte=f.comment, unit_kilo=f.comment, unit_mega=f.soft, unit_giga=f.kincha, unit_huge=f.kaki),
        "users": plain(user_you=f.text, user_root=f.error, user_other=f.kaki, group_yours=f.soft, group_other=f.comment, group_root=f.error),
        "links": plain(normal=f.soft, multi_link_file=f.kaki),
        "git": plain(new=f.matcha, modified=f.kincha, deleted=f.error, renamed=f.seiji, typechange=f.sakura, ignored=f.faint, conflicted=f.kaki),
        "git_repo": plain(branch_main=f.text, branch_other=f.fuji, git_clean=f.matcha, git_dirty=f.kincha),
        "file_type": plain(image=f.kincha, video=f.fuji, music=f.fuji, lossless=f.fuji, crypto=f.sakura, document=f.gunjo, compressed=f.kaki, temp=f.comment,
                           compiled=f.comment, build=f.kincha, source=f.text),
    }
    single = {"punctuation": f.faint, "date": f.soft, "inode": f.comment, "blocks": f.comment, "octal": f.comment, "flags": f.comment,
              "control_char": f.sakura, "broken_symlink": f.error, "broken_path_overlay": f.error}
    style = lambda s: "{ " + ", ".join(f'{k}: "{v}"' if isinstance(v, str) else f"{k}: {str(v).lower()}" for k, v in s.items()) + " }"
    out = [f"# {f.title}. {MADE}", "colourful: true"]
    for name, keys in parts.items():
        out += [f"{name}:", *(f"  {k}: {style(s)}" for k, s in keys.items())]
    out += [f"{k}: {style({'foreground': h})}" for k, h in single.items()]
    out.append(f"header: {style({'foreground': f.accent, 'is_bold': True})}")
    return "\n".join(out)


@port("ripgrep", "{id}")
def ripgrep(f):
    c = lambda h: ",".join(f"0x{h[i:i + 2].upper()}" for i in (1, 3, 5))
    return "\n".join([f"# {f.title}. {MADE}", f"--colors=path:fg:{c(f.second)}", "--colors=path:style:bold", f"--colors=line:fg:{c(f.comment)}",
                      f"--colors=column:fg:{c(f.comment)}", "--colors=match:none", f"--colors=match:fg:{c(f.on_accent)}", f"--colors=match:bg:{c(f.accent)}"])


@port("jq", "{id}")
def jq(f):
    """null, false, true, numbers, strings, arrays, objects, keys."""
    return ":".join(sgr(h) for h in (f.comment, f.kaki, f.kaki, f.kaki, f.matcha, f.soft, f.soft, f.gunjo))


@port("tealdeer", "{id}.toml")
def tealdeer(f):
    def style(name, h, **more):
        r, g, b = triple(h)
        return (f"[style.{name}]\nforeground = {{ rgb = {{ r = {r}, g = {g}, b = {b} }} }}\n"
                + "".join(f"{k} = {str(v).lower()}\n" for k, v in more.items()))
    return "\n".join([f"# {f.title}. {MADE}", style("description", f.text), style("command_name", f.accent, bold=True), style("example_text", f.soft),
                      style("example_code", f.gunjo), style("example_variable", f.second, italic=True)])


def syntax(f):
    """TextMate scopes: name, scopes, colour, style."""
    k = f.code
    return [
        ("Comment", "comment, punctuation.definition.comment", k.comment, "italic"),
        ("String", "string, markup.raw", k.string, ""),
        ("Constant", "constant, support.constant, variable.other.constant, entity.name.constant", k.constant, ""),
        ("Escape", "constant.character.escape, constant.other.placeholder, string.regexp", k.escape, ""),
        ("Keyword", "keyword, storage, storage.type, storage.modifier, keyword.operator.word, keyword.operator.logical.python", k.keyword, ""),
        ("Operator", "keyword.operator", k.operator, ""),
        ("Punctuation", "punctuation, meta.brace", k.punctuation, ""),
        ("Function", "support.function, variable.function, meta.function-call entity.name.function", k.function, ""),
        ("Function, defined", "entity.name.function", k.function, "bold"),
        ("Macro", "support.macro, entity.name.macro, variable.annotation, meta.annotation, meta.preprocessor", k.builtin, ""),
        ("Builtin", "variable.language", k.builtin, "italic"),
        ("Type", "support.type, support.class, entity.other.inherited-class", k.type, ""),
        ("Type, primitive", "storage.type.c, storage.type.c++, storage.type.go, storage.type.rust, storage.type.primitive", k.type, ""),
        ("Type, defined", "entity.name.type, entity.name.class, entity.name.struct, entity.name.enum, entity.name.trait, entity.name.interface", k.type, "bold"),
        ("Parameter", "variable.parameter", k.parameter, "italic"),
        ("Variable", "variable, variable.other", k.text, ""),
        ("Property", "variable.other.member, variable.other.property, entity.other.attribute-name, support.type.property-name, "
                     "meta.mapping.key string, entity.name.tag.yaml, entity.name.tag.toml", k.property, ""),
        ("Module", "entity.name.namespace, entity.name.module, support.constant.builtin.lua", k.module, ""),
        ("Tag", "entity.name.tag", k.keyword, ""),
        ("Heading", "markup.heading, entity.name.section", k.heading1, "bold"),
        *((f"Heading {i}", f"markup.heading.{i}, markup.heading.{i} entity.name.section", getattr(k, f"heading{i}"), "bold") for i in range(1, 7)),
        ("Bold", "markup.bold", f.text, "bold"),
        ("Italic", "markup.italic", f.text, "italic"),
        ("Link", "markup.underline.link, string.other.link", k.escape, "underline"),
        ("Quote", "markup.quote", f.soft, "italic"),
        ("List", "markup.list punctuation.definition.list, punctuation.definition.list_item", f.accent, ""),
        ("Inserted", "markup.inserted", f.success, ""),
        ("Deleted", "markup.deleted", f.error, ""),
        ("Changed", "markup.changed", f.warning, ""),
        ("Diff header", "meta.diff.header, meta.diff.range", f.gunjo, ""),
        ("Invalid", "invalid", f.error, "underline"),
    ]


@port("bat", "{id}.tmTheme")
def bat(f):
    pairs = lambda d: "".join(f"<key>{k}</key><string>{v}</string>" for k, v in d.items() if v)
    base = {"background": f.terminal, "foreground": f.text, "caret": f.hada, "lineHighlight": f.hover, "selection": f.selected,
            "gutter": f.terminal, "gutterForeground": f.faint}
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
           f"<!-- {f.title}. {MADE} -->", '<plist version="1.0">', "<dict>", f"\t<key>name</key><string>{f.id}</string>",
           "\t<key>settings</key>", "\t<array>", f"\t\t<dict><key>settings</key><dict>{pairs(base)}</dict></dict>"]
    out += [f"\t\t<dict><key>name</key><string>{name}</string><key>scope</key><string>{scopes}</string>"
            f"<key>settings</key><dict>{pairs({'foreground': h, 'fontStyle': style})}</dict></dict>" for name, scopes, h, style in syntax(f)]
    return "\n".join([*out, "\t</array>", "</dict>", "</plist>"])


@port("delta", "{id}.gitconfig")
def delta(f):
    keys = {"light" if f.light else "dark": "true", "syntax-theme": f.id,
            "minus-style": f'syntax "{f.removed}"', "minus-emph-style": f'syntax "{f.removed_word}"',
            "minus-non-emph-style": f'syntax "{f.removed}"', "minus-empty-line-marker-style": f'normal "{f.removed}"',
            "plus-style": f'syntax "{f.added}"', "plus-emph-style": f'syntax "{f.added_word}"',
            "plus-non-emph-style": f'syntax "{f.added}"', "plus-empty-line-marker-style": f'normal "{f.added}"',
            "line-numbers-minus-style": f'"{f.error}"', "line-numbers-plus-style": f'"{f.success}"', "line-numbers-zero-style": f'"{f.faint}"',
            "line-numbers-left-style": f'"{f.line}"', "line-numbers-right-style": f'"{f.line}"',
            "file-style": f'"{f.accent}" bold', "file-decoration-style": f'"{f.line}" ul',
            "hunk-header-style": "file line-number syntax", "hunk-header-file-style": f'"{f.second}"', "hunk-header-line-number-style": f'"{f.comment}"',
            "hunk-header-decoration-style": f'"{f.line}" box', "commit-style": f'"{f.accent}"', "commit-decoration-style": "none",
            "blame-palette": f'"{f.terminal} {f.raised} {f.hover}"'}
    git = lambda v: '"' + v.replace('"', "") + '"' if "#" in v else v
    return f"# {f.title}. {MADE}\n[delta \"{f.id}\"]\n" + "".join(f"\t{k} = {git(v)}\n" for k, v in keys.items())


@port("glow", "{id}.json")
def glow(f):
    """A Glamour style. Glow draws code blocks in the 256 terminal colours."""
    k = f.code
    chroma = {"text": k.text, "error": f.error, "comment": k.comment, "comment_preproc": k.builtin, "keyword": k.keyword, "keyword_reserved": k.keyword,
              "keyword_namespace": k.keyword, "keyword_type": k.type, "operator": k.operator, "punctuation": k.punctuation, "name": k.text,
              "name_builtin": k.function, "name_tag": k.keyword, "name_attribute": k.property, "name_class": k.type, "name_constant": k.constant,
              "name_decorator": k.builtin, "name_exception": k.type, "name_function": k.function, "name_other": k.text, "literal": k.constant,
              "literal_number": k.constant, "literal_date": k.constant, "literal_string": k.string, "literal_string_escape": k.escape,
              "generic_deleted": f.error, "generic_inserted": f.success, "generic_subheading": f.comment}
    style = {
        "document": {"block_prefix": "\n", "block_suffix": "\n", "color": f.text, "margin": 2},
        "block_quote": {"indent": 1, "indent_token": "│ ", "color": f.soft},
        "paragraph": {}, "list": {"level_indent": 2},
        "heading": {"block_suffix": "\n", "color": f.second, "bold": True},
        "h1": {"prefix": " ", "suffix": " ", "color": f.on_accent, "background_color": f.accent, "bold": True},
        "h2": {"prefix": "## "}, "h3": {"prefix": "### "}, "h4": {"prefix": "#### "}, "h5": {"prefix": "##### "}, "h6": {"prefix": "###### ", "color": f.soft},
        "text": {}, "strikethrough": {"crossed_out": True}, "emph": {"italic": True}, "strong": {"bold": True},
        "hr": {"color": f.line, "format": "\n--------\n"}, "item": {"block_prefix": "• "}, "enumeration": {"block_prefix": ". "},
        "task": {"ticked": "[✓] ", "unticked": "[ ] "},
        "link": {"color": f.gunjo, "underline": True}, "link_text": {"color": f.seiji, "bold": True},
        "image": {"color": f.gunjo, "underline": True}, "image_text": {"color": f.seiji, "format": "Image: {{.text}} →"},
        "code": {"prefix": " ", "suffix": " ", "color": k.string, "background_color": f.raised},
        "code_block": {"color": f.text, "margin": 2, "chroma": {k: {"color": f.fixed[v]} for k, v in chroma.items()}
                       | {"generic_emph": {"italic": True}, "generic_strong": {"bold": True}}},
        "table": {}, "definition_list": {}, "definition_term": {}, "definition_description": {"block_prefix": "\n→ "}, "html_block": {}, "html_span": {},
    }
    return json.dumps(style, indent=2, ensure_ascii=False)


# Programs that fill the terminal

@port("btop", "{id}.theme")
def btop(f):
    keys = {"main_bg": f.terminal, "main_fg": f.text, "title": f.text, "hi_fg": f.accent, "selected_bg": f.hover, "selected_fg": f.text,
            "inactive_fg": f.faint, "graph_text": f.soft, "meter_bg": f.hover, "proc_misc": f.soft}
    keys |= {f"{box}_box": f.line for box in ("cpu", "mem", "net", "proc")} | {"div_line": f.line}
    for part, ends in {"temp": (f.kincha, f.kaki, f.shu), "cpu": (f.accent, "", f.second), "used": (f.accent, "", f.second), "free": (f.faint, "", f.soft),
                       "cached": (f.faint, "", f.soft), "available": (f.faint, "", f.soft), "download": (f.accent, "", f.accent),
                       "upload": (f.second, "", f.second), "process": (f.accent, "", f.second)}.items():
        keys |= dict(zip((f"{part}_start", f"{part}_mid", f"{part}_end"), ends))
    return f"# {f.title}. {MADE}\n" + "".join(f'theme[{k}]="{v}"\n' for k, v in keys.items())


@port("bottom", "{id}.toml")
def bottom(f):
    q = lambda *h: "[" + ", ".join(f'"{v}"' for v in h) + "]"
    many = (f.kincha, f.gunjo, f.matcha, f.sakura, f.mizu, f.kaki, f.fuji, f.seiji)
    return f"""# {f.title}. {MADE}
[styles.cpu]
all_entry_color = "{f.accent}"
avg_entry_color = "{f.second}"
cpu_core_colors = {q(*many)}
[styles.temp_graph]
temp_graph_color_styles = {q(*many)}
[styles.memory]
ram_color = "{f.accent}"
cache_color = "{f.seiji}"
swap_color = "{f.second}"
arc_color = "{f.mizu}"
gpu_colors = {q(*many)}
[styles.network]
rx_color = "{f.accent}"
tx_color = "{f.second}"
rx_total_color = "{f.accent}"
tx_total_color = "{f.second}"
[styles.battery]
high_battery_color = "{f.success}"
medium_battery_color = "{f.warning}"
low_battery_color = "{f.error}"
[styles.tables]
headers = {{ color = "{f.accent}", bold = true }}
[styles.graphs]
graph_color = "{f.faint}"
legend_text = {{ color = "{f.soft}" }}
[styles.widgets]
border_color = "{f.line}"
selected_border_color = "{f.accent}"
widget_title = {{ color = "{f.text}" }}
text = {{ color = "{f.text}" }}
selected_text = {{ color = "{f.on_accent}", bg_color = "{f.accent}" }}
disabled_text = {{ color = "{f.faint}" }}
"""


@port("television", "{id}.toml")
def television(f):
    keys = {"background": f.terminal, "border_fg": f.faint, "text_fg": f.text, "dimmed_text_fg": f.comment, "input_text_fg": f.text, "result_count_fg": f.comment,
            "result_name_fg": f.text, "result_line_number_fg": f.comment, "result_value_fg": f.text, "selection_fg": f.text, "selection_bg": f.hover,
            "match_fg": f.second, "preview_title_fg": f.second, "channel_mode_fg": f.on_accent, "channel_mode_bg": f.accent,
            "remote_control_mode_fg": f.on_accent, "remote_control_mode_bg": f.success, "action_picker_mode_fg": f.on_accent, "action_picker_mode_bg": f.warning}
    return f"# {f.title}. {MADE}\n" + "".join(f'{k} = "{v}"\n' for k, v in keys.items())


@port("atuin", "{id}.toml")
def atuin(f):
    keys = {"AlertInfo": f.success, "AlertWarn": f.warning, "AlertError": f.error, "Annotation": f.accent, "Base": f.text, "Guidance": f.comment,
            "Important": f.second, "Title": f.accent}
    return f'# {f.title}. {MADE}\n[theme]\nname = "{f.id}"\n\n[colors]\n' + "".join(f'{k} = "{v}"\n' for k, v in keys.items())


@port("lazygit", "{id}.yml")
def lazygit(f):
    keys = {"activeBorderColor": [f.accent, "bold"], "inactiveBorderColor": [f.faint], "searchingActiveBorderColor": [f.second, "bold"],
            "optionsTextColor": [f.second], "selectedLineBgColor": [f.hover], "inactiveViewSelectedLineBgColor": [f.raised], "cherryPickedCommitFgColor": [f.on_accent],
            "cherryPickedCommitBgColor": [f.success], "markedBaseCommitFgColor": [f.on_accent], "markedBaseCommitBgColor": [f.warning],
            "unstagedChangesColor": [f.error], "defaultFgColor": [f.text]}
    return (f"# {f.title}. {MADE}\ngui:\n  theme:\n" + "".join(f"    {k}: [{', '.join(json.dumps(v) for v in vs)}]\n" for k, vs in keys.items())
            + f"  authorColors:\n    \"*\": \"{f.fuji}\"\n")


@port("gitui", "{id}.ron")
def gitui(f):
    keys = {"selected_tab": f.accent, "command_fg": f.text, "selection_bg": f.hover, "selection_fg": f.text, "cmdbar_bg": f.raised, "disabled_fg": f.comment,
            "diff_line_add": f.success, "diff_line_delete": f.error, "diff_file_added": f.success, "diff_file_removed": f.error, "diff_file_moved": f.fuji,
            "diff_file_modified": f.warning, "commit_hash": f.second, "commit_time": f.seiji, "commit_author": f.gunjo, "danger_fg": f.error,
            "push_gauge_bg": f.accent, "push_gauge_fg": f.on_accent, "tag_fg": f.sakura, "branch_fg": f.accent, "block_title_focused": f.accent}
    return f"// {f.title}. {MADE}\n(\n" + "".join(f'    {k}: Some("{v}"),\n' for k, v in keys.items()) + ")"


@port("yazi", "{id}.yazi/flavor.toml")
def yazi(f):
    fg = lambda h, more="": f'{{ fg = "{h}"{more} }}'
    fill = f'{{ fg = "{f.on_accent}", bg = "{f.accent}", bold = true }}'
    border = fg(f.line)
    rules = [("mime", "image/*", f.kincha), ("mime", "{audio,video}/*", f.fuji),
             ("mime", "application/{zip,rar,7z*,tar,gzip,xz,zstd,bzip*,lzma,compress,archive,cpio,arj,xar,ms-cab*}", f.kaki),
             ("mime", "application/{pdf,doc,rtf}", f.gunjo)]
    listed = "".join(f'\t{{ {k} = "{p}", fg = "{h}" }},\n' for k, p, h in rules)
    return f"""# {f.title}. {MADE}
[mgr]
cwd = {fg(f.accent, ', bold = true')}
find_keyword = {fg(f.accent, ', bold = true, underline = true')}
find_position = {fg(f.second, ', bold = true')}
marker_copied = {{ fg = "{f.success}", bg = "{f.success}" }}
marker_cut = {{ fg = "{f.error}", bg = "{f.error}" }}
marker_marked = {{ fg = "{f.second}", bg = "{f.second}" }}
marker_selected = {{ fg = "{f.accent}", bg = "{f.accent}" }}
count_copied = {{ fg = "{f.on_accent}", bg = "{f.success}" }}
count_cut = {{ fg = "{f.on_accent}", bg = "{f.error}" }}
count_selected = {{ fg = "{f.on_accent}", bg = "{f.accent}" }}
border_style = {border}

[indicator]
parent = {{ fg = "{f.second}", bg = "{f.hover}", bold = true }}
current = {fill}
preview = {{ fg = "{f.accent}", underline = true }}

[tabs]
active = {fill}
inactive = {{ fg = "{f.soft}", bg = "{f.hover}" }}

[mode]
normal_main = {fill}
normal_alt = {{ fg = "{f.second}", bg = "{f.hover}" }}
select_main = {{ fg = "{f.on_accent}", bg = "{f.success}", bold = true }}
select_alt = {{ fg = "{f.success}", bg = "{f.hover}" }}
unset_main = {{ fg = "{f.on_accent}", bg = "{f.error}", bold = true }}
unset_alt = {{ fg = "{f.error}", bg = "{f.hover}" }}

[status]
perm_sep = {fg(f.faint)}
perm_type = {fg(f.gunjo)}
perm_read = {fg(f.kincha)}
perm_write = {fg(f.error)}
perm_exec = {fg(f.success)}
progress_label = {fg(f.text, ', bold = true')}
progress_normal = {{ fg = "{f.accent}", bg = "{f.hover}" }}
progress_error = {{ fg = "{f.error}", bg = "{f.hover}" }}

[which]
border = {fg(f.accent)}
cand = {fg(f.accent)}
rest = {fg(f.comment)}
desc = {fg(f.text)}
separator_style = {fg(f.faint)}

[confirm]
border = {fg(f.accent)}
title = {fg(f.accent)}
btn_yes = {fill}
btn_no = {fg(f.soft)}

[spot]
border = {fg(f.accent)}
title = {fg(f.accent)}
tbl_col = {fg(f.second)}
tbl_cell = {fill}

[notify]
title_info = {fg(f.success)}
title_warn = {fg(f.warning)}
title_error = {fg(f.error)}

[pick]
border = {fg(f.accent)}
active = {fg(f.accent, ', bold = true')}
inactive = {fg(f.text)}

[input]
border = {fg(f.accent)}
value = {fg(f.text)}
selected = {{ bg = "{f.selected}" }}

[cmp]
border = {border}
active = {{ bg = "{f.hover}", bold = true }}

[tasks]
border = {fg(f.accent)}
hovered = {fg(f.accent, ', bold = true')}

[help]
border = {fg(f.accent)}
chord = {fg(f.second)}
action = {fg(f.text)}
hovered = {{ bg = "{f.hover}", bold = true }}

[filetype]
rules = [
{listed}\t{{ url = "*", is = "orphan", fg = "{f.error}" }},
\t{{ url = "*", is = "link", fg = "{f.seiji}" }},
\t{{ url = "*", is = "exec", fg = "{f.matcha}" }},
\t{{ url = "*/", fg = "{f.second}" }},
]
"""


@port("yazi", "{id}.yazi/tmtheme.xml")
def yazi_code(f):
    return bat(f)


@port("tmux", "{id}.conf")
def tmux(f):
    options = {
        "status-style": f"fg={f.soft},bg={f.raised}", "status-left-style": f"fg={f.accent}", "status-right-style": f"fg={f.soft}",
        "window-status-style": f"fg={f.soft}", "window-status-current-style": f"fg={f.on_accent},bg={f.accent},bold",
        "window-status-activity-style": f"fg={f.second}", "window-status-bell-style": f"fg={f.urgent},bold",
        "pane-border-style": f"fg={f.line}", "pane-active-border-style": f"fg={f.accent}",
        "message-style": f"fg={f.text},bg={f.hover}", "message-command-style": f"fg={f.accent},bg={f.hover}",
        "mode-style": f"fg={f.text},bg={f.selected}", "copy-mode-match-style": f"fg={f.on_accent},bg={f.second}",
        "copy-mode-current-match-style": f"fg={f.on_accent},bg={f.accent}",
        "menu-style": f"fg={f.text},bg={f.surface}", "menu-selected-style": f"fg={f.on_accent},bg={f.accent}", "menu-border-style": f"fg={f.line},bg={f.surface}",
        "popup-border-style": f"fg={f.line}", "display-panes-active-colour": f.accent, "display-panes-colour": f.faint, "clock-mode-colour": f.accent,
    }
    return f"# {f.title}. {MADE}\n" + "".join(f'set -g {k} "{v}"\n' for k, v in options.items())


@port("zellij", "{id}.kdl")
def zellij(f):
    marks = (f.kaki, f.seiji, f.matcha, f.sakura)
    ink = (f.on_accent,) * 4
    parts = {
        "text_unselected": (f.text, f.raised, marks), "text_selected": (f.text, f.hover, marks),
        "ribbon_unselected": (f.text, f.hover, marks), "ribbon_hover": (f.text, f.line, marks), "ribbon_selected": (f.on_accent, f.accent, ink),
        "table_title": (f.accent, f.terminal, marks), "table_cell_unselected": (f.text, f.terminal, marks), "table_cell_selected": (f.text, f.hover, marks),
        "list_unselected": (f.text, f.terminal, marks), "list_selected": (f.text, f.hover, marks),
        "frame_unselected": (f.faint, f.terminal, marks), "frame_selected": (f.accent, f.terminal, marks), "frame_highlight": (f.second, f.terminal, marks),
        "exit_code_success": (f.success, f.terminal, marks), "exit_code_error": (f.error, f.terminal, marks),
    }
    out = [f"// {f.title}. {MADE}", "themes {", f"    {f.id} {{"]
    for name, (base, back, four) in parts.items():
        out += [f"        {name} {{", f'            base "{base}"', f'            background "{back}"',
                *(f'            emphasis_{i} "{h}"' for i, h in enumerate(four)), "        }"]
    users = (f.kincha, f.gunjo, f.matcha, f.sakura, f.mizu, f.kaki, f.fuji, f.seiji, f.shu, f.hanada)
    out += ["        multiplayer_user_colors {", *(f'            player_{i} "{h}"' for i, h in enumerate(users, 1)), "        }", "    }", "}"]
    return "\n".join(out)


@port("k9s", "{id}.yaml")
def k9s(f):
    g = f.terminal
    return f"""# {f.title}. {MADE}
k9s:
  body:
    fgColor: "{f.text}"
    bgColor: "{g}"
    logoColor: "{f.accent}"
    logoColorMsg: "{f.text}"
    logoColorInfo: "{f.success}"
    logoColorWarn: "{f.warning}"
    logoColorError: "{f.error}"
  prompt:
    fgColor: "{f.text}"
    bgColor: "{g}"
    suggestColor: "{f.comment}"
    border: {{ command: "{f.accent}", default: "{f.second}" }}
  help: {{ fgColor: "{f.text}", bgColor: "{g}", sectionColor: "{f.accent}", keyColor: "{f.second}", numKeyColor: "{f.second}" }}
  info: {{ fgColor: "{f.second}", sectionColor: "{f.text}", k9sRevColor: "{f.second}", cpuColor: "{f.accent}", memColor: "{f.second}" }}
  dialog:
    fgColor: "{f.text}"
    bgColor: "{f.surface}"
    buttonFgColor: "{f.text}"
    buttonBgColor: "{f.hover}"
    buttonFocusFgColor: "{f.on_accent}"
    buttonFocusBgColor: "{f.accent}"
    labelFgColor: "{f.second}"
    fieldFgColor: "{f.text}"
  frame:
    border: {{ fgColor: "{f.line}", focusColor: "{f.accent}" }}
    menu: {{ fgColor: "{f.text}", fgStyle: normal, keyColor: "{f.accent}", numKeyColor: "{f.second}" }}
    crumbs: {{ fgColor: "{f.on_accent}", bgColor: "{f.second}", activeColor: "{f.accent}" }}
    status:
      newColor: "{f.mizu}"
      modifyColor: "{f.fuji}"
      addColor: "{f.success}"
      errorColor: "{f.error}"
      pendingColor: "{f.kaki}"
      highlightColor: "{f.accent}"
      killColor: "{f.akane}"
      completedColor: "{f.comment}"
    title: {{ fgColor: "{f.text}", bgColor: "{g}", highlightColor: "{f.accent}", counterColor: "{f.second}", filterColor: "{f.success}" }}
  views:
    charts:
      bgColor: "{g}"
      dialBgColor: "{g}"
      chartBgColor: "{g}"
      focusFgColor: "{f.on_accent}"
      focusBgColor: "{f.accent}"
      defaultDialColors: ["{f.success}", "{f.error}"]
      defaultChartColors: ["{f.success}", "{f.error}"]
      resourceColors:
        cpu: ["{f.accent}", "{f.second}"]
        mem: ["{f.gunjo}", "{f.seiji}"]
    picker: {{ mainColor: "{f.text}", focusColor: "{f.accent}", shortcutColor: "{f.second}" }}
    table:
      fgColor: "{f.text}"
      bgColor: "{g}"
      cursorFgColor: "{f.on_accent}"
      cursorBgColor: "{f.accent}"
      markColor: "{f.second}"
      header: {{ fgColor: "{f.soft}", bgColor: "{g}", sorterColor: "{f.accent}", selectedSortColumnColor: "{f.accent}" }}
    xray: {{ fgColor: "{f.text}", bgColor: "{g}", cursorColor: "{f.hover}", cursorTextColor: "{f.text}", graphicColor: "{f.second}" }}
    yaml: {{ keyColor: "{f.gunjo}", colonColor: "{f.soft}", valueColor: "{f.text}" }}
    logs:
      fgColor: "{f.text}"
      bgColor: "{g}"
      indicator: {{ fgColor: "{f.text}", bgColor: "{f.hover}", toggleOnColor: "{f.success}", toggleOffColor: "{f.comment}" }}
"""


# Editors

@port("helix", "{id}.toml")
def helix(f):
    names = {"error": "error", "warning": "warning", "success": "success", "text": "text", "soft": "soft", "comment": "comment", "faint": "faint", "line": "line",
             "hover": "hover", "raised": "raised", "surface": "surface", "terminal": "terminal", "accent": "accent", "second": "second", "on_accent": "on_accent",
             "selected": "selected"}
    hues = [n for n in f.slots if not n[-1].isdigit()]
    palette = "".join(f'{n} = "{getattr(f, n)}"\n' for n in [*hues, *names])
    palette += "".join(f'code_{n} = "{h}"\n' for n, h in vars(f.code).items())
    return f"""# {f.title}. {MADE}
"attribute" = "code_builtin"
"type" = "code_type"
"type.enum.variant" = "code_constant"
"constructor" = "code_type"
"constant" = "code_constant"
"constant.character" = "code_string"
"constant.character.escape" = "code_escape"
"string" = "code_string"
"string.regexp" = "code_escape"
"string.special" = "code_escape"
"comment" = {{ fg = "code_comment", modifiers = ["italic"] }}
"variable" = "code_text"
"variable.builtin" = {{ fg = "code_builtin", modifiers = ["italic"] }}
"variable.parameter" = {{ fg = "code_parameter", modifiers = ["italic"] }}
"variable.other.member" = "code_property"
"label" = "code_escape"
"punctuation" = "code_punctuation"
"punctuation.special" = "code_escape"
"keyword" = "code_keyword"
"keyword.directive" = "code_builtin"
"operator" = "code_operator"
"function" = "code_function"
"function.macro" = "code_builtin"
"function.special" = "code_builtin"
"tag" = "code_keyword"
"namespace" = "code_module"
"special" = "second"

"markup.heading.1" = {{ fg = "code_heading1", modifiers = ["bold"] }}
"markup.heading.2" = {{ fg = "code_heading2", modifiers = ["bold"] }}
"markup.heading.3" = {{ fg = "code_heading3", modifiers = ["bold"] }}
"markup.heading.4" = {{ fg = "code_heading4", modifiers = ["bold"] }}
"markup.heading.5" = {{ fg = "code_heading5", modifiers = ["bold"] }}
"markup.heading.6" = {{ fg = "code_heading6", modifiers = ["bold"] }}
"markup.heading.marker" = "comment"
"markup.list" = "accent"
"markup.bold" = {{ modifiers = ["bold"] }}
"markup.italic" = {{ modifiers = ["italic"] }}
"markup.strikethrough" = {{ modifiers = ["crossed_out"] }}
"markup.link.url" = {{ fg = "code_escape", underline.style = "line" }}
"markup.link.text" = "code_function"
"markup.quote" = {{ fg = "soft", modifiers = ["italic"] }}
"markup.raw" = "code_string"

"diff.plus" = "success"
"diff.minus" = "error"
"diff.delta" = "warning"

"ui.background" = {{ bg = "terminal" }}
"ui.background.separator" = "line"
"ui.cursor" = {{ fg = "terminal", bg = "soft" }}
"ui.cursor.primary" = {{ fg = "terminal", bg = "hada" }}
"ui.cursor.match" = {{ fg = "accent", bg = "hover", modifiers = ["bold"] }}
"ui.cursorline.primary" = {{ bg = "raised" }}
"ui.gutter" = "faint"
"ui.linenr" = "faint"
"ui.linenr.selected" = {{ fg = "accent", modifiers = ["bold"] }}
"ui.statusline" = {{ fg = "text", bg = "hover" }}
"ui.statusline.inactive" = {{ fg = "soft", bg = "raised" }}
"ui.statusline.normal" = {{ fg = "on_accent", bg = "accent", modifiers = ["bold"] }}
"ui.statusline.insert" = {{ fg = "on_accent", bg = "success", modifiers = ["bold"] }}
"ui.statusline.select" = {{ fg = "on_accent", bg = "second", modifiers = ["bold"] }}
"ui.bufferline" = {{ fg = "soft", bg = "raised" }}
"ui.bufferline.active" = {{ fg = "on_accent", bg = "accent" }}
"ui.popup" = {{ fg = "text", bg = "surface" }}
"ui.window" = "line"
"ui.help" = {{ fg = "text", bg = "surface" }}
"ui.text" = "text"
"ui.text.focus" = {{ fg = "accent", bg = "hover", modifiers = ["bold"] }}
"ui.text.inactive" = "comment"
"ui.text.directory" = "second"
"ui.virtual" = "line"
"ui.virtual.ruler" = {{ bg = "raised" }}
"ui.virtual.inlay-hint" = "comment"
"ui.virtual.jump-label" = {{ fg = "accent", modifiers = ["bold"] }}
"ui.menu" = {{ fg = "text", bg = "surface" }}
"ui.menu.selected" = {{ fg = "on_accent", bg = "accent" }}
"ui.menu.scroll" = {{ fg = "faint", bg = "hover" }}
"ui.selection" = {{ bg = "hover" }}
"ui.selection.primary" = {{ bg = "selected" }}
"ui.highlight" = {{ bg = "hover" }}

"error" = "error"
"warning" = "warning"
"info" = "mizu"
"hint" = "seiji"
"diagnostic.error" = {{ underline = {{ color = "error", style = "curl" }} }}
"diagnostic.warning" = {{ underline = {{ color = "warning", style = "curl" }} }}
"diagnostic.info" = {{ underline = {{ color = "mizu", style = "curl" }} }}
"diagnostic.hint" = {{ underline = {{ color = "seiji", style = "curl" }} }}
"diagnostic.unnecessary" = {{ fg = "comment" }}
"diagnostic.deprecated" = {{ modifiers = ["crossed_out"] }}

[palette]
{palette}"""
