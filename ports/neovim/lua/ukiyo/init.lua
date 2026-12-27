-- Ukiyo for Neovim. The colours are in night.lua and day.lua.
local M = {}

local defaults = {
  transparent = false, -- no background
  italic = true, -- comments and parameters
  bold = true, -- definitions, headings, selected items
  terminal = true, -- the sixteen colours of :terminal
  -- function(groups, colours) end: change or add groups
  on_highlights = nil,
}
M.options = vim.deepcopy(defaults)

function M.setup(options)
  M.options = vim.tbl_extend("force", defaults, options or {})
end

-- require("ukiyo").colours("night").accent
function M.colours(flavour)
  return require("ukiyo." .. (flavour or (vim.o.background == "light" and "day" or "night")))
end

local function to(name)
  return { link = name }
end

local function editor(c, o)
  local bold = o.bold
  return {
    Normal = { fg = c.text, bg = not o.transparent and c.terminal or nil },
    NormalNC = to("Normal"),
    NormalFloat = { fg = c.text, bg = c.surface },
    FloatBorder = { fg = c.faint, bg = c.surface },
    FloatTitle = { fg = c.accent, bg = c.surface, bold = bold },
    FloatShadow = { bg = c.shadow, blend = 80 },
    FloatShadowThrough = { bg = c.shadow, blend = 100 },
    FloatFooter = { fg = c.comment, bg = c.surface },
    Cursor = { fg = c.terminal, bg = c.hada },
    lCursor = to("Cursor"),
    TermCursor = to("Cursor"),
    CursorLine = { bg = c.raised },
    CursorColumn = to("CursorLine"),
    ColorColumn = to("CursorLine"),
    Conceal = { fg = c.comment },
    LineNr = { fg = c.faint },
    CursorLineNr = { fg = c.accent, bold = bold },
    SignColumn = { fg = c.faint },
    FoldColumn = { fg = c.faint },
    Folded = { fg = c.soft, bg = c.hover },
    WinSeparator = { fg = c.line },
    EndOfBuffer = { fg = c.line },
    NonText = { fg = c.faint },
    Whitespace = { fg = c.line },
    SpecialKey = { fg = c.faint },
    Visual = { bg = c.selected },
    VisualNOS = to("Visual"),
    Search = { fg = c.on_accent, bg = c.second },
    CurSearch = { fg = c.on_accent, bg = c.accent, bold = bold },
    IncSearch = to("CurSearch"),
    Substitute = to("CurSearch"),
    MatchParen = { fg = c.accent, bg = c.hover, bold = true },
    Pmenu = { fg = c.text, bg = c.surface },
    PmenuSel = { bg = c.selected, bold = bold },
    PmenuMatch = { fg = c.second, bold = bold },
    PmenuMatchSel = { fg = c.accent, bold = bold },
    PmenuKind = { fg = c.gunjo, bg = c.surface },
    PmenuExtra = { fg = c.comment, bg = c.surface },
    PmenuBorder = to("FloatBorder"),
    PmenuSbar = { bg = c.hover },
    PmenuThumb = { bg = c.faint },
    WildMenu = to("PmenuSel"),
    StatusLine = { fg = c.text, bg = c.hover },
    StatusLineNC = { fg = c.soft, bg = c.raised },
    TabLine = { fg = c.soft, bg = c.raised },
    TabLineFill = { bg = c.raised },
    TabLineSel = { fg = c.on_accent, bg = c.accent, bold = bold },
    WinBar = { fg = c.text, bold = bold },
    WinBarNC = { fg = c.comment },
    Title = { fg = c.accent, bold = bold },
    Directory = { fg = c.second },
    ErrorMsg = { fg = c.error },
    WarningMsg = { fg = c.warning },
    ModeMsg = { fg = c.text, bold = bold },
    OkMsg = { fg = c.success },
    MoreMsg = { fg = c.success },
    Question = { fg = c.success },
    QuickFixLine = { bg = c.selected },
    SpellBad = { sp = c.error, undercurl = true },
    SpellCap = { sp = c.warning, undercurl = true },
    SpellLocal = { sp = c.seiji, undercurl = true },
    SpellRare = { sp = c.fuji, undercurl = true },
    DiffAdd = { bg = c.added },
    DiffDelete = { fg = c.error, bg = c.removed },
    DiffChange = { bg = c.changed },
    DiffText = { bg = c.selected, bold = bold },
    Added = { fg = c.success },
    Removed = { fg = c.error },
    Changed = { fg = c.warning },
  }
