/* ---------- ribbon state ---------- */
const GI={none:'<circle cx="12" cy="12" r="8"/><path d="M6.500 17.500l11-11"/>',fade:'<rect x="4" y="6" width="16" height="12" rx="1.500" stroke-dasharray="2 2"/><rect x="8" y="9" width="8" height="6" rx="1"/>',push:'<rect x="3" y="6" width="8" height="12" rx="1"/><rect x="13" y="6" width="8" height="12" rx="1"/><path d="M9 12H5M7 10l-2 2 2 2"/>',wipe:'<rect x="4" y="6" width="16" height="12" rx="1.500"/><path d="M12 6v12M15 12h3M16.500 10.500l1.500 1.500-1.500 1.500"/>',split:'<rect x="4" y="6" width="16" height="12" rx="1.500"/><path d="M12 6v12M9 12H6M15 12h3"/>',star:'<path d="M12 4l2.300 5 5.400.600-4 3.700 1.100 5.400L12 16l-4.800 2.700 1.100-5.400-4-3.700 5.400-.6z"/>',gen:'<rect x="4" y="6" width="16" height="12" rx="1.500"/><path d="M9 12h6M13 10l2 2-2 2"/>'};
function buildGalleries(){const tg=$("transGal");tg.replaceChildren();for(const [k,l] of TRANS){const b=document.createElement("button");b.className="galb";b.dataset.tr=k;b.innerHTML=`<svg viewBox="0 0 24 24">${GI[k]||GI.gen}</svg><span>${esc(l)}</span>`;b.title=l;b.onclick=()=>setTransition(k);tg.append(b)}
  const ag=$("animGal");ag.replaceChildren();const add=(cls,k,l)=>{const b=document.createElement("button");b.className="galb "+cls;b.dataset.fx=cls+":"+k;b.innerHTML=`<svg viewBox="0 0 24 24">${k==="none"?GI.none:GI.star}</svg><span>${esc(l)}</span>`;b.title=k==="none"?T(l):`${T(CLS_NAME[cls])}${__ZH?"：":": "}${T(l)}`;b.dataset.noI18nTitle="";b.onclick=()=>quickAnim(cls,k);ag.append(b)};
  add("entr","none","None");for(const cls of["entr","emph","exit"])for(const [k,l] of FX[cls])add(cls,k,l)}
