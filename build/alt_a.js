"use strict";
/*ALT_LAYER: PowerPoint layout (ribbon, status bar, shortcuts, command search) and the Ask Claude pane.
  Everything here calls the editor's existing functions; the document model is untouched. */
const TABS=["home","insert","draw","design","transitions","animations","slideshow","review","view","help"];
let rtab=store.get("rtab","home"),painter=null,eraseMode=false;
const T=s=>__tr(s);
/* Viewing mode: registered first so no editing shortcut runs while viewing */
addEventListener("keydown",e=>{if(WEB.mode!=="view"||view!=="editor"||P.on||e.isComposing||e.keyCode===229)return;const t=e.target;if(t.closest?.("#tellMe,#askIn,#modal,#pop")||(t.matches?.("input,textarea")&&!t.readOnly))return;
    const mod=e.metaKey||e.ctrlKey,kl=(e.key||"").toLowerCase();
    const nav=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","Home","End","Escape","Tab","F5","Shift","Meta","Control","Alt"].includes(e.key);
    const okMod=mod&&(["c","f","k","p","s","1","2","=","-","+","0","a","o","n"].includes(kl)||e.key==="Enter")&&!(e.shiftKey&&["v","d","n","m","h","s"].includes(kl));
    if(nav&&!mod&&e.key!=="Tab"||okMod||e.altKey&&e.code==="KeyQ"||e.key==="F5")return;
    if(e.key==="Enter"&&e.altKey)return;
    e.preventDefault();e.stopImmediatePropagation();viewOnly()},true);
function rbAnchor(cmd){return [...document.querySelectorAll(`#ribbon .rp:not([hidden]) [data-cmd="${cmd}"]`)].find(b=>b.getClientRects().length)||$("rtabs")}
function setRTab(t,keepMin){if(!TABS.includes(t))t="home";rtab=t;store.set("rtab",t);if(!keepMin)document.body.classList.remove("ribmin");
  for(const b of $("rtabs").querySelectorAll("[data-tab]")){const on=b.dataset.tab===t;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)}
  for(const p of $("ribbon").querySelectorAll(".rp"))p.hidden=p.dataset.tab!==t;
  if(t==="draw"){if(!drawMode||drawMode.kind!=="ink"){/* PowerPoint arms the last pen only when you pick one */}}
  else if(drawMode?.kind==="ink")setDrawMode(null);
  if(t!=="draw"&&eraseMode)setErase(false);
  ribbonSync();requestAnimationFrame(()=>{if(view==="editor"){layoutStage();drawSel()}})}
/* ---------- what the Font / Paragraph groups act on ---------- */
function editingEl(){const a=document.activeElement;return a&&a.isContentEditable&&$("slideBox").contains(a)?a:null}
function textObjs(){return flatObjs(selObjs()).filter(o=>o.paras)}
function selFields(){const out=[];for(const k of SEL){const n=$("slideBox").querySelector(`[data-sel="${CSS.escape(k)}"]`);if(n)out.push(...n.querySelectorAll(".fx[contenteditable],td[contenteditable]"))}return out}
function reEdit(o){if(!o)return;setTimeout(()=>{const n=$("slideBox").querySelector(`[data-sel="obj:${o.id}"]`);if(n)enterEdit(n)},20)}
function inlineAll(run){ /* apply an inline command to the whole text of every selected text container */
  const ed=editingEl();if(ed){run(ed);return true}
  const fs=selFields();if(!fs.length)return false;const keep=[...SEL];
  for(const f of fs){f.focus();const r=document.createRange();r.selectNodeContents(f);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);run(f)}
  document.activeElement?.blur?.();getSelection().removeAllRanges();setSel(keep);return true}
function fmtCmd(c){const ed=editingEl();
  if(ed){applyFmt(c);ribbonSync();return}
  const key={bold:"b",italic:"i",underline:"u",strikeThrough:"s"}[c];const list=textObjs();
  if(key&&list.length&&!selItems().some(i=>!i.o)){const v=!list[0].paras[0]?.[key];objEdit(()=>list.forEach(allParas(p=>{p[key]=v;const tag=key;p.html=p.html.replace(new RegExp(`</?${tag}>`,"g"),"")})));ribbonSync();return}
  if(!inlineAll(()=>applyFmt(c)))toast(T("Select text or a text box first."));ribbonSync()}
function execOn(cmd,val){return ed=>{document.execCommand("styleWithCSS",false,true);document.execCommand(cmd,false,val);fmtAfter(ed)}}
function colorCmd(anchor,kind){const ed=editingEl();const rng=ed&&getSelection().rangeCount?getSelection().getRangeAt(0).cloneRange():null;const list=textObjs();
  if(!ed&&!SEL.length){toast(T("Select text or a text box first."));return}
  const p0=list[0]?.paras[0];
  colorPop(anchor,kind==="color"?"Font Color":"Text Highlight Color",kind==="color"?p0?.color:null,c=>{
    if(ed&&rng&&ed.isConnected){ed.focus();const sl=getSelection();sl.removeAllRanges();sl.addRange(rng);
      if(kind==="color")execOn("foreColor","#"+(c||th().fg))(ed);else if(c)execOn("hiliteColor","#"+c)(ed);else execOn("hiliteColor","transparent")(ed);return}
    if(kind==="color"&&list.length&&!selItems().some(i=>!i.o)){objEdit(()=>list.forEach(allParas(p=>{p.color=c||th().fg})));return}
    inlineAll(kind==="color"?execOn("foreColor","#"+(c||th().fg)):execOn("hiliteColor",c?"#"+c:"transparent"))},kind==="color"?{}:{none:"No Color"})}
