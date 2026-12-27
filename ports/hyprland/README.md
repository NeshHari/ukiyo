# Hyprland

Copy the file to `~/.config/hypr/`. In a `hyprland.lua`, after your own `hl.config`:

```lua
require("ukiyo-night")
```

In a `hyprland.conf`, for older versions:

```
source = ~/.config/hypr/ukiyo-night.conf
```

It sets the colours of borders, groups, shadow and background. The `.conf` also has every colour as a variable, such as `$shu`.
