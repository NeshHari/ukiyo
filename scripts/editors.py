"""The ports for Neovim and Vim."""
from ports import ansi, made, port, triple

# Neovim
# The highlight groups are in ports/neovim/lua/ukiyo/init.lua.


def neovim(f):
    key = lambda k: '["function"]' if k == "function" else k
    named = lambda d, space="  ": "".join(f'{space}{key(k)} = "{v}",\n' for k, v in d.items())
    return (f"-- {f.title}. {made()}\nreturn {{\n  light = {str(f.light).lower()},\n\n{named(f.slots)}\n{named(f.mixes)}\n{named(f.roles)}\n"
            f"  code = {{\n{named(vars(f.code), '    ')}  }},\n\n  ansi = {{\n" + "".join(f'    "{h}",\n' for h in ansi(f)) + "  },\n}\n")


@port("neovim", "lua/ukiyo/{name}.lua")
def neovim_palette(f):
    return neovim(f)


@port("neovim", "colors/{id}.lua")
def neovim_scheme(f):
    return f'-- {made()}\nrequire("ukiyo").load("{f.name}")\nvim.g.colors_name = "{f.id}"\n'


@port("neovim", "colors/ukiyo.lua", both=True)
def neovim_both(night, day):
    return (f"-- Night or day, as 'background' says. {made()}\n"
            'require("ukiyo").load(vim.o.background == "light" and "day" or "night")\nvim.g.colors_name = "ukiyo"\n')


@port("neovim", "lua/lualine/themes/{id}.lua")
def neovim_lualine(f):
    return f'-- {made()}\nreturn require("ukiyo").lualine("{f.name}")\n'


@port("neovim", "lua/lualine/themes/ukiyo.lua", both=True)
def neovim_lualine_both(night, day):
    return f'-- {made()}\nreturn require("ukiyo").lualine()\n'


# Vim
# Each colour also has the nearest of the 256 terminal colours.

CUBE = [0, 95, 135, 175, 215, 255]
FIXED = {16 + 36 * r + 6 * g + b: (CUBE[r], CUBE[g], CUBE[b]) for r in range(6) for g in range(6) for b in range(6)}
FIXED |= {232 + i: (8 + 10 * i,) * 3 for i in range(24)}


def nearest(f, h):
    r, g, b = triple(f.fixed.get(h, h))
    return min(FIXED, key=lambda i: 2 * (FIXED[i][0] - r) ** 2 + 4 * (FIXED[i][1] - g) ** 2 + 3 * (FIXED[i][2] - b) ** 2)


