# Build

`../index.html` is generated from the files in this folder. From this folder run:

    bash mk.sh

`mk.sh` joins the script layers (`alt_*.js`, `pw/*.js`, including the Ask Claude attach and entry modules `pw/ask_*.js`) into `alt.js`, applies them, the stylesheets and the patches to `index.orig.html` (`build.py`), then runs the store's three after-build steps (`data/i18n/apply.py`, `data/icons/apply_dock_icons.py`, `data/apply_install_prompt.py`) and checks the markers.

The build writes `$STORE_REPO/apps/slide-maker/index.html`, so it needs a checkout of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore). Paths written as `$STORE_REPO` (that checkout) and `$SCRATCH` (the folder that holds this `build/` folder, renamed `alt-ppt2`) are placeholders and must be set before building: replace them in the scripts (the Python files use them as literal text). It needs Python 3 and Node, and no network.

Checked on 2026-12-03: with the store at the commit that shipped this `index.html`, the build reproduces it and the dictionary in `../i18n/` byte for byte.

- The ribbon and menu generator (`pw/gen.py`) is not included: it reads a private inventory of the original's controls. Its output `pw/pw_data.js` is included, so the build works without it.
- `FEATURES.md` generator and tests are not included.
