#!/usr/bin/env python3
"""Rebuild apps/slide-maker/index.html from the backed-up original + PowerPoint layout patches.
Usage: python3 build.py   (then: python3 data/i18n/apply.py slide-maker)"""
import pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
import os
APP = pathlib.Path(os.environ.get("OUT","$STORE_REPO/apps/slide-maker/index.html"))
s = (HERE / "index.orig.html").read_text()

def rep(a, b, count=1):
    global s
    if s.count(a) < 1:
        raise SystemExit("patch target missing: " + a[:90])
    if count and s.count(a) != count:
        raise SystemExit(f"patch target count {s.count(a)} != {count}: " + a[:90])
    s = s.replace(a, b)

def cut(start, end, new):
    """replace from start marker through end marker (inclusive)"""
    global s
    i = s.index(start); j = s.index(end, i) + len(end)
    s = s[:i] + new + s[j:]

I = {
 "paste":'<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V3.5h6V5"/><path d="M9 11h6M9 15h4"/>',
 "cut":'<circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.5 16L17 4M15.5 16L7 4"/>',
 "copy":'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 "brush":'<path d="M4 4h12v5H4z"/><path d="M16 6.5h3v5h-8v3"/><path d="M10 14.5h2v6h-2z"/>',
 "newslide":'<rect x="3.5" y="5" width="17" height="12" rx="2"/><path d="M12 8v6M9 11h6"/><path d="M7 20h10"/>',
 "layout":'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M10 9.5v10"/>',
 "reset":'<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/>',
 "section":'<path d="M5 4v16"/><path d="M5 5h12l-3 4 3 4H5"/>',
 "data":'<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
 "grow":'<path d="M3 19l5-13 5 13M5 14h6"/><path d="M17 10V4M14 7l3-3 3 3"/>',
 "shrink":'<path d="M3 19l5-13 5 13M5 14h6"/><path d="M17 4v6M14 7l3 3 3-3"/>',
 "clear":'<path d="M4 19l5-13 5 13M6 14h6"/><path d="M15 15l6 6M21 15l-6 6"/>',
 "bul":'<circle cx="5" cy="7" r="1.3"/><circle cx="5" cy="12" r="1.3"/><circle cx="5" cy="17" r="1.3"/><path d="M9 7h11M9 12h11M9 17h11"/>',
 "num":'<path d="M4 5h1.5v4M4 9h3M4 14h3l-3 4h3"/><path d="M10 7h10M10 12h10M10 17h10"/>',
 "outdent":'<path d="M4 5h16M11 10h9M11 14h9M4 19h16M8 9.5l-4 2.5 4 2.5"/>',
 "indent":'<path d="M4 5h16M11 10h9M11 14h9M4 19h16M4 9.5l4 2.5-4 2.5"/>',
 "ls":'<path d="M10 6h10M10 12h10M10 18h10"/><path d="M5 5v14M3 7l2-2 2 2M3 17l2 2 2-2"/>',
 "al":'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
 "ac":'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',
 "ar":'<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',
 "aj":'<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
 "valign":'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 10h8M8 14h8"/>',
 "shapes":'<rect x="3.5" y="9" width="10" height="10" rx="1"/><circle cx="16" cy="8" r="5"/>',
 "textbox":'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M8 9h8M12 9v7"/>',
 "arrange":'<rect x="3" y="3" width="11" height="11" rx="1.5"/><rect x="10" y="10" width="11" height="11" rx="1.5"/>',
 "fill":'<path d="M5 14l7-9 7 9a7 7 0 0 1-14 0z"/>',
 "outline":'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M4 22h16"/>',
 "fx":'<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M8 20h12V8"/>',
 "find":'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
 "replace":'<path d="M4 7h11l-3-3M20 17H9l3 3"/>',
 "select":'<path d="M5 3l12 8-5 1.5L15 19l-2.5 1-3-6.5L5 17z"/>',
 "spark":'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 "wand":'<path d="M5 19L16 8M14 6l4 4"/><path d="M18 3v3M16.5 4.5h3M6 5v2M5 6h2M19 14v2M18 15h2"/>',
 "table":'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15"/>',
 "pic":'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>',
 "icons":'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.700 19.4l1.200-6L3.400 9.300l6-.7z"/>',
 "smart":'<rect x="3" y="4" width="7" height="5" rx="1"/><rect x="14" y="4" width="7" height="5" rx="1"/><rect x="8.5" y="15" width="7" height="5" rx="1"/><path d="M6.5 9v3h11V9M12 12v3"/>',
 "chart":'<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7"/><rect x="11" y="6" width="3" height="12"/><rect x="16" y="13" width="3" height="5"/>',
 "link":'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.700-5.700l-1 1"/><path d="M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
 "comment":'<path d="M4 5h16v11H9l-5 4z"/>',
 "hf":'<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M7 7h10M7 17h10"/>',
 "wordart":'<path d="M5 19l5-14 5 14M7 14h6"/><path d="M17 9c2 0 3 1 3 3s-1 3-3 3"/>',
 "eq":'<path d="M5 6h8l-5 6 5 6H5"/><path d="M15 12h5M17.5 9.500v5"/>',
 "video":'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 "audio":'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
 "pen":'<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',
 "hl":'<path d="M6 15l8-10 4 3-8 10z"/><path d="M4 21h8"/>',
 "eraser":'<path d="M4 16l9-10 7 6-7 8H8z"/><path d="M8 20h12"/>',
 "theme":'<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/><path d="M12 21a3 3 0 0 1 0-6h2"/>',
 "variants":'<rect x="3.5" y="5" width="7" height="14" rx="1.500"/><rect x="13.500" y="5" width="7" height="14" rx="1.500"/><path d="M5.500 9h3M15.500 9h3"/>',
 "size":'<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7 15l-1.500-3L7 9M17 9l1.500 3L17 15"/>',
 "bg":'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 15l5-5 4 4 3-3 5 5"/>',
 "play":'<path d="M7 5l12 7-12 7z"/>',
 "playcur":'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10 8.500l5 2.500-5 2.500z"/><path d="M8 20h8"/>',
 "pv":'<rect x="3" y="4" width="11" height="8" rx="1.500"/><rect x="16" y="4" width="5" height="5" rx="1"/><path d="M3 16h18M3 19.500h12"/>',
 "hide":'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><path d="M4 4l16 16"/>',
 "abc":'<path d="M3 15l3-8 3 8M4 13h4"/><path d="M12 7v8M12 11a2 2 0 1 1 0 4"/><path d="M15 19l2 2 4-5"/>',
 "a11y":'<circle cx="12" cy="5" r="2"/><path d="M5 9h14M12 9v6M8 21l4-6 4 6"/>',
 "globe":'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 "sum":'<path d="M5 5h14M5 10h14M5 15h8"/><path d="M15 17l2 2 4-4"/>',
 "clock":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 "normal":'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M8 15h13"/>',
 "sorter":'<rect x="3.500" y="4.500" width="7" height="6" rx="1"/><rect x="13.500" y="4.500" width="7" height="6" rx="1"/><rect x="3.500" y="13.500" width="7" height="6" rx="1"/><rect x="13.500" y="13.500" width="7" height="6" rx="1"/>',
 "reading":'<path d="M4 6c3-1.500 5-1.500 8 0v13c-3-1.500-5-1.500-8 0z"/><path d="M12 6c3-1.500 5-1.500 8 0v13c-3-1.500-5-1.500-8 0"/>',
 "master":'<rect x="3" y="4" width="18" height="12" rx="2"/><rect x="6" y="18" width="5" height="3" rx=".5"/><rect x="13" y="18" width="5" height="3" rx=".5"/>',
 "ruler":'<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
 "grid":'<path d="M4 9h16M4 15h16M9 4v16M15 4v16"/>',
 "guides":'<path d="M12 3v18M3 12h18"/><rect x="5" y="5" width="14" height="14" rx="1" stroke-dasharray="2 2"/>',
 "notes":'<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 "zoom":'<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5M8 10.500h5M10.500 8v5"/>',
 "fit":'<rect x="5" y="7" width="14" height="10" rx="1"/><path d="M2 5v3M2 5h3M22 5v3M22 5h-3M2 19v-3M2 19h3M22 19v-3M22 19h-3"/>',
 "anim":'<path d="M12 3l2.200 5.800 6.200.400-4.800 3.900 1.600 6-5.200-3.400-5.200 3.400 1.600-6L3.600 9.200l6.200-.4z"/>',
 "pane":'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16M16.500 9h2M16.500 13h2"/>',
 "save":'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
 "undo":'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
 "redo":'<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
 "export":'<path d="M12 15V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/>',
 "trans":'<rect x="2.500" y="6" width="9" height="12" rx="1.500"/><path d="M14 9l4 3-4 3M18 12h-4"/>',
 "more":'<path d="M6 9l6 6 6-6"/>',
 "stop":'<path d="M5 3l12 8-5 1.500L15 19l-2.500 1-3-6.500L5 17z"/>',
 "apply":'<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="13" y="4" width="8" height="6" rx="1"/><rect x="3" y="14" width="8" height="6" rx="1"/><rect x="13" y="14" width="8" height="6" rx="1"/>',
}
def svg(k): return f'<svg viewBox="0 0 24 24">{I[k]}</svg>'
def esc(t): return t.replace("&","&amp;").replace('"',"&quot;").replace("<","&lt;")
def B(cmd, label, icon=None, big=False, id=None, tip=None, dd=False, text=None, cls="", ic=False, html=None, zh=None):
    c = "rb" + (" big" if big else "") + (" ic" if ic else "") + (" dd" if dd else "") + (" "+cls if cls else "")
    a = f' id="{id}"' if id else ""
    cm = f' data-cmd="{cmd}"' if cmd else ""
    zl = f' data-no-i18n data-zh="{zh}"' if zh else ""
    inner = html if html is not None else ((svg(icon) if icon else "") + (f'<span class="rl"{zl}>{esc(text if text is not None else label)}</span>' if not ic else ""))
    if dd: inner += '<i class="car"></i>'
    zt = f' data-zht="{zh}"' if zh else ""
    return f'<button class="{c}"{a}{cm}{zt} title="{esc(tip or label)}" aria-label="{esc(label)}">{inner}</button>'