function paraPx(ed){const sl=getSelection();let n=sl.anchorNode;n=n?.nodeType===1?n:n?.parentElement;while(n&&n.parentElement!==ed&&n!==ed)n=n.parentElement;return parseFloat(getComputedStyle(n&&n!==ed?n:ed).fontSize)||24}
function sizeCmd(pt){const ed=editingEl();const list=textObjs();
  const inl=f=>{const sl=getSelection();if(sl.isCollapsed){const r=document.createRange();r.selectNodeContents(f);sl.removeAllRanges();sl.addRange(r)}const em=+((pt/.75)/paraPx(f)).toFixed(3);document.execCommand("styleWithCSS",false,false);document.execCommand("fontSize",false,"7");f.querySelectorAll("font[size='7']").forEach(x=>x.dataset.em=em);fmtAfter(f)};
  if(!ed&&list.length&&!selItems().some(i=>!i.o)){objEdit(()=>list.forEach(allParas(p=>{p.size=+(pt/.75).toFixed(2);p.html=p.html.replace(/font-size:[\d.]+em;?/g,"")})));ribbonSync();return}
  if(ed&&list.length===1&&getSelection().isCollapsed){const o=list[0];ed.blur();objEdit(()=>o.paras.forEach(p=>p.size=+(pt/.75).toFixed(2)));reEdit(o);ribbonSync();return}
  if(!inlineAll(inl))toast(T("Select text or a text box first."));ribbonSync()}
function stepSize(dir){const ed=editingEl();const list=textObjs();
  if(!ed&&list.length&&!selItems().some(i=>!i.o)){const cur0=list[0].paras[0]?.size*.75||18;const nx=dir>0?PT.find(v=>v>cur0+.01):[...PT].reverse().find(v=>v<cur0-.01);if(nx)sizeCmd(nx);return}
  if(!inlineAll(()=>applyFmt(dir>0?"bigger":"smaller")))toast(T("Select text or a text box first."))}
function fontCmd(f){const ed=editingEl();const list=textObjs();
  if(!ed&&list.length&&!selItems().some(i=>!i.o)){objEdit(()=>list.forEach(allParas(p=>{p.font=f})));ribbonSync();return}
  if(!inlineAll(x=>{const sl=getSelection();if(sl.isCollapsed){const r=document.createRange();r.selectNodeContents(x);sl.removeAllRanges();sl.addRange(r)}execOn("fontName",f)(x)}))toast(T("Select text or a text box first."));ribbonSync()}
/* ---------- paragraph targets: text boxes and shapes, text that came from a .pptx, and layout placeholders ---------- */
function selParaIdx(ed){const sl=getSelection();if(!sl.rangeCount)return null;const r=sl.getRangeAt(0);if(!ed.contains(r.startContainer))return null;const hit=[];[...ed.children].forEach((c,i)=>{try{if(r.intersectsNode(c))hit.push(i)}catch{}});return hit.length?hit:null}
function paraTargets(){const ed=editingEl();const s=curS();const out=[];if(!s)return out;
  if(ed){let path=null;try{path=ed.dataset.path?JSON.parse(ed.dataset.path):null}catch{}
    if(path&&ed.classList.contains("fx")){const e=getPath(s,path);if(e?.paras)out.push({path,idx:selParaIdx(ed),ed})}
    else if(path&&(ed.classList.contains("tx")||ed.classList.contains("ls"))&&s.layout!=="free")out.push({field:path.join("."),list:ed.classList.contains("ls"),ed,path});
    if(out.length)return out}
  for(const o of textObjs())out.push({obj:o});
  for(const it of selItems())if(!it.o&&it.els)for(const e of it.els)if(e.k==="ftext"&&e.paras&&!e.del)out.push({el:e});
  return out}
function tgParas(s,t){const o=t.obj||t.el||(t.path?getPath(s,t.path):null);return o?.paras?{o,ps:o.paras.filter((p,i)=>!t.idx||t.idx.includes(i))}:null}
function fieldEl(s,key){try{return build(s,th()).find(e=>e.path&&e.path.join(".")===key&&(e.k==="text"||e.k==="list"))||null}catch{return null}}
/* what the Paragraph group shows: {align, list:"bul"|"num"|"none", ls, valign} for the first target */
function paraState(){const s=curS();const t=paraTargets()[0];if(!s||!t)return null;
  if(t.field!=null){const e=fieldEl(s,t.field);if(!e)return null;return {align:e.align||"left",list:e.lst||(e.k==="list"?"bul":"none"),ls:e.ls||1,valign:e.valign||"top"}}
  const r=tgParas(s,t);const p=r?.ps[0]||r?.o.paras[0];if(!p)return null;return {align:p.align||"left",list:p.num?"num":p.bullet?"bul":"none",ls:p.ls||1,valign:r.o.valign||"top",lvl:p.lvl||0}}
function restoreEdit(t){const box=$("slideBox");if(!t?.ed||!t.path)return;setTimeout(()=>{const n=box.querySelector(`[contenteditable][data-path="${CSS.escape(JSON.stringify(t.path))}"]`);if(!n)return;n.focus();const sl=getSelection();const r=document.createRange();
  const kids=[...n.children];if(t.idx&&kids[t.idx[0]]){r.setStartBefore(kids[t.idx[0]].firstChild||kids[t.idx[0]]);const last=kids[Math.min(t.idx[t.idx.length-1],kids.length-1)];r.setEnd(last,last.childNodes.length)}else{r.selectNodeContents(n);r.collapse(false)}
  sl.removeAllRanges();sl.addRange(r);drawSel();ribbonSync()},30)}
/* fn(para) changes real paragraphs; ff(fmt,isList) changes a layout placeholder's paragraph format (slide.pf[path]) */
function paraCmd(fn,what,ff,ov){const tg=paraTargets();if(!tg.length){toast(T(what||"Click in the text, or select a text box, shape or placeholder first."));return false}
  if(viewOnly())return false;const s=curS();const ed=editingEl();const keep=[...SEL];if(ed)ed.blur();
  objEdit(()=>{for(const t of tg){if(t.field!=null){if(!ff)continue;if(!s.pf||typeof s.pf!=="object"||Array.isArray(s.pf))s.pf={};const f={...(s.pf[t.field]||{})};ff(f,t.list);for(const k of Object.keys(f))if(f[k]==null)delete f[k];if(Object.keys(f).length)s.pf[t.field]=f;else delete s.pf[t.field]}
    else{const r=tgParas(s,t);if(!r)continue;if(ov)ov(r.o);r.ps.forEach(p=>fn&&fn(p))}}});
  if(ed){const t=tg[0];if(t.path)restoreEdit(t);else if(t.obj)reEdit(t.obj)}else if(keep.length)setSel(keep);
  ribbonSync();return true}
