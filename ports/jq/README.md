# jq

jq reads its colours from the environment. Copy the file to `~/.config/jq/`, and in your shell's config:

```sh
export JQ_COLORS="$(cat ~/.config/jq/ukiyo-night)"
```

The colour of field names needs jq 1.7.1 or later.
