/* ======================= PowerPoint for the web: title bar, tab-row buttons, Viewing mode, new ribbon commands ======================= */
SV.undo='<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>';SV.redo='<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>';SV.cut='<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.500 16L17 4M15.500 16L7 4"/>';SV.minus='<path d="M5 12h14"/>';
const WEB={mode:"edit",theme:store.get("uiTheme","system"),simple:!!store.get("ribSimple",false),lastPen:store.get("lastPen","penBlack")};
function viewOnly(quiet){if(WEB.mode!=="view")return false;if(!quiet)toast(T("You're in Viewing mode. Switch to Editing to make changes."),T("Editing"),()=>setMode("edit"),5000);return true}
function applyTheme(){const r=document.documentElement;if(WEB.theme==="light"||WEB.theme==="dark")r.dataset.theme=WEB.theme;else delete r.dataset.theme}
function setSimple(on){WEB.simple=!!on;store.set("ribSimple",WEB.simple);document.body.classList.toggle("ribsimple",WEB.simple);requestAnimationFrame(()=>{if(view==="editor"){layoutStage();drawSel()}})}
function setRibMin(on){document.body.classList.toggle("ribmin",!!on);store.set("ribmin",!!on);requestAnimationFrame(()=>{if(view==="editor"){layoutStage();drawSel()}})}
function ribbonOptions(a){openPop(a,p=>{mlab(p,"Ribbon layout");mi(p,(WEB.simple?"   ":"✓ ")+T("Classic ribbon"),()=>setSimple(false));mi(p,(WEB.simple?"✓ ":"   ")+T("Single-line ribbon"),()=>setSimple(true));
  msep(p);mlab(p,"Show ribbon");const min=document.body.classList.contains("ribmin");mi(p,(min?"   ":"✓ ")+T("Always show"),()=>setRibMin(false));mi(p,(min?"✓ ":"   ")+T("Show tabs only"),()=>setRibMin(true),{k:"⌥⌘R"})},{force:true,right:true})}
function settingsMenu(a){openPop(a,p=>{mlab(p,"Theme");for(const [k,l] of[["system","Use system setting"],["light","Light"],["dark","Dark"]])mi(p,(WEB.theme===k?"✓ ":"   ")+T(l),()=>{WEB.theme=k;store.set("uiTheme",k);applyTheme()});
  msep(p);mlab(p,"Ribbon layout");mi(p,(WEB.simple?"   ":"✓ ")+T("Classic ribbon"),()=>setSimple(false));mi(p,(WEB.simple?"✓ ":"   ")+T("Single-line ribbon"),()=>setSimple(true));
  msep(p);mi(p,"Keyboard Shortcuts",shortcutsModal,{icon:"check"});mi(p,"Help",helpModal,{icon:"check"});
  const d=document.createElement("div");d.className="hint";d.style.cssText="padding:6px 10px 4px;max-width:280px";d.textContent=T("Your presentations are saved on this computer only.");p.append(d)},{force:true,right:true})}
/* ---------- Editing / Viewing ---------- */
function setMode(m){WEB.mode=m==="view"?"view":"edit";const v=WEB.mode==="view";document.body.classList.toggle("viewing",v);$("modeLab").textContent=T(v?"Viewing":"Editing");
  const mb=$("modeBtn");mb.querySelector("svg").innerHTML=v?'<path d="M2.500 12s3.500-6.500 9.500-6.500S21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>':'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>';
  $("notes").readOnly=v;$("deckTitle").readOnly=v;if(v){const ae=document.activeElement;if(ae?.isContentEditable)ae.blur();setSel([]);setDrawMode(null);if(eraseMode)setErase(false);painterOff();if(!$("sorter").hidden)closeSorter();if(masterMode)exitMaster()}
  requestAnimationFrame(()=>{if(view==="editor"){layoutStage();drawSel()}});ribbonSync()}
function modeMenu(a){openPop(a,p=>{const add=(k,l,sub,ic)=>{const b=mi(p,l,()=>setMode(k),{icon:ic});if(WEB.mode===k)b.classList.add("on");const h=document.createElement("div");h.className="hint";h.style.cssText="padding:0 10px 6px 36px;font-size:11.5px";h.textContent=T(sub);p.append(h)};
  add("edit","Editing","Make changes to the presentation","tone");add("view","Viewing","Read and present only; nothing can change","eye")},{force:true,right:true})}