end

-- Code: Vim, treesitter, LSP
local function code(c, o)
  local k, bold, italic = c.code, o.bold, o.italic
  local g = {
    Comment = { fg = k.comment, italic = italic },
    String = { fg = k.string },
    Character = { fg = k.string },
    Number = { fg = k.constant },
    Boolean = { fg = k.constant },
    Constant = { fg = k.constant },
    Identifier = { fg = k.text },
    Function = { fg = k["function"] },
    Statement = { fg = k.keyword },
    Keyword = { fg = k.keyword },
    Operator = { fg = k.operator },
    PreProc = { fg = k.builtin },
    Type = { fg = k.type },
    StorageClass = { fg = k.keyword },
    Structure = { fg = k.keyword },
    Special = { fg = k.builtin },
    SpecialChar = { fg = k.escape },
    Delimiter = { fg = k.punctuation },
    Tag = { fg = k["function"] },
    Underlined = { fg = k.escape, underline = true },
    Error = { fg = c.error },
    Todo = { fg = c.on_accent, bg = c.accent, bold = bold },

    ["@variable"] = { fg = k.text },
    ["@variable.builtin"] = { fg = k.builtin, italic = italic },
    ["@variable.parameter"] = { fg = k.parameter, italic = italic },
    ["@variable.parameter.builtin"] = to("@variable.builtin"),
    ["@variable.member"] = { fg = k.property },
    ["@property"] = { fg = k.property },
    ["@constant"] = { fg = k.constant },
    ["@constant.builtin"] = { fg = k.constant },
    ["@constant.macro"] = { fg = k.constant },
    ["@module"] = { fg = k.module },
    ["@module.builtin"] = { fg = k.module },
    ["@label"] = { fg = k.escape },
    ["@string.escape"] = { fg = k.escape },
    ["@string.regexp"] = { fg = k.escape },
    ["@string.special"] = { fg = k.escape },
    ["@string.special.symbol"] = { fg = k.constant },
    ["@string.special.url"] = { fg = k.escape, underline = true },
    ["@string.documentation"] = { fg = k.comment, italic = italic },
    ["@type.builtin"] = { fg = k.type },
    ["@type.definition"] = { fg = k.type, bold = bold },
    ["@attribute"] = { fg = k.builtin },
    ["@function"] = { fg = k["function"], bold = bold }, -- definition
    ["@function.call"] = { fg = k["function"] },
    ["@function.method"] = { fg = k["function"], bold = bold },
    ["@function.method.call"] = { fg = k["function"] },
    ["@function.builtin"] = { fg = k["function"] },
    ["@function.macro"] = { fg = k.builtin },
    ["@constructor"] = { fg = k.type },
    ["@constructor.lua"] = { fg = k.punctuation }, -- table braces
    ["@keyword"] = { fg = k.keyword },
    ["@keyword.directive"] = { fg = k.builtin },
    ["@keyword.operator"] = { fg = k.keyword },
    ["@operator"] = { fg = k.operator },
    ["@punctuation.delimiter"] = { fg = k.punctuation },
    ["@punctuation.bracket"] = { fg = k.punctuation },
    ["@punctuation.special"] = { fg = k.escape },
    ["@comment.error"] = { fg = c.on_accent, bg = c.error, bold = bold },
    ["@comment.warning"] = { fg = c.on_accent, bg = c.warning, bold = bold },
    ["@comment.todo"] = to("Todo"),
    ["@comment.note"] = { fg = c.on_accent, bg = c.mizu, bold = bold },
    ["@tag"] = { fg = k.keyword },
    ["@tag.builtin"] = { fg = k.keyword },
    ["@tag.attribute"] = { fg = k.property },
    ["@tag.delimiter"] = { fg = k.punctuation },
    ["@markup.strong"] = { fg = c.text, bold = true },
    ["@markup.italic"] = { fg = c.text, italic = true },
    ["@markup.strikethrough"] = { fg = c.comment, strikethrough = true },
    ["@markup.underline"] = { underline = true },
    ["@markup.quote"] = { fg = c.soft, italic = italic },
    ["@markup.math"] = { fg = k.constant },
    ["@markup.link"] = { fg = k.escape },
    ["@markup.link.label"] = { fg = k["function"] },
    ["@markup.link.url"] = { fg = k.escape, underline = true },
    ["@markup.raw"] = { fg = k.string },
    ["@markup.list"] = { fg = c.accent },
    ["@markup.list.checked"] = { fg = c.success },
    ["@markup.list.unchecked"] = { fg = c.comment },
    ["@markup.heading"] = { fg = k.heading1, bold = bold },
    ["@diff.plus"] = to("Added"),
    ["@diff.minus"] = to("Removed"),
    ["@diff.delta"] = to("Changed"),

    -- Empty: keep the treesitter highlight
    ["@lsp.type.variable"] = {},
    ["@lsp.type.function"] = {},
    ["@lsp.type.method"] = {},
    ["@lsp.type.parameter"] = to("@variable.parameter"),
    ["@lsp.type.property"] = to("@property"),
    ["@lsp.type.enumMember"] = to("@constant"),
    ["@lsp.type.namespace"] = to("@module"),
    ["@lsp.type.macro"] = to("@function.macro"),
    ["@lsp.type.decorator"] = to("@attribute"),
    ["@lsp.type.modifier"] = to("@keyword"),
    ["@lsp.type.lifetime"] = { fg = k.escape, italic = italic },
    ["@lsp.type.selfKeyword"] = to("@variable.builtin"),
    ["@lsp.type.selfTypeKeyword"] = to("@variable.builtin"),
    ["@lsp.mod.deprecated"] = { sp = c.comment, strikethrough = true },
    LspReferenceText = { bg = c.hover },
    LspReferenceRead = to("LspReferenceText"),
    LspReferenceWrite = { bg = c.hover, sp = c.accent, underline = true },
    LspInlayHint = { fg = c.comment, bg = c.raised },
    LspCodeLens = { fg = c.comment },
    LspSignatureActiveParameter = { fg = c.accent, bold = bold },
    DiagnosticUnnecessary = { fg = c.comment },
    DiagnosticDeprecated = to("@lsp.mod.deprecated"),
  }
  for name, colour in pairs({ Error = c.error, Warn = c.warning, Info = c.mizu, Hint = c.seiji, Ok = c.success }) do
    g["Diagnostic" .. name] = { fg = colour }
    g["DiagnosticUnderline" .. name] = { sp = colour, undercurl = true }
    g["DiagnosticVirtualText" .. name] = { fg = colour, bg = c.raised }
  end
  for i = 1, 6 do
    g["@markup.heading." .. i] = { fg = k["heading" .. i], bold = bold }
    g["markdownH" .. i] = to("@markup.heading." .. i)
  end
  return g
