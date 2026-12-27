# delta

Install the [bat](../bat) theme first: delta takes the colours of code from there. Then copy the file to `~/.config/delta/`, and in `~/.gitconfig`:

```gitconfig
[include]
	path = ~/.config/delta/ukiyo-night.gitconfig
[delta]
	features = ukiyo-night
```
