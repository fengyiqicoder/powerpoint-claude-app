# PowerPoint AI Alt

A free AI alternative to Microsoft PowerPoint that runs as a Claude artifact: PowerPoint for the web's layout, ribbon and shortcuts, opens and saves `.pptx` files (slides you didn't touch come back exactly as they were), presents with speaker notes and exports PDF or handouts, everything stored on your computer, with Claude built in (it writes a deck from a topic, your notes, a `.docx` or a PDF).

**Use it:** https://claude.ai/artifact/CKCAhZfduiQF7XHuseNrtb

- `index.html`: the app (single file).
- `FEATURES.md`: every control of the original, how each is implemented (code / AI / local / not possible), and the test matrix.
- `i18n/`: English and Chinese strings.
- `build/`: build script (`mk.sh`), the base file, layers (`alt_*.js`, `pw/`) and patches. Paths written as `$SCRATCH` and `$STORE_REPO` are placeholders.

Part of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore).

Unofficial. Not affiliated with, endorsed by or connected to Microsoft Corporation. "Microsoft" and "PowerPoint" are trademarks of their owner and are used only to say what this app is an alternative to. No original artwork is used.
