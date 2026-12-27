# Ports

One folder for each program. [The website](https://neshhari.github.io/ukiyo/#programs) has the same files, with a search.

## Add a port

1. Write a function in [`scripts/ports.py`](../scripts/ports.py) that returns the text of the file:

   ```python
   @port("bat", "{id}.tmTheme")
   def bat(f):
       return f"... {f.ground} ... {f.code.keyword} ..."
   ```

2. Add the program to [`programs.toml`](../programs.toml), and a README to its folder here.
3. Run `./build`. It needs Python 3.11.

The colours are in [`palette.toml`](../palette.toml).
