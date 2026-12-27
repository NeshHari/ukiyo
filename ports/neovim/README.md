# Neovim

With lazy.nvim:

```lua
{
  "NeshHari/ukiyo",
  lazy = false,
  priority = 1000,
  init = function(plugin)
    vim.opt.rtp:append(plugin.dir .. "/ports/neovim")
  end,
  config = function()
    vim.cmd.colorscheme("ukiyo")
  end,
}
```

Without a plugin manager, copy two folders and put `vim.cmd.colorscheme("ukiyo")` in `init.lua`:

```sh
git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo
cp -R ~/src/ukiyo/ports/neovim/{colors,lua} ~/.config/nvim/
```

`ukiyo` follows `background`; `ukiyo-night` and `ukiyo-day` are fixed.

Options, with their defaults:

```lua
require("ukiyo").setup({
  transparent = false, -- no background
  italic = true,       -- comments and parameters
  bold = true,         -- definitions and headings
  terminal = true,     -- the sixteen colours of :terminal
  on_highlights = function(groups, colours)
    groups.CursorLineNr = { fg = colours.sakura }
  end,
})
```

It has highlights for treesitter, LSP, Telescope, fzf-lua, Snacks, nvim-cmp, blink.cmp, Gitsigns, Neogit, nvim-tree, neo-tree, Oil, indent-blankline, mini.nvim, Flash, Leap, which-key, Noice, nvim-notify, Lazy, Mason, render-markdown, rainbow-delimiters and nvim-dap. For lualine: `theme = "ukiyo"`.

`require("ukiyo").colours()` returns the palette.