def G(name, *rows, cls="", zh=None):
    body = "".join(rows)
    zl = f' data-no-i18n data-zh="{zh}"' if zh else ""
    return f'<div class="rg {cls}"><div class="rgb">{body}</div><div class="rgn"{zl}>{esc(name)}</div></div>'
def COL(*items): return '<div class="rcol">' + "".join(items) + '</div>'
def ROW(*items): return '<div class="rrw">' + "".join(items) + '</div>'

K = "⌘"
exec((HERE / "web_ribbon.py").read_text())
# ---------- title ----------
rep("<title>AI Slide Maker</title>", "<title>PowerPoint AI Alt</title>")
# ---------- header ----------
cut('<header class="top gut" id="top">', '</header>', header)
# ---------- home: PowerPoint-style start (New / Open / Recent) + first-run import ----------
rep('''<div class="hero">
        <h1>Make a presentation</h1>
        <p>Start from a topic, your own notes or a file you already have. You review the outline before Claude writes the slides.</p>
      </div>''', '''<div class="card bring" id="bring" hidden>
        <div><b>Bring your PowerPoint files</b><p>Open any .pptx and keep working where you left off. Its design, notes, animations and comments stay, and slides you don't touch are saved back unchanged.</p></div>
        <span class="bbtn"><button class="btn pri" id="bringOpen">Open a .pptx…</button><button class="btn" id="bringSkip">Skip</button></span>
      </div>
      <div class="hero">
        <h1>New</h1>
        <div class="newrow"><button class="newc" id="blankBtn"><span class="nth"><svg viewBox="0 0 24 24"><path d="M12 7v10M7 12h10"/></svg></span>Blank Presentation</button><button class="newc" id="openBtn"><span class="nth"><svg viewBox="0 0 24 24"><path d="M4 7h6l2 2h8v9H4z"/></svg></span>Open…</button><button class="newc" id="sampleBtn"><span class="nth"><svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="11" rx="1.500"/><path d="M8 10h8M8 13h5"/></svg></span>Sample deck</button></div>
        <h2 class="h2c">Create with Claude</h2>
        <p>Start from a topic, your own notes or a file you already have. You review the outline before Claude writes the slides.</p>
      </div>''')
