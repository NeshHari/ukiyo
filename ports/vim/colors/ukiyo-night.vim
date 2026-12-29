" Ukiyo Night. Made by ./build from palette.toml
highlight clear
if exists('syntax_on')
  syntax reset
endif
set background=dark
let g:colors_name = 'ukiyo-night'

highlight Normal guifg=#efe5d2 guibg=#041228 guisp=NONE gui=NONE ctermfg=254 ctermbg=233 cterm=NONE
highlight Terminal guifg=#efe5d2 guibg=#041228 guisp=NONE gui=NONE ctermfg=254 ctermbg=233 cterm=NONE
highlight Cursor guifg=#041228 guibg=#f4d3c1 guisp=NONE gui=NONE ctermfg=233 ctermbg=224 cterm=NONE
highlight lCursor guifg=#041228 guibg=#f4d3c1 guisp=NONE gui=NONE ctermfg=233 ctermbg=224 cterm=NONE
highlight CursorLine guifg=NONE guibg=#091e3b guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight CursorColumn guifg=NONE guibg=#091e3b guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight ColorColumn guifg=NONE guibg=#091e3b guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight Conceal guifg=#6e89b1 guibg=NONE guisp=NONE gui=NONE ctermfg=67 ctermbg=NONE cterm=NONE
highlight LineNr guifg=#4b6a97 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight CursorLineNr guifg=#fecb45 guibg=NONE guisp=NONE gui=bold ctermfg=221 ctermbg=NONE cterm=bold
highlight SignColumn guifg=#4b6a97 guibg=#041228 guisp=NONE gui=NONE ctermfg=60 ctermbg=233 cterm=NONE
highlight FoldColumn guifg=#4b6a97 guibg=#041228 guisp=NONE gui=NONE ctermfg=60 ctermbg=233 cterm=NONE
highlight Folded guifg=#bfb59f guibg=#1e3b67 guisp=NONE gui=NONE ctermfg=249 ctermbg=238 cterm=NONE
highlight VertSplit guifg=#2f5183 guibg=#041228 guisp=NONE gui=NONE ctermfg=24 ctermbg=233 cterm=NONE
highlight EndOfBuffer guifg=#2f5183 guibg=NONE guisp=NONE gui=NONE ctermfg=24 ctermbg=NONE cterm=NONE
highlight NonText guifg=#4b6a97 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight SpecialKey guifg=#4b6a97 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight Visual guifg=NONE guibg=#4a4630 guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight VisualNOS guifg=NONE guibg=#4a4630 guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight Search guifg=#041228 guibg=#ff8468 guisp=NONE gui=NONE ctermfg=233 ctermbg=209 cterm=NONE
highlight IncSearch guifg=#041228 guibg=#fecb45 guisp=NONE gui=bold ctermfg=233 ctermbg=221 cterm=bold
highlight CurSearch guifg=#041228 guibg=#fecb45 guisp=NONE gui=bold ctermfg=233 ctermbg=221 cterm=bold
highlight MatchParen guifg=#fecb45 guibg=#1e3b67 guisp=NONE gui=bold ctermfg=221 ctermbg=238 cterm=bold
highlight Pmenu guifg=#efe5d2 guibg=#132c51 guisp=NONE gui=NONE ctermfg=254 ctermbg=236 cterm=NONE
highlight PmenuSel guifg=#efe5d2 guibg=#4a4630 guisp=NONE gui=bold ctermfg=254 ctermbg=238 cterm=bold
highlight PmenuMatch guifg=#ff8468 guibg=#132c51 guisp=NONE gui=bold ctermfg=209 ctermbg=236 cterm=bold
highlight PmenuMatchSel guifg=#fecb45 guibg=#4a4630 guisp=NONE gui=bold ctermfg=221 ctermbg=238 cterm=bold
highlight PmenuKind guifg=#69a6ff guibg=#132c51 guisp=NONE gui=NONE ctermfg=75 ctermbg=236 cterm=NONE
highlight PmenuExtra guifg=#6e89b1 guibg=#132c51 guisp=NONE gui=NONE ctermfg=67 ctermbg=236 cterm=NONE
highlight PmenuSbar guifg=NONE guibg=#1e3b67 guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight PmenuThumb guifg=NONE guibg=#4b6a97 guisp=NONE gui=NONE ctermfg=NONE ctermbg=60 cterm=NONE
highlight WildMenu guifg=#041228 guibg=#fecb45 guisp=NONE gui=bold ctermfg=233 ctermbg=221 cterm=bold
highlight StatusLine guifg=#efe5d2 guibg=#1e3b67 guisp=NONE gui=NONE ctermfg=254 ctermbg=238 cterm=NONE
highlight StatusLineNC guifg=#bfb59f guibg=#091e3b guisp=NONE gui=NONE ctermfg=249 ctermbg=235 cterm=NONE
highlight StatusLineTerm guifg=#efe5d2 guibg=#1e3b67 guisp=NONE gui=NONE ctermfg=254 ctermbg=238 cterm=NONE
highlight StatusLineTermNC guifg=#bfb59f guibg=#091e3b guisp=NONE gui=NONE ctermfg=249 ctermbg=235 cterm=NONE
highlight TabLine guifg=#bfb59f guibg=#091e3b guisp=NONE gui=NONE ctermfg=249 ctermbg=235 cterm=NONE
highlight TabLineFill guifg=NONE guibg=#091e3b guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight TabLineSel guifg=#041228 guibg=#fecb45 guisp=NONE gui=bold ctermfg=233 ctermbg=221 cterm=bold
highlight ToolbarLine guifg=NONE guibg=#091e3b guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight ToolbarButton guifg=#efe5d2 guibg=#1e3b67 guisp=NONE gui=NONE ctermfg=254 ctermbg=238 cterm=NONE
highlight Title guifg=#fecb45 guibg=NONE guisp=NONE gui=bold ctermfg=221 ctermbg=NONE cterm=bold
highlight Directory guifg=#ff8468 guibg=NONE guisp=NONE gui=NONE ctermfg=209 ctermbg=NONE cterm=NONE
highlight ErrorMsg guifg=#ff795b guibg=#041228 guisp=NONE gui=NONE ctermfg=209 ctermbg=233 cterm=NONE
highlight WarningMsg guifg=#fecb45 guibg=NONE guisp=NONE gui=NONE ctermfg=221 ctermbg=NONE cterm=NONE
highlight ModeMsg guifg=#efe5d2 guibg=NONE guisp=NONE gui=bold ctermfg=254 ctermbg=NONE cterm=bold
highlight MoreMsg guifg=#95d873 guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Question guifg=#95d873 guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight QuickFixLine guifg=NONE guibg=#4a4630 guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight SpellBad guifg=NONE guibg=NONE guisp=#ff795b gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellCap guifg=NONE guibg=NONE guisp=#fecb45 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellLocal guifg=NONE guibg=NONE guisp=#6ae2c0 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellRare guifg=NONE guibg=NONE guisp=#ceb5ff gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight DiffAdd guifg=NONE guibg=#182e32 guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight DiffDelete guifg=#ff795b guibg=#2c2230 guisp=NONE gui=NONE ctermfg=209 ctermbg=235 cterm=NONE
highlight DiffChange guifg=NONE guibg=#142a4a guisp=NONE gui=NONE ctermfg=NONE ctermbg=236 cterm=NONE
highlight DiffText guifg=NONE guibg=#4a4630 guisp=NONE gui=bold ctermfg=NONE ctermbg=238 cterm=bold
highlight Added guifg=#95d873 guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Removed guifg=#ff795b guibg=NONE guisp=NONE gui=NONE ctermfg=209 ctermbg=NONE cterm=NONE
highlight Changed guifg=#fecb45 guibg=NONE guisp=NONE gui=NONE ctermfg=221 ctermbg=NONE cterm=NONE
highlight Comment guifg=#6e89b1 guibg=NONE guisp=NONE gui=italic ctermfg=67 ctermbg=NONE cterm=italic
highlight String guifg=#95d873 guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Character guifg=#95d873 guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Number guifg=#ff9e4d guibg=NONE guisp=NONE gui=NONE ctermfg=215 ctermbg=NONE cterm=NONE
highlight Boolean guifg=#ff9e4d guibg=NONE guisp=NONE gui=NONE ctermfg=215 ctermbg=NONE cterm=NONE
highlight Constant guifg=#ff9e4d guibg=NONE guisp=NONE gui=NONE ctermfg=215 ctermbg=NONE cterm=NONE
highlight Identifier guifg=#efe5d2 guibg=NONE guisp=NONE gui=NONE ctermfg=254 ctermbg=NONE cterm=NONE
highlight Function guifg=#69a6ff guibg=NONE guisp=NONE gui=NONE ctermfg=75 ctermbg=NONE cterm=NONE
highlight Statement guifg=#ff9abd guibg=NONE guisp=NONE gui=NONE ctermfg=211 ctermbg=NONE cterm=NONE
highlight Keyword guifg=#ff9abd guibg=NONE guisp=NONE gui=NONE ctermfg=211 ctermbg=NONE cterm=NONE
highlight Operator guifg=#bfb59f guibg=NONE guisp=NONE gui=NONE ctermfg=249 ctermbg=NONE cterm=NONE
highlight PreProc guifg=#ceb5ff guibg=NONE guisp=NONE gui=NONE ctermfg=183 ctermbg=NONE cterm=NONE
highlight Type guifg=#fecb45 guibg=NONE guisp=NONE gui=NONE ctermfg=221 ctermbg=NONE cterm=NONE
highlight StorageClass guifg=#ff9abd guibg=NONE guisp=NONE gui=NONE ctermfg=211 ctermbg=NONE cterm=NONE
highlight Structure guifg=#ff9abd guibg=NONE guisp=NONE gui=NONE ctermfg=211 ctermbg=NONE cterm=NONE
highlight Special guifg=#ceb5ff guibg=NONE guisp=NONE gui=NONE ctermfg=183 ctermbg=NONE cterm=NONE
highlight SpecialChar guifg=#6ae2c0 guibg=NONE guisp=NONE gui=NONE ctermfg=79 ctermbg=NONE cterm=NONE
highlight Delimiter guifg=#bfb59f guibg=NONE guisp=NONE gui=NONE ctermfg=249 ctermbg=NONE cterm=NONE
highlight Tag guifg=#69a6ff guibg=NONE guisp=NONE gui=NONE ctermfg=75 ctermbg=NONE cterm=NONE
highlight Underlined guifg=#6ae2c0 guibg=NONE guisp=NONE gui=underline ctermfg=79 ctermbg=NONE cterm=underline
highlight Error guifg=#ff795b guibg=#041228 guisp=NONE gui=NONE ctermfg=209 ctermbg=233 cterm=NONE
highlight Todo guifg=#041228 guibg=#fecb45 guisp=NONE gui=bold ctermfg=233 ctermbg=221 cterm=bold
highlight UkiyoProperty guifg=#71e3fe guibg=NONE guisp=NONE gui=NONE ctermfg=81 ctermbg=NONE cterm=NONE
highlight UkiyoModule guifg=#bac0fd guibg=NONE guisp=NONE gui=NONE ctermfg=147 ctermbg=NONE cterm=NONE
highlight UkiyoParameter guifg=#d8ceba guibg=NONE guisp=NONE gui=italic ctermfg=252 ctermbg=NONE cterm=italic
highlight UkiyoDefinition guifg=#69a6ff guibg=NONE guisp=NONE gui=bold ctermfg=75 ctermbg=NONE cterm=bold
highlight UkiyoAdd guifg=#95d873 guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight UkiyoAccent guifg=#fecb45 guibg=NONE guisp=NONE gui=NONE ctermfg=221 ctermbg=NONE cterm=NONE
highlight UkiyoHeading1 guifg=#fecb45 guibg=NONE guisp=NONE gui=bold ctermfg=221 ctermbg=NONE cterm=bold
highlight UkiyoHeading2 guifg=#ff9e4d guibg=NONE guisp=NONE gui=bold ctermfg=215 ctermbg=NONE cterm=bold
highlight UkiyoHeading3 guifg=#95d873 guibg=NONE guisp=NONE gui=bold ctermfg=114 ctermbg=NONE cterm=bold
highlight UkiyoHeading4 guifg=#71e3fe guibg=NONE guisp=NONE gui=bold ctermfg=81 ctermbg=NONE cterm=bold
highlight UkiyoHeading5 guifg=#69a6ff guibg=NONE guisp=NONE gui=bold ctermfg=75 ctermbg=NONE cterm=bold
highlight UkiyoHeading6 guifg=#ceb5ff guibg=NONE guisp=NONE gui=bold ctermfg=183 ctermbg=NONE cterm=bold
highlight UkiyoError guifg=#ff795b guibg=NONE guisp=NONE gui=NONE ctermfg=209 ctermbg=NONE cterm=NONE
highlight UkiyoWarning guifg=#fecb45 guibg=NONE guisp=NONE gui=NONE ctermfg=221 ctermbg=NONE cterm=NONE
highlight UkiyoInfo guifg=#71e3fe guibg=NONE guisp=NONE gui=NONE ctermfg=81 ctermbg=NONE cterm=NONE
highlight UkiyoHint guifg=#6ae2c0 guibg=NONE guisp=NONE gui=NONE ctermfg=79 ctermbg=NONE cterm=NONE
highlight UkiyoErrorLine guifg=NONE guibg=NONE guisp=#ff795b gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoWarningLine guifg=NONE guibg=NONE guisp=#fecb45 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoInfoLine guifg=NONE guibg=NONE guisp=#71e3fe gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoHintLine guifg=NONE guibg=NONE guisp=#6ae2c0 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline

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

let g:terminal_ansi_colors = ['#2f5183', '#ff795b', '#95d873', '#fecb45', '#69a6ff', '#ff9abd', '#6ae2c0', '#bfb59f', '#4b6a97', '#ff795b', '#95d873', '#fecb45', '#69a6ff', '#ceb5ff', '#71e3fe', '#efe5d2']