let syncT=0;
function ribbonSync(){if(view!=="editor"||!deck)return;const s=deck.slides[cur];if(!s)return;
  for(const b of document.querySelectorAll("#ribbon [data-cmd],#status [data-cmd],#top [data-cmd]")){const c=CMD[b.dataset.cmd];if(c?.on)b.classList.toggle("on",!!c.on())}
  const list=textObjs(),p0=list[0]?.paras[0],ed=editingEl();
  const st=c=>{try{return ed?document.queryCommandState(c):false}catch{return false}};
  $("rbBold").classList.toggle("on",ed?st("bold"):!!p0?.b);$("rbItalic").classList.toggle("on",ed?st("italic"):!!p0?.i);$("rbUnder").classList.toggle("on",ed?st("underline"):!!p0?.u);$("rbStrike").classList.toggle("on",ed?st("strikeThrough"):!!p0?.s);
  $("fontNameBtn").querySelector(".rl").textContent=p0?(p0.font||th().bf):T("Font");$("fontSizeBtn").querySelector(".rl").textContent=p0?String(Math.round(p0.size*.75*2)/2):T("Size");
  const ps=paraState();for(const [id,a] of[["rbAL","left"],["rbAC","center"],["rbAR","right"],["rbAJ","justify"]])$(id).classList.toggle("on",!!ps&&ps.align===a);
  $("rbBul").classList.toggle("on",ps?.list==="bul");$("rbNum").classList.toggle("on",ps?.list==="num");{const ra=$("rbAlign");if(ra){const k={left:"al",center:"ac",right:"ar",justify:"aj"}[ps?.align||"left"];const src=document.querySelector(`#rbA${k==="al"?"L":k==="ac"?"C":k==="ar"?"R":"J"} svg`);if(src)ra.querySelector("svg").innerHTML=src.innerHTML}}
  for(const b of document.querySelectorAll('#ribbon [data-cmd="undo"]'))b.disabled=!hist.u.length||WEB.mode==="view";
  for(const b of document.querySelectorAll('#ribbon [data-cmd="hideSlide"] .rl'))b.textContent=T(s.hidden?"Unhide Slide":"Hide Slide");
  {const l=curAnims();const a0=l[0];for(const id of["anStart","anDur","anDelay"])$(id).disabled=!a0;if(a0){$("anStart").value=a0.trig||"click";if(document.activeElement!==$("anDur"))$("anDur").value=a0.dur??"";if(document.activeElement!==$("anDelay"))$("anDelay").value=a0.delay??0}else{$("anDur").value="";$("anDelay").value=""}}
  $("thumbTg").classList.toggle("on",document.body.classList.contains("nothumbs"));
  $("painterBtn").classList.toggle("on",!!painter);$("askBtn").classList.toggle("on",!$("ask").hidden);
  const t=s.transition||{type:"none"};for(const b of $("transGal").children)b.classList.toggle("on",(t.type||"none")===b.dataset.tr);
  $("trSpd").value=t.spd||"med";$("trSpd").disabled=!t.type||t.type==="none"||t.type==="other";$("trClick").checked=t.click!==false;if(document.activeElement!==$("trAdv"))$("trAdv").value=t.adv||"";
  const tg=animTargets();const mine=(s.anims||[]).filter(a=>tg.includes(a.t));for(const b of $("animGal").children)b.classList.toggle("on",mine.length?mine.some(a=>a.cls+":"+a.fx===b.dataset.fx):b.dataset.fx==="entr:none"&&tg.length>0);
  $("thColBtn").hidden=!deck.src?.theme;$("stNotes").classList.toggle("on",!$("notesWrap").hidden);$("cmBtn").classList.toggle("on",!$("side").hidden&&sideTab==="cm");
  $("masterBtn").querySelector(".rl").textContent=T(masterMode?"Close Master":"Slide Master");
  const ft=$("fmtTab");const items=selItems();if(items.length){const o=items.length===1?items[0].o:null;const k=o?.k||(items.length===1?items[0].els?.[0]?.k:null);ft.textContent=T({pic:"Picture Format",table:"Table Design",chart:"Chart Design",video:"Video Format",audio:"Audio Format",ink:"Ink",eq:"Equation",icon:"Graphics Format"}[k]||"Shape Format");ft.hidden=false}
  else{ft.hidden=true;if(rtab==="format")setRTab(store.get("rtabPrev","home"),true)}
}
/* ---------- wrap a few editor functions so the ribbon follows them ---------- */
function installWrappers(){
  const fp=document.createElement("div");fp.className="rp";fp.dataset.tab="format";fp.setAttribute("role","tabpanel");fp.hidden=true;$("rpanes").insertBefore(fp,$("ribToggle"));fp.append($("obar"));
  const ft=document.createElement("button");ft.className="rt ctx";ft.id="fmtTab";ft.dataset.tab="format";ft.setAttribute("role","tab");ft.hidden=true;ft.textContent="Shape Format";$("rtabs").insertBefore(ft,$("rtabs").querySelector(".tsp"));
  TABS.push("format");
  const _ro=renderObar;renderObar=function(){_ro();const bar=$("obar");if(view==="editor"&&deck)bar.hidden=false;ribbonSync()};
  const _ss=setSel;setSel=function(keys){_ss(keys);if(painter&&SEL.length&&!painter.busy){const ids=selObjs().map(o=>o.id);if(ids.length&&!(ids.length===1&&ids[0]===painter.from)){painter.busy=true;setTimeout(()=>{try{pasteStyle()}finally{if(painter){painter.busy=false;if(!painter.sticky)painterOff()}}},0)}}};
  const _uu=updUndo;updUndo=function(){_uu();for(const b of document.querySelectorAll('#ribbon [data-cmd="undo"]'))b.disabled=!hist.u.length||WEB.mode==="view"};
  const _sv=setView;setView=function(v){_sv(v);$("appIc").hidden=v!=="editor";if(v!=="editor"&&WEB.mode==="view")setMode("edit");$("ribbon").hidden=v!=="editor";$("qat").hidden=v!=="editor";if(v==="editor"){$("notesWrap").hidden=!!store.get("notesOff",true);setRTab(rtab==="format"?"home":rtab,true);ribbonSync()}else{painterOff();if(eraseMode)setErase(false);askAbort()}};
  const _os=openSide;openSide=function(...a){_os(...a);ribbonSync()};const _cs=closeSide;closeSide=function(...a){_cs(...a);ribbonSync()};
  const _op=openSorter;openSorter=function(){_op();ribbonSync()};const _cl=closeSorter;closeSorter=function(){_cl();ribbonSync()};
  const _em=enterMaster;enterMaster=function(){_em();ribbonSync()};const _xm=exitMaster;exitMaster=function(){_xm();ribbonSync()};
  const _ao=addObjs;addObjs=function(list,edit){_ao(list,edit);if(!document.body.classList.contains("ribmin")&&rtab==="insert"&&list.length===1&&["shape","text","line"].includes(list[0].k)){store.set("rtabPrev","home");setRTab("format",true)}};
}
function wireRibbon(){
  const rib=$("ribbon");
  rib.addEventListener("mousedown",e=>{if(e.target.closest("button")&&!e.target.closest("input,select"))e.preventDefault()});
  $("status").addEventListener("mousedown",e=>{if(e.target.closest("button"))e.preventDefault()});
  $("rtabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(!b)return;if(b.dataset.tab===rtab&&e.detail>=2){CMD.toggleRibbon.run();return}if(b.dataset.tab!=="format"&&rtab!=="format")store.set("rtabPrev",b.dataset.tab);else if(b.dataset.tab==="format")store.set("rtabPrev",rtab==="format"?store.get("rtabPrev","home"):rtab);setRTab(b.dataset.tab)});
  const run=e=>{const b=e.target.closest("[data-cmd]");if(!b||b.disabled)return;const c=CMD[b.dataset.cmd];if(!c)return;c.run(b,e)};
  rib.addEventListener("click",run);$("status").addEventListener("click",run);$("top").addEventListener("click",run);
  $("painterBtn").addEventListener("dblclick",()=>{painter=null;painterStart(true)});
  $("trSpd").onchange=()=>{const s=deck.slides[cur];if(!s.transition||s.transition.type==="none")return;checkpoint();s.transition={...s.transition,spd:$("trSpd").value};changed()};
  $("trClick").onchange=()=>{const s=deck.slides[cur];checkpoint();s.transition={...(s.transition||{type:"none"}),click:$("trClick").checked};changed()};
  $("trAdv").onchange=()=>{const s=deck.slides[cur];checkpoint();const v=Math.max(0,+$("trAdv").value||0);s.transition={...(s.transition||{type:"none"})};if(v)s.transition.adv=v;else delete s.transition.adv;changed();ribbonSync()};
  $("zSlider").oninput=()=>setZoom(clamp(+$("zSlider").value/100/fitScale,.02,40));
  $("zIn").onclick=()=>setZoom(clamp(zoomK*1.25,.1,8));$("zOut").onclick=()=>setZoom(clamp(zoomK/1.25,.1,8));
  /* notes pane height */
  const nh=store.get("notesH",0);if(nh)$("notesWrap").style.setProperty("--notesH",nh+"px");
  $("notesGrip").addEventListener("pointerdown",e=>{e.preventDefault();const y0=e.clientY,h0=$("notes").offsetHeight;const mv=ev=>{const h=clamp(h0+(y0-ev.clientY),40,Math.max(60,innerHeight*.5));$("notesWrap").style.setProperty("--notesH",h+"px");store.set("notesH",Math.round(h))};const up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);layoutStage();drawSel()};addEventListener("pointermove",mv);addEventListener("pointerup",up)});
  /* eraser: click a pen stroke */
  $("slideWrap").addEventListener("pointerdown",e=>{if(!eraseMode||e.button!==0)return;e.stopPropagation();e.preventDefault();const s=curS();const hit=document.elementsFromPoint(e.clientX,e.clientY).map(n=>n.closest?.("[data-sel^='obj:']")).find(n=>n&&(s.objs||[]).some(o=>o.k==="ink"&&"obj:"+o.id===n.dataset.sel));if(!hit)return;checkpoint();s.objs=s.objs.filter(o=>"obj:"+o.id!==hit.dataset.sel);s.anims=(s.anims||[]).filter(a=>a.t!==hit.dataset.sel);SEL=[];changed(true)},true);
  document.addEventListener("selectionchange",()=>{clearTimeout(syncT);syncT=setTimeout(()=>{if(view==="editor"&&editingEl())ribbonSync()},120)});
  /* home */
  $("openBtn").onclick=openFilePick;$("bringOpen").onclick=()=>{store.set("bringDone",1);openFilePick()};$("bringSkip").onclick=()=>{store.set("bringDone",1);$("bring").hidden=true};
  $("bring").hidden=!!store.get("bringDone",0);
  document.body.classList.toggle("ribmin",!!store.get("ribmin",false));
}
/* ---------- shortcuts PowerPoint users know (the editor's own handler keeps the rest) ---------- */
addEventListener("keydown",e=>{
  if(e.isComposing||e.keyCode===229||view!=="editor"||P.on||!deck)return;
  if(!$("modal").hidden)return;
  const mod=e.metaKey||e.ctrlKey,k=e.key,kl=(k||"").toLowerCase(),code=e.code;
  const stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
  const inField=e.target.closest?.("input,textarea,select,[contenteditable]");
  const inText=e.target.closest?.("#slideBox [contenteditable]");
  if(mod&&!e.shiftKey&&!e.altKey&&kl==="k"){stop();pwRun("link");return}
  if(e.altKey&&!mod&&code==="KeyQ"){stop();$("tellMe").focus();$("tellMe").select();return}
  if(k==="Escape"){if(!$("pop").hidden)return;if(painter){stop();painterOff();return}if(eraseMode){stop();setErase(false);return}
    if(e.target===$("askIn")||e.target===$("tellMe"))return;
    if(inText&&SEL.length){stop();e.target.blur();getSelection().removeAllRanges();drawSel();ribbonSync();return}return}
  if(!$("sorter").hidden){if(mod&&k==="1"){stop();closeSorter()}return}
  if(mod&&e.altKey&&code==="KeyO"){stop();setZoom(1);return}
  if(mod&&e.altKey&&code==="KeyR"){stop();CMD.toggleRibbon.run();return}
  if(mod&&e.shiftKey&&!e.altKey&&kl==="n"){stop();CMD.blankSlide.run();return}
  if(mod&&!e.shiftKey&&!e.altKey&&kl==="n"){stop();CMD.newDeck.run();return}
  if(mod&&e.shiftKey&&k==="Enter"){stop();present(0);return}
  if(e.altKey&&!mod&&k==="Enter"&&!inField){stop();present(cur,true);return}
  if(mod&&e.shiftKey&&!e.altKey&&kl==="d"){stop();dupSlide();return}
  if(mod&&e.shiftKey&&!e.altKey&&kl==="s"){stop();exportPPTX();return}
  if(mod&&!e.shiftKey&&!e.altKey&&kl==="s"){stop();CMD.save.run();return}
  if(mod&&!e.shiftKey&&!e.altKey&&kl==="o"){stop();openFilePick();return}
  if(mod&&!e.shiftKey&&!e.altKey&&kl==="p"){stop();toast(T("Printing isn't available here. Export a PDF and print that."),T("Export PDF"),exportPDF,6000);return}
  if(mod&&e.shiftKey&&!e.altKey&&kl==="h"){stop();CMD.replace.run();return}
  if(mod&&e.shiftKey&&!e.altKey&&kl==="m"||e.ctrlKey&&e.altKey&&code==="KeyM"){stop();CMD.newComment.run();return}
  if(mod&&e.shiftKey&&!e.altKey&&code==="Digit2"){stop();CMD.formatBg.run(rbAnchor("formatBg"));return}
  if(mod&&!e.shiftKey&&!e.altKey&&(k==="1"||k==="2")){stop();if(k==="1")CMD.viewNormal.run();else openSorter();return}
  if(mod&&!e.altKey&&code==="Equal"){stop();CMD.zoomIn.run();return}
  if(mod&&!e.altKey&&!e.shiftKey&&code==="Minus"){stop();CMD.zoomOut.run();return}
  if(k==="F9"&&e.shiftKey){stop();CMD.gridlines.run();return}
  if(mod&&!e.altKey&&!e.shiftKey&&!inField&&SEL.length&&["b","i","u"].includes(kl)){stop();fmtCmd({b:"bold",i:"italic",u:"underline"}[kl]);return}
  if(mod&&!e.altKey&&!e.shiftKey&&["e","l","r","j"].includes(kl)&&paraTargets().length&&(!inField||inText)){stop();alignCmd({e:"center",l:"left",r:"right",j:"justify"}[kl]);return}
  if(mod&&e.shiftKey&&!e.altKey&&(code==="Period"||code==="Comma")&&(inText||SEL.length)){stop();stepSize(code==="Period"?1:-1);return}
  if(inField)return;
  if(mod&&e.shiftKey&&!e.altKey&&kl==="c"&&SEL.length){stop();copyStyle();return}
  if(mod&&e.shiftKey&&!e.altKey&&kl==="v"&&SEL.length){stop();pasteStyle();return}
  if(mod&&e.altKey&&code==="KeyG"){stop();e.shiftKey?ungroupSel():groupSel();return}
  if(mod&&e.shiftKey&&SEL.length&&(code==="KeyF"||code==="KeyB")){stop();zorder(code==="KeyF"?(e.altKey?"fwd":"front"):(e.altKey?"bwd":"back"));return}
  if(k==="Tab"&&!mod&&!e.altKey&&allItems().length&&(SEL.length||document.activeElement===document.body||$("stage").contains(document.activeElement))){stop();cycleSel(e.shiftKey?-1:1);return}
  if(e.altKey&&!mod&&SEL.length&&(k==="ArrowLeft"||k==="ArrowRight")){stop();rotSel(k==="ArrowRight"?15:-15);return}
  if(mod&&(k==="ArrowUp"||k==="ArrowDown")&&!SEL.length){stop();if(e.shiftKey){const to=k==="ArrowUp"?0:deck.slides.length;if(!(k==="ArrowUp"&&cur===0)&&!(k==="ArrowDown"&&cur===deck.slides.length-1))moveSlide(cur,to)}else if(k==="ArrowUp"&&cur>0)moveSlide(cur,cur-1);else if(k==="ArrowDown"&&cur<deck.slides.length-1)moveSlide(cur,cur+2);return}
},true);
/* ---------- Search box ("Tell me"): BUILT commands first, then hand the words to Claude ---------- */
let tellAct=0,tellRows=[];
function tellFind(q){const qq=q.trim().toLowerCase();if(!qq)return [];const out=[];const words=qq.split(/\s+/);
  for(const c of Object.values(CMD)){if(c.id==="fileMenu"||c.id==="blankSlide")continue;const en=c.t.toLowerCase(),zh=String(c.zh||T(c.t)).toLowerCase(),kw=(c.kw||"")+" "+String(c.tab||"").toLowerCase();let sc=0;
    if(en.startsWith(qq)||zh.startsWith(qq))sc=4;else if(en.includes(qq)||zh.includes(qq))sc=3;else if(words.every(w=>en.includes(w)||kw.includes(w)||zh.includes(w)))sc=2;else if(kw.includes(qq))sc=1;
    if(sc)out.push([sc,c])}
  out.sort((a,b)=>b[0]-a[0]||a[1].t.length-b[1].t.length);return out.slice(0,8).map(x=>x[1])}