end

-- Plugins
local function plugins(c, o)
  local bold = o.bold
  local side = not o.transparent and c.raised or nil
  local match = { fg = c.second, bold = bold }
  local fill = { fg = c.on_accent, bg = c.accent, bold = bold }
  local g = {
    TelescopeNormal = to("NormalFloat"),
    TelescopeBorder = to("FloatBorder"),
    TelescopeTitle = to("FloatTitle"),
    TelescopeSelection = { bg = c.hover },
    TelescopeSelectionCaret = { fg = c.accent, bg = c.hover },
    TelescopeMatching = match,
    TelescopePromptPrefix = { fg = c.accent, bg = c.surface },
    FzfLuaNormal = to("NormalFloat"),
    FzfLuaBorder = to("FloatBorder"),
    FzfLuaTitle = to("FloatTitle"),
    SnacksPickerMatch = match,
    SnacksPickerDir = { fg = c.comment },
    SnacksIndent = { fg = c.hover },
    SnacksIndentScope = { fg = c.faint },
    SnacksDashboardHeader = { fg = c.accent },
    SnacksDashboardIcon = { fg = c.second },
    SnacksDashboardKey = { fg = c.accent },
    SnacksDashboardDesc = { fg = c.text },
    CmpItemAbbrMatch = match,
    CmpItemAbbrMatchFuzzy = match,
    CmpItemAbbrDeprecated = to("@lsp.mod.deprecated"),
    CmpItemMenu = { fg = c.comment },
    BlinkCmpLabelMatch = match,
    BlinkCmpLabelDeprecated = to("@lsp.mod.deprecated"),
    BlinkCmpMenuBorder = to("FloatBorder"),
    BlinkCmpDocBorder = to("FloatBorder"),
    BlinkCmpGhostText = { fg = c.faint },
    GitSignsAdd = { fg = c.success },
    GitSignsChange = { fg = c.warning },
    GitSignsDelete = { fg = c.error },
    GitSignsCurrentLineBlame = { fg = c.comment, italic = o.italic },
    NeogitDiffAddHighlight = { fg = c.success, bg = c.added },
    NeogitDiffDeleteHighlight = { fg = c.error, bg = c.removed },
    NeogitDiffContextHighlight = { bg = c.raised },
    NeogitHunkHeaderHighlight = { fg = c.accent, bg = c.hover, bold = bold },
    NvimTreeNormal = { fg = c.text, bg = side },
    NvimTreeRootFolder = { fg = c.accent, bold = bold },
    NvimTreeFolderName = { fg = c.second },
    NvimTreeOpenedFolderName = { fg = c.second, bold = bold },
    NvimTreeEmptyFolderName = { fg = c.second },
    NvimTreeFolderIcon = { fg = c.second },
    NvimTreeIndentMarker = { fg = c.line },
    NvimTreeSpecialFile = { fg = c.accent },
    NvimTreeGitDirtyIcon = { fg = c.warning },
    NvimTreeGitNewIcon = { fg = c.success },
    NeoTreeNormal = to("NvimTreeNormal"),
    NeoTreeNormalNC = to("NvimTreeNormal"),
    NeoTreeRootName = to("NvimTreeRootFolder"),
    NeoTreeDirectoryName = to("NvimTreeFolderName"),
    NeoTreeDirectoryIcon = to("NvimTreeFolderIcon"),
    NeoTreeIndentMarker = to("NvimTreeIndentMarker"),
    NeoTreeGitModified = { fg = c.warning },
    NeoTreeGitUntracked = { fg = c.success },
    OilDir = { fg = c.second },
    IblIndent = { fg = c.hover },
    IblScope = { fg = c.faint },
    MiniIndentscopeSymbol = { fg = c.faint },
    MiniStatuslineModeNormal = fill,
    MiniStatuslineModeInsert = { fg = c.on_accent, bg = c.success, bold = bold },
    MiniStatuslineModeVisual = { fg = c.on_accent, bg = c.second, bold = bold },
    MiniStatuslineModeReplace = { fg = c.on_accent, bg = c.error, bold = bold },
    MiniStatuslineModeCommand = { fg = c.on_accent, bg = c.kaki, bold = bold },
    FlashLabel = fill,
    FlashMatch = { fg = c.text, bg = c.selected },
    FlashBackdrop = { fg = c.faint },
    LeapLabel = fill,
    LeapBackdrop = { fg = c.faint },
    WhichKey = { fg = c.accent },
    WhichKeyGroup = { fg = c.second },
    WhichKeyDesc = { fg = c.text },
    WhichKeySeparator = { fg = c.faint },
    TreesitterContext = { bg = c.raised },
    TreesitterContextLineNumber = { fg = c.comment, bg = c.raised },
    TreesitterContextBottom = { sp = c.line, underline = true },
    NoiceCmdlinePopupBorder = { fg = c.accent },
    NoiceCmdlineIcon = { fg = c.accent },
    LazyButtonActive = fill,
    LazyH1 = fill,
    LazySpecial = { fg = c.second },
    MasonHeader = fill,
    MasonHighlight = { fg = c.second },
    MasonHighlightBlockBold = fill,
    RenderMarkdownCode = { bg = c.raised },
    RenderMarkdownCodeInline = { fg = c.code.string, bg = c.raised },
    RenderMarkdownBullet = { fg = c.accent },
    DapBreakpoint = { fg = c.error },
    DapStopped = { fg = c.accent },
    DapStoppedLine = { bg = c.selected },
  }
  for level, name in pairs({ ERROR = "Error", WARN = "Warn", INFO = "Info", DEBUG = "Hint", TRACE = "Hint" }) do
    for _, part in ipairs({ "Border", "Icon", "Title" }) do
      g["Notify" .. level .. part] = to("Diagnostic" .. name)
    end
  end
  for i = 1, 6 do
    g["RenderMarkdownH" .. i] = to("@markup.heading." .. i)
    g["RenderMarkdownH" .. i .. "Bg"] = { bg = c.raised }
  end
  -- Brackets by depth
  local depths = { Red = c.shu, Yellow = c.kincha, Blue = c.gunjo, Orange = c.kaki, Green = c.matcha, Violet = c.fuji, Cyan = c.mizu }
  for name, colour in pairs(depths) do
    g["RainbowDelimiter" .. name] = { fg = colour }
  end
  -- Kinds of completion
  local kinds = {
    Function = { "Function", "Method" },
    Type = { "Constructor", "Class", "Struct", "Interface", "Enum", "TypeParameter" },
    Constant = { "Constant", "EnumMember", "Value", "Unit", "Color" },
    Keyword = { "Keyword" },
    Operator = { "Operator" },
    Comment = { "Text" },
    Directory = { "File", "Folder" },
    ["@variable"] = { "Variable" },
    ["@property"] = { "Field", "Property" },
    ["@module"] = { "Module" },
    ["@attribute"] = { "Event" },
    ["@string.escape"] = { "Snippet", "Reference" },
  }
  for group, names in pairs(kinds) do
    for _, kind in ipairs(names) do
      g["CmpItemKind" .. kind] = to(group)
      g["BlinkCmpKind" .. kind] = to(group)
    end
  end
  return g