function allParas(f){return o=>o.paras.forEach(f)}
function alignCmd(a){paraCmd(p=>{p.align=a},null,f=>{f.align=a})}
function listCmd(kind){const st=paraState();const v=st&&st.list===kind?"none":kind;
  paraCmd(p=>{p.bullet=v!=="none";p.num=v==="num"},null,(f,isList)=>{f.list=(isList?v==="bul":v==="none")?null:v})}
function lsCmd(v){paraCmd(p=>{p.ls=v},null,f=>{f.ls=v===1?null:v})}
function valignCmd(k){paraCmd(null,null,f=>{f.valign=k},o=>{if(o.k==="ftext"&&o.va0===undefined)o.va0=o.valign||"top";o.valign=k})}
function lvlCmd(d){const tg=paraTargets();if(tg.length&&tg.every(t=>t.field!=null)){toast(T("List levels work in text boxes and in text from a PowerPoint file. In this placeholder, press Tab at the start of a point instead."));return}paraCmd(p=>{p.lvl=clamp((p.lvl||0)+d,0,8)})}
/* PowerPoint puts the caret in the text on the first click on text; a click on the frame or an empty shape selects the object */
function clickEdits(e,hit){if(painter||eraseMode||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return false;const fx=e.target.closest?.(".fx[contenteditable],td[contenteditable]");if(!fx||!hit.contains(fx))return false;const o=hit._o;if(o&&o.k==="text")return true;return !!fx.textContent.trim()}
function setErase(on){eraseMode=!!on;document.body.classList.toggle("erasing",eraseMode);if(on){setDrawMode(null);toast(T("Eraser: click a pen stroke to remove it. Esc stops."),null,null,2600)}ribbonSync()}
function painterOff(){painter=null;document.body.classList.remove("painting");ribbonSync()}
function painterStart(sticky){if(painter&&!sticky){painterOff();return}const it=selItems()[0];if(!it?.o){toast(T("Select the object whose look you want to copy, then choose Format Painter."));return}
  copyStyle();painter={sticky:!!sticky,from:it.o.id};document.body.classList.add("painting");toast(T(sticky?"Format Painter is on. Click objects to paint; Esc stops.":"Format Painter: click the object to paint."),null,null,2600);ribbonSync()}
function resetSlide(){const s=curS();if(!s||masterMode)return;checkpoint();let n=0;
  const strip=h=>{const c=sanitizeInline(String(h||"").replace(/<span[^>]*>/g,"").replace(/<\/span>/g,""));if(c!==h)n++;return c};
  if(s.layout!=="free"){for(const k of["title","subtitle","quote","by","stat","statLabel"])if(s[k])s[k]=strip(s[k]);s.bullets=s.bullets.map(strip);s.cols.forEach(c=>{c.heading=strip(c.heading);c.bullets=c.bullets.map(strip)});s.items.forEach(i=>{i.title=strip(i.title);i.text=strip(i.text)});if(s.bgo){delete s.bgo;n++}if(s.hideMaster){delete s.hideMaster;n++}coerce(s,s.layout)}
  else{for(const e of s.free.els){if(e.k==="ftext"&&!e.deco)for(const p of e.paras)p.html=strip(p.html)}}
  if(!n){hist.u.pop();updUndo();toast(T("This slide already matches its layout."));return}changed(true);toast(T("Slide reset to its layout."),"Undo",undo)}
function setTransition(k){const s=deck.slides[cur];const t0=s.transition||{type:"none"};checkpoint();
  s.transition=k==="none"?{type:"none",...(t0.adv?{adv:t0.adv}:{})}:{type:k,spd:t0.spd&&t0.type!=="other"?t0.spd:"med",dir:TRANS_DIRS[k]?.[0]?.[0]||undefined,...(t0.adv?{adv:t0.adv}:{}),...(t0.click===false?{click:false}:{})};changed(true);ribbonSync();if(k!=="none")previewTransition()}
function quickAnim(cls,fx){const tg=animTargets();if(!tg.length){toast("Select an object or click into a text first.");return}
  if(fx==="none"){animEdit(()=>{const s=deck.slides[cur];s.anims=s.anims.filter(a=>!tg.includes(a.t))});ribbonSync();return}
  animEdit(()=>{const s=deck.slides[cur];for(const t of tg){s.anims=s.anims.filter(a=>a.t!==t);s.anims.push({id:uid(),t,cls,fx,dir:"b",trig:"click",dur:FX_DUR[fx],delay:0,byPara:false})}});ribbonSync();setTimeout(()=>previewAnims(true),50)}
function pen(color,alpha,lw){if(eraseMode)setErase(false);setDrawMode({kind:"ink",color,lw:lw??(drawMode?.kind==="ink"&&alpha===drawMode.alpha?drawMode.lw:alpha<1?18:4),alpha});ribbonSync()}
function penW(lw){if(drawMode?.kind==="ink"){drawMode.lw=drawMode.alpha<1?lw*3:lw;renderObar()}else pen("1D1D1F",1,lw);ribbonSync()}
function toggleNotes(){const w=$("notesWrap");w.hidden=!w.hidden;store.set("notesOff",w.hidden);ribbonSync();layoutStage();drawSel()}
function readingView(){present.windowed=true;try{present(cur)}finally{present.windowed=false}}
function newDeckBlank(){$("blankBtn").click()}
function openFilePick(){fileMode="home";$("fileIn").value="";$("fileIn").click()}
function quickStyles(anchor){const objs=flatObjs(selObjs()).filter(o=>o.k==="shape"||o.k==="text");if(!objs.length){toast(T("Select a shape or text box first."));return}const t=th();
  openPop(anchor,p=>{mlab(p,"Quick Styles");const g=document.createElement("div");g.className="cgrid";const cols=[t.accent,t.accent2,t.fg,t.muted,"C00000","00B050","0070C0","7030A0"].filter(Boolean);
    for(const mode of["fill","soft","line"])for(const c of cols){const b=document.createElement("button");b.className="sw";b.title=T(mode==="fill"?"Filled":mode==="soft"?"Light fill":"Outline")+" #"+c;b.setAttribute("aria-label",b.title);const soft=mix(c,"FFFFFF",.82);
      b.style.cssText=mode==="fill"?`background:#${c}`:mode==="soft"?`background:#${soft};border:2px solid #${c}`:`background:transparent;border:2px solid #${c}`;
      b.onclick=()=>{closePop();objEdit(()=>objs.forEach(o=>{if(mode==="fill"){o.fill=c;o.line=null;o.paras?.forEach(q=>q.color=onColor(c))}else if(mode==="soft"){o.fill=soft;o.line=c;o.lw=o.lw||2;o.paras?.forEach(q=>q.color=onColor(soft))}else{o.fill=null;o.line=c;o.lw=o.lw||2;o.paras?.forEach(q=>q.color=t.fg)}}))};g.append(b)}p.append(g);msep(p);mi(p,"Shape Effects…",()=>CMD.shapeEffects.run(anchor),{icon:"wand",stay:true})},{force:true})}
function shapeObjs(){return flatObjs(selObjs()).filter(x=>x.k==="shape"||x.k==="text")}
function needShape(){const l=shapeObjs();if(!l.length)toast(T("Select a shape or text box first."));return l}
function selectMenu(anchor){openPop(anchor,p=>{mi(p,"Select All",()=>{setSel(allItems());$("thumbs").blur()},{k:"⌘A"});mi(p,"Select Next Object",()=>cycleSel(1),{k:"Tab"});
  msep(p);mlab(p,"Selection Pane");const s=curS();const keys=allItems();if(!keys.length){const d=document.createElement("div");d.className="hint";d.style.padding="4px 10px 8px";d.textContent=T("Nothing to select on this slide yet.");p.append(d)}
  for(const k of [...keys].reverse())mi(p,targetLabel(s,k),()=>setSel([k]),{stay:false}).dataset.noI18n=""},{force:true})}
function cycleSel(d){const keys=allItems();if(!keys.length)return;const i=SEL.length?keys.indexOf(SEL[SEL.length-1]):(d>0?-1:0);setSel([keys[((i+d)%keys.length+keys.length)%keys.length]])}
function fileMenu(anchor){openPop(anchor,p=>{
  mi(p,"Home",()=>$("homeBtn").click(),{icon:"file"});mi(p,"New Presentation",async()=>{await saveNow();newDeckBlank()},{icon:"plus",k:"⌘N"});
  mi(p,"Open…",openFilePick,{icon:"import",k:"⌘O"});mi(p,"Bring your PowerPoint files…",openFilePick,{icon:"pptx"});
  mi(p,"Add slides from a file…",()=>{fileMode="append";$("fileIn").value="";$("fileIn").click()},{icon:"import"});
  msep(p);mi(p,"Save",()=>CMD.save.run(),{icon:"check",k:"⌘S"});mi(p,"Save a Copy as PowerPoint (.pptx)",exportPPTX,{icon:"pptx",k:"⇧⌘S"});
  mlab(p,"Export");mi(p,"PDF",exportPDF,{icon:"pdf",k:"⌘P"});mi(p,"PDF with speaker notes",()=>exportPDFKind("notes"),{icon:"pdf"});mi(p,"PDF handouts (3 per page)",()=>exportPDFKind("h3"),{icon:"pdf"});mi(p,"PDF handouts (6 per page)",()=>exportPDFKind("h6"),{icon:"pdf"});
  mi(p,"PNG images (.zip)",()=>exportPNG(false),{icon:"png"});mi(p,"Outline (.md)",exportMD,{icon:"md"});mi(p,"Deck file (.json) to reopen later",exportJSON,{icon:"json"});
  msep(p);mlab(p,"Info");mi(p,"Version history…",versionsModal,{icon:"clock"});mi(p,"Check Accessibility",a11yCheck,{icon:"check"});mi(p,`Slide size (${+(W*PXI).toFixed(2)} × ${+(H*PXI).toFixed(2)} in)…`,slideSizeModal,{icon:"screen"});
  const d=document.createElement("div");d.className="hint";d.style.cssText="padding:6px 10px 4px;max-width:300px";d.textContent=T("Everything is saved on this computer as you work. Save a Copy writes a real .pptx; slides you did not change are written back exactly as they were.");p.append(d)},{force:true})}
/* ---------- commands: one registry for the ribbon, shortcuts and the search box ---------- */
const CMD={};
function C(id,t,run,o={}){CMD[id]={id,t,run,...o}}
function defineCommands(){
  C("fileMenu","File",a=>fileMenu(a||$("fileTab")),{tab:"File",hide:1});
  C("save","Save",()=>{saveNow();toast(T("Saved on this computer. File > Save a Copy writes a .pptx."),T("Save .pptx"),exportPPTX,5000)},{tab:"File",kw:"store keep"});
  C("saveCopy","Save a Copy as PowerPoint (.pptx)",exportPPTX,{tab:"File",kw:"export download pptx save as"});
  C("exportPdf","Export as PDF",exportPDF,{tab:"File",kw:"print pdf"});C("exportNotesPdf","Export PDF with speaker notes",()=>exportPDFKind("notes"),{tab:"File",kw:"print notes pages"});
  C("exportHandouts","Export PDF handouts (3 per page)",()=>exportPDFKind("h3"),{tab:"File",kw:"print handout"});C("exportPng","Export PNG images (.zip)",()=>exportPNG(false),{tab:"File",kw:"picture image"});
  C("openFile","Open…",openFilePick,{tab:"File",kw:"import pptx bring"});C("newDeck","New Presentation",async()=>{await saveNow();newDeckBlank()},{tab:"File"});
  C("versions","Version History",versionsModal,{tab:"Review",kw:"restore compare"});
  C("undo","Undo",undo,{tab:"Home"});C("redo","Redo",redo,{tab:"Home"});
  C("paste","Paste",()=>{if(!pasteObjs())toast(T("Press ⌘V to paste text or pictures from other apps."))},{tab:"Home"});
  C("cut","Cut",()=>{if(!SEL.length||!copySel(true))toast(T("Select an object first, or press ⌘X in text."))},{tab:"Home"});
  C("copy","Copy",()=>{if(!SEL.length||!copySel(false))toast(T("Select an object first, or press ⌘C in text."))},{tab:"Home"});
  C("painter","Format Painter",()=>painterStart(false),{tab:"Home",kw:"copy style formatting brush"});
  C("newSlide","New Slide",a=>addSlideMenu(a&&a.getClientRects().length?a:$("addSlideBtn")),{tab:"Home",kw:"add slide"});
  C("blankSlide","New Slide (same layout)",()=>insertSlide(blankSlide(LAYOUT_IDS.includes(deck.slides[cur]?.layout)&&deck.slides[cur].layout!=="title"?deck.slides[cur].layout:"bullets")),{tab:"Home",hide:1});
  C("layout","Layout",()=>$("layoutBtn").click(),{tab:"Home",kw:"slide layout change"});
  C("reset","Reset",resetSlide,{tab:"Home",kw:"reset slide placeholders formatting"});
  C("sectionMenu","Section",a=>openPop(a,p=>{const sec=sectionAt(cur);mi(p,"Add Section",()=>addSection(cur),{icon:"flag"});mi(p,"Rename Section",()=>{const r=sectionRanges().find(x=>cur>=x.i&&cur<x.end);const real=r&&deck.sections.find(x=>x.id===r.id);real?renameSection(real):toast(T("This slide is not in a section yet."))},{stay:true});
     mi(p,"Remove Section",()=>{const r=sectionRanges().find(x=>cur>=x.i&&cur<x.end);if(!r){toast(T("This slide is not in a section yet."));return}checkpoint();deck.sections=deck.sections.filter(x=>x.id!==r.id);changed(true)});mi(p,"Remove All Sections",()=>{if(!deck.sections?.length)return;checkpoint();deck.sections=[];changed(true)});
     msep(p);mi(p,"Collapse All",()=>{(deck.sections||[]).forEach(x=>x.collapsed=true);changed(true)});mi(p,"Expand All",()=>{(deck.sections||[]).forEach(x=>x.collapsed=false);changed(true)})},{force:true}),{tab:"Home",zh:"节",kw:"section"});
  C("duplicateSlide","Duplicate Slide",()=>dupSlide(),{tab:"Home",k:"⇧⌘D"});C("deleteSlide","Delete Slide",()=>delSlide(),{tab:"Home"});
  C("hideSlide","Hide Slide",()=>{const s=deck.slides[cur];checkpoint();s.hidden=!s.hidden;changed(true);ribbonSync()},{tab:"Slide Show",on:()=>!!deck?.slides[cur]?.hidden});
  C("fontName","Font",a=>openPop(a,p=>{mlab(p,"Font");const sl=getSelection();const ed=editingEl();const rng=ed&&sl.rangeCount?sl.getRangeAt(0).cloneRange():null;for(const f of [...new Set([th().hf,th().bf,...FONTS])]){const b=mi(p,f,()=>{if(ed&&rng&&ed.isConnected){ed.focus();const s2=getSelection();s2.removeAllRanges();s2.addRange(rng)}fontCmd(f)});b.dataset.noI18n="";b.querySelector("span").style.fontFamily=fontCss(f)}},{force:true}),{tab:"Home",kw:"typeface"});
  C("fontSize","Font Size",a=>openPop(a,p=>{mlab(p,"Font Size");const sl=getSelection();const ed=editingEl();const rng=ed&&sl.rangeCount?sl.getRangeAt(0).cloneRange():null;for(const v of PT.filter(v=>v>=8))mi(p,String(v),()=>{if(ed&&rng&&ed.isConnected){ed.focus();const s2=getSelection();s2.removeAllRanges();s2.addRange(rng)}sizeCmd(v)}).dataset.noI18n=""},{force:true}),{tab:"Home",kw:"text size points"});
  C("grow","Increase Font Size",()=>stepSize(1),{tab:"Home",kw:"bigger larger text"});C("shrink","Decrease Font Size",()=>stepSize(-1),{tab:"Home",kw:"smaller text"});
  C("clearFmt","Clear All Formatting",()=>{if(!inlineAll(()=>applyFmt("clear")))toast(T("Select text or a text box first."))},{tab:"Home"});
  C("bold","Bold",()=>fmtCmd("bold"),{tab:"Home"});C("italic","Italic",()=>fmtCmd("italic"),{tab:"Home"});C("underline","Underline",()=>fmtCmd("underline"),{tab:"Home"});C("strike","Strikethrough",()=>fmtCmd("strikeThrough"),{tab:"Home"});
  C("superscript","Superscript",()=>{if(!inlineAll(()=>applyFmt("superscript")))toast(T("Select text or a text box first."))},{tab:"Home"});C("subscript","Subscript",()=>{if(!inlineAll(()=>applyFmt("subscript")))toast(T("Select text or a text box first."))},{tab:"Home"});
  C("fontColor","Font Color",a=>colorCmd(a,"color"),{tab:"Home",kw:"text color"});C("highlight","Text Highlight Color",a=>colorCmd(a,"hilite"),{tab:"Home"});
  C("bullets","Bullets",()=>listCmd("bul"),{tab:"Home",kw:"list bullets",zh:"项目符号"});
  C("numbering","Numbering",()=>listCmd("num"),{tab:"Home",kw:"numbered list"});
  C("indent","Increase List Level",()=>lvlCmd(1),{tab:"Home",kw:"indent demote"});C("outdent","Decrease List Level",()=>lvlCmd(-1),{tab:"Home",kw:"outdent promote"});
  C("lineSpacing","Line Spacing",a=>{if(!paraTargets().length){paraCmd(()=>{});return}openPop(a,p=>{mlab(p,"Line Spacing");const c0=paraState()?.ls||1;for(const v of[1,1.15,1.5,2,2.5,3])mi(p,(Math.abs(c0-v)<.01?"✓ ":"   ")+v.toFixed(v===1.15?2:1),()=>lsCmd(v)).dataset.noI18n=""},{force:true})},{tab:"Home",kw:"line spacing paragraph"});
  C("alignL","Align Left",()=>alignCmd("left"),{tab:"Home"});C("alignC","Center",()=>alignCmd("center"),{tab:"Home",kw:"align center"});C("alignR","Align Right",()=>alignCmd("right"),{tab:"Home"});C("alignJ","Justify",()=>alignCmd("justify"),{tab:"Home"});
  C("alignText","Align Text",a=>{if(!paraTargets().length){paraCmd(()=>{});return}openPop(a,p=>{mlab(p,"Align Text");const v0=paraState()?.valign||"top";for(const [k,l] of[["top","Top"],["middle","Middle"],["bottom","Bottom"]])mi(p,(v0===k?"✓ ":"   ")+T(l),()=>valignCmd(k))},{force:true})},{tab:"Home",kw:"vertical align top middle bottom"});
  C("shapes","Shapes",a=>shapePicker(a),{tab:"Insert",kw:"rectangle circle arrow line star"});C("textBox","Text Box",()=>setDrawMode({kind:"text"}),{tab:"Insert"});
  C("arrange","Arrange",a=>{if(!SEL.length){toast(T("Select one or more objects first."));return}arrangePop(a)},{tab:"Home",kw:"align distribute order group rotate flip size position"});
  for(const [id,t,how] of[["alignObjL","Align Objects Left","l"],["alignObjC","Align Objects Center","c"],["alignObjR","Align Objects Right","r"],["alignObjT","Align Objects Top","t"],["alignObjM","Align Objects Middle","m"],["alignObjB","Align Objects Bottom","b"],["distH","Distribute Horizontally","dh"],["distV","Distribute Vertically","dv"]])C(id,t,()=>{if(!SEL.length){toast(T("Select one or more objects first."));return}alignSel(how)},{tab:"Arrange",hide:1});
  C("bringFront","Bring to Front",()=>zorder("front"),{tab:"Arrange",hide:1});C("sendBack","Send to Back",()=>zorder("back"),{tab:"Arrange",hide:1});C("bringFwd","Bring Forward",()=>zorder("fwd"),{tab:"Arrange",hide:1});C("sendBwd","Send Backward",()=>zorder("bwd"),{tab:"Arrange",hide:1});
  C("group","Group",groupSel,{tab:"Arrange",hide:1});C("ungroup","Ungroup",ungroupSel,{tab:"Arrange",hide:1});C("rotateR","Rotate Right 90°",()=>rotSel(90),{tab:"Arrange",hide:1});C("rotateL","Rotate Left 90°",()=>rotSel(-90),{tab:"Arrange",hide:1});C("flipH","Flip Horizontal",()=>rotSel(0,"h"),{tab:"Arrange",hide:1});C("flipV","Flip Vertical",()=>rotSel(0,"v"),{tab:"Arrange",hide:1});
  C("quickStyles","Shape Styles",a=>quickStyles(a),{tab:"Home",kw:"shape styles"});
  C("shapeFill","Shape Fill",a=>{const l=needShape();if(!l.length)return;colorPop(a,"Shape Fill",l[0].fill,c=>objEdit(()=>l.forEach(x=>x.fill=c)),{none:"No Fill",stay:true,extra:p=>{msep(p);rangeRow(p,"Transparency",Math.round((1-(l[0].fillA??1))*100),0,100,v=>objEdit(()=>l.forEach(x=>{x.fillA=1-v/100})))}})},{tab:"Home",kw:"fill color"});
  C("shapeOutline","Shape Outline",a=>{const all=flatObjs(selObjs());const ln=all.filter(x=>x.k==="line"||x.k==="ink");if(ln.length&&ln.length===all.length){outlinePop(a,ln,true);return}const l=needShape();if(l.length)outlinePop(a,l)},{tab:"Home",kw:"border line weight dash"});
  C("shapeEffects","Shape Effects",a=>{const l=flatObjs(selObjs()).filter(x=>x.k!=="group");if(!l.length){toast(T("Select an object first."));return}openPop(a,p=>{mlab(p,"Shape Effects");checkRow(p,"Shadow",!!l[0].shadow,v=>objEdit(()=>l.forEach(x=>x.shadow=v)));const tx=l.filter(x=>x.k==="text"||x.k==="shape");if(tx.length)mi(p,"Text effects (WordArt)…",()=>waPop(a,tx),{icon:"wand",stay:true})},{force:true})},{tab:"Home",kw:"shadow glow"});
  C("find","Find",findReplace,{tab:"Home",kw:"search text"});C("replace","Replace",()=>{findReplace();setTimeout(()=>$("frR")?.focus(),60)},{tab:"Home"});
  C("selectMenu","Select",a=>selectMenu(a),{tab:"Home",kw:"select all selection pane"});C("selectAll","Select All",()=>setSel(allItems()),{tab:"Home",hide:1});
  C("ask","Ask Claude",()=>toggleAsk(),{tab:"Claude",kw:"ai assistant copilot chat"});
  C("designer","Designer",()=>aiSlide(SLIDE_ACTIONS.find(a=>a[0]==="visual")),{tab:"Design",kw:"design ideas redesign layout ai",ai:1});
  C("designAll","Design All Slides",()=>aiDeck(`Redesign each slide: choose the best layout for its content and restructure the fields to match. ${LAYOUT_GUIDE} Keep the facts and language.`,{full:true,label:"Choosing layouts"}),{tab:"Design",ai:1,kw:"smart layouts"});
  C("notesAI","Speaker Notes",()=>aiSlide(SLIDE_ACTIONS.find(a=>a[0]==="notes")),{tab:"Claude",ai:1,kw:"write speaker notes this slide"});
  C("notesAllAI","Write Speaker Notes for All Slides",()=>aiDeck("Write speaker notes for every slide in its \"notes\" field: 3-5 natural sentences the presenter can say, adding context beyond the slide text. Keep every other value exactly as is.",{label:"Writing speaker notes",notesOnly:true}),{tab:"Claude",ai:1});
  C("rewriteAI","Rewrite This Slide",()=>aiSlide(SLIDE_ACTIONS[0]),{tab:"Claude",ai:1});C("shortenAI","Shorten This Slide",()=>aiSlide(SLIDE_ACTIONS[1]),{tab:"Claude",ai:1});C("expandAI","Expand This Slide",()=>aiSlide(SLIDE_ACTIONS[2]),{tab:"Claude",ai:1});
  C("summarize","Summarize",aiSummary,{tab:"Review",ai:1,kw:"summary recap"});
  C("spelling","Spelling",()=>aiDeck("Fix spelling, grammar and punctuation only. Change nothing else.",{label:"Proofreading",tier:"default"}),{tab:"Review",ai:1,kw:"spell check grammar proofread"});
  C("translate","Translate",a=>langPick(a,l=>aiDeck(`Translate every text value, including speaker notes, chart labels and series names, into ${l}.`,{label:__t(`Translating into ${l}`,`正在翻译为${__tr(l)}`)})),{tab:"Review",ai:1});
  C("rehearse","Rehearse with Coach",()=>openAsk(__t("Act as my presentation coach. Read every slide and its speaker notes, then tell me: how long this will take to present, which slides are too dense, and three specific things to improve in my delivery. Do not change the deck.","当我的演讲教练。读完每一页和备注后告诉我：大约要讲多久、哪几页内容太密、表达上最该改进的三点。不要改动演示文稿。"),true),{tab:"Slide Show",ai:1,kw:"coach rehearse timing practice"});
  C("table","Table",a=>tablePicker(a),{tab:"Insert"});C("pictures","Pictures",()=>{insertPicMode=true;picTarget=null;pickImage()},{tab:"Insert",kw:"image photo"});
  C("icons","Icons",a=>iconInsertPicker(a),{tab:"Insert"});C("smartArt","SmartArt",a=>diagramPicker(a),{tab:"Insert",kw:"diagram process cycle hierarchy"});C("chart","Chart",a=>chartPicker(a),{tab:"Insert",kw:"graph column bar pie line"});
  C("link","Link",()=>{const ed=editingEl();if(ed&&!getSelection().isCollapsed)applyFmt("link");else toast(T("Select the text to link first, then choose Link."))},{tab:"Insert",kw:"hyperlink url"});
  C("newComment","New Comment",()=>{openSide("cm");setTimeout(()=>$("cmNew")?.focus(),40)},{tab:"Review"});C("showComments","Show Comments",()=>{if($("side").hidden||sideTab!=="cm")openSide("cm");else closeSide();ribbonSync()},{tab:"Review",on:()=>!$("side").hidden&&sideTab==="cm"});
  C("headerFooter","Header & Footer",hfEditor,{tab:"Insert",kw:"footer date"});C("slideNumber","Slide Number",()=>{checkpoint();deck.hf={num:false,date:false,dateText:"",footer:"",notTitle:true,...(deck.hf||{})};deck.hf.num=!deck.hf.num;changed(true);toast(T(deck.hf.num?"Slide numbers are on. They show on slides that use this app's layouts.":"Slide numbers are off."),"Undo",undo)},{tab:"Insert",kw:"page number"});
  C("wordArt","WordArt",a=>{const l=shapeObjs();if(l.length){waPop(a,l);return}const o=newTextBox(0,0,640);o.paras[0].html=T("Your text here");o.paras[0].size=64;o.paras[0].b=true;o.paras[0].align="center";o.h=96;o.wa=clone(WA_PRESETS.find(x=>x[1])?.[1]||null)||undefined;insertCentered(o,true)},{tab:"Insert",kw:"text effects"});
  C("equation","Equation",()=>eqEditor(null),{tab:"Insert",kw:"math formula latex"});C("video","Video",()=>pickMedia("video"),{tab:"Insert"});C("audio","Audio",()=>pickMedia("audio"),{tab:"Insert",kw:"sound music"});
  C("drawSelect","Select (stop drawing)",()=>{setErase(false);setDrawMode(null);ribbonSync()},{tab:"Draw",on:()=>!drawMode&&!eraseMode});C("eraser","Eraser",()=>setErase(!eraseMode),{tab:"Draw",on:()=>eraseMode});
  C("penBlack","Black Pen",()=>pen("1D1D1F",1),{tab:"Draw",on:()=>drawMode?.kind==="ink"&&drawMode.color==="1D1D1F"});C("penRed","Red Pen",()=>pen("E5484D",1),{tab:"Draw",on:()=>drawMode?.kind==="ink"&&drawMode.color==="E5484D"});C("penBlue","Blue Pen",()=>pen("2F5BEA",1),{tab:"Draw",on:()=>drawMode?.kind==="ink"&&drawMode.color==="2F5BEA"});C("penHl","Highlighter",()=>pen("FFE066",.45),{tab:"Draw",on:()=>drawMode?.kind==="ink"&&drawMode.alpha<1});
  C("penThin","Thin",()=>penW(2),{tab:"Draw",hide:1,on:()=>drawMode?.kind==="ink"&&[2,6].includes(drawMode.lw)});C("penMed","Medium",()=>penW(4),{tab:"Draw",hide:1,on:()=>drawMode?.kind==="ink"&&[4,12,18].includes(drawMode.lw)});C("penThick","Thick",()=>penW(9),{tab:"Draw",hide:1,on:()=>drawMode?.kind==="ink"&&[9,27].includes(drawMode.lw)});
  C("clearInk","Erase All Ink on Slide",()=>{const s=curS();const n=(s.objs||[]).filter(o=>o.k==="ink").length;if(!n){toast(T("There is no ink on this slide."));return}checkpoint();s.objs=s.objs.filter(o=>o.k!=="ink");setSel([]);changed(true);toast(T("Ink erased."),"Undo",undo)},{tab:"Draw"});
  C("themes","Themes",()=>$("themeBtn").click(),{tab:"Design",kw:"theme design template"});C("variants","Variants",brandEditor,{tab:"Design",kw:"brand colors fonts logo"});
  C("themeColors","Colors & Fonts",()=>{if(deck.src?.theme)themeColorsModal();else brandEditor()},{tab:"Design",kw:"theme colors fonts"});
  C("slideSize","Slide Size",slideSizeModal,{tab:"Design",kw:"16:9 4:3 widescreen page setup"});C("formatBg","Format Background",a=>bgMenu(a&&a.getClientRects().length?a:$("rtabs")),{tab:"Design",kw:"background color gradient picture"});
  C("previewTrans","Transition Preview",()=>{const t=deck.slides[cur]?.transition;if(!t||!t.type||t.type==="none"){toast(T("This slide has no transition. Pick one in the gallery first."));return}previewTransition()},{tab:"Transitions"});C("effectOptions","Effect Options",a=>transMenu(a),{tab:"Transitions",kw:"direction speed advance"});
  C("applyAllTrans","Apply To All",()=>{checkpoint();const t=clone(deck.slides[cur].transition||{type:"none"});deck.slides.forEach(x=>x.transition=clone(t));changed(true);toast("Applied to every slide.","Undo",undo)},{tab:"Transitions",kw:"transition all slides"});
  C("previewAnim","Preview Animations",()=>{if(!deck.slides[cur].anims?.length){toast(T("This slide has no animations yet."));return}previewAnims()},{tab:"Animations"});C("addAnim","Add Animation",a=>addAnimPop(a),{tab:"Animations",kw:"entrance emphasis exit motion path"});
  C("animPane","Animation Pane",()=>{if($("side").hidden||sideTab!=="anim")openSide("anim");else closeSide();ribbonSync()},{tab:"Animations",on:()=>!$("side").hidden&&sideTab==="anim"});
  C("fromStart","From Beginning",()=>present(0),{tab:"Slide Show",kw:"present start slideshow play"});C("fromCurrent","From Current Slide",()=>present(cur),{tab:"Slide Show",kw:"present slideshow"});C("presenterView","Presenter View",()=>present(cur,true),{tab:"Slide Show",kw:"notes timer next slide"});
  C("accessibility","Check Accessibility",a11yCheck,{tab:"Review",kw:"alt text contrast"});
  C("viewNormal","Normal",()=>{if(!$("sorter").hidden)closeSorter();if(masterMode)exitMaster();ribbonSync()},{tab:"View",on:()=>$("sorter").hidden&&!masterMode});C("viewSorter","Slide Sorter",()=>{if($("sorter").hidden)openSorter();else closeSorter();ribbonSync()},{tab:"View",on:()=>!$("sorter").hidden,kw:"grid overview"});
  C("viewReading","Reading View",readingView,{tab:"View",kw:"window slideshow"});C("slideMaster","Slide Master",()=>{masterMode?exitMaster():enterMaster();ribbonSync()},{tab:"View",on:()=>masterMode});
  C("ruler","Ruler",()=>{VIEW.rulers=!VIEW.rulers;store.set("rulers",VIEW.rulers);layoutStage();drawSel();ribbonSync()},{tab:"View",on:()=>VIEW.rulers});C("gridlines","Gridlines",()=>{VIEW.grid=!VIEW.grid;store.set("grid",VIEW.grid);layoutStage();ribbonSync()},{tab:"View",on:()=>VIEW.grid});
  C("guides","Guides",()=>{VIEW.guides=!VIEW.guides;store.set("guides",VIEW.guides);ribbonSync()},{tab:"View",on:()=>VIEW.guides,kw:"smart guides alignment"});C("snapGrid","Snap to Grid",()=>{VIEW.snapGrid=!VIEW.snapGrid;store.set("snapGrid",VIEW.snapGrid);ribbonSync()},{tab:"View",on:()=>VIEW.snapGrid});
  C("rulerUnits","Ruler Units",()=>{VIEW.rulerUnit=VIEW.rulerUnit==="cm"?"in":"cm";store.set("rulerUnit",VIEW.rulerUnit);drawRulers();toast(T(VIEW.rulerUnit==="cm"?"Rulers now show centimeters.":"Rulers now show inches."))},{tab:"View"});
  C("toggleNotes","Notes",toggleNotes,{tab:"View",on:()=>!$("notesWrap").hidden,kw:"notes pane speaker notes"});
  C("zoomMenu","Zoom",a=>openPop(a,p=>{mlab(p,"Zoom");mi(p,"Fit to Window",()=>setZoom(1));for(const z of[400,200,100,66,50,33])mi(p,z+"%",()=>setZoom(z/100/fitScale)).dataset.noI18n=""},{force:true}),{tab:"View"});
  C("fit","Fit to Window",()=>setZoom(1),{tab:"View",kw:"zoom fit"});C("zoomIn","Zoom In",()=>setZoom(clamp(zoomK*1.25,.1,8)),{tab:"View",hide:1});C("zoomOut","Zoom Out",()=>setZoom(clamp(zoomK/1.25,.1,8)),{tab:"View",hide:1});
  C("toggleRibbon","Collapse the Ribbon",()=>{document.body.classList.toggle("ribmin");store.set("ribmin",document.body.classList.contains("ribmin"));requestAnimationFrame(()=>{layoutStage();drawSel()})},{tab:"View"});
}
