#!/bin/bash
# PowerPoint AI Alt build: generate the PW chrome, concatenate layers, build, maintainer steps, verify.
set -e
cd $SCRATCH/alt-ppt2
# python3 pw/gen.py  (generator not published: it reads a private inventory; its output pw/pw_data.js is included)
cat alt_a.js alt_b.js alt_d.js alt_c.js pw/shapes.js pw/pw_theme.js pw/pw_data.js pw/pw_core.js pw/pw_act.js pw/pw_ui.js pw/pw_more.js pw/pw_r3.js pw/ask_attach.js pw/ask_attach_pw.js pw/ask_entry.js pw/ask_entry_pw.js > alt.js
echo 'try{pwInit()}catch(e){console.error("pwInit",e)}' >> alt.js
echo 'try{askEntryInit()}catch(e){console.error("askEntryInit",e)}' >> alt.js
node --check alt.js
python3 build.py
A=$STORE_REPO
(cd $A && python3 data/i18n/apply.py slide-maker && python3 data/icons/apply_dock_icons.py slide-maker && python3 data/apply_install_prompt.py slide-maker)
F=$A/apps/slide-maker/index.html
for m in DOCK_ART INSTALL_PROMPT 'st!=="installed"'; do grep -q "$m" $F || { echo "MISSING maintainer marker: $m"; exit 1; }; done
echo "build ok: $(wc -c < $F) bytes"