end

function M.load(flavour)
  local c, o = M.colours(flavour), M.options
  vim.cmd("highlight clear")
  if vim.g.syntax_on then
    vim.cmd("syntax reset")
  end
  vim.o.termguicolors = true
  local background = c.light and "light" or "dark"
  if vim.o.background ~= background then
    vim.o.background = background
  end

  local g = vim.tbl_extend("error", editor(c, o), code(c, o), plugins(c, o))
  if o.on_highlights then
    o.on_highlights(g, c)
  end
  for name, look in pairs(g) do
    vim.api.nvim_set_hl(0, name, look)
  end
  if o.terminal then
    for i, colour in ipairs(c.ansi) do
      vim.g["terminal_color_" .. (i - 1)] = colour
    end
  end
end

-- lualine
function M.lualine(flavour)
  local c = M.colours(flavour)
  local function mode(colour)
    return {
      a = { fg = c.on_accent, bg = colour, gui = "bold" },
      b = { fg = c.text, bg = c.line },
      c = { fg = c.soft, bg = c.raised },
    }
  end
  local rest = { fg = c.comment, bg = c.raised }
  return {
    normal = mode(c.accent),
    insert = mode(c.success),
    visual = mode(c.second),
    replace = mode(c.error),
    command = mode(c.kaki),
    terminal = mode(c.seiji),
    inactive = { a = rest, b = rest, c = rest },
  }
end

return M