const RO_OK=new Set(["fileMenu","save","saveCopy","exportPdf","exportNotesPdf","exportHandouts","exportPng","openFile","newDeck","versions","find","findMenu","fromStart","fromCurrent","presenterView","customShow","viewNormal","viewSorter","viewReading","zoomMenu","fit","zoomIn","zoomOut","toggleNotes","ruler","rulerMenu","gridlines","guides","toggleRibbon","ribbonOptions","toggleThumbs","modeMenu","ask","helpPane","support","feedback","shortcuts","whatsNew","showComments","prevComment","nextComment","accessibility","copy","selectAll","selectMenu","previewTrans","previewAnim","animPane","proofMenu","drawRuler"]);
function wireViewing(){
  $("slideWrap").addEventListener("pointerdown",e=>{if(WEB.mode!=="view")return;if(e.target.closest("a"))return;e.stopPropagation();e.preventDefault()},true);
  $("slideWrap").addEventListener("dblclick",e=>{if(WEB.mode==="view"){e.stopPropagation();e.preventDefault()}},true);
  $("slideWrap").addEventListener("contextmenu",e=>{if(WEB.mode==="view"){e.stopPropagation();e.preventDefault()}},true);
  $("thumbs").addEventListener("pointerdown",e=>{if(WEB.mode!=="view")return;const t=e.target.closest(".th");e.stopPropagation();if(e.button!==0)return;const all=[...$("thumbs").querySelectorAll(".th:not(.mth0)")];const i=all.indexOf(t);if(i>=0)go(i)},true);
  $("thumbs").addEventListener("contextmenu",e=>{if(WEB.mode==="view"){e.stopPropagation();e.preventDefault()}},true);
  $("thumbs").addEventListener("dragstart",e=>{if(WEB.mode==="view")e.preventDefault()},true);
  addEventListener("drop",e=>{if(WEB.mode==="view"&&view==="editor"){e.preventDefault();e.stopPropagation();viewOnly()}},true);
  addEventListener("paste",e=>{if(WEB.mode==="view"&&view==="editor"&&!e.target.closest?.("input,textarea:not([readonly])")){e.preventDefault();e.stopPropagation();viewOnly()}},true);
}
/* ---------- Present ▾, Share ▾ ---------- */
function presentMenu(a){openPop(a,p=>{mi(p,"From Beginning",()=>present(0),{icon:"play",k:"F5"});mi(p,"From Current Slide",()=>present(cur),{icon:"play",k:"⌘↩"});mi(p,"Presenter View",()=>present(cur,true),{icon:"screen",k:"⌥↩"});msep(p);mi(p,"Custom Slide Show…",customShowModal,{icon:"play"})},{force:true,right:true})}
function shareMenu(a){openPop(a,p=>{const h=document.createElement("div");h.className="hint";h.style.cssText="padding:8px 10px 6px;max-width:300px;white-space:normal";h.textContent=T("Share links and co-authoring need a cloud account, which this app doesn't use. Download a copy and send it instead:");p.append(h);
  mlab(p,"Download a copy");mi(p,"PowerPoint (.pptx)",exportPPTX,{icon:"pptx",k:"⇧⌘S"});mi(p,"PDF",exportPDF,{icon:"pdf"});mi(p,"PDF with speaker notes",()=>exportPDFKind("notes"),{icon:"pdf"});mi(p,"PDF handouts (3 per page)",()=>exportPDFKind("h3"),{icon:"pdf"});mi(p,"PDF handouts (6 per page)",()=>exportPDFKind("h6"),{icon:"pdf"});
  mi(p,"PNG images (.zip)",()=>exportPNG(false),{icon:"png"});mi(p,"Current slide as PNG",()=>exportPNG(true),{icon:"png"});mi(p,"Outline (.md)",exportMD,{icon:"md"});mi(p,"Deck file (.json) to reopen later",exportJSON,{icon:"json"});
  msep(p);mi(p,"Copy outline as text",async()=>{try{await navigator.clipboard.writeText(deckMD());toast(T("Outline copied."))}catch{toast(T("Couldn't copy. Use Outline (.md) instead."))}},{icon:"copy"})},{force:true,right:true})}
function customShowModal(){const box=document.createElement("div");box.style.whiteSpace="normal";const prev=new Set(store.get("customShow_"+deck.id,[]));
  box.innerHTML=`<p class="hint" style="margin:0 0 8px">${esc(T("Pick the slides to present, in deck order. Hidden slides can be picked too."))}</p><div class="csl"></div>`;const l=box.querySelector(".csl");
  deck.slides.forEach((s,i)=>{const r=document.createElement("label");r.className="csr";r.innerHTML=`<input type="checkbox" data-i="${i}"${prev.size?(prev.has(s.id)?" checked":""):(s.hidden?"":" checked")}> <span class="k">${i+1}</span> <span data-no-i18n></span>`;r.lastElementChild.textContent=stripTags(s.title||"")||T("(no title)");l.append(r)});
  modal(T("Custom Slide Show"),box,[[T("Cancel"),()=>{$("modal").hidden=true}],[T("Show"),()=>{const pick=[...l.querySelectorAll("input:checked")].map(x=>+x.dataset.i);if(!pick.length){toast(T("Pick at least one slide."));return}store.set("customShow_"+deck.id,pick.map(i=>deck.slides[i].id));$("modal").hidden=true;present.only=pick;try{present(pick[0])}finally{present.only=null}},true]])}
