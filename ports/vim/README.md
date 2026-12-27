# Vim

```sh
git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo
cp -R ~/src/ukiyo/ports/vim/{colors,autoload} ~/.vim/
```

Then in `~/.vimrc`:

```vim
set termguicolors
colorscheme ukiyo-night
```

Without `termguicolors` it uses the nearest of the 256 colours. lightline and airline have a theme of the same name.