function tellRender(){const inp=$("tellMe"),q=inp.value;if(!q.trim()){closePop();return}const found=tellFind(q);tellRows=[...found.map(c=>({c})),{ask:q.trim()}];tellAct=clamp(tellAct,0,tellRows.length-1);
  openPop($("tellWrap"),p=>{p.style.minWidth="300px";if(found.length)mlab(p,"Actions");tellRows.forEach((r,i)=>{const b=document.createElement("button");b.className="tlrow"+(i===tellAct?" act":"")+(r.ask?" askrow":"");
    if(r.ask){if(found.length)msep(p);b.innerHTML=`<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg><span><span>${esc(T("Ask Claude to:"))}</span> <span data-no-i18n>${esc(r.ask)}</span></span>`}
    else b.innerHTML=(r.c.zh&&__ZH?`<span data-no-i18n>${esc(r.c.zh)}</span>`:`<span>${esc(r.c.t)}</span>`)+`<span class="tab">${esc(r.c.tab||"")}</span>`;
    b.onmousedown=e=>e.preventDefault();b.onclick=()=>tellRun(i);p.append(b)})},{force:true});
  inp.focus()}
function tellRun(i){const r=tellRows[i];if(!r)return;const inp=$("tellMe");inp.value="";closePop();inp.blur();
  if(r.ask){openAsk(r.ask,true);return}if(WEB.mode==="view"&&!r.c.ro){viewOnly();return}const a=[...document.querySelectorAll(`#ribbon .rp:not([hidden]) [data-cmd="${r.c.id}"]`)].find(b=>b.getClientRects().length)||$("tellWrap");r.c.run(a)}
function wireTell(){const inp=$("tellMe");inp.addEventListener("input",()=>{tellAct=0;tellRender()});inp.addEventListener("focus",()=>{if(inp.value.trim())tellRender()});
  inp.addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!tellRows.length)return;tellAct=(tellAct+(e.key==="ArrowDown"?1:-1)+tellRows.length)%tellRows.length;tellRender()}
    else if(e.key==="Enter"){e.preventDefault();if(inp.value.trim()){if($("pop").hidden)tellRender();tellRun(tellAct)}}
    else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();inp.value="";closePop();inp.blur()}})}
