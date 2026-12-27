# ls, fd, tree and lsd

They all read `LS_COLORS`. Copy the file to `~/.config/ls-colors/`, and in your shell's config:

```sh
export LS_COLORS="$(cat ~/.config/ls-colors/ukiyo-night)"
```

For zsh's completion as well: `zstyle ':completion:*' list-colors ${(s.:.)LS_COLORS}`.
