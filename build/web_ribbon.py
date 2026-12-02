# PowerPoint for the web layout: title bar row, tab row (File ... Help + Comments / Present / mode / Share / Ask Claude),
# classic ribbon (default) or single-line ribbon, status bar. exec()'d by build.py (uses I, svg, esc, B, G, COL, ROW).
I.update({
 "trash":'<path d="M4 7h16M9 7V4.500h6V7M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
 "dots":'<circle cx="5.500" cy="12" r="1.300"/><circle cx="12" cy="12" r="1.300"/><circle cx="18.500" cy="12" r="1.300"/>',
 "mic":'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>',
 "addins":'<rect x="4" y="4" width="7" height="7" rx="1.200"/><rect x="13" y="4" width="7" height="7" rx="1.200"/><rect x="4" y="13" width="7" height="7" rx="1.200"/><path d="M16.500 13v7M13 16.500h7"/>',
 "designer":'<rect x="3.500" y="4.500" width="17" height="13" rx="1.500"/><path d="M7 8.500h5M7 11.500h3"/><rect x="13.500" y="8" width="4" height="6" rx=".800"/><path d="M8 21h8"/>',
 "visual":'<rect x="3.500" y="4.500" width="17" height="15" rx="1.500"/><circle cx="8.500" cy="10" r="2"/><path d="M13 9h4M13 12h4M7 15.500h10"/>',
 "share":'<path d="M14 5h5v5"/><path d="M19 5l-8 8"/><path d="M17 14v5H5V7h5"/>',
 "cloud":'<path d="M7 18a4.500 4.500 0 0 1-.700-8.950A6 6 0 0 1 18 9.500a4.250 4.250 0 0 1-.500 8.500z"/><path d="M9.500 13.500l2 2 3.500-3.500"/>',
 "gear":'<circle cx="12" cy="12" r="3"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',
 "waffle":'<circle cx="5" cy="5" r="1.500"/><circle cx="12" cy="5" r="1.500"/><circle cx="19" cy="5" r="1.500"/><circle cx="5" cy="12" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="19" cy="12" r="1.500"/><circle cx="5" cy="19" r="1.500"/><circle cx="12" cy="19" r="1.500"/><circle cx="19" cy="19" r="1.500"/>',
 "help":'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700M12 17h.01"/>',
 "support":'<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3.500" y="13" width="4" height="6" rx="1.500"/><rect x="16.500" y="13" width="4" height="6" rx="1.500"/>',
 "feedback":'<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.500h6"/>',
 "kbd":'<rect x="2.500" y="6" width="19" height="12" rx="2"/><path d="M6 10h1M9.500 10h1M13 10h1M16.500 10h1M7 14h10"/>',
 "newf":'<path d="M12 3l2.200 5.800 6.200.400-4.800 3.900 1.600 6-5.200-3.400-5.200 3.400 1.600-6L3.600 9.200l6.200-.4z"/>',
 "lasso":'<ellipse cx="12" cy="9" rx="8" ry="5" stroke-dasharray="2.500 2"/><path d="M8 13.500c-1 2.500 0 5 3 6.500"/>',
 "touch":'<path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V11M12 10V9a1.500 1.500 0 0 1 3 0v2M15 11a1.500 1.500 0 0 1 3 0v3a7 7 0 0 1-7 7c-2.500 0-4-1.500-5.500-4L4 14a1.500 1.500 0 0 1 2.500-1.500L9 15"/>',
 "omega":'<path d="M5 19h4v-2a6 6 0 1 1 6 0v2h4"/>',
 "earlier":'<path d="M12 19V5M6 11l6-6 6 6"/>',
 "later":'<path d="M12 5v14M6 13l6 6 6-6"/>',
 "prev":'<path d="M15 5l-7 7 7 7"/>',
 "next":'<path d="M9 5l7 7-7 7"/>',
 "read":'<path d="M4 5h16v11H9l-5 4z"/><path d="M8.500 10.500l2 2 4-4"/>',
 "review":'<rect x="4" y="3.500" width="13" height="17" rx="1.500"/><path d="M7.500 8h6M7.500 11.500h6M7.500 15h3"/><circle cx="17.500" cy="16.500" r="3"/><path d="M19.700 18.700L22 21"/>',
 "present":'<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M12 16v4M8 20h8"/><path d="M10 7.500l4 2.500-4 2.500z"/>',
 "edit":'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
 "eye":'<path d="M2.500 12s3.500-6.500 9.500-6.500S21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
 "thumbs":'<rect x="3.500" y="4.500" width="17" height="15" rx="1.500"/><path d="M9 4.500v15"/><path d="M15.500 9.500L13 12l2.500 2.500"/>',
 "chev":'<path d="M6 9l6 6 6-6"/>',
 "custom":'<rect x="3" y="5" width="7" height="5" rx="1"/><rect x="3" y="14" width="7" height="5" rx="1"/><path d="M13 7.500h8M13 16.500h8"/><path d="M14 11l3 1.500L14 14"/>',
 "start":'<path d="M5 5v14"/><path d="M9 5l11 7-11 7z"/>',
})
def SP(cmd,label,icon,menu,big=False,id=None,tip=None,zh=None,cls="",mid=None):
    """split button: main part runs cmd, the caret opens the menu command"""
    m = B(menu,label+" options",None,ic=True,dd=True,cls="spc"+(" big" if big else ""),tip=(tip or label)+" — "+"more options",html="",id=mid)
    return f'<span class="split{" big" if big else ""}">' + B(cmd,label,icon,big=big,id=id,tip=tip,zh=zh,cls=("spm "+cls).strip()) + m + '</span>'
