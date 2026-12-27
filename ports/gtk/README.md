# GTK

GTK 4 with libadwaita:

```sh
git clone https://github.com/NeshHari/ukiyo.git ~/src/ukiyo
mkdir -p ~/.config/gtk-4.0
cp ~/src/ukiyo/ports/gtk/gtk-4.0/ukiyo.css ~/.config/gtk-4.0/gtk.css
```

This replaces your own `gtk.css`, if you have one. It follows the system's light or dark style; `ukiyo-night.css` and `ukiyo-day.css` are fixed.

GTK 3: install [adw-gtk3](https://github.com/lassekongo83/adw-gtk3), choose it as the theme, and copy one file from `gtk-3.0` to `~/.config/gtk-3.0/gtk.css`.
