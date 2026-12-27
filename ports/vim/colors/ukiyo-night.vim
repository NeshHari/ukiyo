" Ukiyo Night. Made by ./build from palette.toml
highlight clear
if exists('syntax_on')
  syntax reset
endif
set background=dark
let g:colors_name = 'ukiyo-night'

highlight Normal guifg=#ebe3d2 guibg=#07131c guisp=NONE gui=NONE ctermfg=254 ctermbg=233 cterm=NONE
highlight Terminal guifg=#ebe3d2 guibg=#07131c guisp=NONE gui=NONE ctermfg=254 ctermbg=233 cterm=NONE
highlight Cursor guifg=#07131c guibg=#ecd3c2 guisp=NONE gui=NONE ctermfg=233 ctermbg=223 cterm=NONE
highlight lCursor guifg=#07131c guibg=#ecd3c2 guisp=NONE gui=NONE ctermfg=233 ctermbg=223 cterm=NONE
highlight CursorLine guifg=NONE guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=NONE ctermbg=234 cterm=NONE
highlight CursorColumn guifg=NONE guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=NONE ctermbg=234 cterm=NONE
highlight ColorColumn guifg=NONE guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=NONE ctermbg=234 cterm=NONE
highlight Conceal guifg=#738b9d guibg=NONE guisp=NONE gui=NONE ctermfg=67 ctermbg=NONE cterm=NONE
highlight LineNr guifg=#556e80 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight CursorLineNr guifg=#ecd386 guibg=NONE guisp=NONE gui=bold ctermfg=222 ctermbg=NONE cterm=bold
highlight SignColumn guifg=#556e80 guibg=#07131c guisp=NONE gui=NONE ctermfg=60 ctermbg=233 cterm=NONE
highlight FoldColumn guifg=#556e80 guibg=#07131c guisp=NONE gui=NONE ctermfg=60 ctermbg=233 cterm=NONE
highlight Folded guifg=#b9b1a2 guibg=#1b3547 guisp=NONE gui=NONE ctermfg=145 ctermbg=237 cterm=NONE
highlight VertSplit guifg=#2a475b guibg=#07131c guisp=NONE gui=NONE ctermfg=238 ctermbg=233 cterm=NONE
highlight EndOfBuffer guifg=#2a475b guibg=NONE guisp=NONE gui=NONE ctermfg=238 ctermbg=NONE cterm=NONE
highlight NonText guifg=#556e80 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight SpecialKey guifg=#556e80 guibg=NONE guisp=NONE gui=NONE ctermfg=60 ctermbg=NONE cterm=NONE
highlight Visual guifg=NONE guibg=#47493a guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight VisualNOS guifg=NONE guibg=#47493a guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight Search guifg=#07131c guibg=#f18a75 guisp=NONE gui=NONE ctermfg=233 ctermbg=210 cterm=NONE
highlight IncSearch guifg=#07131c guibg=#ecd386 guisp=NONE gui=bold ctermfg=233 ctermbg=222 cterm=bold
highlight CurSearch guifg=#07131c guibg=#ecd386 guisp=NONE gui=bold ctermfg=233 ctermbg=222 cterm=bold
highlight MatchParen guifg=#ecd386 guibg=#1b3547 guisp=NONE gui=bold ctermfg=222 ctermbg=237 cterm=bold
highlight Pmenu guifg=#ebe3d2 guibg=#122634 guisp=NONE gui=NONE ctermfg=254 ctermbg=235 cterm=NONE
highlight PmenuSel guifg=#ebe3d2 guibg=#47493a guisp=NONE gui=bold ctermfg=254 ctermbg=238 cterm=bold
highlight PmenuMatch guifg=#f18a75 guibg=#122634 guisp=NONE gui=bold ctermfg=210 ctermbg=235 cterm=bold
highlight PmenuMatchSel guifg=#ecd386 guibg=#47493a guisp=NONE gui=bold ctermfg=222 ctermbg=238 cterm=bold
highlight PmenuKind guifg=#70afe9 guibg=#122634 guisp=NONE gui=NONE ctermfg=74 ctermbg=235 cterm=NONE
highlight PmenuExtra guifg=#738b9d guibg=#122634 guisp=NONE gui=NONE ctermfg=67 ctermbg=235 cterm=NONE
highlight PmenuSbar guifg=NONE guibg=#1b3547 guisp=NONE gui=NONE ctermfg=NONE ctermbg=237 cterm=NONE
highlight PmenuThumb guifg=NONE guibg=#556e80 guisp=NONE gui=NONE ctermfg=NONE ctermbg=60 cterm=NONE
highlight WildMenu guifg=#07131c guibg=#ecd386 guisp=NONE gui=bold ctermfg=233 ctermbg=222 cterm=bold
highlight StatusLine guifg=#ebe3d2 guibg=#1b3547 guisp=NONE gui=NONE ctermfg=254 ctermbg=237 cterm=NONE
highlight StatusLineNC guifg=#b9b1a2 guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=145 ctermbg=234 cterm=NONE
highlight StatusLineTerm guifg=#ebe3d2 guibg=#1b3547 guisp=NONE gui=NONE ctermfg=254 ctermbg=237 cterm=NONE
highlight StatusLineTermNC guifg=#b9b1a2 guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=145 ctermbg=234 cterm=NONE
highlight TabLine guifg=#b9b1a2 guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=145 ctermbg=234 cterm=NONE
highlight TabLineFill guifg=NONE guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=NONE ctermbg=234 cterm=NONE
highlight TabLineSel guifg=#07131c guibg=#ecd386 guisp=NONE gui=bold ctermfg=233 ctermbg=222 cterm=bold
highlight ToolbarLine guifg=NONE guibg=#0b1c27 guisp=NONE gui=NONE ctermfg=NONE ctermbg=234 cterm=NONE
highlight ToolbarButton guifg=#ebe3d2 guibg=#1b3547 guisp=NONE gui=NONE ctermfg=254 ctermbg=237 cterm=NONE
highlight Title guifg=#ecd386 guibg=NONE guisp=NONE gui=bold ctermfg=222 ctermbg=NONE cterm=bold
highlight Directory guifg=#f18a75 guibg=NONE guisp=NONE gui=NONE ctermfg=210 ctermbg=NONE cterm=NONE
highlight ErrorMsg guifg=#f08069 guibg=#07131c guisp=NONE gui=NONE ctermfg=209 ctermbg=233 cterm=NONE
highlight WarningMsg guifg=#ecd386 guibg=NONE guisp=NONE gui=NONE ctermfg=222 ctermbg=NONE cterm=NONE
highlight ModeMsg guifg=#ebe3d2 guibg=NONE guisp=NONE gui=bold ctermfg=254 ctermbg=NONE cterm=bold
highlight MoreMsg guifg=#97cd8c guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Question guifg=#97cd8c guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight QuickFixLine guifg=NONE guibg=#47493a guisp=NONE gui=NONE ctermfg=NONE ctermbg=238 cterm=NONE
highlight SpellBad guifg=NONE guibg=NONE guisp=#f08069 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellCap guifg=NONE guibg=NONE guisp=#ecd386 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellLocal guifg=NONE guibg=NONE guisp=#8dd2c0 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight SpellRare guifg=NONE guibg=NONE guisp=#c5b8ff gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight DiffAdd guifg=NONE guibg=#1b2d2c guisp=NONE gui=NONE ctermfg=NONE ctermbg=235 cterm=NONE
highlight DiffDelete guifg=#f08069 guibg=#2c2428 guisp=NONE gui=NONE ctermfg=209 ctermbg=235 cterm=NONE
highlight DiffChange guifg=NONE guibg=#182c3d guisp=NONE gui=NONE ctermfg=NONE ctermbg=236 cterm=NONE
highlight DiffText guifg=NONE guibg=#47493a guisp=NONE gui=bold ctermfg=NONE ctermbg=238 cterm=bold
highlight Added guifg=#97cd8c guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Removed guifg=#f08069 guibg=NONE guisp=NONE gui=NONE ctermfg=209 ctermbg=NONE cterm=NONE
highlight Changed guifg=#ecd386 guibg=NONE guisp=NONE gui=NONE ctermfg=222 ctermbg=NONE cterm=NONE
highlight Comment guifg=#738b9d guibg=NONE guisp=NONE gui=italic ctermfg=67 ctermbg=NONE cterm=italic
highlight String guifg=#97cd8c guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Character guifg=#97cd8c guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight Number guifg=#eea25e guibg=NONE guisp=NONE gui=NONE ctermfg=215 ctermbg=NONE cterm=NONE
highlight Boolean guifg=#eea25e guibg=NONE guisp=NONE gui=NONE ctermfg=215 ctermbg=NONE cterm=NONE
highlight Constant guifg=#eea25e guibg=NONE guisp=NONE gui=NONE ctermfg=215 ctermbg=NONE cterm=NONE
highlight Identifier guifg=#ebe3d2 guibg=NONE guisp=NONE gui=NONE ctermfg=254 ctermbg=NONE cterm=NONE
highlight Function guifg=#70afe9 guibg=NONE guisp=NONE gui=NONE ctermfg=74 ctermbg=NONE cterm=NONE
highlight Statement guifg=#ffa2c3 guibg=NONE guisp=NONE gui=NONE ctermfg=217 ctermbg=NONE cterm=NONE
highlight Keyword guifg=#ffa2c3 guibg=NONE guisp=NONE gui=NONE ctermfg=217 ctermbg=NONE cterm=NONE
highlight Operator guifg=#b9b1a2 guibg=NONE guisp=NONE gui=NONE ctermfg=145 ctermbg=NONE cterm=NONE
highlight PreProc guifg=#c5b8ff guibg=NONE guisp=NONE gui=NONE ctermfg=183 ctermbg=NONE cterm=NONE
highlight Type guifg=#ecd386 guibg=NONE guisp=NONE gui=NONE ctermfg=222 ctermbg=NONE cterm=NONE
highlight StorageClass guifg=#ffa2c3 guibg=NONE guisp=NONE gui=NONE ctermfg=217 ctermbg=NONE cterm=NONE
highlight Structure guifg=#ffa2c3 guibg=NONE guisp=NONE gui=NONE ctermfg=217 ctermbg=NONE cterm=NONE
highlight Special guifg=#c5b8ff guibg=NONE guisp=NONE gui=NONE ctermfg=183 ctermbg=NONE cterm=NONE
highlight SpecialChar guifg=#8dd2c0 guibg=NONE guisp=NONE gui=NONE ctermfg=115 ctermbg=NONE cterm=NONE
highlight Delimiter guifg=#b9b1a2 guibg=NONE guisp=NONE gui=NONE ctermfg=145 ctermbg=NONE cterm=NONE
highlight Tag guifg=#70afe9 guibg=NONE guisp=NONE gui=NONE ctermfg=74 ctermbg=NONE cterm=NONE
highlight Underlined guifg=#8dd2c0 guibg=NONE guisp=NONE gui=underline ctermfg=115 ctermbg=NONE cterm=underline
highlight Error guifg=#f08069 guibg=#07131c guisp=NONE gui=NONE ctermfg=209 ctermbg=233 cterm=NONE
highlight Todo guifg=#07131c guibg=#ecd386 guisp=NONE gui=bold ctermfg=233 ctermbg=222 cterm=bold
highlight UkiyoProperty guifg=#97e2f8 guibg=NONE guisp=NONE gui=NONE ctermfg=117 ctermbg=NONE cterm=NONE
highlight UkiyoModule guifg=#c3caee guibg=NONE guisp=NONE gui=NONE ctermfg=153 ctermbg=NONE cterm=NONE
highlight UkiyoParameter guifg=#d5cdbc guibg=NONE guisp=NONE gui=italic ctermfg=187 ctermbg=NONE cterm=italic
highlight UkiyoDefinition guifg=#70afe9 guibg=NONE guisp=NONE gui=bold ctermfg=74 ctermbg=NONE cterm=bold
highlight UkiyoAdd guifg=#97cd8c guibg=NONE guisp=NONE gui=NONE ctermfg=114 ctermbg=NONE cterm=NONE
highlight UkiyoAccent guifg=#ecd386 guibg=NONE guisp=NONE gui=NONE ctermfg=222 ctermbg=NONE cterm=NONE
highlight UkiyoHeading1 guifg=#ecd386 guibg=NONE guisp=NONE gui=bold ctermfg=222 ctermbg=NONE cterm=bold
highlight UkiyoHeading2 guifg=#eea25e guibg=NONE guisp=NONE gui=bold ctermfg=215 ctermbg=NONE cterm=bold
highlight UkiyoHeading3 guifg=#97cd8c guibg=NONE guisp=NONE gui=bold ctermfg=114 ctermbg=NONE cterm=bold
highlight UkiyoHeading4 guifg=#97e2f8 guibg=NONE guisp=NONE gui=bold ctermfg=117 ctermbg=NONE cterm=bold
highlight UkiyoHeading5 guifg=#70afe9 guibg=NONE guisp=NONE gui=bold ctermfg=74 ctermbg=NONE cterm=bold
highlight UkiyoHeading6 guifg=#c5b8ff guibg=NONE guisp=NONE gui=bold ctermfg=183 ctermbg=NONE cterm=bold
highlight UkiyoError guifg=#f08069 guibg=NONE guisp=NONE gui=NONE ctermfg=209 ctermbg=NONE cterm=NONE
highlight UkiyoWarning guifg=#ecd386 guibg=NONE guisp=NONE gui=NONE ctermfg=222 ctermbg=NONE cterm=NONE
highlight UkiyoInfo guifg=#97e2f8 guibg=NONE guisp=NONE gui=NONE ctermfg=117 ctermbg=NONE cterm=NONE
highlight UkiyoHint guifg=#8dd2c0 guibg=NONE guisp=NONE gui=NONE ctermfg=115 ctermbg=NONE cterm=NONE
highlight UkiyoErrorLine guifg=NONE guibg=NONE guisp=#f08069 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoWarningLine guifg=NONE guibg=NONE guisp=#ecd386 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoInfoLine guifg=NONE guibg=NONE guisp=#97e2f8 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline
highlight UkiyoHintLine guifg=NONE guibg=NONE guisp=#8dd2c0 gui=undercurl ctermfg=NONE ctermbg=NONE cterm=underline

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

let g:terminal_ansi_colors = ['#2a475b', '#f08069', '#97cd8c', '#ecd386', '#70afe9', '#ffa2c3', '#8dd2c0', '#b9b1a2', '#556e80', '#f08069', '#97cd8c', '#ecd386', '#70afe9', '#c5b8ff', '#97e2f8', '#ebe3d2']
