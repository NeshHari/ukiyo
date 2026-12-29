" Ukiyo Day. Made by ./build from palette.toml
highlight clear
if exists('syntax_on')
  syntax reset
endif
set background=light
let g:colors_name = 'ukiyo-day'

highlight Normal guifg=#1c1c2c guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=234 ctermbg=231 cterm=NONE
highlight Terminal guifg=#1c1c2c guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=234 ctermbg=231 cterm=NONE
highlight Cursor guifg=#fdf9f0 guibg=#b16148 guisp=NONE gui=NONE ctermfg=231 ctermbg=131 cterm=NONE
highlight lCursor guifg=#fdf9f0 guibg=#b16148 guisp=NONE gui=NONE ctermfg=231 ctermbg=131 cterm=NONE
highlight CursorLine guifg=NONE guibg=#eee3cf guisp=NONE gui=NONE ctermfg=NONE ctermbg=224 cterm=NONE
highlight CursorColumn guifg=NONE guibg=#eee3cf guisp=NONE gui=NONE ctermfg=NONE ctermbg=224 cterm=NONE
highlight ColorColumn guifg=NONE guibg=#eee3cf guisp=NONE gui=NONE ctermfg=NONE ctermbg=224 cterm=NONE
highlight Conceal guifg=#656473 guibg=NONE guisp=NONE gui=NONE ctermfg=241 ctermbg=NONE cterm=NONE
highlight LineNr guifg=#7e7d8b guibg=NONE guisp=NONE gui=NONE ctermfg=244 ctermbg=NONE cterm=NONE
highlight CursorLineNr guifg=#c52904 guibg=NONE guisp=NONE gui=bold ctermfg=160 ctermbg=NONE cterm=bold
highlight SignColumn guifg=#7e7d8b guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=244 ctermbg=231 cterm=NONE
highlight FoldColumn guifg=#7e7d8b guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=244 ctermbg=231 cterm=NONE
highlight Folded guifg=#393748 guibg=#e2d4bc guisp=NONE gui=NONE ctermfg=237 ctermbg=187 cterm=NONE
highlight VertSplit guifg=#d0bea1 guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=181 ctermbg=231 cterm=NONE
highlight EndOfBuffer guifg=#d0bea1 guibg=NONE guisp=NONE gui=NONE ctermfg=181 ctermbg=NONE cterm=NONE
highlight NonText guifg=#7e7d8b guibg=NONE guisp=NONE gui=NONE ctermfg=244 ctermbg=NONE cterm=NONE
highlight SpecialKey guifg=#7e7d8b guibg=NONE guisp=NONE gui=NONE ctermfg=244 ctermbg=NONE cterm=NONE
highlight Visual guifg=NONE guibg=#edbfae guisp=NONE gui=NONE ctermfg=NONE ctermbg=217 cterm=NONE
highlight VisualNOS guifg=NONE guibg=#edbfae guisp=NONE gui=NONE ctermfg=NONE ctermbg=217 cterm=NONE
highlight Search guifg=#f7efde guibg=#931152 guisp=NONE gui=NONE ctermfg=255 ctermbg=89 cterm=NONE
highlight IncSearch guifg=#f7efde guibg=#c52904 guisp=NONE gui=bold ctermfg=255 ctermbg=160 cterm=bold
highlight CurSearch guifg=#f7efde guibg=#c52904 guisp=NONE gui=bold ctermfg=255 ctermbg=160 cterm=bold
highlight MatchParen guifg=#c52904 guibg=#e2d4bc guisp=NONE gui=bold ctermfg=160 ctermbg=187 cterm=bold
highlight Pmenu guifg=#1c1c2c guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=234 ctermbg=231 cterm=NONE
highlight PmenuSel guifg=#1c1c2c guibg=#edbfae guisp=NONE gui=bold ctermfg=234 ctermbg=217 cterm=bold
highlight PmenuMatch guifg=#931152 guibg=#fdf9f0 guisp=NONE gui=bold ctermfg=89 ctermbg=231 cterm=bold
highlight PmenuMatchSel guifg=#c52904 guibg=#edbfae guisp=NONE gui=bold ctermfg=160 ctermbg=217 cterm=bold
highlight PmenuKind guifg=#133daa guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=25 ctermbg=231 cterm=NONE
highlight PmenuExtra guifg=#656473 guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=241 ctermbg=231 cterm=NONE
highlight PmenuSbar guifg=NONE guibg=#e2d4bc guisp=NONE gui=NONE ctermfg=NONE ctermbg=187 cterm=NONE
highlight PmenuThumb guifg=NONE guibg=#7e7d8b guisp=NONE gui=NONE ctermfg=NONE ctermbg=244 cterm=NONE
highlight WildMenu guifg=#f7efde guibg=#c52904 guisp=NONE gui=bold ctermfg=255 ctermbg=160 cterm=bold
highlight StatusLine guifg=#1c1c2c guibg=#e2d4bc guisp=NONE gui=NONE ctermfg=234 ctermbg=187 cterm=NONE
highlight StatusLineNC guifg=#393748 guibg=#eee3cf guisp=NONE gui=NONE ctermfg=237 ctermbg=224 cterm=NONE
highlight StatusLineTerm guifg=#1c1c2c guibg=#e2d4bc guisp=NONE gui=NONE ctermfg=234 ctermbg=187 cterm=NONE
highlight StatusLineTermNC guifg=#393748 guibg=#eee3cf guisp=NONE gui=NONE ctermfg=237 ctermbg=224 cterm=NONE
highlight TabLine guifg=#393748 guibg=#eee3cf guisp=NONE gui=NONE ctermfg=237 ctermbg=224 cterm=NONE
highlight TabLineFill guifg=NONE guibg=#eee3cf guisp=NONE gui=NONE ctermfg=NONE ctermbg=224 cterm=NONE
highlight TabLineSel guifg=#f7efde guibg=#c52904 guisp=NONE gui=bold ctermfg=255 ctermbg=160 cterm=bold
highlight ToolbarLine guifg=NONE guibg=#eee3cf guisp=NONE gui=NONE ctermfg=NONE ctermbg=224 cterm=NONE
highlight ToolbarButton guifg=#1c1c2c guibg=#e2d4bc guisp=NONE gui=NONE ctermfg=234 ctermbg=187 cterm=NONE
highlight Title guifg=#c52904 guibg=NONE guisp=NONE gui=bold ctermfg=160 ctermbg=NONE cterm=bold
highlight Directory guifg=#931152 guibg=NONE guisp=NONE gui=NONE ctermfg=89 ctermbg=NONE cterm=NONE
highlight ErrorMsg guifg=#c52904 guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=160 ctermbg=231 cterm=NONE
highlight WarningMsg guifg=#886600 guibg=NONE guisp=NONE gui=NONE ctermfg=94 ctermbg=NONE cterm=NONE
highlight ModeMsg guifg=#1c1c2c guibg=NONE guisp=NONE gui=bold ctermfg=234 ctermbg=NONE cterm=bold
highlight MoreMsg guifg=#136b2d guibg=NONE guisp=NONE gui=NONE ctermfg=22 ctermbg=NONE cterm=NONE
highlight Question guifg=#136b2d guibg=NONE guisp=NONE gui=NONE ctermfg=22 ctermbg=NONE cterm=NONE
highlight QuickFixLine guifg=NONE guibg=#edbfae guisp=NONE gui=NONE ctermfg=NONE ctermbg=217 cterm=NONE
highlight SpellBad guifg=NONE guibg=NONE guisp=#c52904 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellCap guifg=NONE guibg=NONE guisp=#886600 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellLocal guifg=NONE guibg=NONE guisp=#096558 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellRare guifg=NONE guibg=NONE guisp=#7741bc gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight DiffAdd guifg=NONE guibg=#dce5d5 guisp=NONE gui=NONE ctermfg=NONE ctermbg=253 cterm=NONE
highlight DiffDelete guifg=#c52904 guibg=#f4d8ca guisp=NONE gui=NONE ctermfg=160 ctermbg=224 cterm=NONE
highlight DiffChange guifg=NONE guibg=#d8dbe5 guisp=NONE gui=NONE ctermfg=NONE ctermbg=253 cterm=NONE
highlight DiffText guifg=NONE guibg=#edbfae guisp=NONE gui=bold ctermfg=NONE ctermbg=217 cterm=bold
highlight Added guifg=#136b2d guibg=NONE guisp=NONE gui=NONE ctermfg=22 ctermbg=NONE cterm=NONE
highlight Removed guifg=#c52904 guibg=NONE guisp=NONE gui=NONE ctermfg=160 ctermbg=NONE cterm=NONE
highlight Changed guifg=#886600 guibg=NONE guisp=NONE gui=NONE ctermfg=94 ctermbg=NONE cterm=NONE
highlight Comment guifg=#656473 guibg=NONE guisp=NONE gui=italic ctermfg=241 ctermbg=NONE cterm=italic
highlight String guifg=#136b2d guibg=NONE guisp=NONE gui=NONE ctermfg=22 ctermbg=NONE cterm=NONE
highlight Character guifg=#136b2d guibg=NONE guisp=NONE gui=NONE ctermfg=22 ctermbg=NONE cterm=NONE
highlight Number guifg=#983803 guibg=NONE guisp=NONE gui=NONE ctermfg=124 ctermbg=NONE cterm=NONE
highlight Boolean guifg=#983803 guibg=NONE guisp=NONE gui=NONE ctermfg=124 ctermbg=NONE cterm=NONE
highlight Constant guifg=#983803 guibg=NONE guisp=NONE gui=NONE ctermfg=124 ctermbg=NONE cterm=NONE
highlight Identifier guifg=#1c1c2c guibg=NONE guisp=NONE gui=NONE ctermfg=234 ctermbg=NONE cterm=NONE
highlight Function guifg=#133daa guibg=NONE guisp=NONE gui=NONE ctermfg=25 ctermbg=NONE cterm=NONE
highlight Statement guifg=#a7135d guibg=NONE guisp=NONE gui=NONE ctermfg=125 ctermbg=NONE cterm=NONE
highlight Keyword guifg=#a7135d guibg=NONE guisp=NONE gui=NONE ctermfg=125 ctermbg=NONE cterm=NONE
highlight Operator guifg=#4f4d5e guibg=NONE guisp=NONE gui=NONE ctermfg=239 ctermbg=NONE cterm=NONE
highlight PreProc guifg=#7741bc guibg=NONE guisp=NONE gui=NONE ctermfg=97 ctermbg=NONE cterm=NONE
highlight Type guifg=#886600 guibg=NONE guisp=NONE gui=NONE ctermfg=94 ctermbg=NONE cterm=NONE
highlight StorageClass guifg=#a7135d guibg=NONE guisp=NONE gui=NONE ctermfg=125 ctermbg=NONE cterm=NONE
highlight Structure guifg=#a7135d guibg=NONE guisp=NONE gui=NONE ctermfg=125 ctermbg=NONE cterm=NONE
highlight Special guifg=#7741bc guibg=NONE guisp=NONE gui=NONE ctermfg=97 ctermbg=NONE cterm=NONE
highlight SpecialChar guifg=#096558 guibg=NONE guisp=NONE gui=NONE ctermfg=23 ctermbg=NONE cterm=NONE
highlight Delimiter guifg=#4f4d5e guibg=NONE guisp=NONE gui=NONE ctermfg=239 ctermbg=NONE cterm=NONE
highlight Tag guifg=#133daa guibg=NONE guisp=NONE gui=NONE ctermfg=25 ctermbg=NONE cterm=NONE
highlight Underlined guifg=#096558 guibg=NONE guisp=NONE gui=underline ctermfg=23 ctermbg=NONE cterm=underline
highlight Error guifg=#c52904 guibg=#fdf9f0 guisp=NONE gui=NONE ctermfg=160 ctermbg=231 cterm=NONE
highlight Todo guifg=#f7efde guibg=#c52904 guisp=NONE gui=bold ctermfg=255 ctermbg=160 cterm=bold
highlight UkiyoProperty guifg=#006d91 guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight UkiyoModule guifg=#504a8f guibg=NONE guisp=NONE gui=NONE ctermfg=61 ctermbg=NONE cterm=NONE
highlight UkiyoParameter guifg=#393748 guibg=NONE guisp=NONE gui=italic ctermfg=237 ctermbg=NONE cterm=italic
highlight UkiyoDefinition guifg=#133daa guibg=NONE guisp=NONE gui=bold ctermfg=25 ctermbg=NONE cterm=bold
highlight UkiyoAdd guifg=#136b2d guibg=NONE guisp=NONE gui=NONE ctermfg=22 ctermbg=NONE cterm=NONE
highlight UkiyoAccent guifg=#c52904 guibg=NONE guisp=NONE gui=NONE ctermfg=160 ctermbg=NONE cterm=NONE
highlight UkiyoHeading1 guifg=#886600 guibg=NONE guisp=NONE gui=bold ctermfg=94 ctermbg=NONE cterm=bold
highlight UkiyoHeading2 guifg=#983803 guibg=NONE guisp=NONE gui=bold ctermfg=124 ctermbg=NONE cterm=bold
highlight UkiyoHeading3 guifg=#136b2d guibg=NONE guisp=NONE gui=bold ctermfg=22 ctermbg=NONE cterm=bold
highlight UkiyoHeading4 guifg=#006d91 guibg=NONE guisp=NONE gui=bold ctermfg=24 ctermbg=NONE cterm=bold
highlight UkiyoHeading5 guifg=#133daa guibg=NONE guisp=NONE gui=bold ctermfg=25 ctermbg=NONE cterm=bold
highlight UkiyoHeading6 guifg=#7741bc guibg=NONE guisp=NONE gui=bold ctermfg=97 ctermbg=NONE cterm=bold
highlight UkiyoError guifg=#c52904 guibg=NONE guisp=NONE gui=NONE ctermfg=160 ctermbg=NONE cterm=NONE
highlight UkiyoWarning guifg=#886600 guibg=NONE guisp=NONE gui=NONE ctermfg=94 ctermbg=NONE cterm=NONE
highlight UkiyoInfo guifg=#006d91 guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight UkiyoHint guifg=#096558 guibg=NONE guisp=NONE gui=NONE ctermfg=23 ctermbg=NONE cterm=NONE
highlight UkiyoErrorLine guifg=NONE guibg=NONE guisp=#c52904 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoWarningLine guifg=NONE guibg=NONE guisp=#886600 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoInfoLine guifg=NONE guibg=NONE guisp=#006d91 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoHintLine guifg=NONE guibg=NONE guisp=#096558 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline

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

let g:terminal_ansi_colors = ['#e2d4bc', '#c52904', '#136b2d', '#886600', '#133daa', '#a7135d', '#096558', '#393748', '#656473', '#c52904', '#136b2d', '#886600', '#133daa', '#7741bc', '#006d91', '#1c1c2c']