def groups(f):
    """Name: foreground, background, style, underline colour."""
    k, back = f.code, f.terminal
    levels = (("Error", f.error), ("Warning", f.warning), ("Info", f.mizu), ("Hint", f.seiji))
    return {
        "Normal": (f.text, back), "Terminal": (f.text, back), "Cursor": (back, f.hada), "lCursor": (back, f.hada),
        "CursorLine": (None, f.raised), "CursorColumn": (None, f.raised), "ColorColumn": (None, f.raised), "Conceal": (f.comment,),
        "LineNr": (f.faint,), "CursorLineNr": (f.accent, None, "bold"), "SignColumn": (f.faint, back), "FoldColumn": (f.faint, back),
        "Folded": (f.soft, f.hover), "VertSplit": (f.line, back), "EndOfBuffer": (f.line,), "NonText": (f.faint,), "SpecialKey": (f.faint,),
        "Visual": (None, f.selected), "VisualNOS": (None, f.selected), "Search": (f.on_accent, f.second),
        "IncSearch": (f.on_accent, f.accent, "bold"), "CurSearch": (f.on_accent, f.accent, "bold"), "MatchParen": (f.accent, f.hover, "bold"),
        "Pmenu": (f.text, f.surface), "PmenuSel": (f.text, f.selected, "bold"), "PmenuMatch": (f.second, f.surface, "bold"),
        "PmenuMatchSel": (f.accent, f.selected, "bold"), "PmenuKind": (f.gunjo, f.surface), "PmenuExtra": (f.comment, f.surface),
        "PmenuSbar": (None, f.hover), "PmenuThumb": (None, f.faint), "WildMenu": (f.on_accent, f.accent, "bold"),
        "StatusLine": (f.text, f.hover), "StatusLineNC": (f.soft, f.raised), "StatusLineTerm": (f.text, f.hover), "StatusLineTermNC": (f.soft, f.raised),
        "TabLine": (f.soft, f.raised), "TabLineFill": (None, f.raised), "TabLineSel": (f.on_accent, f.accent, "bold"),
        "ToolbarLine": (None, f.raised), "ToolbarButton": (f.text, f.hover),
        "Title": (f.accent, None, "bold"), "Directory": (f.second,), "ErrorMsg": (f.error, back), "WarningMsg": (f.warning,),
        "ModeMsg": (f.text, None, "bold"), "MoreMsg": (f.success,), "Question": (f.success,), "QuickFixLine": (None, f.selected),
        "SpellBad": (None, None, "undercurl", f.error), "SpellCap": (None, None, "undercurl", f.warning),
        "SpellLocal": (None, None, "undercurl", f.seiji), "SpellRare": (None, None, "undercurl", f.fuji),
        "DiffAdd": (None, f.added), "DiffDelete": (f.error, f.removed), "DiffChange": (None, f.changed), "DiffText": (None, f.selected, "bold"),
        "Added": (f.success,), "Removed": (f.error,), "Changed": (f.warning,),
        "Comment": (k.comment, None, "italic"), "String": (k.string,), "Character": (k.string,), "Number": (k.constant,), "Boolean": (k.constant,),
        "Constant": (k.constant,), "Identifier": (k.text,), "Function": (k.function,), "Statement": (k.keyword,), "Keyword": (k.keyword,),
        "Operator": (k.operator,), "PreProc": (k.builtin,), "Type": (k.type,), "StorageClass": (k.keyword,), "Structure": (k.keyword,),
        "Special": (k.builtin,), "SpecialChar": (k.escape,), "Delimiter": (k.punctuation,), "Tag": (k.function,),
        "Underlined": (k.escape, None, "underline"), "Error": (f.error, back), "Todo": (f.on_accent, f.accent, "bold"),
        "UkiyoProperty": (k.property,), "UkiyoModule": (k.module,), "UkiyoParameter": (k.parameter, None, "italic"),
        "UkiyoDefinition": (k.function, None, "bold"), "UkiyoAdd": (f.success,), "UkiyoAccent": (f.accent,),
        **{f"UkiyoHeading{i}": (getattr(k, f"heading{i}"), None, "bold") for i in range(1, 7)},
        **{f"Ukiyo{n}": (h,) for n, h in levels}, **{f"Ukiyo{n}Line": (None, None, "undercurl", h) for n, h in levels},
    }


# Groups of syntax files and plugins that need another link than their default
LINKS = {
    "UkiyoProperty": "jsonKeyword yamlBlockMappingKey tomlKey cssProp htmlArg xmlAttrib jsObjectKey jsObjectProp typescriptMember "
                     "typescriptObjectLabel goField luaTableField dosiniLabel",
    "UkiyoModule": "rustModPath goPackageName javaPackage",
    "UkiyoParameter": "pythonParam jsFuncArgs goParamName vimFuncParam",
    "UkiyoDefinition": "pythonFunction rustFuncName goFunction jsFuncName rubyMethodName shFunction luaFunction phpFunction cCustomFunc",
    "PreProc": "pythonDecorator pythonDecoratorName rustAttribute rustMacro jsDecorator shShebang",
    "Keyword": "htmlTagName htmlSpecialTagName xmlTagName jsxTagName cssTagName",
    "Delimiter": "htmlTag htmlEndTag xmlTag xmlEndTag jsonBraces jsBrackets jsFuncBraces jsParens cssBraces yamlBlockCollectionItemStart",
    "SpecialChar": "pythonEscape rustEscape jsRegexpString htmlSpecialChar",
    "Type": "cssClassName cssIdentifier rustType rustEnum pythonClass",
    "Constant": "rustEnumVariant cssColor cssUnitDecorators",
    "Special": "pythonBuiltin rustSelf jsThis rubySelf",
    "Added": "diffAdded gitcommitSelectedFile",
    "Removed": "diffRemoved gitcommitDiscardedFile",
    "Changed": "diffChanged",
    "String": "markdownCode markdownCodeBlock",
    "Underlined": "markdownUrl",
    "Directory": "NERDTreeDir NERDTreeOpenable NERDTreeClosable netrwDir",
    "Pmenu": "CocFloating",
    "UkiyoAccent": "NERDTreeCWD markdownListMarker",
    "UkiyoAdd": "GitGutterAdd SignifySignAdd",
    "UkiyoWarning": "GitGutterChange SignifySignChange ALEWarningSign CocWarningSign",
    "UkiyoError": "GitGutterDelete SignifySignDelete ALEErrorSign CocErrorSign",
    "UkiyoInfo": "ALEInfoSign CocInfoSign",
    "UkiyoHint": "CocHintSign",
    "UkiyoErrorLine": "ALEError CocErrorHighlight YcmErrorSection",
    "UkiyoWarningLine": "ALEWarning CocWarningHighlight YcmWarningSection",
    "UkiyoInfoLine": "ALEInfo CocInfoHighlight",
    "UkiyoHintLine": "CocHintHighlight",
    **{f"UkiyoHeading{i}": f"markdownH{i} htmlH{i}" for i in range(1, 7)},
}