/* ---------- Home ---------- */
function undoMenu(a){openPop(a,p=>{mi(p,"Undo",undo,{icon:"undo",k:"⌘Z",disabled:!hist.u.length});mi(p,"Redo",redo,{icon:"redo",k:"⌘Y",disabled:!hist.r.length})},{force:true})}
function clipMenu(a){openPop(a,p=>{mi(p,"Paste",()=>CMD.paste.run(),{icon:"copy",k:"⌘V"});mi(p,"Cut",()=>CMD.cut.run(),{icon:"cut",k:"⌘X"});mi(p,"Copy",()=>CMD.copy.run(),{icon:"copy",k:"⌘C"});msep(p);mi(p,"Format Painter",()=>painterStart(false),{icon:"wand",k:"⌥⌘C"})},{force:true})}
function deleteCmd(){if(viewOnly())return;const ed=editingEl();if(ed){toast(T("Press Delete to remove text. To delete the whole box, press Esc first."));return}if(SEL.length){delSel();return}delSlide()}
function caseOf(t,k){if(k==="upper")return t.toUpperCase();if(k==="lower")return t.toLowerCase();if(k==="title")return t.toLowerCase().replace(/(^|[\s\-–—(“"'])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());return t.toLowerCase().replace(/(^\s*\p{L})|([.!?]\s+\p{L})/gu,m=>m.toUpperCase())}
function caseHtml(h,k){const t=document.createElement("template");t.innerHTML=String(h||"");const w=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT);let n;const all=[];while(n=w.nextNode())all.push(n);if(k==="sentence"){const txt=all.map(x=>x.nodeValue).join("\u0001");const out=caseOf(txt,k).split("\u0001");all.forEach((x,i)=>x.nodeValue=out[i]??x.nodeValue)}else all.forEach(x=>x.nodeValue=caseOf(x.nodeValue,k));return sanitizeInline(t.innerHTML)}
function changeCase(k){if(viewOnly())return;const ed=editingEl();const sl=getSelection();
  if(ed&&sl.rangeCount&&!sl.isCollapsed){const txt=sl.toString();document.execCommand("insertText",false,caseOf(txt,k));return}
  const tg=paraTargets().filter(t=>t.field==null);if(!tg.length){toast(T("Select text, or select a text box, first."));return}const s=curS();objEdit(()=>{for(const t of tg){const r=tgParas(s,t);r?.o.paras.forEach(p=>p.html=caseHtml(p.html,k))}})}
function moreFont(a){const sl=getSelection();const ed=editingEl();const rng=ed&&sl.rangeCount?sl.getRangeAt(0).cloneRange():null;const back=()=>{if(ed&&rng&&ed.isConnected){ed.focus();const s2=getSelection();s2.removeAllRanges();s2.addRange(rng)}};
  openPop(a,p=>{mlab(p,"More Font Options");mi(p,"Strikethrough",()=>{back();CMD.strike.run()});mi(p,"Superscript",()=>{back();CMD.superscript.run()});mi(p,"Subscript",()=>{back();CMD.subscript.run()});mi(p,"Clear All Formatting",()=>{back();CMD.clearFmt.run()});
    msep(p);mlab(p,"Change Case");for(const [k,l] of[["sentence","Sentence case."],["lower","lowercase"],["upper","UPPERCASE"],["title","Capitalize Each Word"]])mi(p,l,()=>{back();changeCase(k)}).dataset.noI18n=""},{force:true})}
function bulletsMenu(a,numFirst){const st=paraState();openPop(a,p=>{mlab(p,numFirst?"Numbering Library":"Bullet Library");const row=(k,l)=>{const b=mi(p,(st?.list===k?"✓ ":"   ")+T(l),()=>{if(st?.list===k&&k!=="none")return;k==="none"?(st&&st.list!=="none"&&listCmd(st.list)):listCmd(k)});return b};
  if(numFirst){row("num","1. 2. 3. Numbering");row("bul","• Bullets")}else{row("bul","• Bullets");row("num","1. 2. 3. Numbering")}row("none","None");
  msep(p);mi(p,"Increase List Level",()=>lvlCmd(1),{icon:"plus"});mi(p,"Decrease List Level",()=>lvlCmd(-1),{icon:"minus"})},{force:true})}
function alignMenu(a){const st=paraState();openPop(a,p=>{mlab(p,"Text Alignment");for(const [k,l,kb] of[["left","Align Left","⌘L"],["center","Center","⌘E"],["right","Align Right","⌘R"],["justify","Justify","⌘J"]])mi(p,(st?.align===k?"✓ ":"   ")+T(l),()=>alignCmd(k),{k:kb})},{force:true})}
function moreParagraph(a){const st=paraState();openPop(a,p=>{mlab(p,"Line Spacing");for(const v of[1,1.15,1.5,2,2.5,3])mi(p,(st&&Math.abs((st.ls||1)-v)<.01?"✓ ":"   ")+v.toFixed(v===1.15?2:1),()=>lsCmd(v)).dataset.noI18n="";
  msep(p);mlab(p,"Align Text");for(const [k,l] of[["top","Top"],["middle","Middle"],["bottom","Bottom"]])mi(p,(st?.valign===k?"✓ ":"   ")+T(l),()=>valignCmd(k));
  msep(p);mlab(p,"Text Alignment");for(const [k,l] of[["left","Align Left"],["center","Center"],["right","Align Right"],["justify","Justify"]])mi(p,(st?.align===k?"✓ ":"   ")+T(l),()=>alignCmd(k));
  msep(p);mi(p,"Increase List Level",()=>lvlCmd(1),{icon:"plus"});mi(p,"Decrease List Level",()=>lvlCmd(-1),{icon:"minus"})},{force:true})}
function findMenu(a){openPop(a,p=>{mi(p,"Find",findReplace,{icon:"search",k:"⌘F"});mi(p,"Replace",()=>CMD.replace.run(),{k:"⇧⌘H"});msep(p);mi(p,"Select All",()=>setSel(allItems()),{k:"⌘A"});mi(p,"Selection Pane…",()=>selectMenu(a),{stay:true})},{force:true})}
function infoPop(a,title,text,btn){openPop(a,p=>{mlab(p,title);const d=document.createElement("div");d.className="hint";d.style.cssText="padding:4px 10px 8px;max-width:300px;white-space:normal;line-height:1.45";d.textContent=T(text);p.append(d);if(btn){const b=document.createElement("button");b.className="btn sm pri";b.style.margin="0 10px 8px";b.textContent=T(btn[0]);b.onclick=()=>{closePop();btn[1]()};p.append(b)}},{force:true})}
/* Designer: other layouts for this slide, rendered live; Claude for more ideas */
function designerPane(a){const s=deck.slides[cur];if(!s)return;openPop(a,p=>{mlab(p,"Design Ideas");const g=document.createElement("div");g.className="lgrid";
  const ids=(s.free?[["free","Original design"],...LAYOUTS]:LAYOUTS).filter(([id])=>id!==s.layout&&id!=="title"&&id!=="section"||(cur===0&&id==="title"));
  const good=ids.filter(([id])=>{try{const c=toLayout(clone(s),id);return id==="free"||stripTags(c.title||"").trim()||c.bullets?.length||c.items?.length||c.cols?.length}catch{return false}}).slice(0,6);
  for(const [id,name] of good){const b=document.createElement("button");const tw=document.createElement("div");tw.className="tw";tw.append(thumb(toLayout(clone(s),id),th(),144));b.append(tw);b.insertAdjacentHTML("beforeend",`<span>${esc(T(name))}</span>`);
    b.onclick=()=>{if(viewOnly())return;checkpoint();toLayout(s,id);closePop();changed(true);toast(T("Design applied."),"Undo",undo)};g.append(b)}
  p.append(g);settle(g);msep(p);
  mi(p,"More ideas from Claude (Visualize Slide)",()=>CMD.visualSlide.run(),{icon:"wand"});mi(p,"Design All Slides with Claude",()=>CMD.designAll.run(),{icon:"wand"})},{force:true,right:true})}
/* ---------- Insert ---------- */
const SYMBOLS="© ® ™ € £ ¥ ¢ ° ± × ÷ ≠ ≈ ≤ ≥ ∞ √ ∑ π µ Ω α β γ δ Δ λ θ → ← ↑ ↓ ↔ ⇒ • · … – — § ¶ † ‡ ‰ ½ ¼ ¾ ✓ ✗ ★ ☆ ♥ ◆ ■ □ ● ○".split(" ");
function symbolPop(a){const ed=editingEl();const sl=getSelection();const rng=ed&&sl.rangeCount?sl.getRangeAt(0).cloneRange():null;if(!ed){toast(T("Click in the text where the symbol should go, then choose Symbol."));return}
  openPop(a,p=>{mlab(p,"Symbol");const g=document.createElement("div");g.className="symg";for(const c of SYMBOLS){const b=document.createElement("button");b.textContent=c;b.title=c;b.dataset.noI18n="";b.onmousedown=e=>e.preventDefault();b.onclick=()=>{closePop();if(!ed.isConnected)return;ed.focus();const s2=getSelection();s2.removeAllRanges();if(rng)s2.addRange(rng);document.execCommand("insertText",false,c)};g.append(b)}p.append(g)},{force:true})}
/* ---------- Draw ---------- */
const PENS={penBlack:["1D1D1F",1],penRed:["E5484D",1],penHl:["FFE066",.45]};
function penClick(id,a){const [c,al]=PENS[id];const armed=drawMode?.kind==="ink"&&drawMode.alpha===al&&(al<1||drawMode.color===c||WEB.penColor?.[id]===drawMode.color);
  if(armed){penMenu(id,a);return}WEB.lastPen=id;store.set("lastPen",id);pen(WEB.penColor?.[id]||c,al)}
function penMenu(id,a){const [c0,al]=PENS[id];openPop(a,p=>{mlab(p,"Thickness");for(const [l,w] of[["Thin",2],["Medium",4],["Thick",9]])mi(p,l,()=>penW(w));
  if(al===1){msep(p);mlab(p,"Color");const g=document.createElement("div");g.className="cgrid";for(const c of["1D1D1F","E5484D","2F5BEA","2F9E44","F08C00","7048E8","FFFFFF"]){const b=document.createElement("button");b.className="sw";b.style.background="#"+c;b.title="#"+c;b.setAttribute("aria-label","#"+c);b.onclick=()=>{closePop();WEB.penColor={...(WEB.penColor||{}),[id]:c};pen(c,1)};g.append(b)}p.append(g)}
  msep(p);mi(p,"Erase All Ink on Slide",()=>CMD.clearInk.run(),{icon:"trash"})},{force:true})}
/* ---------- Animations: Effect Options, Timing, reorder ---------- */
function curAnims(){const s=deck.slides[cur];const tg=animTargets();return (s.anims||[]).filter(a=>tg.includes(a.t))}
function animOptions(a){const l=curAnims();if(!l.length){toast(T("Select an animated object first."));return}const dirOK=l.filter(x=>["fly","wipe","float"].includes(x.fx));
  openPop(a,p=>{if(dirOK.length){mlab(p,"Direction");for(const [k,lab] of DIRS)mi(p,(dirOK[0].dir===k?"✓ ":"   ")+T(lab),()=>animEdit(()=>dirOK.forEach(x=>x.dir=k)))}
    mlab(p,"Sequence");mi(p,(l[0].byPara?"   ":"✓ ")+T("As One Object"),()=>animEdit(()=>l.forEach(x=>x.byPara=false)));mi(p,(l[0].byPara?"✓ ":"   ")+T("By Paragraph"),()=>animEdit(()=>l.forEach(x=>x.byPara=true)))},{force:true})}
function animMove(d){const s=deck.slides[cur];const l=curAnims();if(!l.length){toast(T("Select an animated object first."));return}const a=s.anims;const idx=l.map(x=>a.indexOf(x)).sort((x,y)=>x-y);
  if(d<0&&idx[0]===0||d>0&&idx[idx.length-1]===a.length-1)return;animEdit(()=>{const ord=d<0?idx:[...idx].reverse();for(const i of ord){const j=i+d;[a[i],a[j]]=[a[j],a[i]]}})}
function wireAnimTiming(){const upd=(f)=>{const l=curAnims();if(!l.length){toast(T("Select an animated object first."));ribbonSync();return}if(viewOnly()){ribbonSync();return}animEdit(()=>l.forEach(f))};
  $("anStart").onchange=()=>{const v=$("anStart").value;upd(x=>x.trig=v)};
  $("anDur").onchange=()=>{const v=clamp(+$("anDur").value||.5,.1,60);upd(x=>x.dur=v)};$("anDelay").onchange=()=>{const v=clamp(+$("anDelay").value||0,0,60);upd(x=>x.delay=v)}}
/* ---------- Review: comments ---------- */
function cmSlides(){return deck.slides.map((s,i)=>(s.comments||[]).length?i:-1).filter(i=>i>=0)}
function cmGo(d){const l=cmSlides();if(!l.length){toast(T("There are no comments in this presentation."));return}const nx=d>0?(l.find(i=>i>cur)??l[0]):([...l].reverse().find(i=>i<cur)??l[l.length-1]);go(nx);openSide("cm")}
function deleteCommentsMenu(a){openPop(a,p=>{mi(p,"Delete All Comments on This Slide",()=>{const s=deck.slides[cur];if(!(s.comments||[]).length){toast(T("No comments on this slide."));return}if(viewOnly())return;checkpoint();s.comments=[];changed(true);renderSide();toast(T("Comments deleted."),"Undo",undo)},{icon:"trash"});
  mi(p,"Delete All Comments in This Presentation",()=>{if(!cmSlides().length){toast(T("There are no comments in this presentation."));return}if(viewOnly())return;checkpoint();deck.slides.forEach(s=>{if(s.comments?.length)s.comments=[]});changed(true);renderSide();toast(T("Comments deleted."),"Undo",undo)},{icon:"trash",danger:true})},{force:true})}
function showCommentsMenu(a){openPop(a,p=>{const on=!$("side").hidden&&sideTab==="cm";mi(p,(on?"✓ ":"   ")+T("Comments Pane"),()=>{if(on)closeSide();else openSide("cm");ribbonSync()});mi(p,"Next Comment",()=>cmGo(1));mi(p,"Previous Comment",()=>cmGo(-1))},{force:true})}
/* ---------- Help ---------- */
const SHORTCUTS=[["New slide","⌘M"],["Duplicate slide","⇧⌘D"],["Start from beginning","F5 / ⇧⌘↩"],["From current slide","⇧F5 / ⌘↩"],["Presenter view","⌥F5 / ⌥↩"],["Save a copy (.pptx)","⇧⌘S"],["Undo / Redo","⌘Z / ⌘Y"],["Find / Replace","⌘F / ⇧⌘H"],["Bold, italic, underline","⌘B / ⌘I / ⌘U"],["Align left, center, right, justify","⌘L / ⌘E / ⌘R / ⌘J"],["Bigger / smaller text","⌘⇧> / ⌘⇧<"],["Copy / paste formatting","⌥⌘C / ⌥⌘V (also ⇧⌘C / ⇧⌘V)"],["Group / ungroup","⌥⌘G / ⌥⇧⌘G"],["New comment","⌘⇧M"],["Search box","⌥Q"],["Ask Claude","⌘K"],["Show tabs only","⌥⌘R"],["Normal / Slide Sorter","⌘1 / ⌘2"],["Zoom in / out / fit","⌘+ / ⌘− / ⌥⌘O"],["Next object","Tab"],["In the show: next, previous, black, white, end","N / P / B / W / Esc"]];
function shortcutsModal(){const box=document.createElement("div");box.style.whiteSpace="normal";const win=!/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);
  box.innerHTML=`<p class="hint" style="margin:0 0 8px">${esc(T(win?"On Windows, use Ctrl for ⌘ and Alt for ⌥.":"On Windows, use Ctrl for ⌘ and Alt for ⌥."))}</p><table class="kbt"></table>`;const tb=box.querySelector("table");
  for(const [l,k] of SHORTCUTS){const tr=document.createElement("tr");tr.innerHTML=`<td></td><td data-no-i18n></td>`;tr.firstChild.textContent=T(l);tr.lastChild.textContent=win?k.replace(/⌘/g,"Ctrl+").replace(/⌥/g,"Alt+").replace(/⇧/g,"Shift+").replace(/↩/g,"Enter"):k;tb.append(tr)}
  modal(T("Keyboard Shortcuts"),box,[[T("Close"),()=>{$("modal").hidden=true},true]])}
function helpModal(){const box=document.createElement("div");box.style.whiteSpace="normal";box.innerHTML=`<div class="helpb"></div>`;const h=box.firstChild;
  const items=[["Where things are","The tabs and buttons are where PowerPoint for the web puts them. Type in the Search box (⌥Q) to find any command; if it isn't a button, Search hands your words to Claude."],["Ask Claude","Ask Claude (⌘K) changes the presentation for you: \"make every title dark blue\", \"add slide numbers\", \"turn slide 3 into a table\". Every change is one Undo step and is listed so you can check it."],["Your files","Open a .pptx with File > Open or drop it on the window. File > Save a Copy writes a real .pptx; slides you did not change are written back exactly as they were."],["Saving","Everything saves on this computer as you work. Nothing is uploaded."]];
  for(const [t,d] of items){const s=document.createElement("div");s.innerHTML="<b></b><p></p>";s.firstChild.textContent=T(t);s.lastChild.textContent=T(d);h.append(s)}
  modal(T("Help"),box,[[T("Keyboard Shortcuts"),()=>shortcutsModal()],[T("Close"),()=>{$("modal").hidden=true},true]])}
function whatsNewModal(){const box=document.createElement("div");box.style.whiteSpace="normal";box.innerHTML="<ul class='helpl'></ul>";const ul=box.firstChild;
  for(const t of["The window now follows PowerPoint for the web: Search box in the title bar, Present, Editing / Viewing and Share next to the tabs.","Single-line ribbon: Settings or the arrow at the right of the ribbon.","Alignment, bullets, numbering and line spacing now work in layout placeholders and in text that came from a .pptx.","Design Ideas shows other layouts for the current slide; Claude can suggest more.","Animations tab: Start, Duration, Delay, Move Earlier and Move Later."]){const li=document.createElement("li");li.textContent=T(t);ul.append(li)}
  modal(T("What's New"),box,[[T("Close"),()=>{$("modal").hidden=true},true]])}
/* ---------- thumbnails pane, status bar language ---------- */
function toggleThumbs(){const on=!document.body.classList.contains("nothumbs");document.body.classList.toggle("nothumbs",on);store.set("noThumbs",on);const b=$("thumbTg");const l=T(on?"Show thumbnails":"Hide thumbnails");b.title=l;b.setAttribute("aria-label",l);requestAnimationFrame(()=>{layoutStage();drawSel()})}
function langLabel(){try{const ui=__ZH?"zh-CN":"en-US";const lang=navigator.language||"en-US";return new Intl.DisplayNames([ui],{type:"language",languageDisplay:"standard"}).of(lang)||lang}catch{return navigator.language||"English"}}
function defineWebCommands(){
  C("undoMenu","Undo options",a=>undoMenu(a),{tab:"Home",hide:1});C("clipMenu","Clipboard",a=>clipMenu(a),{tab:"Home",kw:"paste cut copy"});
  C("delete","Delete",deleteCmd,{tab:"Home",kw:"remove delete slide object"});
  C("moreFont","More Font Options",a=>moreFont(a),{tab:"Home",kw:"strikethrough superscript subscript change case uppercase"});
  C("changeCaseUpper","Change Case: UPPERCASE",()=>changeCase("upper"),{tab:"Home",kw:"capital letters"});C("changeCaseLower","Change Case: lowercase",()=>changeCase("lower"),{tab:"Home"});C("changeCaseTitle","Change Case: Capitalize Each Word",()=>changeCase("title"),{tab:"Home"});
  C("bulletsMenu","Bullets",a=>bulletsMenu(a,false),{tab:"Home",kw:"bullet library list"});C("numberingMenu","Numbering",a=>bulletsMenu(a,true),{tab:"Home",kw:"numbered list numbering library"});
  C("alignMenu","Text Alignment",a=>alignMenu(a),{tab:"Home",kw:"align left center right justify"});C("moreParagraph","More Paragraph Options",a=>moreParagraph(a),{tab:"Home",kw:"line spacing paragraph vertical"});
  C("findMenu","Find",a=>findMenu(a),{tab:"Home",kw:"search replace select"});
  C("dictate","Dictate",a=>infoPop(a,"Dictate","Dictation needs the microphone, which this app doesn't ask for. Your computer's own dictation works in any text here: on a Mac press the Fn (Globe) key twice; on Windows press Windows+H."),{tab:"Home",kw:"voice speech microphone"});
  C("addins","Add-ins",a=>infoPop(a,"Add-ins","Office Add-ins can't run here. Ask Claude does most of what they do: write, translate, redesign, add charts and more.",["Ask Claude",()=>openAsk()]),{tab:"Home",kw:"plugins extensions"});
  C("designer","Designer",a=>designerPane(a&&a.getClientRects().length?a:rbAnchor("designer")),{tab:"Home",kw:"design ideas redesign layout suggestions",ai:1});
  C("visualSlide","Visualize Slide",()=>{if(viewOnly())return;aiSlide(SLIDE_ACTIONS.find(a=>a[0]==="visual"))},{tab:"Design",kw:"make it visual smartart diagram",ai:1});
  C("symbol","Symbol",a=>symbolPop(a),{tab:"Insert",kw:"special character copyright degree arrow"});
  C("drawTouch","Draw with Touch",()=>{if(drawMode?.kind==="ink"){setDrawMode(null);ribbonSync();return}penClick(WEB.lastPen in PENS?WEB.lastPen:"penBlack")},{tab:"Draw",on:()=>drawMode?.kind==="ink",kw:"ink pen draw"});
  C("lasso","Lasso Select",()=>{setErase(false);setDrawMode(null);setSel([]);toast(T("Drag across the slide, starting on an empty spot, to select everything inside."),null,null,3200);ribbonSync()},{tab:"Draw",kw:"select ink strokes"});
  C("eraser","Eraser",a=>{if(eraseMode){openPop(a,p=>{mi(p,"Stop Erasing",()=>setErase(false));mi(p,"Erase All Ink on Slide",()=>CMD.clearInk.run(),{icon:"trash"})},{force:true});return}setErase(true)},{tab:"Draw",on:()=>eraseMode});
  for(const id of Object.keys(PENS)){const t={penBlack:"Pen: Black",penRed:"Pen: Red",penHl:"Highlighter: Yellow"}[id];C(id,t,a=>penClick(id,a),{tab:"Draw",on:()=>drawMode?.kind==="ink"&&drawMode.alpha===PENS[id][1]&&(PENS[id][1]<1||drawMode.color===(WEB.penColor?.[id]||PENS[id][0]))})}
  C("penBlue","Blue Pen",()=>{WEB.penColor={...(WEB.penColor||{}),penBlack:"2F5BEA"};pen("2F5BEA",1)},{tab:"Draw",hide:1});
  C("drawRuler","Ruler",()=>CMD.ruler.run(),{tab:"Draw",on:()=>VIEW.rulers});
  C("rulerMenu","Ruler options",a=>openPop(a,p=>{for(const id of["ruler","gridlines","guides","snapGrid"]){const c=CMD[id];mi(p,(c.on?.()?"✓ ":"   ")+T(c.t),()=>c.run())}msep(p);mi(p,"Ruler Units",()=>CMD.rulerUnits.run())},{force:true}),{tab:"View",hide:1});
  C("animOptions","Effect Options (Animation)",a=>animOptions(a),{tab:"Animations",kw:"direction sequence by paragraph"});
  C("animEarlier","Move Earlier",()=>animMove(-1),{tab:"Animations",kw:"reorder animation"});C("animLater","Move Later",()=>animMove(1),{tab:"Animations",kw:"reorder animation"});
  C("customShow","Custom Slide Show",customShowModal,{tab:"Slide Show",kw:"present some slides subset"});
  C("reviewDeck","Review Presentation",a=>openPop(a,p=>{mi(p,"Proofread the whole presentation",()=>CMD.spelling.run(),{icon:"check"});mi(p,"Summarize",()=>CMD.summarize.run(),{icon:"wand"});mi(p,"Rehearse with Coach",()=>CMD.rehearse.run(),{icon:"play"});mi(p,"Check Accessibility",a11yCheck,{icon:"check"})},{force:true}),{tab:"Review",kw:"review proofread summarize",ai:1});
  C("proofMenu","Proofing",a=>openPop(a,p=>{mi(p,"Spelling & Grammar (Claude)",()=>CMD.spelling.run(),{icon:"check"});mi(p,"Translate…",()=>CMD.translate.run(a),{icon:"globe",stay:true});
    const d=document.createElement("div");d.className="hint";d.style.cssText="padding:6px 10px;max-width:280px;white-space:normal";d.textContent=T("Spelling is also checked as you type, in your computer's language.");p.append(d)},{force:true}),{tab:"Review",kw:"spelling language translate"});
  C("markRead","Mark All as Read",()=>{let n=0;for(const s of deck.slides)for(const c of s.comments||[])if(!c.read){c.read=1;n++}if(n)changed();toast(T(n?"All comments are marked as read.":"There are no unread comments."))},{tab:"Review"});
  C("deleteComments","Delete Comments",a=>deleteCommentsMenu(a),{tab:"Review"});C("prevComment","Previous Comment",()=>cmGo(-1),{tab:"Review"});C("nextComment","Next Comment",()=>cmGo(1),{tab:"Review"});
  C("showComments","Show Comments",a=>showCommentsMenu(a&&a.getClientRects().length?a:$("cmBtn")),{tab:"Review",on:()=>!$("side").hidden&&sideTab==="cm"});
  C("helpPane","Help",helpModal,{tab:"Help"});C("support","Contact Support",a=>infoPop(a,"Contact Support","This is a free app with no support desk. Ask Claude can explain any feature or do it for you.",["Ask Claude",()=>openAsk()]),{tab:"Help"});
  C("feedback","Feedback",a=>infoPop(a&&a.getClientRects().length?a:$("stFb"),"Feedback","There is no feedback server: nothing you do here leaves this computer. If something doesn't work the way PowerPoint does, Ask Claude may be able to do it."),{tab:"Help"});
  C("shortcuts","Keyboard Shortcuts",shortcutsModal,{tab:"Help",kw:"keys hotkeys"});C("whatsNew","What's New",whatsNewModal,{tab:"Help"});
  C("modeMenu","Editing / Viewing",a=>modeMenu(a&&a.getClientRects().length?a:$("modeBtn")),{tab:"View",kw:"read only viewing mode editing"});
  C("ribbonOptions","Ribbon Display Options",a=>ribbonOptions(a&&a.getClientRects().length?a:$("ribToggle")),{tab:"View",kw:"single-line simplified classic ribbon collapse"});
  C("toggleRibbon","Show Tabs Only",()=>setRibMin(!document.body.classList.contains("ribmin")),{tab:"View",kw:"collapse ribbon"});
  C("toggleThumbs","Hide Thumbnails",toggleThumbs,{tab:"View",kw:"slide pane thumbnails"});
  C("share","Share",a=>shareMenu(a&&a.getClientRects().length?a:$("exportBtn")),{tab:"File",kw:"download send export"});
  C("presentMenu","Present",a=>presentMenu(a&&a.getClientRects().length?a:$("presentMore")),{tab:"Slide Show",kw:"present slideshow"});
  C("reset","Reset Slide",resetSlide,{tab:"Home",kw:"reset slide placeholders formatting"});
  C("claudeMenu","Claude for this slide",a=>openPop(a,p=>{mi(p,"Ask Claude…",()=>openAsk(),{icon:"spark",k:"⌘K"});msep(p);mlab(p,"This slide");for(const x of SLIDE_ACTIONS)mi(p,x[1],()=>{if(!viewOnly())aiSlide(x)},{icon:x[4]});mi(p,"Translate this slide…",()=>langPick(a,l=>{if(!viewOnly())aiSlide(null,`Translate all text, including speaker notes, into ${l}. Keep the layout and structure.`,true)}),{icon:"globe",stay:true});msep(p);mi(p,"Write Speaker Notes for All Slides",()=>CMD.notesAllAI.run(),{icon:"notes"})},{force:true}),{tab:"Home",kw:"rewrite shorten expand tone speaker notes copilot",ai:1});
  C("editData","Edit Data",()=>{const s=deck.slides[cur];if(s.layout==="chart"||s.layout==="table")$("dataBtn").click();else{const o=flatObjs(selObjs()).find(x=>x.k==="chart");o?openObjData(o):toast(T("Select a chart, or go to a chart or table slide, first."))}},{tab:"Insert",kw:"chart data table numbers"});
  C("layoutPicture","Change Layout Picture",()=>$("imgBtn").click(),{tab:"Insert",kw:"image picture layout replace"});
  C("editMode","Editing",()=>setMode("edit"),{tab:"View",hide:1});C("viewMode","Viewing (read only)",()=>setMode("view"),{tab:"View",kw:"read only"});RO_OK.add("editMode");RO_OK.add("viewMode");
  for(const id of Object.keys(CMD))if(RO_OK.has(id))CMD[id].ro=1;
}
function wireWeb(){
  applyTheme();if(WEB.simple)document.body.classList.add("ribsimple");if(store.get("noThumbs",false))toggleThumbs();
  $("setBtn").onclick=e=>settingsMenu(e.currentTarget);$("thumbTg").onclick=toggleThumbs;$("presentMore").onclick=e=>presentMenu(e.currentTarget);$("exportBtn").onclick=e=>shareMenu(e.currentTarget);
  $("cmBtn").onclick=()=>{if($("side").hidden||sideTab!=="cm")openSide("cm");else closeSide();ribbonSync()};
  $("langLab").textContent=langLabel();$("langLab").dataset.noI18n="";
  wireViewing();wireAnimTiming();
  /* menu clicks keep the caret where it was, so paragraph and font commands still know their text */
  $("pop").addEventListener("mousedown",e=>{if(e.target.closest("button.mi,button.sw,.symg button,.lgrid button,.cgrid button"))e.preventDefault()});
  const sv=$("saved");const mo=new MutationObserver(()=>{const t=sv.textContent;sv.title=t;sv.classList.toggle("bad",/not saved|未保存/i.test(t));sv.classList.toggle("busy",/saving|正在保存/i.test(t))});mo.observe(sv,{childList:true,characterData:true,subtree:true});
  $("painterBtn").title=T("Format Painter (⌥⌘C, ⌥⌘V). To apply the formatting in more than one place, double-click Format Painter.");
  /* ⌥⌘C / ⌥⌘V format painter shortcuts (PowerPoint for the web) */
  addEventListener("keydown",e=>{if(view!=="editor"||P.on||e.isComposing||e.keyCode===229)return;const mod=e.metaKey||e.ctrlKey;if(!(mod&&e.altKey&&!e.shiftKey))return;if(e.code==="KeyC"&&SEL.length){e.preventDefault();e.stopImmediatePropagation();copyStyle();toast(T("Formatting copied. Select another object and press ⌥⌘V."))}else if(e.code==="KeyV"&&SEL.length){e.preventDefault();e.stopImmediatePropagation();if(!viewOnly())pasteStyle()}},true);
}
