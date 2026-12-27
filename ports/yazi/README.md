# Yazi

```sh
git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo
mkdir -p ~/.config/yazi/flavors
cp -R ~/src/ukiyo/ports/yazi/*.yazi ~/.config/yazi/flavors/
```

Then in `~/.config/yazi/theme.toml`:

```toml
[flavor]
dark = "ukiyo-night"
light = "ukiyo-day"
```