rep('''<div class="sec"><h2>Recent</h2><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" id="sampleBtn">Open sample deck</button><button class="btn sm" id="blankBtn">Blank presentation</button></span></div>''',
    '''<div class="sec"><h2>Recent</h2></div>''')
# ---------- editor ----------
rep('''<section id="editor" hidden>
    <aside id="rail">
      <div class="rh"><button class="btn sm" id="addSlideBtn" title="New slide (⌘M)">+ New slide</button></div>
      <div id="thumbs" tabindex="0" aria-label="Slides"></div>''', '''<section id="editor" hidden>
   <div id="edRow">
    <aside id="rail">
      <div id="thumbs" tabindex="0" aria-label="Slides"></div>''')
cut('<div class="sbar">', '''<div id="dataPanel" hidden></div>''', '''<div id="dataPanel" hidden></div>''')
rep('''<div id="notesWrap"><div class="nh"><span>Speaker notes</span></div><textarea id="notes" placeholder="Add speaker notes. You see them in presenter view, and they go into the PowerPoint file."></textarea></div>''',
    '''<div id="notesWrap"><div id="notesGrip" title="Drag to resize the notes pane"></div><textarea id="notes" aria-label="Notes" placeholder="Click to add notes"></textarea></div>''')
cut('<div id="sorter" hidden tabindex="0">', '</section>', status)