def SO(x): return x.replace('class="rb', 'class="rb so',1)   # single-line only
def CO(x): return x.replace('class="rb', 'class="rb co',1)   # classic only

home = "".join([
 G("Undo", SP("undo","Undo","undo","undoMenu",big=True,tip="Undo (⌘Z)")),
 G("Clipboard", SP("paste","Paste","paste","clipMenu",big=True,tip="Paste (⌘V)"), COL(CO(B("cut","Cut","cut",cls="cmp",tip="Cut (⌘X)")),CO(B("copy","Copy","copy",cls="cmp",tip="Copy (⌘C)")),B("painter","Format Painter","brush",id="painterBtn",cls="cmp",tip="Format Painter (⌥⌘C, ⌥⌘V). To apply the formatting in more than one place, double-click Format Painter."))),
 G("Slides", zh="幻灯片", *[B("delete","Delete","trash",big=True,tip="Delete the selected objects or slide",cls="delb"),B(None,"New Slide","newslide",big=True,id="addSlideBtn",dd=True,tip="New Slide (⌘M or ⇧⌘N)"), COL(B(None,"Slide Layout","layout",id="layoutBtn",dd=True,tip="Slide Layout",cls="cmp"),B("hideSlide","Hide Slide","hide",id="hideBtn",cls="cmp"))]),
 G("Font", COL(ROW(B("fontName","Font Name",None,id="fontNameBtn",dd=True,text="Font",cls="wide"),B("fontSize","Font Size",None,id="fontSizeBtn",dd=True,text="Size",cls="mid"),B("grow","Increase Font Size","grow",ic=True,tip="Increase Font Size (⌘⇧>)"),B("shrink","Decrease Font Size","shrink",ic=True,tip="Decrease Font Size (⌘⇧<)")),
               ROW(B("bold","Bold",None,ic=True,id="rbBold",tip="Bold (⌘B)",html="<b>B</b>"),B("italic","Italic",None,ic=True,id="rbItalic",tip="Italic (⌘I)",html="<i>I</i>"),B("underline","Underline",None,ic=True,id="rbUnder",tip="Underline (⌘U)",html="<u>U</u>"),CO(B("strike","Strikethrough",None,ic=True,id="rbStrike",html="<s>S</s>")),B("highlight","Highlight Color",None,ic=True,dd=True,html='<span class="hla">ab</span>'),B("fontColor","Font Color",None,ic=True,dd=True,html='<span class="fca">A</span>'),B("moreFont","More Font Options","dots",ic=True,tip="More Font Options: strikethrough, superscript, subscript, clear formatting")))),
 G("Paragraph", COL(ROW(B("bulletsMenu","Bullet Library","bul",ic=True,dd=True,id="rbBul",tip="Bullets"),CO(B("numberingMenu","Numbering Library","num",ic=True,dd=True,id="rbNum",tip="Numbering")),CO(B("outdent","Decrease List Level","outdent",ic=True)),CO(B("indent","Increase List Level","indent",ic=True)),CO(B("lineSpacing","Line Spacing","ls",ic=True,dd=True))),
                    ROW(CO(B("alignL","Align Left","al",ic=True,id="rbAL",tip="Align Left (⌘L)")),CO(B("alignC","Center","ac",ic=True,id="rbAC",tip="Center (⌘E)")),CO(B("alignR","Align Right","ar",ic=True,id="rbAR",tip="Align Right (⌘R)")),CO(B("alignJ","Justify","aj",ic=True,id="rbAJ",tip="Justify (⌘J)")),SO(B("alignMenu","Text Alignment","al",ic=True,dd=True,id="rbAlign")),B("moreParagraph","More Paragraph Options","dots",ic=True,tip="More Paragraph Options: line spacing, vertical alignment, list level")))),
 G("Drawing", zh="绘图", *[B("shapes","Shapes","shapes",big=True,dd=True), COL(B("shapeFill","Shape Fill","fill",dd=True,cls="cmp"),B("shapeOutline","Shape Outline","outline",dd=True,cls="cmp"),B("quickStyles","Shape Styles","wand",dd=True,cls="cmp")), B("arrange","Arrange","arrange",big=True,dd=True,id="arrangeBtn")]),
 G("Editing", B("findMenu","Find","find",big=True,dd=True,tip="Find (⌘F)")),
 G("Voice", B("dictate","Dictate","mic",big=True,dd=True)),
 G("Add-ins", B("addins","Add-ins","addins",big=True,dd=True)),
 G("Designer", B("designer","Designer","designer",big=True,cls="ai",tip="Designer: design ideas for this slide")),
 G("Claude", SP("ask","Ask Claude","spark","claudeMenu",big=True,cls="ai",tip="Ask Claude to change this presentation (⌘K)")),
])
insert = "".join([
 G("Slides", B("newSlide","New Slide","newslide",big=True,dd=True,tip="New Slide (⌘M)"), zh="幻灯片"),
 G("Text", B("textBox","Text Box","textbox",big=True)),
 G("Tables", B("table","Table","table",big=True,dd=True)),
 G("Images", B("pictures","Pictures","pic",big=True,tip="Pictures: insert a picture from this device (you can also paste or drop one)")),
 G("Media", B("video","Video","video",big=True), B("audio","Audio","audio",big=True)),
 G("Illustrations", B("shapes","Shapes","shapes",big=True,dd=True), B("icons","Icons","icons",big=True,dd=True), B("smartArt","SmartArt","smart",big=True,dd=True), B("chart","Chart","chart",big=True,dd=True)),
 G("Links", B("link","Link","link",big=True,tip="Link: select text first (⌘K with text selected)")),
 G("Comments", B("newComment","New Comment","comment",big=True,tip="New Comment (⌘⇧M)")),
 G("Header & Footer", B("headerFooter","Footer","hf",big=True,tip="Header & Footer: footer, slide number, date"), COL(B("slideNumber","Slide Number","num"),B("wordArt","WordArt","wordart",dd=True))),
 G("Symbols", B("symbol","Symbol","omega",big=True,dd=True), B("equation","Equation","eq",big=True)),
])
draw = "".join([
 G("Undo", SP("undo","Undo","undo","undoMenu",big=True,tip="Undo (⌘Z)")),
 G("Drawing Tools", B("drawSelect","Select","stop",big=True,id="drawSel",tip="Select: stop drawing"), B("drawTouch","Draw with Touch","touch",big=True,tip="Draw with Touch: draw with the last pen you used"), B("lasso","Lasso Select","lasso",big=True,tip="Lasso Select: drag around objects to select them"), B("eraser","Eraser","eraser",big=True,dd=True,id="drawErase",tip="Eraser: click a stroke to remove it. Click again for more options.")),
 G("Pens", B("penBlack","Pen: Black","pen",big=True,dd=True,tip="Pen: Black. Click again for thickness and colors."), B("penRed","Pen: Red","pen",big=True,dd=True,cls="penr",tip="Pen: Red. Click again for thickness and colors."), B("penHl","Highlighter: Yellow","hl",big=True,dd=True,cls="penh",tip="Highlighter: Yellow. Click again for thickness.")),
 G("Stencils", B("drawRuler","Ruler","ruler",big=True,cls="tg",tip="Ruler: show rulers to line up your ink")),
])
design = "".join([
 G("Themes", B(None,"Themes","theme",big=True,id="themeBtn",dd=True,tip="More Themes")),
 G("Variants", B("variants","Variants","variants",big=True,dd=True,tip="More Variants: colors, fonts and logo of the theme"), B("themeColors","Colors & Fonts","theme",big=True,id="thColBtn",tip="Theme colors and fonts of the opened PowerPoint file")),
 G("Customize", B("layout","Slide Layout","layout",big=True,dd=True), B("slideSize","Slide Size","size",big=True,dd=True), B("formatBg","Background","bg",big=True,dd=True,tip="Format Background (⇧⌘2)")),
 G("Designer", B("visualSlide","Visualize Slide","visual",big=True,cls="ai",tip="Visualize Slide: Claude turns this slide's text into a visual layout"), B("designer","Design Ideas","designer",big=True,cls="ai",tip="Design Ideas: other layouts for this slide"), B("designAll","Design All Slides","spark",big=True,cls="ai",tip="Let Claude choose the best layout for every slide")),
])
transitions = "".join([
 G("Preview", B("previewTrans","Transition Preview","play",big=True)),
 '<div class="rg grow"><div class="rgb gal" id="transGal"></div><div class="rgn">Transition to This Slide</div></div>',
 G("Options", B("effectOptions","Effect Options","trans",big=True,dd=True,tip="Effect Options: direction, speed and advance")),
 G("Timing", COL('<label class="rfld"><span>Duration</span><select id="trSpd" class="s" aria-label="Duration"><option value="fast">0.50 s</option><option value="med">0.75 s</option><option value="slow">1.00 s</option></select></label>','<label class="rfld"><input type="checkbox" id="trClick"> <span>On Mouse Click</span></label>','<label class="rfld"><span>After</span><input id="trAdv" class="s" type="number" min="0" max="3600" step="0.5" placeholder="off" aria-label="Advance after seconds"><span>s</span></label>'), B("applyAllTrans","Apply To All","apply",big=True,tip="Apply Transition to All Slides",zh="应用到全部")),
])
animations = "".join([
 G("Preview", B("previewAnim","Animation Preview","play",big=True)),
 '<div class="rg grow"><div class="rgb gal" id="animGal"></div><div class="rgn">Animation</div></div>',
 G("Options", B("animOptions","Effect Options","anim",big=True,dd=True,tip="Effect Options: direction of the selected animation"), B("addAnim","Add Animation","anim",big=True,dd=True)),
 G("Timing", COL('<label class="rfld"><span>Start</span><select id="anStart" class="s" aria-label="Start"><option value="click">On Click</option><option value="with">With Previous</option><option value="after">After Previous</option></select></label>','<label class="rfld"><span>Duration</span><input id="anDur" class="s" type="number" min="0.1" max="60" step="0.25" aria-label="Animation duration in seconds"><span>s</span></label>','<label class="rfld"><span>Delay</span><input id="anDelay" class="s" type="number" min="0" max="60" step="0.25" aria-label="Animation delay in seconds"><span>s</span></label>')),
 G("Reorder", COL(B("animEarlier","Move Earlier","earlier"),B("animLater","Move Later","later"))),
 G("Animation Pane", B("animPane","Animation Pane","pane",big=True)),
])
slideshow = "".join([
 G("Start Slide Show", B("fromStart","From Beginning","start",big=True,tip="Play from Start (F5 or ⇧⌘↩)"), B("fromCurrent","From Current Slide","playcur",big=True,tip="Play from Current Slide (⇧F5 or ⌘↩)"), B("presenterView","Presenter View","pv",big=True,tip="Presenter View: notes, next slide and timer (⌥F5 or ⌥↩)"), B("customShow","Custom Slide Show","custom",big=True,dd=True,tip="Custom Slide Show: present only the slides you pick")),
 G("Set Up", B("hideSlide","Hide Slide","hide",big=True), B("rehearse","Rehearse with Coach","clock",big=True,cls="ai",tip="Rehearse: Claude reads your notes and suggests how to deliver this deck")),
])
review = "".join([
 G("Review", B("reviewDeck","Review Presentation","review",big=True,dd=True,cls="ai",tip="Review Presentation with Claude: proofread, summarize, coach")),
 G("Proofing", B("proofMenu","Proofing","abc",big=True,dd=True,tip="Proofing: spelling and grammar, translate")),
 G("Accessibility", B("accessibility","Check Accessibility","a11y",big=True)),
 G("Comments", B("markRead","Mark All as Read","read",big=True), B("versions","Show Changes","clock",big=True,tip="Show Changes: version history of this presentation"), B("newComment","New Comment","comment",big=True,tip="New Comment (⌘⇧M)"), B("deleteComments","Delete","trash",big=True,dd=True,tip="Delete comments"), B("prevComment","Previous","prev",big=True,tip="Previous comment",zh="上一条"), B("nextComment","Next","next",big=True,tip="Next comment",zh="下一条"), B("showComments","Show Comments","pane",big=True,dd=True)),
])
view = "".join([
 G("Show", B("toggleNotes","Notes","notes",big=True,id="tgNotes",cls="tg"), SP("ruler","Ruler","ruler","rulerMenu",big=True,id="tgRuler",cls="tg",tip="Ruler. The arrow has gridlines, guides and snap.")),
 G("Presentation Views", B("viewSorter","Slide Sorter","sorter",big=True,tip="Slide Sorter (⌘2)"), B("viewNormal","Normal","normal",big=True,tip="Normal (⌘1)"), B("viewReading","Reading View","reading",big=True,tip="Reading View: the slide show in this window")),
 G("Zoom", B("zoomMenu","Zoom","zoom",big=True,dd=True), B("fit","Fit to Window","fit",big=True,tip="Fit to Window (⌥⌘O)")),
 G("Master Views", B("slideMaster","Slide Master","master",big=True,id="masterBtn")),
])
helptab = "".join([
 G("Help", B("helpPane","Help","help",big=True,tip="Help: how this app works"), B("support","Contact Support","support",big=True), B("feedback","Feedback","feedback",big=True), B("shortcuts","Keyboard Shortcuts","kbd",big=True), B("whatsNew","What's New","newf",big=True)),
])
TABS = [("home","Home",home),("insert","Insert",insert),("draw","Draw",draw),("design","Design",design),("transitions","Transitions",transitions),("animations","Animations",animations),("slideshow","Slide Show",slideshow),("review","Review",review),("view","View",view),("help","Help",helptab)]
right = (f'<span class="tright">'
  f'<button class="tbtn" id="cmBtn" title="Comments">{svg("comment")}<span class="tb-label">Comments</span></button>'
  f'<span class="tsplit"><button class="tbtn" id="presentBtn" title="Present from the current slide (⌘↩)">{svg("present")}<span class="tb-label">Present</span></button><button class="tbtn car" id="presentMore" title="More presenting options" aria-label="More presenting options">{svg("chev")}</button></span>'
  f'<button class="tbtn" id="modeBtn" data-cmd="modeMenu" title="Editing: make changes. Viewing: read only.">{svg("edit")}<span class="tb-label" id="modeLab">Editing</span>{svg("chev")}</button>'
  f'<button class="tbtn share" id="exportBtn" title="Share: download a copy to send (.pptx, PDF, pictures)">{svg("share")}<span class="tb-label">Share</span>{svg("chev")}</button>'
  f'<button class="tbtn ai" id="askBtn" data-cmd="ask" title="Ask Claude (⌘K)">{svg("spark")}<span class="tb-label">Ask Claude</span></button>'
  f'</span>')
