// Made by ./build from palette.toml.
window.UKIYO = {
 "groups": [
  "Editors",
  "Terminals",
  "Shell",
  "Files",
  "Git",
  "System",
  "Desktop"
 ],
 "ports": [
  {
   "id": "neovim",
   "name": "Neovim",
   "group": "Editors",
   "about": "Editor",
   "words": "nvim lua treesitter lualine lazy telescope plugin",
   "how": "<p>With lazy.nvim:</p>\n<pre><code>{\n  \"NeshHari/ukiyo\",\n  lazy = false,\n  priority = 1000,\n  init = function(plugin)\n    vim.opt.rtp:append(plugin.dir .. \"/ports/neovim\")\n  end,\n  config = function()\n    vim.cmd.colorscheme(\"ukiyo\")\n  end,\n}</code></pre>\n<p>Without a plugin manager, copy two folders and put <code>vim.cmd.colorscheme(\"ukiyo\")</code> in <code>init.lua</code>:</p>\n<pre><code>git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo\ncp -R ~/src/ukiyo/ports/neovim/{colors,lua} ~/.config/nvim/</code></pre>\n<p><code>ukiyo</code> follows <code>background</code>; <code>ukiyo-night</code> and <code>ukiyo-day</code> are fixed.</p>\n<p>Options, with their defaults:</p>\n<pre><code>require(\"ukiyo\").setup({\n  transparent = false, -- no background\n  italic = true,       -- comments and parameters\n  bold = true,         -- definitions and headings\n  terminal = true,     -- the sixteen colours of :terminal\n  on_highlights = function(groups, colours)\n    groups.CursorLineNr = { fg = colours.sakura }\n  end,\n})</code></pre>\n<p>It has highlights for treesitter, LSP, Telescope, fzf-lua, Snacks, nvim-cmp, blink.cmp, Gitsigns, Neogit, nvim-tree, neo-tree, Oil, indent-blankline, mini.nvim, Flash, Leap, which-key, Noice, nvim-notify, Lazy, Mason, render-markdown, rainbow-delimiters and nvim-dap. For lualine: <code>theme = \"ukiyo\"</code>.</p>\n<p><code>require(\"ukiyo\").colours()</code> returns the palette.</p>",
   "files": [
    "ports/neovim/colors/ukiyo-day.lua",
    "ports/neovim/colors/ukiyo-night.lua",
    "ports/neovim/colors/ukiyo.lua",
    "ports/neovim/lua/lualine/themes/ukiyo-day.lua",
    "ports/neovim/lua/lualine/themes/ukiyo-night.lua",
    "ports/neovim/lua/lualine/themes/ukiyo.lua",
    "ports/neovim/lua/ukiyo/day.lua",
    "ports/neovim/lua/ukiyo/init.lua",
    "ports/neovim/lua/ukiyo/night.lua"
   ]
  },
  {
   "id": "vim",
   "name": "Vim",
   "group": "Editors",
   "about": "Editor",
   "words": "vi gvim macvim lightline airline",
   "how": "<pre><code>git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo\ncp -R ~/src/ukiyo/ports/vim/{colors,autoload} ~/.vim/</code></pre>\n<p>Then in <code>~/.vimrc</code>:</p>\n<pre><code>set termguicolors\ncolorscheme ukiyo-night</code></pre>\n<p>Without <code>termguicolors</code> it uses the nearest of the 256 colours. lightline and airline have a theme of the same name.</p>",
   "files": [
    "ports/vim/autoload/airline/themes/ukiyo_day.vim",
    "ports/vim/autoload/airline/themes/ukiyo_night.vim",
    "ports/vim/autoload/lightline/colorscheme/ukiyo_day.vim",
    "ports/vim/autoload/lightline/colorscheme/ukiyo_night.vim",
    "ports/vim/colors/ukiyo-day.vim",
    "ports/vim/colors/ukiyo-night.vim"
   ]
  },
  {
   "id": "helix",
   "name": "Helix",
   "group": "Editors",
   "about": "Editor",
   "words": "hx",
   "how": "<p>Copy the file to <code>~/.config/helix/themes/</code>, and in <code>~/.config/helix/config.toml</code>:</p>\n<pre><code>theme = \"ukiyo-night\"</code></pre>",
   "files": [
    "ports/helix/ukiyo-day.toml",
    "ports/helix/ukiyo-night.toml"
   ]
  },
  {
   "id": "ghostty",
   "name": "Ghostty",
   "group": "Terminals",
   "about": "Terminal",
   "words": "emulator",
   "how": "<p>Copy the files to <code>~/.config/ghostty/themes/</code>, and in the config:</p>\n<pre><code>theme = dark:ukiyo-night,light:ukiyo-day</code></pre>",
   "files": [
    "ports/ghostty/ukiyo-day",
    "ports/ghostty/ukiyo-night"
   ]
  },
  {
   "id": "kitty",
   "name": "kitty",
   "group": "Terminals",
   "about": "Terminal",
   "words": "emulator",
   "how": "<p>Copy the file to <code>~/.config/kitty/</code>, and in <code>kitty.conf</code>:</p>\n<pre><code>include ukiyo-night.conf</code></pre>\n<p>To follow the system instead, copy <code>ukiyo-night.conf</code> as <code>dark-theme.auto.conf</code> and <code>ukiyo-day.conf</code> as <code>light-theme.auto.conf</code>.</p>",
   "files": [
    "ports/kitty/ukiyo-day.conf",
    "ports/kitty/ukiyo-night.conf"
   ]
  },
  {
   "id": "alacritty",
   "name": "Alacritty",
   "group": "Terminals",
   "about": "Terminal",
   "words": "emulator",
   "how": "<p>Copy the file to <code>~/.config/alacritty/</code>, and in <code>alacritty.toml</code>:</p>\n<pre><code>[general]\nimport = [\"~/.config/alacritty/ukiyo-night.toml\"]</code></pre>",
   "files": [
    "ports/alacritty/ukiyo-day.toml",
    "ports/alacritty/ukiyo-night.toml"
   ]
  },
  {
   "id": "foot",
   "name": "foot",
   "group": "Terminals",
   "about": "Terminal for Wayland",
   "words": "emulator",
   "how": "<p>Copy the file to <code>~/.config/foot/</code>, and at the top of <code>foot.ini</code>:</p>\n<pre><code>include=~/.config/foot/ukiyo-night.ini</code></pre>\n<p>Both files can be included; <code>initial-color-theme</code> picks the first one. For an older foot, rename the section to <code>[colors]</code>.</p>",
   "files": [
    "ports/foot/ukiyo-day.ini",
    "ports/foot/ukiyo-night.ini"
   ]
  },
  {
   "id": "tmux",
   "name": "tmux",
   "group": "Terminals",
   "about": "Terminal multiplexer",
   "words": "panes sessions status bar",
   "how": "<p>Copy the file to <code>~/.config/tmux/</code>, and in <code>tmux.conf</code>:</p>\n<pre><code>source-file ~/.config/tmux/ukiyo-night.conf</code></pre>\n<p>For true colour, also add <code>set -as terminal-features \",*:RGB\"</code>.</p>",
   "files": [
    "ports/tmux/ukiyo-day.conf",
    "ports/tmux/ukiyo-night.conf"
   ]
  },
  {
   "id": "zellij",
   "name": "Zellij",
   "group": "Terminals",
   "about": "Terminal multiplexer",
   "words": "panes sessions",
   "how": "<p>Copy the file to <code>~/.config/zellij/themes/</code>, and in <code>~/.config/zellij/config.kdl</code>:</p>\n<pre><code>theme \"ukiyo-night\"</code></pre>",
   "files": [
    "ports/zellij/ukiyo-day.kdl",
    "ports/zellij/ukiyo-night.kdl"
   ]
  },
  {
   "id": "fish",
   "name": "fish",
   "group": "Shell",
   "about": "Shell",
   "words": "prompt syntax highlighting",
   "how": "<p>Copy the file to <code>~/.config/fish/themes/</code>, and run once:</p>\n<pre><code>fish_config theme save ukiyo-night</code></pre>",
   "files": [
    "ports/fish/ukiyo-day.theme",
    "ports/fish/ukiyo-night.theme"
   ]
  },
  {
   "id": "zsh",
   "name": "zsh",
   "group": "Shell",
   "about": "Shell",
   "words": "syntax highlighting autosuggestions",
   "how": "<p>Colours for <a href=\"https://github.com/zsh-users/zsh-syntax-highlighting\">zsh-syntax-highlighting</a> and <a href=\"https://github.com/zsh-users/zsh-autosuggestions\">zsh-autosuggestions</a>. Copy the file to <code>~/.config/zsh/</code>, and in <code>~/.zshrc</code>, before the plugins:</p>\n<pre><code>source ~/.config/zsh/ukiyo-night.zsh</code></pre>",
   "files": [
    "ports/zsh/ukiyo-day.zsh",
    "ports/zsh/ukiyo-night.zsh"
   ]
  },
  {
   "id": "starship",
   "name": "Starship",
   "group": "Shell",
   "about": "Prompt",
   "words": "bash fish zsh shell",
   "how": "<p>Put the contents of the file at the end of <code>~/.config/starship.toml</code>, and this at the very top:</p>\n<pre><code>palette = \"ukiyo-night\"</code></pre>\n<p>Ukiyo's own colour names work too: <code>style = \"bold kincha\"</code>.</p>",
   "files": [
    "ports/starship/ukiyo-day.toml",
    "ports/starship/ukiyo-night.toml"
   ]
  },
  {
   "id": "atuin",
   "name": "Atuin",
   "group": "Shell",
   "about": "Shell history",
   "words": "ctrl-r",
   "how": "<p>Copy the file to <code>~/.config/atuin/themes/</code>, and in <code>~/.config/atuin/config.toml</code>:</p>\n<pre><code>[theme]\nname = \"ukiyo-night\"</code></pre>",
   "files": [
    "ports/atuin/ukiyo-day.toml",
    "ports/atuin/ukiyo-night.toml"
   ]
  },
  {
   "id": "fzf",
   "name": "fzf",
   "group": "Shell",
   "about": "Fuzzy finder",
   "words": "ctrl-r ctrl-t search",
   "how": "<p>Copy the file to <code>~/.config/fzf/</code>, and in the shell's start-up file:</p>\n<pre><code>export FZF_DEFAULT_OPTS_FILE=~/.config/fzf/ukiyo-night</code></pre>\n<p>If you have an options file already, add the lines to it.</p>",
   "files": [
    "ports/fzf/ukiyo-day",
    "ports/fzf/ukiyo-night"
   ]
  },
  {
   "id": "bat",
   "name": "bat",
   "group": "Files",
   "about": "File viewer, replaces cat",
   "words": "sublime text textmate tmtheme pager",
   "how": "<p>Copy the file to <code>~/.config/bat/themes/</code>, run <code>bat cache --build</code>, and in <code>~/.config/bat/config</code>:</p>\n<pre><code>--theme=\"ukiyo-night\"</code></pre>\n<p>Or let it follow the terminal: <code>--theme-dark=ukiyo-night</code> and <code>--theme-light=ukiyo-day</code>. Sublime Text reads the same files.</p>",
   "files": [
    "ports/bat/ukiyo-day.tmTheme",
    "ports/bat/ukiyo-night.tmTheme"
   ]
  },
  {
   "id": "eza",
   "name": "eza",
   "group": "Files",
   "about": "File lister, replaces ls",
   "words": "exa directory",
   "how": "<p>Copy the file to <code>~/.config/eza/theme.yml</code>. On macOS, also set <code>EZA_CONFIG_DIR</code> to <code>~/.config/eza</code>. <code>LS_COLORS</code> and <code>EZA_COLORS</code> come first if they are set.</p>",
   "files": [
    "ports/eza/ukiyo-day.yml",
    "ports/eza/ukiyo-night.yml"
   ]
  },
  {
   "id": "ls-colors",
   "name": "ls, fd, tree and lsd",
   "group": "Files",
   "about": "File listers and finders",
   "words": "LS_COLORS lsd fd tree dircolors directory",
   "how": "<p>They all read <code>LS_COLORS</code>. Copy the file to <code>~/.config/ls-colors/</code>, and in your shell's config:</p>\n<pre><code>export LS_COLORS=\"$(cat ~/.config/ls-colors/ukiyo-night)\"</code></pre>\n<p>For zsh's completion as well: <code>zstyle ':completion:*' list-colors ${(s.:.)LS_COLORS}</code>.</p>",
   "files": [
    "ports/ls-colors/ukiyo-day",
    "ports/ls-colors/ukiyo-night"
   ]
  },
  {
   "id": "yazi",
   "name": "Yazi",
   "group": "Files",
   "about": "File manager",
   "words": "files preview",
   "how": "<pre><code>git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo\nmkdir -p ~/.config/yazi/flavors\ncp -R ~/src/ukiyo/ports/yazi/*.yazi ~/.config/yazi/flavors/</code></pre>\n<p>Then in <code>~/.config/yazi/theme.toml</code>:</p>\n<pre><code>[flavor]\ndark = \"ukiyo-night\"\nlight = \"ukiyo-day\"</code></pre>",
   "files": [
    "ports/yazi/ukiyo-day.yazi/flavor.toml",
    "ports/yazi/ukiyo-day.yazi/tmtheme.xml",
    "ports/yazi/ukiyo-night.yazi/flavor.toml",
    "ports/yazi/ukiyo-night.yazi/tmtheme.xml"
   ]
  },
  {
   "id": "ripgrep",
   "name": "ripgrep",
   "group": "Files",
   "about": "Text search",
   "words": "rg grep",
   "how": "<p>Copy the file to <code>~/.config/ripgrep/</code>, and in the shell's start-up file:</p>\n<pre><code>export RIPGREP_CONFIG_PATH=~/.config/ripgrep/ukiyo-night</code></pre>\n<p>If you have a config file already, add the lines to it.</p>",
   "files": [
    "ports/ripgrep/ukiyo-day",
    "ports/ripgrep/ukiyo-night"
   ]
  },
  {
   "id": "television",
   "name": "television",
   "group": "Files",
   "about": "Fuzzy finder",
   "words": "tv search",
   "how": "<p>Copy the file to <code>~/.config/television/themes/</code>, and in <code>~/.config/television/config.toml</code>:</p>\n<pre><code>[ui]\ntheme = \"ukiyo-night\"</code></pre>",
   "files": [
    "ports/television/ukiyo-day.toml",
    "ports/television/ukiyo-night.toml"
   ]
  },
  {
   "id": "glow",
   "name": "glow",
   "group": "Files",
   "about": "Markdown viewer",
   "words": "glamour gh md",
   "how": "<p>Copy the file to <code>~/.config/glow/</code>, and name it when you start glow:</p>\n<pre><code>glow -s ~/.config/glow/ukiyo-night.json README.md</code></pre>\n<p>Or set <code>style</code> to that path in glow's config. For <code>gh</code>, set <code>GLAMOUR_STYLE</code> to it.</p>",
   "files": [
    "ports/glow/ukiyo-day.json",
    "ports/glow/ukiyo-night.json"
   ]
  },
  {
   "id": "jq",
   "name": "jq",
   "group": "Files",
   "about": "JSON processor",
   "words": "json",
   "how": "<p>jq reads its colours from the environment. Copy the file to <code>~/.config/jq/</code>, and in your shell's config:</p>\n<pre><code>export JQ_COLORS=\"$(cat ~/.config/jq/ukiyo-night)\"</code></pre>\n<p>The colour of field names needs jq 1.7.1 or later.</p>",
   "files": [
    "ports/jq/ukiyo-day",
    "ports/jq/ukiyo-night"
   ]
  },
  {
   "id": "tealdeer",
   "name": "tealdeer",
   "group": "Files",
   "about": "Short manual pages, a tldr client",
   "words": "tldr man help",
   "how": "<p>Put the contents of the file in tealdeer's <code>config.toml</code>. <code>tldr --show-paths</code> says where that is.</p>",
   "files": [
    "ports/tealdeer/ukiyo-day.toml",
    "ports/tealdeer/ukiyo-night.toml"
   ]
  },
  {
   "id": "lazygit",
   "name": "lazygit",
   "group": "Git",
   "about": "Git interface",
   "words": "tui",
   "how": "<p>Put the contents of the file in <code>~/.config/lazygit/config.yml</code>, or copy the file to <code>~/.config/lazygit/</code> and name both:</p>\n<pre><code>export LG_CONFIG_FILE=\"$HOME/.config/lazygit/config.yml,$HOME/.config/lazygit/ukiyo-night.yml\"</code></pre>",
   "files": [
    "ports/lazygit/ukiyo-day.yml",
    "ports/lazygit/ukiyo-night.yml"
   ]
  },
  {
   "id": "delta",
   "name": "delta",
   "group": "Git",
   "about": "Diff viewer",
   "words": "git diff pager",
   "how": "<p>Install the <a href=\"#bat\">bat</a> theme first: delta takes the colours of code from there. Then copy the file to <code>~/.config/delta/</code>, and in <code>~/.gitconfig</code>:</p>\n<pre><code>[include]\n\tpath = ~/.config/delta/ukiyo-night.gitconfig\n[delta]\n\tfeatures = ukiyo-night</code></pre>",
   "files": [
    "ports/delta/ukiyo-day.gitconfig",
    "ports/delta/ukiyo-night.gitconfig"
   ]
  },
  {
   "id": "gitui",
   "name": "gitui",
   "group": "Git",
   "about": "Git interface",
   "words": "tui",
   "how": "<p>Copy the file to <code>~/.config/gitui/theme.ron</code>.</p>",
   "files": [
    "ports/gitui/ukiyo-day.ron",
    "ports/gitui/ukiyo-night.ron"
   ]
  },
  {
   "id": "btop",
   "name": "btop",
   "group": "System",
   "about": "System monitor",
   "words": "top htop cpu memory processes",
   "how": "<p>Copy the file to <code>~/.config/btop/themes/</code>, and in <code>~/.config/btop/btop.conf</code>:</p>\n<pre><code>color_theme = \"ukiyo-night\"</code></pre>",
   "files": [
    "ports/btop/ukiyo-day.theme",
    "ports/btop/ukiyo-night.theme"
   ]
  },
  {
   "id": "bottom",
   "name": "bottom",
   "group": "System",
   "about": "System monitor",
   "words": "btm top htop cpu memory",
   "how": "<p>Put the contents of the file at the end of <code>~/.config/bottom/bottom.toml</code>.</p>",
   "files": [
    "ports/bottom/ukiyo-day.toml",
    "ports/bottom/ukiyo-night.toml"
   ]
  },
  {
   "id": "k9s",
   "name": "K9s",
   "group": "System",
   "about": "Kubernetes interface",
   "words": "kubectl cluster",
   "how": "<p>Copy the file to <code>~/.config/k9s/skins/</code>, and in <code>~/.config/k9s/config.yaml</code>:</p>\n<pre><code>k9s:\n  ui:\n    skin: ukiyo-night</code></pre>",
   "files": [
    "ports/k9s/ukiyo-day.yaml",
    "ports/k9s/ukiyo-night.yaml"
   ]
  },
  {
   "id": "hyprland",
   "name": "Hyprland",
   "group": "Desktop",
   "about": "Window manager for Wayland",
   "words": "compositor tiling wm hypr",
   "how": "<p>Copy the file to <code>~/.config/hypr/</code>. In a <code>hyprland.lua</code>, after your own <code>hl.config</code>:</p>\n<pre><code>require(\"ukiyo-night\")</code></pre>\n<p>In a <code>hyprland.conf</code>, for older versions:</p>\n<pre><code>source = ~/.config/hypr/ukiyo-night.conf</code></pre>\n<p>It sets the colours of borders, groups, shadow and background. The <code>.conf</code> also has every colour as a variable, such as <code>$shu</code>.</p>",
   "files": [
    "ports/hyprland/ukiyo-day.conf",
    "ports/hyprland/ukiyo-day.lua",
    "ports/hyprland/ukiyo-night.conf",
    "ports/hyprland/ukiyo-night.lua"
   ]
  },
  {
   "id": "niri",
   "name": "niri",
   "group": "Desktop",
   "about": "Window manager for Wayland",
   "words": "compositor scrolling tiling wm",
   "how": "<p>Copy the file to <code>~/.config/niri/</code>, and at the end of <code>config.kdl</code>:</p>\n<pre><code>include \"ukiyo-night.kdl\"</code></pre>\n<p>It sets colours only.</p>",
   "files": [
    "ports/niri/ukiyo-day.kdl",
    "ports/niri/ukiyo-night.kdl"
   ]
  },
  {
   "id": "xmonad",
   "name": "xmonad",
   "group": "Desktop",
   "about": "Window manager for X11",
   "words": "haskell tiling wm",
   "how": "<p>Copy <code>UkiyoNight.hs</code> to <code>~/.config/xmonad/lib/</code>, and in <code>xmonad.hs</code>:</p>\n<pre><code>import qualified UkiyoNight as Ukiyo\n\nmain = xmonad def\n  { normalBorderColor = Ukiyo.normalBorder\n  , focusedBorderColor = Ukiyo.focusedBorder }</code></pre>\n<p>The module has every colour as a <code>String</code>, and roles such as <code>tab</code> and <code>urgent</code>.</p>",
   "files": [
    "ports/xmonad/UkiyoDay.hs",
    "ports/xmonad/UkiyoNight.hs"
   ]
  },
  {
   "id": "gtk",
   "name": "GTK",
   "group": "Desktop",
   "about": "GTK applications",
   "words": "gnome libadwaita adwaita gtk3 gtk4",
   "how": "<p>GTK 4 with libadwaita:</p>\n<pre><code>git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo\nmkdir -p ~/.config/gtk-4.0\ncp ~/src/ukiyo/ports/gtk/gtk-4.0/ukiyo.css ~/.config/gtk-4.0/gtk.css</code></pre>\n<p>This replaces your own <code>gtk.css</code>, if you have one. It follows the system's light or dark style; <code>ukiyo-night.css</code> and <code>ukiyo-day.css</code> are fixed.</p>\n<p>GTK 3: install <a href=\"https://github.com/lassekongo83/adw-gtk3\">adw-gtk3</a>, choose it as the theme, and copy one file from <code>gtk-3.0</code> to <code>~/.config/gtk-3.0/gtk.css</code>.</p>",
   "files": [
    "ports/gtk/gtk-3.0/ukiyo-day.css",
    "ports/gtk/gtk-3.0/ukiyo-night.css",
    "ports/gtk/gtk-4.0/ukiyo-day.css",
    "ports/gtk/gtk-4.0/ukiyo-night.css",
    "ports/gtk/gtk-4.0/ukiyo.css"
   ]
  }
 ],
 "colours": [
  {
   "id": "hada",
   "slot": "rosewater",
   "hue": true,
   "used": [],
   "night": {
    "hex": "#ecd3c2",
    "rgb": {
     "r": 236,
     "g": 211,
     "b": 194
    },
    "hsl": {
     "h": 24,
     "s": 53,
     "l": 84
    },
    "contrast": 13.1,
    "japanese": "hada",
    "kanji": "肌",
    "about": "skin; the cursor",
    "roles": []
   },
   "day": {
    "hex": "#b1705c",
    "rgb": {
     "r": 177,
     "g": 112,
     "b": 92
    },
    "hsl": {
     "h": 14,
     "s": 35,
     "l": 53
    },
    "contrast": 3.64,
    "japanese": "hada",
    "kanji": "肌",
    "about": "skin; the cursor",
    "roles": []
   }
  },
  {
   "id": "sango",
   "slot": "flamingo",
   "hue": true,
   "used": [],
   "night": {
    "hex": "#e4b9ab",
    "rgb": {
     "r": 228,
     "g": 185,
     "b": 171
    },
    "hsl": {
     "h": 15,
     "s": 51,
     "l": 78
    },
    "contrast": 10.56,
    "japanese": "sango",
    "kanji": "珊瑚",
    "about": "coral",
    "roles": []
   },
   "day": {
    "hex": "#ad6457",
    "rgb": {
     "r": 173,
     "g": 100,
     "b": 87
    },
    "hsl": {
     "h": 9,
     "s": 34,
     "l": 51
    },
    "contrast": 4.11,
    "japanese": "sango",
    "kanji": "珊瑚",
    "about": "coral",
    "roles": []
   }
  },
  {
   "id": "sakura",
   "slot": "pink",
   "hue": true,
   "used": [
    "keyword"
   ],
   "night": {
    "hex": "#ffa2c3",
    "rgb": {
     "r": 255,
     "g": 162,
     "b": 195
    },
    "hsl": {
     "h": 339,
     "s": 100,
     "l": 82
    },
    "contrast": 10.01,
    "japanese": "sakura",
    "kanji": "桜",
    "about": "cherry blossom",
    "roles": []
   },
   "day": {
    "hex": "#95366b",
    "rgb": {
     "r": 149,
     "g": 54,
     "b": 107
    },
    "hsl": {
     "h": 327,
     "s": 47,
     "l": 40
    },
    "contrast": 6.45,
    "japanese": "sakura",
    "kanji": "桜",
    "about": "cherry blossom",
    "roles": []
   }
  },
  {
   "id": "fuji",
   "slot": "mauve",
   "hue": true,
   "used": [
    "builtin"
   ],
   "night": {
    "hex": "#c5b8ff",
    "rgb": {
     "r": 197,
     "g": 184,
     "b": 255
    },
    "hsl": {
     "h": 251,
     "s": 100,
     "l": 86
    },
    "contrast": 10.43,
    "japanese": "fuji",
    "kanji": "藤",
    "about": "wisteria",
    "roles": []
   },
   "day": {
    "hex": "#6456b1",
    "rgb": {
     "r": 100,
     "g": 86,
     "b": 177
    },
    "hsl": {
     "h": 249,
     "s": 37,
     "l": 52
    },
    "contrast": 5.55,
    "japanese": "fuji",
    "kanji": "藤",
    "about": "wisteria",
    "roles": []
   }
  },
  {
   "id": "shu",
   "slot": "red",
   "hue": true,
   "used": [],
   "night": {
    "hex": "#f08069",
    "rgb": {
     "r": 240,
     "g": 128,
     "b": 105
    },
    "hsl": {
     "h": 10,
     "s": 82,
     "l": 68
    },
    "contrast": 7.14,
    "japanese": "shu",
    "kanji": "朱",
    "about": "vermilion",
    "roles": [
     "error"
    ]
   },
   "day": {
    "hex": "#b3321f",
    "rgb": {
     "r": 179,
     "g": 50,
     "b": 31
    },
    "hsl": {
     "h": 8,
     "s": 70,
     "l": 41
    },
    "contrast": 5.74,
    "japanese": "shu",
    "kanji": "朱",
    "about": "vermilion",
    "roles": [
     "accent",
     "focus",
     "error"
    ]
   }
  },
  {
   "id": "akane",
   "slot": "maroon",
   "hue": true,
   "used": [],
   "night": {
    "hex": "#e3a08f",
    "rgb": {
     "r": 227,
     "g": 160,
     "b": 143
    },
    "hsl": {
     "h": 12,
     "s": 60,
     "l": 73
    },
    "contrast": 8.66,
    "japanese": "akane",
    "kanji": "茜",
    "about": "madder root",
    "roles": []
   },
   "day": {
    "hex": "#8d414c",
    "rgb": {
     "r": 141,
     "g": 65,
     "b": 76
    },
    "hsl": {
     "h": 351,
     "s": 37,
     "l": 40
    },
    "contrast": 6.5,
    "japanese": "akane",
    "kanji": "茜",
    "about": "madder root",
    "roles": []
   }
  },
  {
   "id": "kaki",
   "slot": "peach",
   "hue": true,
   "used": [
    "constant"
   ],
   "night": {
    "hex": "#eea25e",
    "rgb": {
     "r": 238,
     "g": 162,
     "b": 94
    },
    "hsl": {
     "h": 28,
     "s": 81,
     "l": 65
    },
    "contrast": 8.9,
    "japanese": "kaki",
    "kanji": "柿",
    "about": "persimmon",
    "roles": [
     "urgent"
    ]
   },
   "day": {
    "hex": "#a54e2f",
    "rgb": {
     "r": 165,
     "g": 78,
     "b": 47
    },
    "hsl": {
     "h": 16,
     "s": 56,
     "l": 42
    },
    "contrast": 5.22,
    "japanese": "kaki",
    "kanji": "柿",
    "about": "persimmon",
    "roles": [
     "urgent"
    ]
   }
  },
  {
   "id": "kincha",
   "slot": "yellow",
   "hue": true,
   "used": [
    "type"
   ],
   "night": {
    "hex": "#ecd386",
    "rgb": {
     "r": 236,
     "g": 211,
     "b": 134
    },
    "hsl": {
     "h": 45,
     "s": 73,
     "l": 73
    },
    "contrast": 12.71,
    "japanese": "kincha",
    "kanji": "金茶",
    "about": "old gold",
    "roles": [
     "accent",
     "focus",
     "tab",
     "warning"
    ]
   },
   "day": {
    "hex": "#6c5400",
    "rgb": {
     "r": 108,
     "g": 84,
     "b": 0
    },
    "hsl": {
     "h": 47,
     "s": 100,
     "l": 21
    },
    "contrast": 6.7,
    "japanese": "kincha",
    "kanji": "金茶",
    "about": "old gold",
    "roles": [
     "tab",
     "warning"
    ]
   }
  },
  {
   "id": "matcha",
   "slot": "green",
   "hue": true,
   "used": [
    "string"
   ],
   "night": {
    "hex": "#97cd8c",
    "rgb": {
     "r": 151,
     "g": 205,
     "b": 140
    },
    "hsl": {
     "h": 110,
     "s": 39,
     "l": 68
    },
    "contrast": 10.21,
    "japanese": "matcha",
    "kanji": "抹茶",
    "about": "powdered green tea",
    "roles": [
     "success"
    ]
   },
   "day": {
    "hex": "#2e7343",
    "rgb": {
     "r": 46,
     "g": 115,
     "b": 67
    },
    "hsl": {
     "h": 138,
     "s": 43,
     "l": 32
    },
    "contrast": 5.33,
    "japanese": "matcha",
    "kanji": "抹茶",
    "about": "powdered green tea",
    "roles": [
     "success"
    ]
   }
  },
  {
   "id": "seiji",
   "slot": "teal",
   "hue": true,
   "used": [
    "escape"
   ],
   "night": {
    "hex": "#8dd2c0",
    "rgb": {
     "r": 141,
     "g": 210,
     "b": 192
    },
    "hsl": {
     "h": 164,
     "s": 43,
     "l": 69
    },
    "contrast": 10.82,
    "japanese": "seiji",
    "kanji": "青磁",
    "about": "celadon",
    "roles": []
   },
   "day": {
    "hex": "#195b54",
    "rgb": {
     "r": 25,
     "g": 91,
     "b": 84
    },
    "hsl": {
     "h": 174,
     "s": 57,
     "l": 23
    },
    "contrast": 7.3,
    "japanese": "seiji",
    "kanji": "青磁",
    "about": "celadon",
    "roles": []
   }
  },
  {
   "id": "mizu",
   "slot": "sky",
   "hue": true,
   "used": [
    "property"
   ],
   "night": {
    "hex": "#97e2f8",
    "rgb": {
     "r": 151,
     "g": 226,
     "b": 248
    },
    "hsl": {
     "h": 194,
     "s": 87,
     "l": 78
    },
    "contrast": 13.0,
    "japanese": "mizu",
    "kanji": "水",
    "about": "water",
    "roles": []
   },
   "day": {
    "hex": "#0c6b8c",
    "rgb": {
     "r": 12,
     "g": 107,
     "b": 140
    },
    "hsl": {
     "h": 195,
     "s": 84,
     "l": 30
    },
    "contrast": 5.57,
    "japanese": "mizu",
    "kanji": "水",
    "about": "water",
    "roles": []
   }
  },
  {
   "id": "hanada",
   "slot": "sapphire",
   "hue": true,
   "used": [],
   "night": {
    "hex": "#85c5e5",
    "rgb": {
     "r": 133,
     "g": 197,
     "b": 229
    },
    "hsl": {
     "h": 200,
     "s": 65,
     "l": 71
    },
    "contrast": 9.93,
    "japanese": "hanada",
    "kanji": "縹",
    "about": "indigo blue",
    "roles": []
   },
   "day": {
    "hex": "#275577",
    "rgb": {
     "r": 39,
     "g": 85,
     "b": 119
    },
    "hsl": {
     "h": 206,
     "s": 51,
     "l": 31
    },
    "contrast": 7.34,
    "japanese": "hanada",
    "kanji": "縹",
    "about": "indigo blue",
    "roles": []
   }
  },
  {
   "id": "gunjo",
   "slot": "blue",
   "hue": true,
   "used": [
    "function"
   ],
   "night": {
    "hex": "#70afe9",
    "rgb": {
     "r": 112,
     "g": 175,
     "b": 233
    },
    "hsl": {
     "h": 209,
     "s": 73,
     "l": 68
    },
    "contrast": 8.04,
    "japanese": "gunjō",
    "kanji": "群青",
    "about": "ultramarine",
    "roles": []
   },
   "day": {
    "hex": "#28418b",
    "rgb": {
     "r": 40,
     "g": 65,
     "b": 139
    },
    "hsl": {
     "h": 225,
     "s": 55,
     "l": 35
    },
    "contrast": 8.77,
    "japanese": "gunjō",
    "kanji": "群青",
    "about": "ultramarine",
    "roles": []
   }
  },
  {
   "id": "kikyo",
   "slot": "lavender",
   "hue": true,
   "used": [
    "module"
   ],
   "night": {
    "hex": "#c3caee",
    "rgb": {
     "r": 195,
     "g": 202,
     "b": 238
    },
    "hsl": {
     "h": 230,
     "s": 56,
     "l": 85
    },
    "contrast": 11.62,
    "japanese": "kikyō",
    "kanji": "桔梗",
    "about": "bellflower",
    "roles": []
   },
   "day": {
    "hex": "#534f86",
    "rgb": {
     "r": 83,
     "g": 79,
     "b": 134
    },
    "hsl": {
     "h": 244,
     "s": 26,
     "l": 42
    },
    "contrast": 6.88,
    "japanese": "kikyō",
    "kanji": "桔梗",
    "about": "bellflower",
    "roles": []
   }
  },
  {
   "id": "ink1",
   "slot": "text",
   "hue": false,
   "used": [
    "text"
   ],
   "night": {
    "hex": "#ebe3d2",
    "rgb": {
     "r": 235,
     "g": 227,
     "b": 210
    },
    "hsl": {
     "h": 41,
     "s": 38,
     "l": 87
    },
    "contrast": 14.7,
    "japanese": "washi",
    "kanji": "和紙",
    "about": "handmade paper; text",
    "roles": [
     "text"
    ]
   },
   "day": {
    "hex": "#2b2830",
    "rgb": {
     "r": 43,
     "g": 40,
     "b": 48
    },
    "hsl": {
     "h": 262,
     "s": 9,
     "l": 17
    },
    "contrast": 13.44,
    "japanese": "sumi",
    "kanji": "墨",
    "about": "ink; text",
    "roles": [
     "text",
     "shadow"
    ]
   }
  },
  {
   "id": "ink2",
   "slot": "subtext1",
   "hue": false,
   "used": [
    "parameter"
   ],
   "night": {
    "hex": "#d5cdbc",
    "rgb": {
     "r": 213,
     "g": 205,
     "b": 188
    },
    "hsl": {
     "h": 41,
     "s": 23,
     "l": 79
    },
    "contrast": 11.87,
    "japanese": "",
    "kanji": "",
    "about": "text, one step back",
    "roles": []
   },
   "day": {
    "hex": "#423e48",
    "rgb": {
     "r": 66,
     "g": 62,
     "b": 72
    },
    "hsl": {
     "h": 264,
     "s": 7,
     "l": 26
    },
    "contrast": 9.67,
    "japanese": "",
    "kanji": "",
    "about": "text, one step back",
    "roles": [
     "soft"
    ]
   }
  },
  {
   "id": "ink3",
   "slot": "subtext0",
   "hue": false,
   "used": [
    "operator",
    "punctuation"
   ],
   "night": {
    "hex": "#b9b1a2",
    "rgb": {
     "r": 185,
     "g": 177,
     "b": 162
    },
    "hsl": {
     "h": 39,
     "s": 14,
     "l": 68
    },
    "contrast": 8.82,
    "japanese": "",
    "kanji": "",
    "about": "text, two steps back",
    "roles": [
     "soft"
    ]
   },
   "day": {
    "hex": "#58535e",
    "rgb": {
     "r": 88,
     "g": 83,
     "b": 94
    },
    "hsl": {
     "h": 267,
     "s": 6,
     "l": 35
    },
    "contrast": 6.92,
    "japanese": "",
    "kanji": "",
    "about": "text, two steps back",
    "roles": []
   }
  },
  {
   "id": "mist1",
   "slot": "overlay2",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#96a7b4",
    "rgb": {
     "r": 150,
     "g": 167,
     "b": 180
    },
    "hsl": {
     "h": 206,
     "s": 17,
     "l": 65
    },
    "contrast": 7.58,
    "japanese": "",
    "kanji": "",
    "about": "grey, the strongest",
    "roles": []
   },
   "day": {
    "hex": "#726c76",
    "rgb": {
     "r": 114,
     "g": 108,
     "b": 118
    },
    "hsl": {
     "h": 276,
     "s": 4,
     "l": 44
    },
    "contrast": 4.72,
    "japanese": "",
    "kanji": "",
    "about": "grey, the strongest",
    "roles": [
     "comment"
    ]
   }
  },
  {
   "id": "mist2",
   "slot": "overlay1",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#738b9d",
    "rgb": {
     "r": 115,
     "g": 139,
     "b": 157
    },
    "hsl": {
     "h": 206,
     "s": 18,
     "l": 53
    },
    "contrast": 5.28,
    "japanese": "",
    "kanji": "",
    "about": "grey",
    "roles": [
     "comment"
    ]
   },
   "day": {
    "hex": "#8a848d",
    "rgb": {
     "r": 138,
     "g": 132,
     "b": 141
    },
    "hsl": {
     "h": 280,
     "s": 4,
     "l": 54
    },
    "contrast": 3.37,
    "japanese": "",
    "kanji": "",
    "about": "grey",
    "roles": [
     "faint"
    ]
   }
  },
  {
   "id": "mist3",
   "slot": "overlay0",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#556e80",
    "rgb": {
     "r": 85,
     "g": 110,
     "b": 128
    },
    "hsl": {
     "h": 205,
     "s": 20,
     "l": 42
    },
    "contrast": 3.51,
    "japanese": "",
    "kanji": "",
    "about": "grey, the faintest",
    "roles": [
     "faint"
    ]
   },
   "day": {
    "hex": "#a19ba1",
    "rgb": {
     "r": 161,
     "g": 155,
     "b": 161
    },
    "hsl": {
     "h": 300,
     "s": 3,
     "l": 62
    },
    "contrast": 2.52,
    "japanese": "",
    "kanji": "",
    "about": "grey, the faintest",
    "roles": []
   }
  },
  {
   "id": "layer1",
   "slot": "surface2",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#3e5b70",
    "rgb": {
     "r": 62,
     "g": 91,
     "b": 112
    },
    "hsl": {
     "h": 205,
     "s": 29,
     "l": 34
    },
    "contrast": 2.62,
    "japanese": "",
    "kanji": "",
    "about": "a raised part, highest",
    "roles": []
   },
   "day": {
    "hex": "#bbb3a8",
    "rgb": {
     "r": 187,
     "g": 179,
     "b": 168
    },
    "hsl": {
     "h": 35,
     "s": 12,
     "l": 70
    },
    "contrast": 1.92,
    "japanese": "",
    "kanji": "",
    "about": "a raised part, highest",
    "roles": []
   }
  },
  {
   "id": "layer2",
   "slot": "surface1",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#2a475b",
    "rgb": {
     "r": 42,
     "g": 71,
     "b": 91
    },
    "hsl": {
     "h": 204,
     "s": 37,
     "l": 26
    },
    "contrast": 1.92,
    "japanese": "",
    "kanji": "",
    "about": "borders and lines",
    "roles": [
     "line",
     "tab_rest"
    ]
   },
   "day": {
    "hex": "#cdc5b7",
    "rgb": {
     "r": 205,
     "g": 197,
     "b": 183
    },
    "hsl": {
     "h": 38,
     "s": 18,
     "l": 76
    },
    "contrast": 1.58,
    "japanese": "",
    "kanji": "",
    "about": "borders and lines",
    "roles": [
     "line",
     "tab_rest"
    ]
   }
  },
  {
   "id": "layer3",
   "slot": "surface0",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#1b3547",
    "rgb": {
     "r": 27,
     "g": 53,
     "b": 71
    },
    "hsl": {
     "h": 205,
     "s": 45,
     "l": 19
    },
    "contrast": 1.47,
    "japanese": "",
    "kanji": "",
    "about": "the row under the pointer",
    "roles": [
     "hover",
     "unfocus"
    ]
   },
   "day": {
    "hex": "#ddd5c6",
    "rgb": {
     "r": 221,
     "g": 213,
     "b": 198
    },
    "hsl": {
     "h": 39,
     "s": 25,
     "l": 82
    },
    "contrast": 1.35,
    "japanese": "",
    "kanji": "",
    "about": "the row under the pointer",
    "roles": [
     "hover",
     "unfocus"
    ]
   }
  },
  {
   "id": "ground1",
   "slot": "base",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#122634",
    "rgb": {
     "r": 18,
     "g": 38,
     "b": 52
    },
    "hsl": {
     "h": 205,
     "s": 49,
     "l": 14
    },
    "contrast": 1.2,
    "japanese": "",
    "kanji": "",
    "about": "panels on the background",
    "roles": [
     "surface"
    ]
   },
   "day": {
    "hex": "#f3ecdf",
    "rgb": {
     "r": 243,
     "g": 236,
     "b": 223
    },
    "hsl": {
     "h": 39,
     "s": 45,
     "l": 91
    },
    "contrast": 1.08,
    "japanese": "washi",
    "kanji": "和紙",
    "about": "handmade paper; the background of windows",
    "roles": [
     "ground",
     "on_accent"
    ]
   }
  },
  {
   "id": "ground2",
   "slot": "mantle",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#0b1c27",
    "rgb": {
     "r": 11,
     "g": 28,
     "b": 39
    },
    "hsl": {
     "h": 204,
     "s": 56,
     "l": 10
    },
    "contrast": 1.08,
    "japanese": "",
    "kanji": "",
    "about": "between ground1 and ground3",
    "roles": [
     "raised"
    ]
   },
   "day": {
    "hex": "#ebe3d4",
    "rgb": {
     "r": 235,
     "g": 227,
     "b": 212
    },
    "hsl": {
     "h": 39,
     "s": 37,
     "l": 88
    },
    "contrast": 1.18,
    "japanese": "",
    "kanji": "",
    "about": "between ground1 and ground3",
    "roles": [
     "raised"
    ]
   }
  },
  {
   "id": "ground3",
   "slot": "crust",
   "hue": false,
   "used": [],
   "night": {
    "hex": "#07131c",
    "rgb": {
     "r": 7,
     "g": 19,
     "b": 28
    },
    "hsl": {
     "h": 206,
     "s": 60,
     "l": 7
    },
    "contrast": 1.0,
    "japanese": "sumi",
    "kanji": "墨",
    "about": "dark blue ink; the background",
    "roles": [
     "ground",
     "terminal",
     "on_accent"
    ]
   },
   "day": {
    "hex": "#e2d9c8",
    "rgb": {
     "r": 226,
     "g": 217,
     "b": 200
    },
    "hsl": {
     "h": 39,
     "s": 31,
     "l": 84
    },
    "contrast": 1.29,
    "japanese": "",
    "kanji": "",
    "about": "the darkest paper",
    "roles": []
   }
  }
 ],
 "extra": [
  {
   "id": "terminal",
   "role": true,
   "slot": "",
   "hue": false,
   "used": [],
   "day": {
    "hex": "#faf6ee",
    "rgb": {
     "r": 250,
     "g": 246,
     "b": 238
    },
    "hsl": {
     "h": 40,
     "s": 55,
     "l": 96
    },
    "contrast": 1,
    "japanese": "",
    "kanji": "",
    "about": "the background of code and terminals",
    "roles": [
     "terminal"
    ]
   }
  }
 ],
 "code": {
  "text": "ink1",
  "parameter": "ink2",
  "operator": "ink3",
  "punctuation": "ink3",
  "comment": "comment",
  "keyword": "sakura",
  "function": "gunjo",
  "type": "kincha",
  "string": "matcha",
  "constant": "kaki",
  "property": "mizu",
  "builtin": "fuji",
  "escape": "seiji",
  "module": "kikyo"
 },
 "samples": {
  "TypeScript": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">import</span> <span class=\"punctuation\">{</span> <span class=\"function\">readFile</span> <span class=\"punctuation\">}</span> <span class=\"keyword\">from</span> <span class=\"string\">\"node:fs/promises\"</span>\n\n<span class=\"keyword\">const</span> <span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">interface</span> <span class=\"type defined\">Print</span> <span class=\"punctuation\">{</span>\n  <span class=\"property\">title</span><span class=\"punctuation\">:</span> <span class=\"type\">string</span>\n  <span class=\"property\">year</span><span class=\"punctuation\">:</span> <span class=\"type\">number</span>\n  <span class=\"property\">inks</span><span class=\"operator\">?</span><span class=\"punctuation\">:</span> <span class=\"type\">string</span><span class=\"punctuation\">[]</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">export async function</span> <span class=\"function defined\">prints</span><span class=\"punctuation\">(</span><span class=\"parameter\">path</span><span class=\"punctuation\">:</span> <span class=\"type\">string</span><span class=\"punctuation\">):</span> <span class=\"type\">Promise</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"punctuation\">[]</span><span class=\"operator\">&gt;</span> <span class=\"punctuation\">{</span>\n  <span class=\"keyword\">const</span> all<span class=\"punctuation\">:</span> <span class=\"type\">Print</span><span class=\"punctuation\">[]</span> <span class=\"operator\">=</span> <span class=\"module\">JSON</span><span class=\"punctuation\">.</span><span class=\"function\">parse</span><span class=\"punctuation\">(</span><span class=\"keyword\">await</span> <span class=\"function\">readFile</span><span class=\"punctuation\">(</span>path<span class=\"punctuation\">,</span> <span class=\"string\">\"utf8\"</span><span class=\"punctuation\">))</span>\n  <span class=\"keyword\">return</span> all\n    <span class=\"punctuation\">.</span><span class=\"function\">filter</span><span class=\"punctuation\">((</span><span class=\"parameter\">p</span><span class=\"punctuation\">)</span> <span class=\"operator\">=&gt;</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> p<span class=\"punctuation\">.</span><span class=\"property\">inks</span><span class=\"operator\">?</span><span class=\"punctuation\">.</span><span class=\"function\">includes</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">))</span>\n    <span class=\"punctuation\">.</span><span class=\"function\">slice</span><span class=\"punctuation\">(</span><span class=\"constant\">0</span><span class=\"punctuation\">,</span> <span class=\"constant\">MOST</span><span class=\"punctuation\">)</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">for</span> <span class=\"punctuation\">(</span><span class=\"keyword\">const</span> p <span class=\"keyword\">of</span> <span class=\"keyword\">await</span> <span class=\"function\">prints</span><span class=\"punctuation\">(</span><span class=\"string\">\"views.json\"</span><span class=\"punctuation\">))</span> <span class=\"punctuation\">{</span>\n  <span class=\"module\">console</span><span class=\"punctuation\">.</span><span class=\"function\">log</span><span class=\"punctuation\">(</span><span class=\"string\">`${</span>p<span class=\"punctuation\">.</span><span class=\"property\">title</span><span class=\"string\">}</span><span class=\"escape\">\\t</span><span class=\"string\">${</span>p<span class=\"punctuation\">.</span><span class=\"property\">year</span><span class=\"string\">}`</span><span class=\"punctuation\">)</span>\n<span class=\"punctuation\">}</span>",
  "JavaScript": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">const</span> <span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">class</span> <span class=\"type defined\">Shop</span> <span class=\"punctuation\">{</span>\n  <span class=\"property\">#prints</span> <span class=\"operator\">=</span> <span class=\"punctuation\">[]</span>\n\n  <span class=\"keyword\">async</span> <span class=\"function defined\">load</span><span class=\"punctuation\">(</span><span class=\"parameter\">path</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">const</span> answer <span class=\"operator\">=</span> <span class=\"keyword\">await</span> <span class=\"function\">fetch</span><span class=\"punctuation\">(</span>path<span class=\"punctuation\">)</span>\n    <span class=\"keyword\">if</span> <span class=\"punctuation\">(</span><span class=\"operator\">!</span>answer<span class=\"punctuation\">.</span><span class=\"property\">ok</span><span class=\"punctuation\">)</span> <span class=\"keyword\">throw new</span> <span class=\"type\">Error</span><span class=\"punctuation\">(</span><span class=\"string\">`${</span>path<span class=\"string\">}: ${</span>answer<span class=\"punctuation\">.</span><span class=\"property\">status</span><span class=\"string\">}`</span><span class=\"punctuation\">)</span>\n    <span class=\"builtin\">this</span><span class=\"punctuation\">.</span><span class=\"property\">#prints</span> <span class=\"operator\">=</span> <span class=\"keyword\">await</span> answer<span class=\"punctuation\">.</span><span class=\"function\">json</span><span class=\"punctuation\">()</span>\n    <span class=\"keyword\">return</span> <span class=\"builtin\">this</span>\n  <span class=\"punctuation\">}</span>\n\n  <span class=\"operator\">*</span><span class=\"function defined\">blue</span><span class=\"punctuation\">()</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">for</span> <span class=\"punctuation\">(</span><span class=\"keyword\">const</span> p <span class=\"keyword\">of</span> <span class=\"builtin\">this</span><span class=\"punctuation\">.</span><span class=\"property\">#prints</span><span class=\"punctuation\">)</span>\n      <span class=\"keyword\">if</span> <span class=\"punctuation\">(</span>p<span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> p<span class=\"punctuation\">.</span><span class=\"property\">inks</span><span class=\"operator\">?</span><span class=\"punctuation\">.</span><span class=\"function\">includes</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">))</span> <span class=\"keyword\">yield</span> p\n  <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">const</span> shop <span class=\"operator\">=</span> <span class=\"keyword\">await</span> <span class=\"keyword\">new</span> <span class=\"type\">Shop</span><span class=\"punctuation\">().</span><span class=\"function\">load</span><span class=\"punctuation\">(</span><span class=\"string\">\"views.json\"</span><span class=\"punctuation\">)</span>\n\n<span class=\"keyword\">for</span> <span class=\"punctuation\">(</span><span class=\"keyword\">const</span> <span class=\"punctuation\">{</span> title<span class=\"punctuation\">,</span> year <span class=\"punctuation\">}</span> <span class=\"keyword\">of</span> <span class=\"punctuation\">[...</span>shop<span class=\"punctuation\">.</span><span class=\"function\">blue</span><span class=\"punctuation\">()].</span><span class=\"function\">slice</span><span class=\"punctuation\">(</span><span class=\"constant\">0</span><span class=\"punctuation\">,</span> <span class=\"constant\">MOST</span><span class=\"punctuation\">))</span>\n  <span class=\"module\">document</span><span class=\"punctuation\">.</span><span class=\"property\">body</span><span class=\"punctuation\">.</span><span class=\"function\">append</span><span class=\"punctuation\">(</span><span class=\"string\">`${</span>title<span class=\"string\">}</span><span class=\"escape\">\\t</span><span class=\"string\">${</span>year<span class=\"string\">}</span><span class=\"escape\">\\n</span><span class=\"string\">`</span><span class=\"punctuation\">)</span>",
  "Python": "<span class=\"comment\"># A shop for woodblock prints.</span>\n<span class=\"keyword\">from</span> <span class=\"module\">dataclasses</span> <span class=\"keyword\">import</span> dataclass<span class=\"punctuation\">,</span> field\n<span class=\"keyword\">import</span> <span class=\"module\">json</span>\n\n<span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n\n<span class=\"builtin\">@dataclass</span><span class=\"punctuation\">(</span><span class=\"parameter\">frozen</span><span class=\"operator\">=</span><span class=\"constant\">True</span><span class=\"punctuation\">)</span>\n<span class=\"keyword\">class</span> <span class=\"type defined\">Print</span><span class=\"punctuation\">:</span>\n    <span class=\"property\">title</span><span class=\"punctuation\">:</span> <span class=\"type\">str</span>\n    <span class=\"property\">year</span><span class=\"punctuation\">:</span> <span class=\"type\">int</span> <span class=\"operator\">=</span> <span class=\"constant\">1831</span>\n    <span class=\"property\">inks</span><span class=\"punctuation\">:</span> <span class=\"type\">list</span><span class=\"punctuation\">[</span><span class=\"type\">str</span><span class=\"punctuation\">]</span> <span class=\"operator\">=</span> <span class=\"function\">field</span><span class=\"punctuation\">(</span><span class=\"parameter\">default_factory</span><span class=\"operator\">=</span><span class=\"type\">list</span><span class=\"punctuation\">)</span>\n\n    <span class=\"keyword\">def</span> <span class=\"function defined\">label</span><span class=\"punctuation\">(</span><span class=\"builtin\">self</span><span class=\"punctuation\">)</span> <span class=\"operator\">-&gt;</span> <span class=\"type\">str</span><span class=\"punctuation\">:</span>\n        <span class=\"keyword\">return</span> <span class=\"string\">f\"{</span><span class=\"builtin\">self</span><span class=\"punctuation\">.</span><span class=\"property\">title</span><span class=\"string\">}</span><span class=\"escape\">\\t</span><span class=\"string\">{</span><span class=\"builtin\">self</span><span class=\"punctuation\">.</span><span class=\"property\">year</span><span class=\"string\">}\"</span>\n\n\n<span class=\"keyword\">with</span> <span class=\"function\">open</span><span class=\"punctuation\">(</span><span class=\"string\">\"views.json\"</span><span class=\"punctuation\">)</span> <span class=\"keyword\">as</span> file<span class=\"punctuation\">:</span>\n    prints <span class=\"operator\">=</span> <span class=\"punctuation\">[</span><span class=\"type\">Print</span><span class=\"punctuation\">(</span><span class=\"operator\">**</span>p<span class=\"punctuation\">)</span> <span class=\"keyword\">for</span> p <span class=\"keyword\">in</span> <span class=\"module\">json</span><span class=\"punctuation\">.</span><span class=\"function\">load</span><span class=\"punctuation\">(</span>file<span class=\"punctuation\">)]</span>\n\n<span class=\"keyword\">for</span> p <span class=\"keyword\">in</span> prints<span class=\"punctuation\">[:</span><span class=\"constant\">MOST</span><span class=\"punctuation\">]:</span>\n    <span class=\"keyword\">if</span> <span class=\"string\">\"blue\"</span> <span class=\"keyword\">in</span> p<span class=\"punctuation\">.</span><span class=\"property\">inks</span> <span class=\"keyword\">and</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span><span class=\"punctuation\">:</span>\n        <span class=\"function\">print</span><span class=\"punctuation\">(</span>p<span class=\"punctuation\">.</span><span class=\"function\">label</span><span class=\"punctuation\">())</span>",
  "Rust": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">use</span> <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"module\">fmt</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">const</span> <span class=\"constant\">MOST</span><span class=\"punctuation\">:</span> <span class=\"type\">usize</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span><span class=\"punctuation\">;</span>\n\n<span class=\"builtin\">#[derive(Debug, Clone)]</span>\n<span class=\"keyword\">pub struct</span> <span class=\"type defined\">Print</span> <span class=\"punctuation\">{</span>\n    <span class=\"property\">title</span><span class=\"punctuation\">:</span> <span class=\"type\">String</span><span class=\"punctuation\">,</span>\n    <span class=\"property\">year</span><span class=\"punctuation\">:</span> <span class=\"type\">u16</span><span class=\"punctuation\">,</span>\n    <span class=\"property\">inks</span><span class=\"punctuation\">:</span> <span class=\"type\">Vec</span><span class=\"operator\">&lt;</span><span class=\"type\">String</span><span class=\"operator\">&gt;</span><span class=\"punctuation\">,</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">impl</span> <span class=\"module\">fmt</span><span class=\"punctuation\">::</span><span class=\"type\">Display</span> <span class=\"keyword\">for</span> <span class=\"type\">Print</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">fn</span> <span class=\"function defined\">fmt</span><span class=\"punctuation\">(</span><span class=\"operator\">&amp;</span><span class=\"builtin\">self</span><span class=\"punctuation\">,</span> <span class=\"parameter\">f</span><span class=\"punctuation\">:</span> <span class=\"operator\">&amp;</span><span class=\"keyword\">mut</span> <span class=\"module\">fmt</span><span class=\"punctuation\">::</span><span class=\"type\">Formatter</span><span class=\"punctuation\">)</span> <span class=\"operator\">-&gt;</span> <span class=\"module\">fmt</span><span class=\"punctuation\">::</span><span class=\"type\">Result</span> <span class=\"punctuation\">{</span>\n        <span class=\"builtin\">write!</span><span class=\"punctuation\">(</span>f<span class=\"punctuation\">,</span> <span class=\"string\">\"{}</span><span class=\"escape\">\\t</span><span class=\"string\">{}\"</span><span class=\"punctuation\">,</span> <span class=\"builtin\">self</span><span class=\"punctuation\">.</span><span class=\"property\">title</span><span class=\"punctuation\">,</span> <span class=\"builtin\">self</span><span class=\"punctuation\">.</span><span class=\"property\">year</span><span class=\"punctuation\">)</span>\n    <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">fn</span> <span class=\"function defined\">blue</span><span class=\"punctuation\">(</span><span class=\"parameter\">prints</span><span class=\"punctuation\">:</span> <span class=\"operator\">&amp;</span><span class=\"punctuation\">[</span><span class=\"type\">Print</span><span class=\"punctuation\">])</span> <span class=\"operator\">-&gt;</span> <span class=\"keyword\">impl</span> <span class=\"type\">Iterator</span><span class=\"operator\">&lt;</span><span class=\"property\">Item</span> <span class=\"operator\">=</span> <span class=\"operator\">&amp;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"punctuation\">{</span>\n    prints<span class=\"punctuation\">.</span><span class=\"function\">iter</span><span class=\"punctuation\">()</span>\n        <span class=\"punctuation\">.</span><span class=\"function\">filter</span><span class=\"punctuation\">(</span><span class=\"operator\">|</span><span class=\"parameter\">p</span><span class=\"operator\">|</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> p<span class=\"punctuation\">.</span><span class=\"property\">inks</span><span class=\"punctuation\">.</span><span class=\"function\">iter</span><span class=\"punctuation\">().</span><span class=\"function\">any</span><span class=\"punctuation\">(</span><span class=\"operator\">|</span><span class=\"parameter\">i</span><span class=\"operator\">|</span> i <span class=\"operator\">==</span> <span class=\"string\">\"blue\"</span><span class=\"punctuation\">))</span>\n        <span class=\"punctuation\">.</span><span class=\"function\">take</span><span class=\"punctuation\">(</span><span class=\"constant\">MOST</span><span class=\"punctuation\">)</span>\n<span class=\"punctuation\">}</span>",
  "Go": "<span class=\"comment\">// Package shop sells woodblock prints.</span>\n<span class=\"keyword\">package</span> <span class=\"module\">shop</span>\n\n<span class=\"keyword\">import</span> <span class=\"string\">\"slices\"</span>\n\n<span class=\"keyword\">const</span> <span class=\"constant\">Most</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">type</span> <span class=\"type defined\">Print</span> <span class=\"keyword\">struct</span> <span class=\"punctuation\">{</span>\n    <span class=\"property\">Title</span> <span class=\"type\">string</span>   <span class=\"string\">`json:\"title\"`</span>\n    <span class=\"property\">Year</span>  <span class=\"type\">int</span>      <span class=\"string\">`json:\"year\"`</span>\n    <span class=\"property\">Inks</span>  <span class=\"punctuation\">[]</span><span class=\"type\">string</span> <span class=\"string\">`json:\"inks\"`</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"comment\">// Blue finds the prints made with blue ink.</span>\n<span class=\"keyword\">func</span> <span class=\"function defined\">Blue</span><span class=\"punctuation\">(</span><span class=\"parameter\">prints</span> <span class=\"punctuation\">[]</span><span class=\"type\">Print</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">[]</span><span class=\"type\">Print</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">var</span> found <span class=\"punctuation\">[]</span><span class=\"type\">Print</span>\n    <span class=\"keyword\">for</span> _<span class=\"punctuation\">,</span> p <span class=\"punctuation\">:</span><span class=\"operator\">=</span> <span class=\"keyword\">range</span> prints <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">if</span> p<span class=\"punctuation\">.</span><span class=\"property\">Year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> <span class=\"module\">slices</span><span class=\"punctuation\">.</span><span class=\"function\">Contains</span><span class=\"punctuation\">(</span>p<span class=\"punctuation\">.</span><span class=\"property\">Inks</span><span class=\"punctuation\">,</span> <span class=\"string\">\"blue\"</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n            found <span class=\"operator\">=</span> <span class=\"function\">append</span><span class=\"punctuation\">(</span>found<span class=\"punctuation\">,</span> p<span class=\"punctuation\">)</span>\n        <span class=\"punctuation\">}</span>\n    <span class=\"punctuation\">}</span>\n    <span class=\"keyword\">return</span> found<span class=\"punctuation\">[:</span><span class=\"function\">min</span><span class=\"punctuation\">(</span><span class=\"function\">len</span><span class=\"punctuation\">(</span>found<span class=\"punctuation\">),</span> <span class=\"constant\">Most</span><span class=\"punctuation\">)]</span>\n<span class=\"punctuation\">}</span>",
  "C": "<span class=\"comment\">/* A shop for woodblock prints. */</span>\n<span class=\"keyword\">#include</span> <span class=\"string\">&lt;stdio.h&gt;</span>\n<span class=\"keyword\">#include</span> <span class=\"string\">&lt;string.h&gt;</span>\n\n<span class=\"builtin\">#define</span> <span class=\"constant\">MOST</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">typedef struct</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">const</span> <span class=\"type\">char</span> <span class=\"operator\">*</span><span class=\"property\">title</span><span class=\"punctuation\">;</span>\n    <span class=\"type\">int</span> <span class=\"property\">year</span><span class=\"punctuation\">;</span>\n    <span class=\"keyword\">const</span> <span class=\"type\">char</span> <span class=\"operator\">*</span><span class=\"property\">inks</span><span class=\"punctuation\">[</span><span class=\"constant\">4</span><span class=\"punctuation\">];</span>\n<span class=\"punctuation\">}</span> <span class=\"type defined\">Print</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">static</span> <span class=\"type\">int</span> <span class=\"function defined\">has</span><span class=\"punctuation\">(</span><span class=\"keyword\">const</span> <span class=\"type\">Print</span> <span class=\"operator\">*</span><span class=\"parameter\">p</span><span class=\"punctuation\">,</span> <span class=\"keyword\">const</span> <span class=\"type\">char</span> <span class=\"operator\">*</span><span class=\"parameter\">ink</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">for</span> <span class=\"punctuation\">(</span><span class=\"type\">int</span> i <span class=\"operator\">=</span> <span class=\"constant\">0</span><span class=\"punctuation\">;</span> i <span class=\"operator\">&lt;</span> <span class=\"constant\">4</span> <span class=\"operator\">&amp;&amp;</span> p<span class=\"operator\">-&gt;</span><span class=\"property\">inks</span><span class=\"punctuation\">[</span>i<span class=\"punctuation\">];</span> i<span class=\"operator\">++</span><span class=\"punctuation\">)</span>\n        <span class=\"keyword\">if</span> <span class=\"punctuation\">(</span><span class=\"function\">strcmp</span><span class=\"punctuation\">(</span>p<span class=\"operator\">-&gt;</span><span class=\"property\">inks</span><span class=\"punctuation\">[</span>i<span class=\"punctuation\">],</span> ink<span class=\"punctuation\">)</span> <span class=\"operator\">==</span> <span class=\"constant\">0</span><span class=\"punctuation\">)</span> <span class=\"keyword\">return</span> <span class=\"constant\">1</span><span class=\"punctuation\">;</span>\n    <span class=\"keyword\">return</span> <span class=\"constant\">0</span><span class=\"punctuation\">;</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"type\">void</span> <span class=\"function defined\">list</span><span class=\"punctuation\">(</span><span class=\"keyword\">const</span> <span class=\"type\">Print</span> <span class=\"operator\">*</span><span class=\"parameter\">p</span><span class=\"punctuation\">,</span> <span class=\"type\">size_t</span> <span class=\"parameter\">n</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">for</span> <span class=\"punctuation\">(</span><span class=\"type\">size_t</span> i <span class=\"operator\">=</span> <span class=\"constant\">0</span><span class=\"punctuation\">;</span> i <span class=\"operator\">&lt;</span> n <span class=\"operator\">&amp;&amp;</span> i <span class=\"operator\">&lt;</span> <span class=\"constant\">MOST</span><span class=\"punctuation\">;</span> i<span class=\"operator\">++</span><span class=\"punctuation\">)</span>\n        <span class=\"keyword\">if</span> <span class=\"punctuation\">(</span>p<span class=\"punctuation\">[</span>i<span class=\"punctuation\">].</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> <span class=\"function\">has</span><span class=\"punctuation\">(</span><span class=\"operator\">&amp;</span>p<span class=\"punctuation\">[</span>i<span class=\"punctuation\">],</span> <span class=\"string\">\"blue\"</span><span class=\"punctuation\">))</span>\n            <span class=\"function\">printf</span><span class=\"punctuation\">(</span><span class=\"string\">\"%s</span><span class=\"escape\">\\t</span><span class=\"string\">%d</span><span class=\"escape\">\\n</span><span class=\"string\">\"</span><span class=\"punctuation\">,</span> p<span class=\"punctuation\">[</span>i<span class=\"punctuation\">].</span><span class=\"property\">title</span><span class=\"punctuation\">,</span> p<span class=\"punctuation\">[</span>i<span class=\"punctuation\">].</span><span class=\"property\">year</span><span class=\"punctuation\">);</span>\n<span class=\"punctuation\">}</span>",
  "C++": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">#include</span> <span class=\"string\">&lt;algorithm&gt;</span>\n<span class=\"keyword\">#include</span> <span class=\"string\">&lt;ranges&gt;</span>\n<span class=\"keyword\">#include</span> <span class=\"string\">&lt;string&gt;</span>\n<span class=\"keyword\">#include</span> <span class=\"string\">&lt;vector&gt;</span>\n\n<span class=\"keyword\">constexpr</span> <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"type\">size_t</span> <span class=\"constant\">most</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">struct</span> <span class=\"type defined\">Print</span> <span class=\"punctuation\">{</span>\n    <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"type\">string</span> <span class=\"property\">title</span><span class=\"punctuation\">;</span>\n    <span class=\"type\">int</span> <span class=\"property\">year</span> <span class=\"operator\">=</span> <span class=\"constant\">1831</span><span class=\"punctuation\">;</span>\n    <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"type\">vector</span><span class=\"operator\">&lt;</span><span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"type\">string</span><span class=\"operator\">&gt;</span> <span class=\"property\">inks</span><span class=\"punctuation\">;</span>\n\n    <span class=\"type\">bool</span> <span class=\"function defined\">has</span><span class=\"punctuation\">(</span><span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"type\">string_view</span> <span class=\"parameter\">ink</span><span class=\"punctuation\">)</span> <span class=\"keyword\">const</span> <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">return</span> <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"module\">ranges</span><span class=\"punctuation\">::</span><span class=\"function\">find</span><span class=\"punctuation\">(</span><span class=\"property\">inks</span><span class=\"punctuation\">,</span> ink<span class=\"punctuation\">)</span> <span class=\"operator\">!=</span> <span class=\"property\">inks</span><span class=\"punctuation\">.</span><span class=\"function\">end</span><span class=\"punctuation\">();</span>\n    <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">};</span>\n\n<span class=\"keyword\">auto</span> <span class=\"function defined\">blue</span><span class=\"punctuation\">(</span><span class=\"keyword\">const</span> <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"type\">vector</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;&amp;</span> <span class=\"parameter\">prints</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">return</span> prints\n        <span class=\"operator\">|</span> <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"module\">views</span><span class=\"punctuation\">::</span><span class=\"function\">filter</span><span class=\"punctuation\">([](</span><span class=\"keyword\">auto</span><span class=\"operator\">&amp;</span> <span class=\"parameter\">p</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span> <span class=\"keyword\">return</span> p<span class=\"punctuation\">.</span><span class=\"function\">has</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">);</span> <span class=\"punctuation\">})</span>\n        <span class=\"operator\">|</span> <span class=\"module\">std</span><span class=\"punctuation\">::</span><span class=\"module\">views</span><span class=\"punctuation\">::</span><span class=\"function\">take</span><span class=\"punctuation\">(</span><span class=\"constant\">most</span><span class=\"punctuation\">);</span>\n<span class=\"punctuation\">}</span>",
  "C#": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">using</span> <span class=\"module\">System.Collections.Generic</span><span class=\"punctuation\">;</span>\n<span class=\"keyword\">using</span> <span class=\"module\">System.Linq</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">namespace</span> <span class=\"module\">Prints</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">public record</span> <span class=\"type defined\">Print</span><span class=\"punctuation\">(</span><span class=\"type\">string</span> <span class=\"parameter\">Title</span><span class=\"punctuation\">,</span> <span class=\"type\">int</span> <span class=\"parameter\">Year</span><span class=\"punctuation\">,</span> <span class=\"type\">List</span><span class=\"operator\">&lt;</span><span class=\"type\">string</span><span class=\"operator\">&gt;</span> <span class=\"parameter\">Inks</span><span class=\"punctuation\">)</span>\n<span class=\"punctuation\">{</span>\n    <span class=\"keyword\">public override</span> <span class=\"type\">string</span> <span class=\"function defined\">ToString</span><span class=\"punctuation\">()</span> <span class=\"operator\">=&gt;</span> <span class=\"string\">$\"{</span><span class=\"property\">Title</span><span class=\"string\">}</span><span class=\"escape\">\\t</span><span class=\"string\">{</span><span class=\"property\">Year</span><span class=\"string\">}\"</span><span class=\"punctuation\">;</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">public static class</span> <span class=\"type defined\">Shop</span>\n<span class=\"punctuation\">{</span>\n    <span class=\"keyword\">private const</span> <span class=\"type\">int</span> <span class=\"constant\">Most</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span><span class=\"punctuation\">;</span>\n\n    <span class=\"keyword\">public static</span> <span class=\"type\">IEnumerable</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"function defined\">Blue</span><span class=\"punctuation\">(</span><span class=\"keyword\">this</span> <span class=\"type\">IEnumerable</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"parameter\">prints</span><span class=\"punctuation\">)</span>\n    <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">var</span> found <span class=\"operator\">=</span> <span class=\"keyword\">from</span> p <span class=\"keyword\">in</span> prints\n                    <span class=\"keyword\">where</span> p<span class=\"punctuation\">.</span><span class=\"property\">Year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> p<span class=\"punctuation\">.</span><span class=\"property\">Inks</span><span class=\"punctuation\">.</span><span class=\"function\">Contains</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">)</span>\n                    <span class=\"keyword\">orderby</span> p<span class=\"punctuation\">.</span><span class=\"property\">Title</span>\n                    <span class=\"keyword\">select</span> p<span class=\"punctuation\">;</span>\n        <span class=\"keyword\">return</span> found<span class=\"punctuation\">.</span><span class=\"function\">Take</span><span class=\"punctuation\">(</span><span class=\"constant\">Most</span><span class=\"punctuation\">);</span>\n    <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>",
  "Java": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">package</span> <span class=\"module\">shop</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">import</span> <span class=\"module\">java.util</span><span class=\"punctuation\">.</span><span class=\"type\">List</span><span class=\"punctuation\">;</span>\n<span class=\"keyword\">import</span> <span class=\"module\">java.util.stream</span><span class=\"punctuation\">.</span><span class=\"type\">Stream</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">public record</span> <span class=\"type defined\">Print</span><span class=\"punctuation\">(</span><span class=\"type\">String</span> <span class=\"parameter\">title</span><span class=\"punctuation\">,</span> <span class=\"type\">int</span> <span class=\"parameter\">year</span><span class=\"punctuation\">,</span> <span class=\"type\">List</span><span class=\"operator\">&lt;</span><span class=\"type\">String</span><span class=\"operator\">&gt;</span> <span class=\"parameter\">inks</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">static final</span> <span class=\"type\">int</span> <span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span><span class=\"punctuation\">;</span>\n\n    <span class=\"keyword\">public</span> <span class=\"function defined\">Print</span> <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">if</span> <span class=\"punctuation\">(</span>title<span class=\"punctuation\">.</span><span class=\"function\">isBlank</span><span class=\"punctuation\">())</span> <span class=\"keyword\">throw new</span> <span class=\"type\">IllegalArgumentException</span><span class=\"punctuation\">(</span><span class=\"string\">\"No title\"</span><span class=\"punctuation\">);</span>\n    <span class=\"punctuation\">}</span>\n\n    <span class=\"builtin\">@Override</span>\n    <span class=\"keyword\">public</span> <span class=\"type\">String</span> <span class=\"function defined\">toString</span><span class=\"punctuation\">()</span> <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">return</span> <span class=\"string\">\"%s</span><span class=\"escape\">\\t</span><span class=\"string\">%d\"</span><span class=\"punctuation\">.</span><span class=\"function\">formatted</span><span class=\"punctuation\">(</span>title<span class=\"punctuation\">,</span> year<span class=\"punctuation\">);</span>\n    <span class=\"punctuation\">}</span>\n\n    <span class=\"keyword\">static</span> <span class=\"type\">Stream</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"function defined\">blue</span><span class=\"punctuation\">(</span><span class=\"type\">List</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"parameter\">prints</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">return</span> prints<span class=\"punctuation\">.</span><span class=\"function\">stream</span><span class=\"punctuation\">()</span>\n            <span class=\"punctuation\">.</span><span class=\"function\">filter</span><span class=\"punctuation\">(</span><span class=\"parameter\">p</span> <span class=\"operator\">-&gt;</span> p<span class=\"punctuation\">.</span><span class=\"function\">year</span><span class=\"punctuation\">()</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> p<span class=\"punctuation\">.</span><span class=\"function\">inks</span><span class=\"punctuation\">().</span><span class=\"function\">contains</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">))</span>\n            <span class=\"punctuation\">.</span><span class=\"function\">limit</span><span class=\"punctuation\">(</span><span class=\"constant\">MOST</span><span class=\"punctuation\">);</span>\n    <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>",
  "Kotlin": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">package</span> <span class=\"module\">shop</span>\n\n<span class=\"keyword\">const val</span> <span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">data class</span> <span class=\"type defined\">Print</span><span class=\"punctuation\">(</span>\n    <span class=\"keyword\">val</span> <span class=\"property\">title</span><span class=\"punctuation\">:</span> <span class=\"type\">String</span><span class=\"punctuation\">,</span>\n    <span class=\"keyword\">val</span> <span class=\"property\">year</span><span class=\"punctuation\">:</span> <span class=\"type\">Int</span> <span class=\"operator\">=</span> <span class=\"constant\">1831</span><span class=\"punctuation\">,</span>\n    <span class=\"keyword\">val</span> <span class=\"property\">inks</span><span class=\"punctuation\">:</span> <span class=\"type\">List</span><span class=\"operator\">&lt;</span><span class=\"type\">String</span><span class=\"operator\">&gt;</span> <span class=\"operator\">=</span> <span class=\"function\">emptyList</span><span class=\"punctuation\">(),</span>\n<span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">override fun</span> <span class=\"function defined\">toString</span><span class=\"punctuation\">()</span> <span class=\"operator\">=</span> <span class=\"string\">\"</span><span class=\"escape\">$</span>title<span class=\"escape\">\\t$</span>year<span class=\"string\">\"</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">fun</span> <span class=\"type\">List</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span><span class=\"punctuation\">.</span><span class=\"function defined\">inked</span><span class=\"punctuation\">(</span><span class=\"parameter\">ink</span><span class=\"punctuation\">:</span> <span class=\"type\">String</span><span class=\"punctuation\">):</span> <span class=\"type\">List</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"operator\">=</span>\n    <span class=\"function\">filter</span> <span class=\"punctuation\">{</span> <span class=\"builtin\">it</span><span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> ink <span class=\"keyword\">in</span> <span class=\"builtin\">it</span><span class=\"punctuation\">.</span><span class=\"property\">inks</span> <span class=\"punctuation\">}.</span><span class=\"function\">take</span><span class=\"punctuation\">(</span><span class=\"constant\">MOST</span><span class=\"punctuation\">)</span>\n\n<span class=\"keyword\">fun</span> <span class=\"function defined\">main</span><span class=\"punctuation\">()</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">val</span> prints <span class=\"operator\">=</span> <span class=\"function\">listOf</span><span class=\"punctuation\">(</span>\n        <span class=\"type\">Print</span><span class=\"punctuation\">(</span><span class=\"string\">\"The Great Wave\"</span><span class=\"punctuation\">,</span> <span class=\"parameter\">inks</span> <span class=\"operator\">=</span> <span class=\"function\">listOf</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">)),</span>\n        <span class=\"type\">Print</span><span class=\"punctuation\">(</span><span class=\"string\">\"Rain Below the Mountain\"</span><span class=\"punctuation\">),</span>\n    <span class=\"punctuation\">)</span>\n    prints<span class=\"punctuation\">.</span><span class=\"function\">inked</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">).</span><span class=\"function\">forEach</span><span class=\"punctuation\">(::</span><span class=\"function\">println</span><span class=\"punctuation\">)</span>\n<span class=\"punctuation\">}</span>",
  "Swift": "<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">import</span> <span class=\"module\">Foundation</span>\n\n<span class=\"keyword\">let</span> <span class=\"constant\">most</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">struct</span> <span class=\"type defined\">Print</span><span class=\"punctuation\">:</span> <span class=\"type\">Codable</span><span class=\"punctuation\">,</span> <span class=\"type\">CustomStringConvertible</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">let</span> <span class=\"property\">title</span><span class=\"punctuation\">:</span> <span class=\"type\">String</span>\n    <span class=\"keyword\">let</span> <span class=\"property\">year</span><span class=\"punctuation\">:</span> <span class=\"type\">Int</span>\n    <span class=\"keyword\">let</span> <span class=\"property\">inks</span><span class=\"punctuation\">:</span> <span class=\"punctuation\">[</span><span class=\"type\">String</span><span class=\"punctuation\">]</span>\n\n    <span class=\"keyword\">var</span> <span class=\"property\">description</span><span class=\"punctuation\">:</span> <span class=\"type\">String</span> <span class=\"punctuation\">{</span> <span class=\"string\">\"</span><span class=\"escape\">\\(</span>title<span class=\"escape\">)\\t\\(</span>year<span class=\"escape\">)</span><span class=\"string\">\"</span> <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">extension</span> <span class=\"punctuation\">[</span><span class=\"type\">Print</span><span class=\"punctuation\">]</span> <span class=\"punctuation\">{</span>\n    <span class=\"keyword\">func</span> <span class=\"function defined\">inked</span><span class=\"punctuation\">(</span><span class=\"parameter\">with ink</span><span class=\"punctuation\">:</span> <span class=\"type\">String</span><span class=\"punctuation\">)</span> <span class=\"operator\">-&gt;</span> <span class=\"type\">ArraySlice</span><span class=\"operator\">&lt;</span><span class=\"type\">Print</span><span class=\"operator\">&gt;</span> <span class=\"punctuation\">{</span>\n        <span class=\"builtin\">self</span><span class=\"punctuation\">.</span><span class=\"function\">filter</span> <span class=\"punctuation\">{</span> <span class=\"builtin\">$0</span><span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> <span class=\"builtin\">$0</span><span class=\"punctuation\">.</span><span class=\"property\">inks</span><span class=\"punctuation\">.</span><span class=\"function\">contains</span><span class=\"punctuation\">(</span>ink<span class=\"punctuation\">)</span> <span class=\"punctuation\">}.</span><span class=\"function\">prefix</span><span class=\"punctuation\">(</span><span class=\"constant\">most</span><span class=\"punctuation\">)</span>\n    <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">let</span> file <span class=\"operator\">=</span> <span class=\"keyword\">try</span> <span class=\"type\">Data</span><span class=\"punctuation\">(</span><span class=\"parameter\">contentsOf</span><span class=\"punctuation\">:</span> <span class=\"type\">URL</span><span class=\"punctuation\">(</span><span class=\"parameter\">filePath</span><span class=\"punctuation\">:</span> <span class=\"string\">\"views.json\"</span><span class=\"punctuation\">))</span>\n<span class=\"keyword\">let</span> prints <span class=\"operator\">=</span> <span class=\"keyword\">try</span> <span class=\"type\">JSONDecoder</span><span class=\"punctuation\">().</span><span class=\"function\">decode</span><span class=\"punctuation\">([</span><span class=\"type\">Print</span><span class=\"punctuation\">].</span><span class=\"builtin\">self</span><span class=\"punctuation\">,</span> <span class=\"parameter\">from</span><span class=\"punctuation\">:</span> file<span class=\"punctuation\">)</span>\n\n<span class=\"keyword\">for</span> p <span class=\"keyword\">in</span> prints<span class=\"punctuation\">.</span><span class=\"function\">inked</span><span class=\"punctuation\">(</span><span class=\"parameter\">with</span><span class=\"punctuation\">:</span> <span class=\"string\">\"blue\"</span><span class=\"punctuation\">)</span> <span class=\"punctuation\">{</span>\n    <span class=\"function\">print</span><span class=\"punctuation\">(</span>p<span class=\"punctuation\">)</span>\n<span class=\"punctuation\">}</span>",
  "PHP": "<span class=\"builtin\">&lt;?php</span>\n<span class=\"comment\">// A shop for woodblock prints.</span>\n<span class=\"keyword\">namespace</span> <span class=\"module\">Shop</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">const</span> <span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span><span class=\"punctuation\">;</span>\n\n<span class=\"keyword\">final readonly class</span> <span class=\"type defined\">Woodblock</span>\n<span class=\"punctuation\">{</span>\n    <span class=\"keyword\">public function</span> <span class=\"function defined\">__construct</span><span class=\"punctuation\">(</span>\n        <span class=\"keyword\">public</span> <span class=\"type\">string</span> <span class=\"property\">$title</span><span class=\"punctuation\">,</span>\n        <span class=\"keyword\">public</span> <span class=\"type\">int</span> <span class=\"property\">$year</span> <span class=\"operator\">=</span> <span class=\"constant\">1831</span><span class=\"punctuation\">,</span>\n        <span class=\"keyword\">public</span> <span class=\"type\">array</span> <span class=\"property\">$inks</span> <span class=\"operator\">=</span> <span class=\"punctuation\">[],</span>\n    <span class=\"punctuation\">)</span> <span class=\"punctuation\">{}</span>\n\n    <span class=\"keyword\">public function</span> <span class=\"function defined\">label</span><span class=\"punctuation\">():</span> <span class=\"type\">string</span>\n    <span class=\"punctuation\">{</span>\n        <span class=\"keyword\">return</span> <span class=\"string\">\"{</span><span class=\"builtin\">$this</span><span class=\"operator\">-&gt;</span><span class=\"property\">title</span><span class=\"string\">}</span><span class=\"escape\">\\t</span><span class=\"string\">{</span><span class=\"builtin\">$this</span><span class=\"operator\">-&gt;</span><span class=\"property\">year</span><span class=\"string\">}\"</span><span class=\"punctuation\">;</span>\n    <span class=\"punctuation\">}</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">function</span> <span class=\"function defined\">blue</span><span class=\"punctuation\">(</span><span class=\"type\">array</span> <span class=\"parameter\">$prints</span><span class=\"punctuation\">):</span> <span class=\"type\">array</span>\n<span class=\"punctuation\">{</span>\n    $found <span class=\"operator\">=</span> <span class=\"function\">array_filter</span><span class=\"punctuation\">(</span>$prints<span class=\"punctuation\">,</span> <span class=\"keyword\">fn</span><span class=\"punctuation\">(</span><span class=\"parameter\">$p</span><span class=\"punctuation\">)</span> <span class=\"operator\">=&gt;</span> <span class=\"function\">in_array</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">,</span> $p<span class=\"operator\">-&gt;</span><span class=\"property\">inks</span><span class=\"punctuation\">));</span>\n    <span class=\"keyword\">return</span> <span class=\"function\">array_slice</span><span class=\"punctuation\">(</span>$found<span class=\"punctuation\">,</span> <span class=\"constant\">0</span><span class=\"punctuation\">,</span> <span class=\"constant\">MOST</span><span class=\"punctuation\">);</span>\n<span class=\"punctuation\">}</span>",
  "Ruby": "<span class=\"comment\"># A shop for woodblock prints.</span>\n<span class=\"keyword\">require</span> <span class=\"string\">\"json\"</span>\n\n<span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"type defined\">Print</span> <span class=\"operator\">=</span> <span class=\"type\">Struct</span><span class=\"punctuation\">.</span><span class=\"function\">new</span><span class=\"punctuation\">(</span><span class=\"property\">:title</span><span class=\"punctuation\">,</span> <span class=\"property\">:year</span><span class=\"punctuation\">,</span> <span class=\"property\">:inks</span><span class=\"punctuation\">,</span> <span class=\"property\">keyword_init:</span> <span class=\"constant\">true</span><span class=\"punctuation\">)</span> <span class=\"keyword\">do</span>\n  <span class=\"keyword\">def</span> <span class=\"function defined\">blue?</span>\n    year <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"operator\">&amp;&amp;</span> inks<span class=\"punctuation\">.</span><span class=\"function\">include?</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">)</span>\n  <span class=\"keyword\">end</span>\n\n  <span class=\"keyword\">def</span> <span class=\"function defined\">to_s</span>\n    <span class=\"string\">\"</span><span class=\"escape\">#{</span>title<span class=\"escape\">}\\t#{</span>year<span class=\"escape\">}</span><span class=\"string\">\"</span>\n  <span class=\"keyword\">end</span>\n<span class=\"keyword\">end</span>\n\nfile <span class=\"operator\">=</span> <span class=\"type\">File</span><span class=\"punctuation\">.</span><span class=\"function\">read</span><span class=\"punctuation\">(</span><span class=\"string\">\"views.json\"</span><span class=\"punctuation\">)</span>\nrows <span class=\"operator\">=</span> <span class=\"module\">JSON</span><span class=\"punctuation\">.</span><span class=\"function\">parse</span><span class=\"punctuation\">(</span>file<span class=\"punctuation\">,</span> <span class=\"property\">symbolize_names:</span> <span class=\"constant\">true</span><span class=\"punctuation\">)</span>\n\nrows<span class=\"punctuation\">.</span><span class=\"function\">map</span> <span class=\"punctuation\">{</span> <span class=\"operator\">|</span><span class=\"parameter\">row</span><span class=\"operator\">|</span> <span class=\"type\">Print</span><span class=\"punctuation\">.</span><span class=\"function\">new</span><span class=\"punctuation\">(</span><span class=\"operator\">**</span>row<span class=\"punctuation\">)</span> <span class=\"punctuation\">}</span>\n    <span class=\"punctuation\">.</span><span class=\"function\">select</span><span class=\"punctuation\">(</span><span class=\"operator\">&amp;</span><span class=\"property\">:blue?</span><span class=\"punctuation\">)</span>\n    <span class=\"punctuation\">.</span><span class=\"function\">sort_by</span><span class=\"punctuation\">(</span><span class=\"operator\">&amp;</span><span class=\"property\">:title</span><span class=\"punctuation\">)</span>\n    <span class=\"punctuation\">.</span><span class=\"function\">first</span><span class=\"punctuation\">(</span><span class=\"constant\">MOST</span><span class=\"punctuation\">)</span>\n    <span class=\"punctuation\">.</span><span class=\"function\">each</span> <span class=\"punctuation\">{</span> <span class=\"operator\">|</span><span class=\"parameter\">p</span><span class=\"operator\">|</span> <span class=\"function\">puts</span> p <span class=\"punctuation\">}</span>",
  "Lua": "<span class=\"comment\">-- A shop for woodblock prints.</span>\n<span class=\"keyword\">local</span> <span class=\"constant\">MOST</span> <span class=\"operator\">=</span> <span class=\"constant\">36</span>\n\n<span class=\"keyword\">local</span> <span class=\"type defined\">Print</span> <span class=\"operator\">=</span> <span class=\"punctuation\">{}</span>\n<span class=\"type\">Print</span><span class=\"punctuation\">.</span><span class=\"property\">__index</span> <span class=\"operator\">=</span> <span class=\"type\">Print</span>\n\n<span class=\"keyword\">function</span> <span class=\"type\">Print</span><span class=\"punctuation\">.</span><span class=\"function defined\">new</span><span class=\"punctuation\">(</span><span class=\"parameter\">title</span><span class=\"punctuation\">,</span> <span class=\"parameter\">year</span><span class=\"punctuation\">,</span> <span class=\"parameter\">inks</span><span class=\"punctuation\">)</span>\n  <span class=\"keyword\">local</span> p <span class=\"operator\">=</span> <span class=\"punctuation\">{</span> <span class=\"property\">title</span> <span class=\"operator\">=</span> title<span class=\"punctuation\">,</span> <span class=\"property\">year</span> <span class=\"operator\">=</span> year<span class=\"punctuation\">,</span> <span class=\"property\">inks</span> <span class=\"operator\">=</span> inks <span class=\"keyword\">or</span> <span class=\"punctuation\">{}</span> <span class=\"punctuation\">}</span>\n  <span class=\"keyword\">return</span> <span class=\"function\">setmetatable</span><span class=\"punctuation\">(</span>p<span class=\"punctuation\">,</span> <span class=\"type\">Print</span><span class=\"punctuation\">)</span>\n<span class=\"keyword\">end</span>\n\n<span class=\"keyword\">function</span> <span class=\"type\">Print</span><span class=\"punctuation\">:</span><span class=\"function defined\">has</span><span class=\"punctuation\">(</span><span class=\"parameter\">ink</span><span class=\"punctuation\">)</span>\n  <span class=\"keyword\">for</span> _<span class=\"punctuation\">,</span> name <span class=\"keyword\">in</span> <span class=\"function\">ipairs</span><span class=\"punctuation\">(</span><span class=\"builtin\">self</span><span class=\"punctuation\">.</span><span class=\"property\">inks</span><span class=\"punctuation\">)</span> <span class=\"keyword\">do</span>\n    <span class=\"keyword\">if</span> name <span class=\"operator\">==</span> ink <span class=\"keyword\">then return</span> <span class=\"constant\">true</span> <span class=\"keyword\">end</span>\n  <span class=\"keyword\">end</span>\n  <span class=\"keyword\">return</span> <span class=\"constant\">false</span>\n<span class=\"keyword\">end</span>\n\n<span class=\"keyword\">local</span> prints <span class=\"operator\">=</span> <span class=\"punctuation\">{</span> <span class=\"type\">Print</span><span class=\"punctuation\">.</span><span class=\"function\">new</span><span class=\"punctuation\">(</span><span class=\"string\">\"The Great Wave\"</span><span class=\"punctuation\">,</span> <span class=\"constant\">1831</span><span class=\"punctuation\">,</span> <span class=\"punctuation\">{</span> <span class=\"string\">\"blue\"</span> <span class=\"punctuation\">})</span> <span class=\"punctuation\">}</span>\n\n<span class=\"keyword\">for</span> i <span class=\"operator\">=</span> <span class=\"constant\">1</span><span class=\"punctuation\">,</span> <span class=\"module\">math</span><span class=\"punctuation\">.</span><span class=\"function\">min</span><span class=\"punctuation\">(</span>#prints<span class=\"punctuation\">,</span> <span class=\"constant\">MOST</span><span class=\"punctuation\">)</span> <span class=\"keyword\">do</span>\n  <span class=\"keyword\">local</span> p <span class=\"operator\">=</span> prints<span class=\"punctuation\">[</span>i<span class=\"punctuation\">]</span>\n  <span class=\"keyword\">if</span> p<span class=\"punctuation\">:</span><span class=\"function\">has</span><span class=\"punctuation\">(</span><span class=\"string\">\"blue\"</span><span class=\"punctuation\">)</span> <span class=\"keyword\">then</span> <span class=\"function\">print</span><span class=\"punctuation\">(</span>p<span class=\"punctuation\">.</span><span class=\"property\">title</span> <span class=\"punctuation\">..</span> <span class=\"string\">\"</span><span class=\"escape\">\\t</span><span class=\"string\">\"</span> <span class=\"punctuation\">..</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span><span class=\"punctuation\">)</span> <span class=\"keyword\">end</span>\n<span class=\"keyword\">end</span>",
  "Bash": "<span class=\"comment\">#!/usr/bin/env bash</span>\n<span class=\"comment\"># A shop for woodblock prints.</span>\n<span class=\"keyword\">set</span> <span class=\"operator\">-</span>euo pipefail\n\n<span class=\"keyword\">readonly</span> <span class=\"constant\">MOST</span><span class=\"operator\">=</span><span class=\"constant\">36</span>\n\n<span class=\"function defined\">label</span><span class=\"punctuation\">()</span> <span class=\"punctuation\">{</span>\n  <span class=\"keyword\">local</span> title<span class=\"operator\">=</span><span class=\"builtin\">$1</span> year<span class=\"operator\">=</span><span class=\"builtin\">$2</span>\n  <span class=\"function\">printf</span> <span class=\"string\">'%s</span><span class=\"escape\">\\t</span><span class=\"string\">%d</span><span class=\"escape\">\\n</span><span class=\"string\">'</span> <span class=\"string\">\"</span>$title<span class=\"string\">\"</span> <span class=\"string\">\"</span>$year<span class=\"string\">\"</span>\n<span class=\"punctuation\">}</span>\n\n<span class=\"function defined\">blue</span><span class=\"punctuation\">()</span> <span class=\"punctuation\">{</span>\n  <span class=\"keyword\">local</span> n<span class=\"operator\">=</span><span class=\"constant\">0</span> title year inks\n  <span class=\"keyword\">while</span> IFS<span class=\"operator\">=</span><span class=\"string\">$'</span><span class=\"escape\">\\t</span><span class=\"string\">'</span> <span class=\"function\">read</span> <span class=\"operator\">-</span>r title year inks<span class=\"punctuation\">;</span> <span class=\"keyword\">do</span>\n    <span class=\"keyword\">if</span> <span class=\"punctuation\">((</span> year <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span> <span class=\"punctuation\">))</span> <span class=\"operator\">&amp;&amp;</span> <span class=\"punctuation\">[[</span> $inks <span class=\"operator\">==</span> <span class=\"operator\">*</span>blue<span class=\"operator\">*</span> <span class=\"punctuation\">]];</span> <span class=\"keyword\">then</span>\n      <span class=\"function\">label</span> <span class=\"string\">\"</span>$title<span class=\"string\">\"</span> <span class=\"string\">\"</span>$year<span class=\"string\">\"</span>\n      <span class=\"punctuation\">((</span> <span class=\"operator\">++</span>n <span class=\"operator\">&lt;</span> <span class=\"constant\">MOST</span> <span class=\"punctuation\">))</span> <span class=\"operator\">||</span> <span class=\"keyword\">break</span>\n    <span class=\"keyword\">fi</span>\n  <span class=\"keyword\">done</span>\n<span class=\"punctuation\">}</span>\n\nfile<span class=\"operator\">=</span>$<span class=\"punctuation\">{</span><span class=\"builtin\">1</span><span class=\"punctuation\">:</span><span class=\"operator\">-</span>views<span class=\"punctuation\">.</span>tsv<span class=\"punctuation\">}</span>\n<span class=\"punctuation\">[[</span> <span class=\"operator\">-</span>r $file <span class=\"punctuation\">]]</span> <span class=\"operator\">||</span> <span class=\"punctuation\">{</span> <span class=\"function\">echo</span> <span class=\"string\">\"There is no </span>$file<span class=\"string\">\"</span> <span class=\"operator\">&gt;&amp;</span><span class=\"constant\">2</span><span class=\"punctuation\">;</span> <span class=\"keyword\">exit</span> <span class=\"constant\">1</span><span class=\"punctuation\">;</span> <span class=\"punctuation\">}</span>\n<span class=\"function\">blue</span> <span class=\"operator\">&lt;</span> <span class=\"string\">\"</span>$file<span class=\"string\">\"</span>",
  "SQL": "<span class=\"comment\">-- A shop for woodblock prints.</span>\n<span class=\"keyword\">CREATE TABLE</span> <span class=\"type defined\">prints</span> <span class=\"punctuation\">(</span>\n  <span class=\"property\">id</span>    <span class=\"type\">INTEGER</span> <span class=\"keyword\">PRIMARY KEY</span><span class=\"punctuation\">,</span>\n  <span class=\"property\">title</span> <span class=\"type\">TEXT</span> <span class=\"keyword\">NOT NULL</span><span class=\"punctuation\">,</span>\n  <span class=\"property\">year</span>  <span class=\"type\">INTEGER</span> <span class=\"keyword\">NOT NULL DEFAULT</span> <span class=\"constant\">1831</span>\n<span class=\"punctuation\">);</span>\n\n<span class=\"keyword\">CREATE TABLE</span> <span class=\"type defined\">inks</span> <span class=\"punctuation\">(</span>\n  <span class=\"property\">print</span> <span class=\"type\">INTEGER</span> <span class=\"keyword\">NOT NULL REFERENCES</span> <span class=\"type\">prints</span> <span class=\"punctuation\">(</span><span class=\"property\">id</span><span class=\"punctuation\">),</span>\n  <span class=\"property\">name</span>  <span class=\"type\">TEXT</span> <span class=\"keyword\">NOT NULL</span>\n<span class=\"punctuation\">);</span>\n\n<span class=\"keyword\">WITH</span> blue <span class=\"keyword\">AS</span> <span class=\"punctuation\">(</span>\n  <span class=\"keyword\">SELECT DISTINCT</span> <span class=\"property\">print</span> <span class=\"keyword\">FROM</span> <span class=\"type\">inks</span> <span class=\"keyword\">WHERE</span> <span class=\"property\">name</span> <span class=\"operator\">=</span> <span class=\"string\">'blue'</span>\n<span class=\"punctuation\">)</span>\n<span class=\"keyword\">SELECT</span> p<span class=\"punctuation\">.</span><span class=\"property\">title</span><span class=\"punctuation\">,</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span><span class=\"punctuation\">,</span> <span class=\"function\">count</span><span class=\"punctuation\">(</span><span class=\"operator\">*</span><span class=\"punctuation\">)</span> <span class=\"keyword\">OVER</span> <span class=\"punctuation\">()</span> <span class=\"keyword\">AS</span> found\n<span class=\"keyword\">FROM</span> <span class=\"type\">prints</span> <span class=\"keyword\">AS</span> p\n<span class=\"keyword\">JOIN</span> blue <span class=\"keyword\">ON</span> blue<span class=\"punctuation\">.</span><span class=\"property\">print</span> <span class=\"operator\">=</span> p<span class=\"punctuation\">.</span><span class=\"property\">id</span>\n<span class=\"keyword\">WHERE</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span> <span class=\"operator\">&gt;=</span> <span class=\"constant\">1831</span>\n<span class=\"keyword\">ORDER BY</span> p<span class=\"punctuation\">.</span><span class=\"property\">year</span><span class=\"punctuation\">,</span> p<span class=\"punctuation\">.</span><span class=\"property\">title</span>\n<span class=\"keyword\">LIMIT</span> <span class=\"constant\">36</span><span class=\"punctuation\">;</span>"
 }
}
