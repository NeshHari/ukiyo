" Ukiyo Day. Made by ./build from palette.toml
highlight clear
if exists('syntax_on')
  syntax reset
endif
set background=light
let g:colors_name = 'ukiyo-day'

highlight Normal guifg=#2b2830 guibg=#faf6ee guisp=NONE gui=NONE ctermfg=236 ctermbg=255 cterm=NONE
highlight Terminal guifg=#2b2830 guibg=#faf6ee guisp=NONE gui=NONE ctermfg=236 ctermbg=255 cterm=NONE
highlight Cursor guifg=#faf6ee guibg=#b1705c guisp=NONE gui=NONE ctermfg=255 ctermbg=131 cterm=NONE
highlight lCursor guifg=#faf6ee guibg=#b1705c guisp=NONE gui=NONE ctermfg=255 ctermbg=131 cterm=NONE
highlight CursorLine guifg=NONE guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=254 cterm=NONE
highlight CursorColumn guifg=NONE guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=254 cterm=NONE
highlight ColorColumn guifg=NONE guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=254 cterm=NONE
highlight Conceal guifg=#726c76 guibg=NONE guisp=NONE gui=NONE ctermfg=242 ctermbg=NONE cterm=NONE
highlight LineNr guifg=#8a848d guibg=NONE guisp=NONE gui=NONE ctermfg=102 ctermbg=NONE cterm=NONE
highlight CursorLineNr guifg=#b3321f guibg=NONE guisp=NONE gui=bold ctermfg=130 ctermbg=NONE cterm=bold
highlight SignColumn guifg=#8a848d guibg=#faf6ee guisp=NONE gui=NONE ctermfg=102 ctermbg=255 cterm=NONE
highlight FoldColumn guifg=#8a848d guibg=#faf6ee guisp=NONE gui=NONE ctermfg=102 ctermbg=255 cterm=NONE
highlight Folded guifg=#423e48 guibg=#ddd5c6 guisp=NONE gui=NONE ctermfg=238 ctermbg=252 cterm=NONE
highlight VertSplit guifg=#cdc5b7 guibg=#faf6ee guisp=NONE gui=NONE ctermfg=251 ctermbg=255 cterm=NONE
highlight EndOfBuffer guifg=#cdc5b7 guibg=NONE guisp=NONE gui=NONE ctermfg=251 ctermbg=NONE cterm=NONE
highlight NonText guifg=#8a848d guibg=NONE guisp=NONE gui=NONE ctermfg=102 ctermbg=NONE cterm=NONE
highlight SpecialKey guifg=#8a848d guibg=NONE guisp=NONE gui=NONE ctermfg=102 ctermbg=NONE cterm=NONE
highlight Visual guifg=NONE guibg=#e6bfb4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=181 cterm=NONE
highlight VisualNOS guifg=NONE guibg=#e6bfb4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=181 cterm=NONE
highlight Search guifg=#f3ecdf guibg=#83305e guisp=NONE gui=NONE ctermfg=255 ctermbg=95 cterm=NONE
highlight IncSearch guifg=#f3ecdf guibg=#b3321f guisp=NONE gui=bold ctermfg=255 ctermbg=130 cterm=bold
highlight CurSearch guifg=#f3ecdf guibg=#b3321f guisp=NONE gui=bold ctermfg=255 ctermbg=130 cterm=bold
highlight MatchParen guifg=#b3321f guibg=#ddd5c6 guisp=NONE gui=bold ctermfg=130 ctermbg=252 cterm=bold
highlight Pmenu guifg=#2b2830 guibg=#faf6ee guisp=NONE gui=NONE ctermfg=236 ctermbg=255 cterm=NONE
highlight PmenuSel guifg=#2b2830 guibg=#e6bfb4 guisp=NONE gui=bold ctermfg=236 ctermbg=181 cterm=bold
highlight PmenuMatch guifg=#83305e guibg=#faf6ee guisp=NONE gui=bold ctermfg=95 ctermbg=255 cterm=bold
highlight PmenuMatchSel guifg=#b3321f guibg=#e6bfb4 guisp=NONE gui=bold ctermfg=130 ctermbg=181 cterm=bold
highlight PmenuKind guifg=#28418b guibg=#faf6ee guisp=NONE gui=NONE ctermfg=24 ctermbg=255 cterm=NONE
highlight PmenuExtra guifg=#726c76 guibg=#faf6ee guisp=NONE gui=NONE ctermfg=242 ctermbg=255 cterm=NONE
highlight PmenuSbar guifg=NONE guibg=#ddd5c6 guisp=NONE gui=NONE ctermfg=NONE ctermbg=252 cterm=NONE
highlight PmenuThumb guifg=NONE guibg=#8a848d guisp=NONE gui=NONE ctermfg=NONE ctermbg=102 cterm=NONE
highlight WildMenu guifg=#f3ecdf guibg=#b3321f guisp=NONE gui=bold ctermfg=255 ctermbg=130 cterm=bold
highlight StatusLine guifg=#2b2830 guibg=#ddd5c6 guisp=NONE gui=NONE ctermfg=236 ctermbg=252 cterm=NONE
highlight StatusLineNC guifg=#423e48 guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=238 ctermbg=254 cterm=NONE
highlight StatusLineTerm guifg=#2b2830 guibg=#ddd5c6 guisp=NONE gui=NONE ctermfg=236 ctermbg=252 cterm=NONE
highlight StatusLineTermNC guifg=#423e48 guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=238 ctermbg=254 cterm=NONE
highlight TabLine guifg=#423e48 guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=238 ctermbg=254 cterm=NONE
highlight TabLineFill guifg=NONE guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=254 cterm=NONE
highlight TabLineSel guifg=#f3ecdf guibg=#b3321f guisp=NONE gui=bold ctermfg=255 ctermbg=130 cterm=bold
highlight ToolbarLine guifg=NONE guibg=#ebe3d4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=254 cterm=NONE
highlight ToolbarButton guifg=#2b2830 guibg=#ddd5c6 guisp=NONE gui=NONE ctermfg=236 ctermbg=252 cterm=NONE
highlight Title guifg=#b3321f guibg=NONE guisp=NONE gui=bold ctermfg=130 ctermbg=NONE cterm=bold
highlight Directory guifg=#83305e guibg=NONE guisp=NONE gui=NONE ctermfg=95 ctermbg=NONE cterm=NONE
highlight ErrorMsg guifg=#b3321f guibg=#faf6ee guisp=NONE gui=NONE ctermfg=130 ctermbg=255 cterm=NONE
highlight WarningMsg guifg=#6c5400 guibg=NONE guisp=NONE gui=NONE ctermfg=58 ctermbg=NONE cterm=NONE
highlight ModeMsg guifg=#2b2830 guibg=NONE guisp=NONE gui=bold ctermfg=236 ctermbg=NONE cterm=bold
highlight MoreMsg guifg=#2e7343 guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight Question guifg=#2e7343 guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight QuickFixLine guifg=NONE guibg=#e6bfb4 guisp=NONE gui=NONE ctermfg=NONE ctermbg=181 cterm=NONE
highlight SpellBad guifg=NONE guibg=NONE guisp=#b3321f gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellCap guifg=NONE guibg=NONE guisp=#6c5400 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellLocal guifg=NONE guibg=NONE guisp=#195b54 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellRare guifg=NONE guibg=NONE guisp=#6456b1 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight DiffAdd guifg=NONE guibg=#dde4d6 guisp=NONE gui=NONE ctermfg=NONE ctermbg=253 cterm=NONE
highlight DiffDelete guifg=#b3321f guibg=#efd7cd guisp=NONE gui=NONE ctermfg=130 ctermbg=224 cterm=NONE
highlight DiffChange guifg=NONE guibg=#d8d9de guisp=NONE gui=NONE ctermfg=NONE ctermbg=253 cterm=NONE
highlight DiffText guifg=NONE guibg=#e6bfb4 guisp=NONE gui=bold ctermfg=NONE ctermbg=181 cterm=bold
highlight Added guifg=#2e7343 guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight Removed guifg=#b3321f guibg=NONE guisp=NONE gui=NONE ctermfg=130 ctermbg=NONE cterm=NONE
highlight Changed guifg=#6c5400 guibg=NONE guisp=NONE gui=NONE ctermfg=58 ctermbg=NONE cterm=NONE
highlight Comment guifg=#726c76 guibg=NONE guisp=NONE gui=italic ctermfg=242 ctermbg=NONE cterm=italic
highlight String guifg=#2e7343 guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight Character guifg=#2e7343 guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight Number guifg=#a54e2f guibg=NONE guisp=NONE gui=NONE ctermfg=130 ctermbg=NONE cterm=NONE
highlight Boolean guifg=#a54e2f guibg=NONE guisp=NONE gui=NONE ctermfg=130 ctermbg=NONE cterm=NONE
highlight Constant guifg=#a54e2f guibg=NONE guisp=NONE gui=NONE ctermfg=130 ctermbg=NONE cterm=NONE
highlight Identifier guifg=#2b2830 guibg=NONE guisp=NONE gui=NONE ctermfg=236 ctermbg=NONE cterm=NONE
highlight Function guifg=#28418b guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight Statement guifg=#95366b guibg=NONE guisp=NONE gui=NONE ctermfg=95 ctermbg=NONE cterm=NONE
highlight Keyword guifg=#95366b guibg=NONE guisp=NONE gui=NONE ctermfg=95 ctermbg=NONE cterm=NONE
highlight Operator guifg=#58535e guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight PreProc guifg=#6456b1 guibg=NONE guisp=NONE gui=NONE ctermfg=61 ctermbg=NONE cterm=NONE
highlight Type guifg=#6c5400 guibg=NONE guisp=NONE gui=NONE ctermfg=58 ctermbg=NONE cterm=NONE
highlight StorageClass guifg=#95366b guibg=NONE guisp=NONE gui=NONE ctermfg=95 ctermbg=NONE cterm=NONE
highlight Structure guifg=#95366b guibg=NONE guisp=NONE gui=NONE ctermfg=95 ctermbg=NONE cterm=NONE
highlight Special guifg=#6456b1 guibg=NONE guisp=NONE gui=NONE ctermfg=61 ctermbg=NONE cterm=NONE
highlight SpecialChar guifg=#195b54 guibg=NONE guisp=NONE gui=NONE ctermfg=23 ctermbg=NONE cterm=NONE
highlight Delimiter guifg=#58535e guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight Tag guifg=#28418b guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight Underlined guifg=#195b54 guibg=NONE guisp=NONE gui=underline ctermfg=23 ctermbg=NONE cterm=underline
highlight Error guifg=#b3321f guibg=#faf6ee guisp=NONE gui=NONE ctermfg=130 ctermbg=255 cterm=NONE
highlight Todo guifg=#f3ecdf guibg=#b3321f guisp=NONE gui=bold ctermfg=255 ctermbg=130 cterm=bold
highlight UkiyoProperty guifg=#0c6b8c guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight UkiyoModule guifg=#534f86 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight UkiyoParameter guifg=#423e48 guibg=NONE guisp=NONE gui=italic ctermfg=238 ctermbg=NONE cterm=italic
highlight UkiyoDefinition guifg=#28418b guibg=NONE guisp=NONE gui=bold ctermfg=24 ctermbg=NONE cterm=bold
highlight UkiyoAdd guifg=#2e7343 guibg=NONE guisp=NONE gui=NONE ctermfg=240 ctermbg=NONE cterm=NONE
highlight UkiyoAccent guifg=#b3321f guibg=NONE guisp=NONE gui=NONE ctermfg=130 ctermbg=NONE cterm=NONE
highlight UkiyoHeading1 guifg=#6c5400 guibg=NONE guisp=NONE gui=bold ctermfg=58 ctermbg=NONE cterm=bold
highlight UkiyoHeading2 guifg=#a54e2f guibg=NONE guisp=NONE gui=bold ctermfg=130 ctermbg=NONE cterm=bold
highlight UkiyoHeading3 guifg=#2e7343 guibg=NONE guisp=NONE gui=bold ctermfg=240 ctermbg=NONE cterm=bold
highlight UkiyoHeading4 guifg=#0c6b8c guibg=NONE guisp=NONE gui=bold ctermfg=24 ctermbg=NONE cterm=bold
highlight UkiyoHeading5 guifg=#28418b guibg=NONE guisp=NONE gui=bold ctermfg=24 ctermbg=NONE cterm=bold
highlight UkiyoHeading6 guifg=#6456b1 guibg=NONE guisp=NONE gui=bold ctermfg=61 ctermbg=NONE cterm=bold
highlight UkiyoError guifg=#b3321f guibg=NONE guisp=NONE gui=NONE ctermfg=130 ctermbg=NONE cterm=NONE
highlight UkiyoWarning guifg=#6c5400 guibg=NONE guisp=NONE gui=NONE ctermfg=58 ctermbg=NONE cterm=NONE
highlight UkiyoInfo guifg=#0c6b8c guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight UkiyoHint guifg=#195b54 guibg=NONE guisp=NONE gui=NONE ctermfg=23 ctermbg=NONE cterm=NONE
highlight UkiyoErrorLine guifg=NONE guibg=NONE guisp=#b3321f gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoWarningLine guifg=NONE guibg=NONE guisp=#6c5400 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoInfoLine guifg=NONE guibg=NONE guisp=#0c6b8c gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoHintLine guifg=NONE guibg=NONE guisp=#195b54 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline

highlight! link jsonKeyword UkiyoProperty
highlight! link yamlBlockMappingKey UkiyoProperty
highlight! link tomlKey UkiyoProperty
highlight! link cssProp UkiyoProperty
highlight! link htmlArg UkiyoProperty
highlight! link xmlAttrib UkiyoProperty
highlight! link jsObjectKey UkiyoProperty
highlight! link jsObjectProp UkiyoProperty
highlight! link typescriptMember UkiyoProperty
highlight! link typescriptObjectLabel UkiyoProperty
highlight! link goField UkiyoProperty
highlight! link luaTableField UkiyoProperty
highlight! link dosiniLabel UkiyoProperty
highlight! link rustModPath UkiyoModule
highlight! link goPackageName UkiyoModule
highlight! link javaPackage UkiyoModule
highlight! link pythonParam UkiyoParameter
highlight! link jsFuncArgs UkiyoParameter
highlight! link goParamName UkiyoParameter
highlight! link vimFuncParam UkiyoParameter
highlight! link pythonFunction UkiyoDefinition
highlight! link rustFuncName UkiyoDefinition
highlight! link goFunction UkiyoDefinition
highlight! link jsFuncName UkiyoDefinition
highlight! link rubyMethodName UkiyoDefinition
highlight! link shFunction UkiyoDefinition
highlight! link luaFunction UkiyoDefinition
highlight! link phpFunction UkiyoDefinition
highlight! link cCustomFunc UkiyoDefinition
highlight! link pythonDecorator PreProc
highlight! link pythonDecoratorName PreProc
highlight! link rustAttribute PreProc
highlight! link rustMacro PreProc
highlight! link jsDecorator PreProc
highlight! link shShebang PreProc
highlight! link htmlTagName Keyword
highlight! link htmlSpecialTagName Keyword
highlight! link xmlTagName Keyword
highlight! link jsxTagName Keyword
highlight! link cssTagName Keyword
highlight! link htmlTag Delimiter
highlight! link htmlEndTag Delimiter
highlight! link xmlTag Delimiter
highlight! link xmlEndTag Delimiter
highlight! link jsonBraces Delimiter
highlight! link jsBrackets Delimiter
highlight! link jsFuncBraces Delimiter
highlight! link jsParens Delimiter
highlight! link cssBraces Delimiter
highlight! link yamlBlockCollectionItemStart Delimiter
highlight! link pythonEscape SpecialChar
highlight! link rustEscape SpecialChar
highlight! link jsRegexpString SpecialChar
highlight! link htmlSpecialChar SpecialChar
highlight! link cssClassName Type
highlight! link cssIdentifier Type
highlight! link rustType Type
highlight! link rustEnum Type
highlight! link pythonClass Type
highlight! link rustEnumVariant Constant
highlight! link cssColor Constant
highlight! link cssUnitDecorators Constant
highlight! link pythonBuiltin Special
highlight! link rustSelf Special
highlight! link jsThis Special
highlight! link rubySelf Special
highlight! link diffAdded Added
highlight! link gitcommitSelectedFile Added
highlight! link diffRemoved Removed
highlight! link gitcommitDiscardedFile Removed
highlight! link diffChanged Changed
highlight! link markdownCode String
highlight! link markdownCodeBlock String
highlight! link markdownUrl Underlined
highlight! link NERDTreeDir Directory
highlight! link NERDTreeOpenable Directory
highlight! link NERDTreeClosable Directory
highlight! link netrwDir Directory
highlight! link CocFloating Pmenu
highlight! link NERDTreeCWD UkiyoAccent
highlight! link markdownListMarker UkiyoAccent
highlight! link GitGutterAdd UkiyoAdd
highlight! link SignifySignAdd UkiyoAdd
highlight! link GitGutterChange UkiyoWarning
highlight! link SignifySignChange UkiyoWarning
highlight! link ALEWarningSign UkiyoWarning
highlight! link CocWarningSign UkiyoWarning
highlight! link GitGutterDelete UkiyoError
highlight! link SignifySignDelete UkiyoError
highlight! link ALEErrorSign UkiyoError
highlight! link CocErrorSign UkiyoError
highlight! link ALEInfoSign UkiyoInfo
highlight! link CocInfoSign UkiyoInfo
highlight! link CocHintSign UkiyoHint
highlight! link ALEError UkiyoErrorLine
highlight! link CocErrorHighlight UkiyoErrorLine
highlight! link YcmErrorSection UkiyoErrorLine
highlight! link ALEWarning UkiyoWarningLine
highlight! link CocWarningHighlight UkiyoWarningLine
highlight! link YcmWarningSection UkiyoWarningLine
highlight! link ALEInfo UkiyoInfoLine
highlight! link CocInfoHighlight UkiyoInfoLine
highlight! link CocHintHighlight UkiyoHintLine
highlight! link markdownH1 UkiyoHeading1
highlight! link htmlH1 UkiyoHeading1
highlight! link markdownH2 UkiyoHeading2
highlight! link htmlH2 UkiyoHeading2
highlight! link markdownH3 UkiyoHeading3
highlight! link htmlH3 UkiyoHeading3
highlight! link markdownH4 UkiyoHeading4
highlight! link htmlH4 UkiyoHeading4
highlight! link markdownH5 UkiyoHeading5
highlight! link htmlH5 UkiyoHeading5
highlight! link markdownH6 UkiyoHeading6
highlight! link htmlH6 UkiyoHeading6

let g:terminal_ansi_colors = ['#ddd5c6', '#b3321f', '#2e7343', '#6c5400', '#28418b', '#95366b', '#195b54', '#423e48', '#726c76', '#b3321f', '#2e7343', '#6c5400', '#28418b', '#6456b1', '#0c6b8c', '#2b2830']