ribbon = '<div id="ribbon" hidden><div id="rtabs" role="tablist" aria-label="Ribbon tabs"><button class="rt file" id="fileTab" data-cmd="fileMenu" role="tab">File</button>' + \
  "".join(f'<button class="rt" role="tab" data-tab="{k}">{esc(n)}</button>' for k,n,_ in TABS) + \
  f'<span class="tsp"></span><button class="rt mini" id="ribToggle2" data-cmd="ribbonOptions" title="Ribbon Display Options" aria-label="Ribbon Display Options">{svg("chev")}</button>{right}</div><div id="rpanes">' + \
  "".join(f'<div class="rp" data-tab="{k}" role="tabpanel" hidden>{h}</div>' for k,n,h in TABS) + \
  f'<button class="rb ic ropt" id="ribToggle" data-cmd="ribbonOptions" title="Ribbon Display Options" aria-label="Ribbon Display Options">{svg("chev")}</button></div><div id="viewBar"><span>Viewing: you can read and present this presentation. Switch to Editing to make changes.</span><button class="btn sm" data-cmd="editMode">Editing</button></div></div>\n' + \
  '<div id="legacyBin" hidden><button id="insertBtn"></button><button id="viewBtn"></button><button id="deckAiBtn"></button><button id="slideMore"></button><button id="animBtn"></button><button id="undoBtn"></button><button id="redoBtn"></button><button id="saveBtn"></button><button id="imgBtn"></button><button id="slideAiBtn"></button><button id="dataBtn"></button><span id="qat"></span></div>'

