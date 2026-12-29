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
    "hex": "#f4d3c1",
    "rgb": {
     "r": 244,
     "g": 211,
     "b": 193
    },
    "hsl": {
     "h": 21,
     "s": 70,
     "l": 86
    },
    "contrast": 13.3,
    "japanese": "hada",
    "kanji": "肌",
    "about": "skin; the cursor",
    "roles": []
   },
   "day": {
    "hex": "#b16148",
    "rgb": {
     "r": 177,
     "g": 97,
     "b": 72
    },
    "hsl": {
     "h": 14,
     "s": 42,
     "l": 49
    },
    "contrast": 4.27,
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
    "hex": "#f0b3a4",
    "rgb": {
     "r": 240,
     "g": 179,
     "b": 164
    },
    "hsl": {
     "h": 12,
     "s": 72,
     "l": 79
    },
    "contrast": 10.41,
    "japanese": "sango",
    "kanji": "珊瑚",
    "about": "coral",
    "roles": []
   },
   "day": {
    "hex": "#b05649",
    "rgb": {
     "r": 176,
     "g": 86,
     "b": 73
    },
    "hsl": {
     "h": 8,
     "s": 41,
     "l": 49
    },
    "contrast": 4.67,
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
    "hex": "#ff9abd",
    "rgb": {
     "r": 255,
     "g": 154,
     "b": 189
    },
    "hsl": {
     "h": 339,
     "s": 100,
     "l": 80
    },
    "contrast": 9.45,
    "japanese": "sakura",
    "kanji": "桜",
    "about": "cherry blossom",
    "roles": []
   },
   "day": {
    "hex": "#a7135d",
    "rgb": {
     "r": 167,
     "g": 19,
     "b": 93
    },
    "hsl": {
     "h": 330,
     "s": 80,
     "l": 36
    },
    "contrast": 6.9,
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
    "hex": "#ceb5ff",
    "rgb": {
     "r": 206,
     "g": 181,
     "b": 255
    },
    "hsl": {
     "h": 260,
     "s": 100,
     "l": 85
    },
    "contrast": 10.4,
    "japanese": "fuji",
    "kanji": "藤",
    "about": "wisteria",
    "roles": []
   },
   "day": {
    "hex": "#7741bc",
    "rgb": {
     "r": 119,
     "g": 65,
     "b": 188
    },
    "hsl": {
     "h": 266,
     "s": 49,
     "l": 50
    },
    "contrast": 6.11,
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
    "hex": "#ff795b",
    "rgb": {
     "r": 255,
     "g": 121,
     "b": 91
    },
    "hsl": {
     "h": 11,
     "s": 100,
     "l": 68
    },
    "contrast": 7.25,
    "japanese": "shu",
    "kanji": "朱",
    "about": "vermilion",
    "roles": [
     "error"
    ]
   },
   "day": {
    "hex": "#c52904",
    "rgb": {
     "r": 197,
     "g": 41,
     "b": 4
    },
    "hsl": {
     "h": 12,
     "s": 96,
     "l": 39
    },
    "contrast": 5.41,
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
    "hex": "#f19693",
    "rgb": {
     "r": 241,
     "g": 150,
     "b": 147
    },
    "hsl": {
     "h": 2,
     "s": 77,
     "l": 76
    },
    "contrast": 8.48,
    "japanese": "akane",
    "kanji": "茜",
    "about": "madder root",
    "roles": []
   },
   "day": {
    "hex": "#932a37",
    "rgb": {
     "r": 147,
     "g": 42,
     "b": 55
    },
    "hsl": {
     "h": 353,
     "s": 56,
     "l": 37
    },
    "contrast": 7.6,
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
    "hex": "#ff9e4d",
    "rgb": {
     "r": 255,
     "g": 158,
     "b": 77
    },
    "hsl": {
     "h": 27,
     "s": 100,
     "l": 65
    },
    "contrast": 9.13,
    "japanese": "kaki",
    "kanji": "柿",
    "about": "persimmon",
    "roles": [
     "urgent"
    ]
   },
   "day": {
    "hex": "#983803",
    "rgb": {
     "r": 152,
     "g": 56,
     "b": 3
    },
    "hsl": {
     "h": 21,
     "s": 96,
     "l": 30
    },
    "contrast": 6.88,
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
    "hex": "#fecb45",
    "rgb": {
     "r": 254,
     "g": 203,
     "b": 69
    },
    "hsl": {
     "h": 43,
     "s": 99,
     "l": 63
    },
    "contrast": 12.33,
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
    "hex": "#886600",
    "rgb": {
     "r": 136,
     "g": 102,
     "b": 0
    },
    "hsl": {
     "h": 45,
     "s": 100,
     "l": 27
    },
    "contrast": 5.06,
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
    "hex": "#95d873",
    "rgb": {
     "r": 149,
     "g": 216,
     "b": 115
    },
    "hsl": {
     "h": 100,
     "s": 56,
     "l": 65
    },
    "contrast": 11.0,
    "japanese": "matcha",
    "kanji": "抹茶",
    "about": "powdered green tea",
    "roles": [
     "success"
    ]
   },
   "day": {
    "hex": "#136b2d",
    "rgb": {
     "r": 19,
     "g": 107,
     "b": 45
    },
    "hsl": {
     "h": 138,
     "s": 70,
     "l": 25
    },
    "contrast": 6.3,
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
    "hex": "#6ae2c0",
    "rgb": {
     "r": 106,
     "g": 226,
     "b": 192
    },
    "hsl": {
     "h": 163,
     "s": 67,
     "l": 65
    },
    "contrast": 11.8,
    "japanese": "seiji",
    "kanji": "青磁",
    "about": "celadon",
    "roles": []
   },
   "day": {
    "hex": "#096558",
    "rgb": {
     "r": 9,
     "g": 101,
     "b": 88
    },
    "hsl": {
     "h": 172,
     "s": 84,
     "l": 22
    },
    "contrast": 6.63,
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
    "hex": "#71e3fe",
    "rgb": {
     "r": 113,
     "g": 227,
     "b": 254
    },
    "hsl": {
     "h": 191,
     "s": 99,
     "l": 72
    },
    "contrast": 12.58,
    "japanese": "mizu",
    "kanji": "水",
    "about": "water",
    "roles": []
   },
   "day": {
    "hex": "#006d91",
    "rgb": {
     "r": 0,
     "g": 109,
     "b": 145
    },
    "hsl": {
     "h": 195,
     "s": 100,
     "l": 28
    },
    "contrast": 5.55,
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
    "hex": "#67c3f7",
    "rgb": {
     "r": 103,
     "g": 195,
     "b": 247
    },
    "hsl": {
     "h": 202,
     "s": 90,
     "l": 69
    },
    "contrast": 9.55,
    "japanese": "hanada",
    "kanji": "縹",
    "about": "indigo blue",
    "roles": []
   },
   "day": {
    "hex": "#0e5785",
    "rgb": {
     "r": 14,
     "g": 87,
     "b": 133
    },
    "hsl": {
     "h": 203,
     "s": 81,
     "l": 29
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
    "hex": "#69a6ff",
    "rgb": {
     "r": 105,
     "g": 166,
     "b": 255
    },
    "hsl": {
     "h": 216,
     "s": 100,
     "l": 71
    },
    "contrast": 7.57,
    "japanese": "gunjō",
    "kanji": "群青",
    "about": "ultramarine",
    "roles": []
   },
   "day": {
    "hex": "#133daa",
    "rgb": {
     "r": 19,
     "g": 61,
     "b": 170
    },
    "hsl": {
     "h": 223,
     "s": 80,
     "l": 37
    },
    "contrast": 8.78,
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
    "hex": "#bac0fd",
    "rgb": {
     "r": 186,
     "g": 192,
     "b": 253
    },
    "hsl": {
     "h": 235,
     "s": 94,
     "l": 86
    },
    "contrast": 10.73,
    "japanese": "kikyō",
    "kanji": "桔梗",
    "about": "bellflower",
    "roles": []
   },
   "day": {
    "hex": "#504a8f",
    "rgb": {
     "r": 80,
     "g": 74,
     "b": 143
    },
    "hsl": {
     "h": 245,
     "s": 32,
     "l": 43
    },
    "contrast": 7.35,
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
    "hex": "#efe5d2",
    "rgb": {
     "r": 239,
     "g": 229,
     "b": 210
    },
    "hsl": {
     "h": 39,
     "s": 48,
     "l": 88
    },
    "contrast": 14.97,
    "japanese": "washi",
    "kanji": "和紙",
    "about": "handmade paper; text",
    "roles": [
     "text"
    ]
   },
   "day": {
    "hex": "#1c1c2c",
    "rgb": {
     "r": 28,
     "g": 28,
     "b": 44
    },
    "hsl": {
     "h": 240,
     "s": 22,
     "l": 14
    },
    "contrast": 15.96,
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
    "hex": "#d8ceba",
    "rgb": {
     "r": 216,
     "g": 206,
     "b": 186
    },
    "hsl": {
     "h": 40,
     "s": 28,
     "l": 79
    },
    "contrast": 11.99,
    "japanese": "",
    "kanji": "",
    "about": "text, one step back",
    "roles": []
   },
   "day": {
    "hex": "#393748",
    "rgb": {
     "r": 57,
     "g": 55,
     "b": 72
    },
    "hsl": {
     "h": 247,
     "s": 13,
     "l": 25
    },
    "contrast": 11.01,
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
    "hex": "#bfb59f",
    "rgb": {
     "r": 191,
     "g": 181,
     "b": 159
    },
    "hsl": {
     "h": 41,
     "s": 20,
     "l": 69
    },
    "contrast": 9.2,
    "japanese": "",
    "kanji": "",
    "about": "text, two steps back",
    "roles": [
     "soft"
    ]
   },
   "day": {
    "hex": "#4f4d5e",
    "rgb": {
     "r": 79,
     "g": 77,
     "b": 94
    },
    "hsl": {
     "h": 247,
     "s": 10,
     "l": 34
    },
    "contrast": 7.81,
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
    "hex": "#93a8c6",
    "rgb": {
     "r": 147,
     "g": 168,
     "b": 198
    },
    "hsl": {
     "h": 215,
     "s": 31,
     "l": 68
    },
    "contrast": 7.71,
    "japanese": "",
    "kanji": "",
    "about": "grey, the strongest",
    "roles": []
   },
   "day": {
    "hex": "#656473",
    "rgb": {
     "r": 101,
     "g": 100,
     "b": 115
    },
    "hsl": {
     "h": 244,
     "s": 7,
     "l": 42
    },
    "contrast": 5.51,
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
    "hex": "#6e89b1",
    "rgb": {
     "r": 110,
     "g": 137,
     "b": 177
    },
    "hsl": {
     "h": 216,
     "s": 30,
     "l": 56
    },
    "contrast": 5.23,
    "japanese": "",
    "kanji": "",
    "about": "grey",
    "roles": [
     "comment"
    ]
   },
   "day": {
    "hex": "#7e7d8b",
    "rgb": {
     "r": 126,
     "g": 125,
     "b": 139
    },
    "hsl": {
     "h": 244,
     "s": 6,
     "l": 52
    },
    "contrast": 3.84,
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
    "hex": "#4b6a97",
    "rgb": {
     "r": 75,
     "g": 106,
     "b": 151
    },
    "hsl": {
     "h": 216,
     "s": 34,
     "l": 44
    },
    "contrast": 3.39,
    "japanese": "",
    "kanji": "",
    "about": "grey, the faintest",
    "roles": [
     "faint"
    ]
   },
   "day": {
    "hex": "#9593a1",
    "rgb": {
     "r": 149,
     "g": 147,
     "b": 161
    },
    "hsl": {
     "h": 249,
     "s": 7,
     "l": 60
    },
    "contrast": 2.86,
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
    "hex": "#406499",
    "rgb": {
     "r": 64,
     "g": 100,
     "b": 153
    },
    "hsl": {
     "h": 216,
     "s": 41,
     "l": 43
    },
    "contrast": 3.11,
    "japanese": "",
    "kanji": "",
    "about": "a raised part, highest",
    "roles": []
   },
   "day": {
    "hex": "#bda989",
    "rgb": {
     "r": 189,
     "g": 169,
     "b": 137
    },
    "hsl": {
     "h": 37,
     "s": 28,
     "l": 64
    },
    "contrast": 2.17,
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
    "hex": "#2f5183",
    "rgb": {
     "r": 47,
     "g": 81,
     "b": 131
    },
    "hsl": {
     "h": 216,
     "s": 47,
     "l": 35
    },
    "contrast": 2.33,
    "japanese": "",
    "kanji": "",
    "about": "borders and lines",
    "roles": [
     "line",
     "tab_rest"
    ]
   },
   "day": {
    "hex": "#d0bea1",
    "rgb": {
     "r": 208,
     "g": 190,
     "b": 161
    },
    "hsl": {
     "h": 37,
     "s": 33,
     "l": 72
    },
    "contrast": 1.72,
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
    "hex": "#1e3b67",
    "rgb": {
     "r": 30,
     "g": 59,
     "b": 103
    },
    "hsl": {
     "h": 216,
     "s": 55,
     "l": 26
    },
    "contrast": 1.67,
    "japanese": "",
    "kanji": "",
    "about": "the row under the pointer",
    "roles": [
     "hover",
     "unfocus"
    ]
   },
   "day": {
    "hex": "#e2d4bc",
    "rgb": {
     "r": 226,
     "g": 212,
     "b": 188
    },
    "hsl": {
     "h": 38,
     "s": 40,
     "l": 81
    },
    "contrast": 1.39,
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
    "hex": "#132c51",
    "rgb": {
     "r": 19,
     "g": 44,
     "b": 81
    },
    "hsl": {
     "h": 216,
     "s": 62,
     "l": 20
    },
    "contrast": 1.34,
    "japanese": "",
    "kanji": "",
    "about": "panels on the background",
    "roles": [
     "surface"
    ]
   },
   "day": {
    "hex": "#f7efde",
    "rgb": {
     "r": 247,
     "g": 239,
     "b": 222
    },
    "hsl": {
     "h": 41,
     "s": 61,
     "l": 92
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
    "hex": "#091e3b",
    "rgb": {
     "r": 9,
     "g": 30,
     "b": 59
    },
    "hsl": {
     "h": 215,
     "s": 74,
     "l": 13
    },
    "contrast": 1.12,
    "japanese": "",
    "kanji": "",
    "about": "between ground1 and ground3",
    "roles": [
     "raised"
    ]
   },
   "day": {
    "hex": "#eee3cf",
    "rgb": {
     "r": 238,
     "g": 227,
     "b": 207
    },
    "hsl": {
     "h": 39,
     "s": 48,
     "l": 87
    },
    "contrast": 1.2,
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
    "hex": "#041228",
    "rgb": {
     "r": 4,
     "g": 18,
     "b": 40
    },
    "hsl": {
     "h": 217,
     "s": 82,
     "l": 9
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
    "hex": "#e4d6bd",
    "rgb": {
     "r": 228,
     "g": 214,
     "b": 189
    },
    "hsl": {
     "h": 38,
     "s": 42,
     "l": 82
    },
    "contrast": 1.36,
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
    "hex": "#fdf9f0",
    "rgb": {
     "r": 253,
     "g": 249,
     "b": 240
    },
    "hsl": {
     "h": 42,
     "s": 76,
     "l": 97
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