# ---------- main-script patches ----------
rep('''let popAnchor=null;''', '''let popAnchor=null,lastPt={x:240,y:140};addEventListener("pointerdown",e=>{lastPt={x:e.clientX,y:e.clientY}},true);addEventListener("contextmenu",e=>{lastPt={x:e.clientX,y:e.clientY}},true);''')
rep('''if(!anchor.isConnected&&p.style.left){const ph=p.offsetHeight;if(parseFloat(p.style.top)+ph>innerHeight-8)p.style.top=Math.max(8,innerHeight-8-ph)+"px";return}''',
    '''if(!anchor.isConnected&&p.style.left){const ph=p.offsetHeight;if(parseFloat(p.style.top)+ph>innerHeight-8)p.style.top=Math.max(8,innerHeight-8-ph)+"px";return}
  if(anchor.isConnected&&!anchor.getClientRects().length){const pw0=p.offsetWidth,ph0=p.offsetHeight;p.style.left=clamp(lastPt.x,8,Math.max(8,innerWidth-pw0-8))+"px";p.style.top=clamp(lastPt.y+4,8,Math.max(8,innerHeight-ph0-8))+"px";const f0=p.querySelector("input,textarea");if(f0)setTimeout(()=>f0.focus(),0);return}''')
rep('''$("pres").hidden=false;$("pblank").hidden=true;document.documentElement.requestFullscreen?.().catch(()=>{});''',
    '''$("pres").hidden=false;$("pblank").hidden=true;if(!present.windowed)document.documentElement.requestFullscreen?.().catch(()=>{});''')
rep('''`${cur+1} / ${deck.slides.length}`''', '''`Slide ${cur+1} of ${deck.slides.length}`''', count=2)
rep('''$("zoomLab").textContent=zoomK===1?"Fit":Math.round(slideScale*100)+"%";drawRulers()}''', '''$("zoomLab").textContent=Math.round(slideScale*100)+"%";const zs=$("zSlider");if(zs&&document.activeElement!==zs)zs.value=Math.round(slideScale*100);drawRulers()}''')
rep('''toast("AI needs the Claude app. Open AI Slide Maker in Claude to use it.")''', '''toast("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them.")''')
s = s.replace("AI Slide Maker", "PowerPoint AI Alt")
# existing mod+Enter / mod+M / F5 are extended in the ALT layer (capture phase)
rep('''  updAI();
  if(!desktop)return;''', '''  updAI();window.__capsReady=1;try{if(typeof altReady==="function")altReady()}catch(e){console.error(e)}
  if(!desktop)return;''')
rep('''new BroadcastChannel("ai-slide-maker")''', '''new BroadcastChannel("ai-slide-maker")''')

rep("""startMove(e,p,{clickEdit:was?hit:null});return}""", """startMove(e,p,{clickEdit:was||clickEdits(e,hit)?hit:null});return}""")
# owner 2026-12-03: every Claude call uses modelTier "default" (no "quick")
rep('''?"quick":"default")});''', '''?"default":"default")});''')
rep('''{label:"Proofreading",tier:"quick"}),{icon:"check"});''', '''{label:"Proofreading",tier:"default"}),{icon:"check"});''')
exec((HERE / "patch_pf.py").read_text())
css = (HERE / "alt.css").read_text() + "\n" + (HERE / "pw" / "pw.css").read_text() + "\n" + (HERE / "pw" / "ask_attach.css").read_text() + "\n" + (HERE / "pw" / "ask_entry.css").read_text() + "\n" + (HERE / "pw" / "ask_entry_pw.css").read_text()
js = (HERE / "alt.js").read_text()
i0=s.index("</style>");s=s[:i0]+css+"\n"+s[i0:]
marker = "</script>\n<script>\n/*INSTALL_PROMPT*/"
rep(marker, "</script>\n<script>\n" + js + "\n</script>\n<script>\n/*INSTALL_PROMPT*/")
exec((HERE / "rg1_patch.py").read_text())
exec((HERE / "qa_r1_patch.py").read_text())
exec((HERE / "copy_prompt_patch.py").read_text())  # shared copy: "Make your own copy" when Claude is off, 2026-12-03
APP.write_text(s)
print("built", len(s))