header = f'''<header class="top gut" id="top">
    <button class="ib" id="homeBtn" title="All presentations" aria-label="All presentations" hidden>{svg("waffle")}</button>
    <span class="brand" id="brand"><i></i>PowerPoint AI Alt</span>
    <span class="appic" id="appIc" aria-hidden="true"></span>
    <input id="deckTitle" class="dtitle" hidden aria-label="File name" spellcheck="false">
    <span class="saved" id="saved"></span>
    <span class="sp"></span>
    <span class="tools" id="edTools" hidden>
      <span class="tell" id="tellWrap">{svg("find")}<input id="tellMe" placeholder="Search (Option+Q)" aria-label="Search for tools, help and more, or ask Claude" autocomplete="off" spellcheck="false"></span>
    </span>
    <span class="sp"></span>
    <span id="installSlot"></span>
    <button class="ib" id="setBtn" title="Settings" aria-label="Settings">{svg("gear")}</button>
  </header>
  {ribbon}'''

status = f'''<aside id="ask" hidden aria-label="Ask Claude">
      <div class="sh"><span class="askt">{svg("spark")}<b>Ask Claude</b></span><span style="flex:1"></span><button class="ib" id="askNew" title="New chat" aria-label="New chat"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button><button class="ib" id="askClose" aria-label="Close Ask Claude">✕</button></div>
      <div id="askLog" aria-live="polite"></div>
      <div id="askSug"></div>
      <div class="askin"><textarea id="askIn" rows="2" placeholder="Ask Claude to change this presentation…" aria-label="Message to Claude"></textarea><button class="btn pri" id="askSend">Send</button></div>
    </aside>
    <div id="sorter" hidden tabindex="0"><div class="sh"><b>Slide sorter</b><span class="hint">Drag to reorder · double-click to open · ⌫ deletes · ⌘D duplicates</span><span style="flex:1"></span><button class="btn sm pri" id="sortClose">Done</button></div><div id="sortGrid"></div></div>
    <button class="thtg" id="thumbTg" data-cmd="toggleThumbs" title="Hide thumbnails" aria-label="Hide thumbnails">{svg("thumbs")}</button>
   </div>
   <footer id="status">
     <span class="cnt" id="cnt"></span>
     <button class="sb" id="langLab" data-cmd="proofMenu" title="Proofing language"></button>
     <span style="flex:1"></span>
     <button class="sb" data-cmd="feedback" id="stFb" title="Feedback"><span class="tb-label">Feedback</span></button>
     <button class="sb" data-cmd="toggleNotes" id="stNotes" title="Notes: show or hide the notes pane">{svg("notes")}<span class="tb-label">Notes</span></button>
     <span class="vsw" role="group" aria-label="Views"><button class="sb" data-cmd="viewNormal" id="vNormal" title="Normal" aria-label="Normal">{svg("normal")}</button><button class="sb" data-cmd="viewSorter" id="vSorter" title="Slide Sorter" aria-label="Slide Sorter">{svg("sorter")}</button><button class="sb" data-cmd="fromCurrent" id="vShow" title="Slide Show" aria-label="Slide Show">{svg("present")}</button></span>
     <span class="zoomg"><button class="sb" id="zOut" title="Zoom out" aria-label="Zoom out">−</button><input type="range" id="zSlider" min="10" max="400" step="5" value="100" aria-label="Zoom"><button class="sb" id="zIn" title="Zoom in" aria-label="Zoom in">+</button><button class="sb" id="zoomLab" title="Zoom level. Click to open the Zoom menu.">100%</button><button class="sb" data-cmd="fit" id="zFit" title="Fit slide to current window" aria-label="Fit slide to current window">{svg("fit")}</button></span>
   </footer>
  </section>'''
