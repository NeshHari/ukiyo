# xmonad

Copy `UkiyoNight.hs` to `~/.config/xmonad/lib/`, and in `xmonad.hs`:

```haskell
import qualified UkiyoNight as Ukiyo

main = xmonad def
  { normalBorderColor = Ukiyo.normalBorder
  , focusedBorderColor = Ukiyo.focusedBorder }
```

The module has every colour as a `String`, and roles such as `tab` and `urgent`.