@port("vim", "colors/{id}.vim")
def vim(f):
    out = [f'" {f.title}. {made()}', "highlight clear", "if exists('syntax_on')", "  syntax reset", "endif",
           f"set background={'light' if f.light else 'dark'}", f"let g:colors_name = '{f.id}'", ""]
    for name, look in groups(f).items():
        fg, bg, style, wave = (*look, None, None, None)[:4]
        gui = style or "NONE"
        out.append(f"highlight {name} guifg={fg or 'NONE'} guibg={bg or 'NONE'} guisp={wave or 'NONE'} gui={gui} "
                   f"ctermfg={nearest(f, fg) if fg else 'NONE'} ctermbg={nearest(f, bg) if bg else 'NONE'} cterm={'underline' if gui == 'undercurl' else gui}")
    out += ["", *(f"highlight! link {n} {to}" for to, names in LINKS.items() for n in names.split())]
    out += ["", "let g:terminal_ansi_colors = [" + ", ".join(f"'{h}'" for h in ansi(f)) + "]"]
    return "\n".join(out)


BAR = {"normal": "accent", "insert": "success", "visual": "second", "replace": "error"}


@port("vim", "autoload/lightline/colorscheme/ukiyo_{name}.vim")
def lightline(f):
    pair = lambda fg, bg: f"['{fg}', '{bg}', {nearest(f, fg)}, {nearest(f, bg)}]"
    rest = f"[{pair(f.comment, f.raised)}]"
    out = [f'" {f.title}, for lightline. {made()}', "let s:p = {'normal': {}, 'insert': {}, 'visual': {}, 'replace': {}, 'inactive': {}, 'tabline': {}}"]
    for mode, role in BAR.items():
        ends = f"[{pair(f.on_accent, getattr(f, role))}, {pair(f.text, f.line)}]"
        out += [f"let s:p.{mode}.left = {ends}", f"let s:p.{mode}.right = {ends}"]
    out += [f"let s:p.normal.middle = [{pair(f.soft, f.raised)}]", f"let s:p.normal.error = [{pair(f.on_accent, f.error)}]",
            f"let s:p.normal.warning = [{pair(f.on_accent, f.warning)}]", *(f"let s:p.inactive.{side} = {rest}" for side in ("left", "middle", "right")),
            f"let s:p.tabline.left = [{pair(f.soft, f.hover)}]", f"let s:p.tabline.tabsel = [{pair(f.on_accent, f.accent)}]",
            f"let s:p.tabline.middle = {rest}", "let s:p.tabline.right = copy(s:p.normal.right)",
            f"let g:lightline#colorscheme#ukiyo_{f.name}#palette = lightline#colorscheme#fill(s:p)"]
    return "\n".join(out)


@port("vim", "autoload/airline/themes/ukiyo_{name}.vim")
def airline(f):
    part = lambda fg, bg: f"['{fg}', '{bg}', {nearest(f, fg)}, {nearest(f, bg)}, '']"
    name, rest = f"g:airline#themes#ukiyo_{f.name}#palette", part(f.comment, f.raised)
    out = [f'" {f.title}, for airline. {made()}', f"let {name} = {{}}"]
    for mode, role in BAR.items():
        out.append(f"let {name}.{mode} = airline#themes#generate_color_map({part(f.on_accent, getattr(f, role))}, {part(f.text, f.line)}, {part(f.soft, f.raised)})")
    out.append(f"let {name}.inactive = airline#themes#generate_color_map({rest}, {rest}, {rest})")
    for mode in (*BAR, "inactive"):
        out += [f"let {name}.{mode}.airline_warning = {part(f.on_accent, f.warning)}", f"let {name}.{mode}.airline_error = {part(f.on_accent, f.error)}"]
    return "\n".join(out)
