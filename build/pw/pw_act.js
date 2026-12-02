/* PW layer: what every control does. Code for many-users-and-frequent controls and for pickers / continuous
   manipulation / exact file output / live modes; Claude (pwAI) for the rest, through the same tools as Ask Claude,
   as one undo step with a checked change list. */
const PW_RO=new Set(["copy","find","findText","showBegin","showCurrent","presenterView","modeEdit","modeView","ribLayout","ribShow","fit","zoomDialog","notes","ruler","drawRuler","viewSorter","viewNormal","reader",
  "help","shortcuts","whatsNew","dlPptx","dlPdf","dlOdp","dlImages","printSlides","printNotes","printHandouts","fileProps","fileLocation","buildInfo","notices","openFile","newBlank","browseTemplates","versions","pane","selPane","customShowEdit","pres","ptr","hideProof"]);
const PWA={};
function pwRun(a,el,e){if(!a)return;const i=a.indexOf(":");const n=i<0?a:a.slice(0,i),arg=i<0?"":a.slice(i+1);const f=PWA[n];if(!f){console.warn("pw: no action",a);return}
  if(typeof WEB!=="undefined"&&WEB.mode==="view"&&!PW_RO.has(n)){viewOnly();return}
  if(PW.selSave&&PW.selSave.ed.isConnected&&!editingEl()){PW.selSave.ed.focus();const sl=getSelection();sl.removeAllRanges();sl.addRange(PW.selSave.r)}PW.selSave=null;
  try{const r=f(arg,el,e);if(r&&r.catch)r.catch(err=>{console.error(err);toast(pwT("Something went wrong: ","出错了：")+(err?.message||err))})}catch(err){console.error("pw action",a,err);toast(pwT("That didn't work: ","操作未完成：")+(err?.message||err))}
  setTimeout(()=>{try{ribbonSync()}catch{}pwSync()},0)}
/* remember the text selection when a menu opens from the ribbon */
document.addEventListener("pointerdown",e=>{if(e.target.closest?.("#ribbon button,#ribbon [data-pwm]")){const ed=editingEl();const sl=getSelection();if(ed&&sl.rangeCount)PW.selSave={ed,r:sl.getRangeAt(0).cloneRange()}}},true);
document.addEventListener("mousedown",e=>{if(e.target.closest?.("#ribbon button:not(.rt),.pwm [role^=menuitem],.pwm .pwtile,.pwm .pwsw,.pwm .pwtg button"))e.preventDefault()},true);
const pwNeedText=()=>{toast(pwT("Select text, or a text box, shape or placeholder first.","请先选择文本，或选择文本框、形状或占位符。"));return false};
const pwNeedObj=()=>{toast(pwT("Select an object on the slide first.","请先在幻灯片上选择一个对象。"));return false};
function pwObjs(){return flatObjs(selObjs())}
function pwEditObjs(fn,filter){const l=pwObjs().filter(filter||(()=>true));if(!l.length)return pwNeedObj();objEdit(()=>l.forEach(fn));return true}
/* ---------------- AI rows: a prepared request through Ask Claude's tools ---------------- */
async function pwAI(label,prompt,opts={}){if(typeof WEB!=="undefined"&&WEB.mode==="view"){viewOnly();return}
  const before=JSON.stringify(deck);const req=pwT(label,opts.zh||label)+"\n"+prompt;
  openAsk();await askSend(req);
  const lastA=[...document.querySelectorAll("#askLog .am.a")].at(-1);
  if(!opts.readOnly&&JSON.stringify(deck)===before&&sample&&!ASK.busy&&!(lastA&&lastA.classList.contains("err"))){const b=askEl("am a err",pwT("No changes were made.","未做任何更改。"));b.removeAttribute("data-no-i18n")}}
/* ---------------- Home: clipboard ---------------- */
function pwClip(kind){const ed=editingEl();if(ed){if(kind==="paste"){(navigator.clipboard?.readText?.()||Promise.reject()).then(t=>{ed.focus();document.execCommand("insertText",false,t)}).catch(()=>toast(pwT("Press ⌘V to paste here.","请按 ⌘V 粘贴。").replace("⌘",pwMac?"⌘":"Ctrl+")));return}
    try{document.execCommand(kind)}catch{}return}
  const slides=PW.ctxArea==="thumbs"||PW.focusArea==="thumbs"||!$("sorter").hidden;
  if(kind==="paste"){if((slides||!SEL.length)&&PW.lastClip==="slides"&&pwSlideBuf){pwSlideClip("paste");return}
    if(!pasteObjs())(navigator.clipboard?.readText?.()||Promise.reject()).then(t=>{if(!t)throw 0;const o=newTextBox(0,0,640);o.paras[0].html=esc(t).replace(/\n/g,"<br>");insertCentered(o)}).catch(()=>{if(pwSlideBuf){pwSlideClip("paste");return}toast(pwT("Nothing to paste yet. Copy something first, or press ⌘V.","还没有可粘贴的内容。请先复制，或按 ⌘V。"))});return}
  if(SEL.length&&!slides){copySel(kind==="cut");PW.lastClip="objs";return}
  pwSlideClip(kind);PW.lastClip="slides"}
addEventListener("pointerdown",e=>{PW.focusArea=e.target.closest?.("#thumbs,#sortGrid")?"thumbs":e.target.closest?.("#slideWrap")?"slide":PW.focusArea},true);
addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229||typeof view==="undefined"||view!=="editor"||!deck||(typeof P!=="undefined"&&P.on))return;const mod=pwMac?e.metaKey:e.ctrlKey;if(!mod||e.shiftKey||e.altKey)return;const k=(e.key||"").toLowerCase();
  if(!["c","x","v"].includes(k)||PW.focusArea!=="thumbs"||editingEl()||e.target.matches?.("input,textarea"))return;e.preventDefault();e.stopImmediatePropagation();pwClip(k==="c"?"copy":k==="x"?"cut":"paste")},true);
let pwSlideBuf=null;
function pwSlideClip(kind){const idx=pwSelSlides();if(kind==="paste"){if(!pwSlideBuf){toast(pwT("Copy a slide first.","请先复制幻灯片。"));return}checkpoint();const at=cur+1;const add=pwSlideBuf.map(s=>({...clone(s),id:uid()}));deck.slides.splice(at,0,...add);cur=at+add.length-1;changed(true);return}
  pwSlideBuf=idx.map(i=>clone(deck.slides[i]));if(kind==="cut"){if(idx.length>=deck.slides.length){toast(pwT("A presentation needs at least one slide.","演示文稿至少需要一张幻灯片。"));return}checkpoint();for(const i of [...idx].sort((a,b)=>b-a))deck.slides.splice(i,1);cur=clamp(Math.min(...idx),0,deck.slides.length-1);changed(true)}
  else toast(pwT(idx.length>1?`${idx.length} slides copied.`:"Slide copied.",idx.length>1?`已复制 ${idx.length} 张幻灯片。`:"已复制幻灯片。"))}
function pwSelSlides(){const sel=[...document.querySelectorAll("#thumbs .th.sel,#thumbs .th.msel,#thumbs .th.multi,#sortGrid .on,#sortGrid .sel")].map(n=>+(n.dataset.i??n.dataset.idx)).filter(n=>!isNaN(n));return sel.length?[...new Set(sel)].sort((a,b)=>a-b):[cur]}
Object.assign(PWA,{undo:()=>undo(),redo:()=>redo(),cut:()=>pwClip("cut"),copy:()=>pwClip("copy"),paste:()=>pwClip("paste"),
  duplicate:()=>{if(SEL.length)dupSel();else dupSlide()},painter:()=>CMD.painter.run(),delete:()=>deleteCmd(),
  newSlide:()=>{const L=pwLayoutOf(deck.slides[cur]);pwNewSlide(L==="title"?"bullets":L)},newSlideLayout:id=>pwNewSlide(id),setLayout:id=>pwSetLayout(id),
  dupSlide:()=>dupSlide(),delSlide:()=>{const idx=pwSelSlides();if(idx.length>1){if(idx.length>=deck.slides.length){toast(pwT("A presentation needs at least one slide.","演示文稿至少需要一张幻灯片。"));return}checkpoint();for(const i of [...idx].sort((a,b)=>b-a))deck.slides.splice(i,1);cur=clamp(Math.min(...idx),0,deck.slides.length-1);changed(true)}else delSlide()},
  hideSlide:()=>{const idx=pwSelSlides();checkpoint();const v=!deck.slides[idx[0]].hidden;for(const i of idx)deck.slides[i].hidden=v;changed(true)},
  grow:()=>stepSize(1),shrink:()=>stepSize(-1),case:k=>changeCase(k),clearFmt:()=>CMD.clearFmt.run(),
  bold:()=>fmtCmd("bold"),italic:()=>fmtCmd("italic"),underline:()=>fmtCmd("underline"),strike:()=>fmtCmd("strikeThrough"),sub:()=>CMD.subscript.run(),sup:()=>CMD.superscript.run(),
  highlight:v=>pwColorText("hl",v),fontColor:v=>pwColorText("fc",v),
  bullet:v=>{/* QA r2: the main Bullets / Numbering buttons toggle, as in PowerPoint */let st=null;try{st=paraState()}catch{}if((!v||v==="•")&&st?.list==="bul")return pwSetList("bul","none");return pwSetList("bul",v||"•")},number:v=>{let st=null;try{st=paraState()}catch{}if((!v||v==="1.")&&st?.list==="num")return pwSetList("num","none");return pwSetList("num",v||"1.")},outdent:()=>lvlCmd(-1),indent:()=>lvlCmd(1),
  lineSpacing:v=>paraCmd(p=>{p.ls=+v},null,f=>{f.ls=+v}),valign:v=>paraCmd(null,null,f=>{f.valign=v},o=>{o.valign=v}),align:v=>{if(["L","C","R","T","M","B"].includes(v))return pwAlignObj(v);alignCmd(v)},
  dir:v=>paraCmd(p=>{if(v==="rtl"){p.rtl=1;if(!p.align||p.align==="left")p.align="right"}else{delete p.rtl;if(p.align==="right")p.align="left"}},null,f=>{f.rtl=v==="rtl"?1:null}),
  paraDialog:sec=>pwParaDialog(sec),
  insShape:p=>pwInsShape(p),changeShape:p=>pwEditObjs(o=>{o.shp=p},o=>o.k==="shape"||o.k==="text"&&(o.k="shape")),
  z:v=>zorder(v),group:()=>groupSel(),ungroup:()=>ungroupSel(),
  autoFix:()=>{if(!SEL.length)return pwNeedObj();pwAI("Auto Fix","Tidy up the selected objects on the current slide: line up edges that are almost aligned, make sizes that are almost equal equal, and space them evenly. Change only position and size of the selected objects ("+SEL.join(", ")+").",{zh:"自动修复"})},
  dist:v=>alignSel(v==="H"?"dh":"dv"),alignTo:v=>{PW.alignTo=v;try{store.set("pwAlignTo",v)}catch{}},
  rot:v=>rotSel(v==="R"?90:-90),flip:v=>rotSel(0,v==="H"?"h":"v"),selPane:()=>pwPane("layers"),formatPane:sec=>pwPane("format",sec),
  shapeStyle:i=>pwShapeStyle(+i),
  shapeFill:v=>{const l=pwObjs().filter(o=>o.k==="shape"||o.k==="text"||o.k==="table");if(!l.length)return pwNeedObj();if(v==="none"){objEdit(()=>l.forEach(o=>{o.fill=null}));return}const c=v||PW.sf||th().accent;PW.sf=c;pwRecent(c);objEdit(()=>l.forEach(o=>{o.fill=c;if(o.fillA==null)o.fillA=1}))},
  shapeOutline:v=>{const l=pwObjs().filter(o=>o.k!=="group");if(!l.length)return pwNeedObj();if(v==="none"){objEdit(()=>l.forEach(o=>{if(o.k==="line")return;o.line=null}));return}const c=v||PW.so||th().fg;PW.so=c;pwRecent(c);objEdit(()=>l.forEach(o=>{o.line=c;if(!o.lw)o.lw=o.k==="line"?2:1}))},
  picBorder:()=>PWA.shapeOutline(""),
  lineWidth:w=>pwEditObjs(o=>{o.lw=+(pwPt(w)/.75).toFixed(3);if(!o.line)o.line=th().fg},o=>o.k!=="group"),
  lineDash:v=>pwEditObjs(o=>{o.dash=pwDashIn(v);if(!o.line)o.line=th().fg},o=>o.k!=="group"),
  sketch:v=>pwEditObjs(o=>{if(v==="none")delete o.sketch;else o.sketch=v;if(!o.line)o.line=th().fg},o=>o.k==="shape"||o.k==="line"||o.k==="text"),
  arrows:v=>{const [h,t]=v.split("|");pwEditObjs(o=>{o.head=h;o.tail=t},o=>o.k==="line")},
  find:()=>pwPane("find"),replace:()=>pwPane("replace"),findText:()=>{pwPane("find");setTimeout(()=>{const i=$("pwFindIn");if(i){i.value=$("tellMe")?.value||"";i.dispatchEvent(new Event("input"))}},30)},
  pane:p=>pwPane(p),
  eyedrop:kind=>pwEyedrop(kind),moreColors:kind=>pwColorDialog(kind),
});
/* font colour / highlight: main part applies the last colour */
function pwColorText(which,v){const ed=editingEl();if(which==="hl"){if(v==="none"){const f=execOn("hiliteColor","transparent");if(ed)f(ed);else if(!inlineAll(f))return pwNeedText();return}const c=v||PW.hl;PW.hl=c;const f=execOn("hiliteColor","#"+c);if(ed){f(ed);return}if(!inlineAll(f))pwNeedText();return}
  const c=v||PW.fc;PW.fc=c;pwRecent(c);if(ed){execOn("foreColor","#"+c)(ed);return}const list=textObjs();if(list.length&&!selItems().some(i=>!i.o)){objEdit(()=>list.forEach(allParas(p=>{p.color=c;p.html=p.html.replace(/ style="color:[^"]*"/g,"")})));return}if(!inlineAll(execOn("foreColor","#"+c)))pwNeedText()}
function pwRecent(c){if(!c)return;PW.recent=[c,...(PW.recent||[]).filter(x=>x!==c)].slice(0,10)}
const PW_ML={m1:["•","◦","▪"],m2:["❖","➢","▪"],m3:["□","➢","•"]};
function pwSetList(kind,v){const none=v==="none";
  return paraCmd(p=>{if(none){p.bullet=false;p.num=false;delete p.bc;delete p.nf;delete p.ml;return}
      if(kind==="bul"){p.bullet=true;p.num=false;delete p.nf;if(PW_ML[v]){p.ml=v;p.bc=PW_ML[v][Math.min(p.lvl||0,2)]}else{delete p.ml;p.bc=v}}
      else{p.bullet=true;p.num=true;delete p.bc;if(v.includes("|")){p.ml=v;p.nf=v.split("|")[Math.min(p.lvl||0,2)]}else{delete p.ml;p.nf=v}}},
    null,(f,isList)=>{f.list=none?(isList?"none":null):kind;if(!none){if(kind==="bul")f.bc=v;else f.nf=v}})}
function pwAlignObj(v){const items=selItems();if(!items.length)return pwNeedObj();const slide=PW.alignTo==="slide"||items.length<2;
  if(slide&&items.length>1){checkpoint();for(const it of items){const g=snapGeom(it),b={...g.box};if(v==="L")b.x=0;if(v==="C")b.x=W/2-b.w/2;if(v==="R")b.x=W-b.w;if(v==="T")b.y=0;if(v==="M")b.y=H/2-b.h/2;if(v==="B")b.y=H-b.h;applyGeom(it,g,b)}changed(true);drawSel();return}
  alignSel(v.toLowerCase())}
/* ---------------- slides and layouts ---------------- */
const PW_LAYOUTS=[["title","Title Slide","标题幻灯片"],["bullets","Title and Content","标题和内容"],["section","Section Header","节标题"],["two-col","Two Content","两栏内容"],["comparison","Comparison","比较"],["title-only","Title Only","仅标题"],["blank","Blank","空白"],["caption","Content with Caption","内容与标题"],["image","Picture with Caption","图片与标题"],
  ["timeline","Timeline","时间线"],["cards","Cards","卡片"],["quote","Quote","引用"],["big-number","Number Large","大号数字"],["chart","Chart","图表"],["table","Table","表格"],["closing","Conclusion","结论"]];
function pwLayoutOf(s){if(!s)return "bullets";return s.pwLayout||s.layout}
function pwNewSlide(id){const eng=id==="caption"?"image":id;const s=blankSlide(["title-only","blank"].includes(id)?"bullets":eng);if(id==="title-only"||id==="blank"||id==="caption")s.pwLayout=id;if(id==="title-only"||id==="blank")s.layout=id;insertSlide(s)}
function pwSetLayout(id){const idx=pwSelSlides();checkpoint();for(const i of idx){const s=deck.slides[i];if(s.layout==="free"&&!["blank"].includes(id)){toLayout(s,id==="caption"?"image":["title-only"].includes(id)?"bullets":id)}
    if(id==="title-only"||id==="blank"){s.pwLayout=id;s.layout=id}else{delete s.pwLayout;if(id==="caption"){s.pwLayout="caption";coerce(s,"image")}else coerce(s,id)}}changed(true)}
/* Title Only / Blank: the engine draws them from Title and Content without the body (and title) */
(function(){if(typeof build0!=="function")return;const b0=build0;build0=function(s,th){if(s.layout!=="title-only"&&s.layout!=="blank")return b0(s,th);const E=b0({...s,layout:"bullets"},th);return E.filter(e=>!(e.path&&(e.path[0]==="bullets"||(s.layout==="blank"&&e.path[0]==="title"))))};
  for(const id of ["title-only","blank"])if(!LAYOUT_IDS.includes(id)){LAYOUT_IDS.push(id);LAYOUTS.push([id,id==="blank"?"Blank":"Title Only"])}})();
PW_DYN.layouts=it=>{const s=deck?.slides[cur];const curL=pwLayoutOf(s);const out=[{t:"h",en:pwThemeName()==="Office Theme"?"Office Theme":pwThemeName(),zh:pwThemeName()==="Office Theme"?"Office 主题":pwThemeName()}];
  if(deck?.src?.layouts?.length&&it.act==="newSlideLayout"){for(const L of deck.src.layouts)out.push({t:"i",en:L.name,zh:L.name,a:"fileLayout:"+deck.src.layouts.indexOf(L)})}
  out.push({t:"tiles",cls:"layouts",items:PW_LAYOUTS.map(([id,en,zh])=>({t:it.radio?"r":"i",en,zh,a:it.act+":"+id,chk:it.radio?"layout:"+id:"",lay:id}))});return out};
PWA.fileLayout=i=>newFromLayout(deck.src.layouts[+i]);
const _pwChk0=pwChk;pwChk=function(k){if(k&&k.startsWith("layout:"))return pwLayoutOf(deck?.slides[cur])===k.slice(7);return _pwChk0(k)};
/* ---------------- fonts ---------------- */
const PW_FONTS=["Aptos","Aptos Display","Arial","Arial Black","Calibri","Calibri Light","Cambria","Candara","Century Gothic","Comic Sans MS","Consolas","Corbel","Courier New","Franklin Gothic Book","Garamond","Georgia","Gill Sans MT","Impact","Lucida Console","Palatino Linotype","Rockwell","Segoe UI","Tahoma","Times New Roman","Trebuchet MS","Tw Cen MT","Verdana","等线","微软雅黑","宋体","黑体","楷体","仿宋"];
PW_DYN.fonts=()=>{const t=th();return [{t:"h",en:"Theme Fonts",zh:"主题字体"},{t:"i",en:t.hf,zh:t.hf,a:"font:"+t.hf,desc:"(Headings)",zdesc:"(标题)",fnt:1},{t:"i",en:t.bf,zh:t.bf,a:"font:"+t.bf,desc:"(Body)",zdesc:"(正文)",fnt:1},{t:"h",en:"All Fonts",zh:"所有字体"},...PW_FONTS.map(f=>({t:"i",en:f,zh:f,a:"font:"+f,fnt:1}))]};
PW_DYN.sizes=()=>[8,9,10,10.5,11,12,14,16,18,20,24,28,32,36,40,44,48,54,60,66,72,80,88,96].map(v=>({t:"i",en:String(v),zh:String(v),a:"fontSize:"+v}));
PWA.font=f=>{if(!f)return;fontCmd(f)};PWA.fontSize=v=>{const n=parseFloat(v);if(!(n>=1&&n<=4000)){toast(pwT("The entry must be a number between 1 and 4000.","输入必须是 1 到 4000 之间的数字。"));return}sizeCmd(n)};
function pwComboSet(id,v){v=String(v||"").trim();if(id==="fontName"){if(!v)return;pwRestoreSel();fontCmd(v)}else if(id==="fontSize"){pwRestoreSel();PWA.fontSize(v)}pwSync()}
/* ---------------- shapes ---------------- */
function pwInsShape(p){if(p==="textbox"){setDrawMode({kind:"text"});return}
  const [base,arr]=p.split(":");if(/Connector/.test(base)){setDrawMode({kind:"shape",shp:arr==="aa"?"dblArrow":arr==="a"?"arrow":"line",pwConn:base.startsWith("bent")?"bent":"curved"});return}
  setDrawMode({kind:"shape",shp:base})}
/* new shapes from a drawn connector keep its elbow / curve */
(function(){const ns=newShape;newShape=function(shp,x,y,w,h){const o=ns(shp,x,y,w,h);if(drawMode?.pwConn&&o.k==="line")o.conn=drawMode.pwConn;if(o.k==="shape"&&PW_OPEN.has(shp)){o.fill=null;o.line=o.line||th().fg;o.lw=o.lw||2}return o}})();
/* shape geometry for every preset + open outlines + callout leaders */
(function(){if(typeof shapeD!=="function")return;window.__pwShapeD0=shapeD;shapeD=function(s,w,h){return pwShapeD(s,w,h)};
  const on=objNode;objNode=function(o,t,mode,path,ox,oy){const d=on(o,t,mode,path,ox,oy);
    if(o.k==="shape"&&/[cC]allout\d$/.test(o.shp||"")){const pth=d.querySelector("svg.shp path");if(pth){const full=pwShapeD(o.shp,o.w,o.h);const i=full.indexOf("M",1);const box=/^callout|^accentCallout/.test(o.shp)?"":full.slice(0,full.indexOf("Z")+1);const rest=box?full.slice(box.length):full;
      pth.setAttribute("d",box||"M0,0");if(!box)pth.setAttribute("fill","none");const l=document.createElementNS("http://www.w3.org/2000/svg","path");l.setAttribute("d",rest);l.setAttribute("fill","none");l.setAttribute("stroke","#"+(o.line||t.fg));l.setAttribute("stroke-width",o.lw||1);pth.parentNode.append(l)}}
    else if(o.k==="shape"&&PW_OPEN.has(o.shp)){const pth=d.querySelector("svg.shp path");pth?.setAttribute("fill","none")}
    else if(o.k==="line"&&o.conn){const ls=d.querySelectorAll("line");if(ls.length){const x1=o.flipH?o.w:0,y1=o.flipV?o.h:0,x2=o.flipH?0:o.w,y2=o.flipV?0:o.h;const dd=o.conn==="bent"?`M${x1},${y1}H${(x1+x2)/2}V${y2}H${x2}`:`M${x1},${y1}C${(x1+x2)/2},${y1} ${(x1+x2)/2},${y2} ${x2},${y2}`;
      for(const l of ls){const p=document.createElementNS("http://www.w3.org/2000/svg","path");for(const at of l.getAttributeNames())if(!/^(x|y)[12]$/.test(at))p.setAttribute(at,l.getAttribute(at));p.setAttribute("d",dd);p.setAttribute("fill","none");l.replaceWith(p)}}}
    if(o.sketch&&(o.k==="shape"||o.k==="line"))d.querySelectorAll("svg path,svg line").forEach(p=>p.setAttribute("filter","url(#pwSketch)"));
    return d}})();
/* Shape Styles gallery: 7 colours x 6 kinds, named after the theme's colours as PowerPoint does */
const PW_SST=[["Colored Outline","彩色轮廓"],["Colored Fill","彩色填充"],["Light Outline, Colored Fill","浅色轮廓，彩色填充"],["Subtle Effect","细微效果"],["Moderate Effect","中等效果"],["Intense Effect","强烈效果"]];
function pwStyleList(){const t=th();const P=pwThemePalette(t),N=pwThemeColorNames(t);const cols=[[P[1],N[1],"Dark 1","深色 1"],...[4,5,6,7,8,9].map(i=>[P[i],N[i],"Accent "+(i-3),"个性色 "+(i-3)])];const out=[];
  PW_SST.forEach(([en,zh],k)=>cols.forEach(([c,n,role,zrole],j)=>out.push({k,j,c,en:`${en} - ${n.short.en}, ${role}`,zh:`${zh} - ${n.short.zh}, ${zrole}`})));return out}
PW_DYN.shapeStyles=()=>[{t:"tiles",cls:"sst",items:pwStyleList().map((s,i)=>({t:"i",en:s.en,zh:s.zh,a:"shapeStyle:"+i,sst:i}))}];
PW_DYN.shapeStyles2=()=>pwStyleList().slice(0,2).map((s,i)=>({en:s.en,zh:s.zh,a:"shapeStyle:"+i,chk:"",sst:i}));
function pwShapeStyle(i){const s=pwStyleList()[i];if(!s)return;const t=th();const dark=mix(s.c,"000000",.3),light=mix(s.c,"FFFFFF",.8);
  pwEditObjs(o=>{o.shadow=false;o.grad=null;switch(s.k){case 0:o.fill=t.bg;o.line=s.c;o.lw=1.33;break;case 1:o.fill=s.c;o.line=dark;o.lw=1.33;break;case 2:o.fill=s.c;o.line=t.bg;o.lw=1.33;break;
    case 3:o.fill=light;o.line=s.c;o.lw=1.33;break;case 4:o.fill=s.c;o.line=null;o.shadow=true;break;case 5:o.fill=s.c;o.line=null;o.shadow=true;break}o.fillA=1;
    if(o.paras)o.paras.forEach(p=>{p.color=s.k===0||s.k===3?(s.j===0?t.fg:s.c):onColor(s.c)})},o=>o.k==="shape"||o.k==="text")}
/* ---------------- Insert ---------------- */
Object.assign(PWA,{insTextBox:()=>setDrawMode({kind:"text"}),insTable:v=>{const [r,c]=v.split("x").map(Number);const o=newTable(r,c);o.ts={...o.ts,name:"Medium Style 2 - Accent 1",head:true,band:true};insertCentered(o);pwSetTabSoon("tdesign")},
  insPicture:()=>CMD.pictures.run(),insVideo:()=>CMD.video.run(),insAudio:()=>CMD.audio.run(),insIcon:n=>{insertCentered({id:uid(),k:"icon",icon:n,color:th().accent,x:0,y:0,w:140,h:140,rot:0})},
  insSmartArt:n=>pwInsSmartArt(n),insChart:k=>pwInsChart(k),link:()=>pwLinkDialog(),newComment:()=>{openSide("cm");setTimeout(()=>{$("cmNew")?.focus()},40)},
  hfFooter:()=>{checkpoint();deck.hf={num:false,date:false,dateText:"",footer:"",notTitle:true,...(deck.hf||{})};deck.hf.footerOn=!deck.hf.footerOn;if(deck.hf.footerOn&&!deck.hf.footer)deck.hf.footer=pwT("Footer","页脚");if(!deck.hf.footerOn)deck.hf.footer="";changed(true)},
  hfSlideNum:()=>{checkpoint();deck.hf={num:false,date:false,dateText:"",footer:"",notTitle:true,...(deck.hf||{})};deck.hf.num=!deck.hf.num;changed(true)},
  insSymbol:c=>pwInsertText(c),symbolDialog:()=>pwSymbolDialog()});
function pwSetTabSoon(t){setTimeout(()=>{pwUpdateCtx();if(PW.ctxTabs.includes(t))pwSetTab(t)},60)}
function pwInsertText(txt){const ed=editingEl();if(ed){ed.focus();document.execCommand("insertText",false,txt);return}const o=newTextBox(0,0,120);o.paras[0].html=esc(txt);insertCentered(o,true)}
PW_DYN.icons=()=>[{t:"tiles",cls:"icons",items:(typeof ICON_NAMES!=="undefined"?ICON_NAMES:[]).map(n=>({t:"i",en:n[0].toUpperCase()+n.slice(1),zh:n,a:"insIcon:"+n,icon:n}))}];
/* SmartArt: the layout picks one of this app's diagram builders; the result keeps the SmartArt name */
const PW_SA_KIND={List:"cards",Cycle:"cycle",Process:"process",Hierarchy:"hierarchy",Timeline:"timeline"};
function pwSaCat(n){for(const it of PWD.menus.mSmartArt.items){if(it.t==="h")var cat=it.en;if(it.t==="tiles"&&it.items.some(x=>x.sa===n))return cat}return "List"}
function pwSaBuild(n,count){const cat=pwSaCat(n);let kind={List:"list",Cycle:"cycle",Process:/Chevron/.test(n)?"chevron":"process",Hierarchy:/Pyramid/.test(n)?"pyramid":"hierarchy",Timeline:"timeline"}[cat];
  if(typeof DIAGRAMS!=="undefined"&&!DIAGRAMS.some(d=>d[0]===kind))kind=DIAGRAMS.find(d=>d[0]==="process")?"process":DIAGRAMS[0][0];const g=diagram(kind,count||4);g.sa=n;g.saCat=cat;return g}
function pwInsSmartArt(n){const g=pwSaBuild(n,4);addObjs([g]);pwSetTabSoon("smartart");pwPane("satext")}
/* charts: drawn and saved by this app (PowerPoint for the web needs a OneDrive workbook for charts) */
const PW_CH_ENGINE={col:"column",colStack:"column",colStack100:"column",line:"line",lineStack:"line",lineStack100:"line",lineMk:"line",lineStackMk:"line",lineStack100Mk:"line",pie:"pie",doughnut:"doughnut",bar:"bar",barStack:"bar",barStack100:"bar",
  area:"line",areaStack:"line",areaStack100:"line",scatter:"line",scatterSmoothMk:"line",scatterSmooth:"line",scatterLineMk:"line",scatterLine:"line",comboColLine:"column",comboColLine2:"column",comboAreaCol:"column",waterfall:"column",funnel:"bar",histogram:"column",pareto:"column",box:"column",radar:"line",radarMk:"line",radarFill:"line"};
function pwInsChart(k){if(k==="treemap"||k==="sunburst"){pwAI(k==="treemap"?"Insert a Treemap chart":"Insert a Sunburst chart",`Add a ${k} chart to the current slide built from shapes (rectangles for a treemap, ring segments for a sunburst), with labels and a small sample hierarchy (Region > Product > value) the person can edit, grouped as one object. Place it in the empty area of the slide.`,{zh:k==="treemap"?"插入树状图":"插入旭日图"});return}
  const o=newChart(PW_CH_ENGINE[k]||"column");o.chart.pw=k;if(/Stack/.test(k))o.chart.stacked=/100/.test(k)?"percent":"stacked";if(/Mk/.test(k)||k==="radarMk")o.chart.markers=true;if(/^area/.test(k))o.chart.area=true;if(/^scatter/.test(k))o.chart.scatter=true;if(/^radar/.test(k))o.chart.radar=k==="radarFill"?"filled":/Mk/.test(k)?"marker":"standard";
  insertCentered(o);setTimeout(()=>{const x=curS().objs.find(y=>y.id===o.id);if(x)openObjData(x)},60)}
/* ---------------- Draw ---------------- */
Object.assign(PWA,{drawSelect:()=>{PW.lasso=false;setErase(false);setDrawMode(null)},drawTouch:()=>{if(drawMode?.kind==="ink"){setDrawMode(null);return}PWA.pen(PW.lastPen||"black")},
  lasso:()=>{PW.lasso=!PW.lasso;setErase(false);setDrawMode(null);if(PW.lasso)toast(pwT("Drag around the objects you want to select.","在要选择的对象周围拖动。"),null,null,2600)},
  eraser:()=>{if(eraseMode&&PW.lastPress==="eraser"){setErase(false);return}setErase(true);PW.lastPress="eraser"},eraserKind:v=>{PW.eraserKind=v;setErase(true)},eraseAll:()=>CMD.clearInk.run(),
  pen:k=>{if(drawMode?.kind==="ink"&&drawMode.pen===k){pwOpenMenu(k==="hl"?"mHighlighter":k==="red"?"mPenRed":"mPenBlack",document.getElementById(k==="hl"?"pw-penHlBtn":k==="red"?"pw-penRedBtn":"pw-penBlackBtn")||$("ribbon"));return}
    PW.lastPen=k;if(eraseMode)setErase(false);const hl=k==="hl";setDrawMode({kind:"ink",pen:k,color:PW.penColor[k],lw:PW.penThick[k],alpha:hl?.45:1})},
  penThick:v=>{const [k,w]=v.split(":");PW.penThick[k]=+w;PWA.pen(k);if(drawMode?.kind==="ink"&&drawMode.pen===k)drawMode.lw=+w},
  penColor:v=>{const [k,c]=v.split(":");PW.penColor[k]=c;setDrawMode({kind:"ink",pen:k,color:c,lw:PW.penThick[k],alpha:k==="hl"?.45:1})},
  drawRuler:()=>CMD.ruler.run(),ruler:()=>CMD.ruler.run()});
/* ---------------- Design ---------------- */
Object.assign(PWA,{theme:n=>{checkpoint();deck.pwTheme=n;deck.pwVariant=1;deck.theme=`pw:${n}:1`;delete deck.brand;changed(true);pwRenderRibbon()},
  variant:v=>{const n=pwThemeName();checkpoint();deck.pwTheme=n;deck.pwVariant=+v;deck.theme=`pw:${n}:${v}`;changed(true);pwSync()},
  slideSize:v=>{if(v==="16x9")pwApplySize(13.333,7.5,"fit");else pwApplySize(10,7.5,"fit")},slideSizeDialog:()=>pwSlideSizeDialog(),
  bgSolid:c=>{checkpoint();const s=deck.slides[cur];s.bg={...(s.bg||{}),type:"solid",color:c};delete s.bg.img;changed(true)},bgPicture:()=>pwBgPicture(),
  bgApplyAll:()=>{const b=deck.slides[cur].bg;checkpoint();deck.slides.forEach(s=>{if(b)s.bg=clone(b);else delete s.bg});changed(true);toast(pwT("Background applied to all slides.","已将背景应用于所有幻灯片。"),pwT("Undo","撤消"),undo)},
  bgReset:()=>{checkpoint();delete deck.slides[cur].bg;changed(true)},
  visualize:()=>pwAI("Visualize Slide","Turn the text of the current slide into a visual layout: choose the layout that fits its content best (cards, timeline, comparison, big number, chart, table or a diagram), keep every fact and the language, and change only this slide.",{zh:"可视化幻灯片"}),
  themeColorSet:i=>{const r=Object.values(PW_THEME_TBL)[+i];if(!r)return;checkpoint();deck.brand={...(deck.brand||{}),accent:r[3]};changed(true)},
  themeFontSet:i=>{const f=PW_FONT_SETS[+i];checkpoint();deck.brand={...(deck.brand||{}),hf:f[1],bf:f[2]};changed(true)},
  bgStyle:i=>{const t=th();const P=pwThemePalette(t);const c=[P[0],P[2],P[3],P[1]][+i%4];checkpoint();deck.slides.forEach(s=>{s.bg={type:"solid",color:c}});changed(true)}});
PW_DYN.themeColorSets=()=>[{t:"tiles",cls:"colsets",items:Object.keys(PW_THEME_TBL).map((n,i)=>({t:"i",en:n,zh:ZH_THEME(n),a:"themeColorSet:"+i,th:n}))}];
PW_DYN.themeFontSets=()=>PW_FONT_SETS.map((f,i)=>({t:"i",en:f[0],zh:f[0],a:"themeFontSet:"+i,desc:f[1]+" / "+f[2]}));
PW_DYN.bgStyles=()=>[1,2,3,4].map(i=>({t:"i",en:"Style "+i,zh:"样式 "+i,a:"bgStyle:"+(i-1)}));
function ZH_THEME(n){const t=PWD.menus.mThemes.items[0].items.find(x=>x.en===n);return t?.zh||n}
function pwApplySize(wIn,hIn,mode){applySlideSize(wIn,hIn,mode==="crop"?"max":"fit");pwSync()}
/* ---------------- Transitions ---------------- */
const PW_TR_NEW=["morph","reveal","fallOver","drape","curtains","wind","prestige","fracture","crush","peelOff","pageCurl","airplane","origami","clock","ripple","glitter","vortex","switch","flip","gallery","cube","doors","box","pan","conveyor","rotate","window","orbit","flythrough"];
const PW_TR_DUR={morph:2,fade:.7,push:1,wipe:1,split:1.5,reveal:1.6,cut:.01,randomBar:1,circle:2,pull:1,cover:1,fallOver:2,drape:2,curtains:2,wind:2,prestige:2,fracture:2,crush:2,peelOff:1.5,pageCurl:2,airplane:2,origami:2,dissolve:1.2,checker:1.5,blinds:1.6,clock:2,ripple:1.4,glitter:2.5,vortex:3,switch:1.25,flip:1,gallery:1.6,cube:1.5,doors:1.4,box:1.6,comb:1,zoom:1.2,random:2,pan:1.5,conveyor:2,rotate:2,window:1.25,orbit:2,flythrough:1.3};
function pwTransDur(t){return PW_TR_DUR[t]??1}
function pwTransOpts(t){return ({fade:[["smooth","Smoothly","平滑"],["black","Through Black","全黑"]],push:[["b","From Bottom","自底部"],["l","From Left","自左侧"],["t","From Top","自顶部"],["r","From Right","自右侧"]],
  wipe:[["r","From Right","自右侧"],["t","From Top","自顶部"],["l","From Left","自左侧"],["b","From Bottom","自底部"]],cover:[["r","From Right","自右侧"],["t","From Top","自顶部"],["l","From Left","自左侧"],["b","From Bottom","自底部"]],
  pull:[["r","From Right","自右侧"],["t","From Top","自顶部"],["l","From Left","自左侧"],["b","From Bottom","自底部"]],split:[["vert-in","Vertical In","中央向左右展开"],["vert-out","Vertical Out","左右向中央收缩"],["horz-in","Horizontal In","中央向上下展开"],["horz-out","Horizontal Out","上下向中央收缩"]],
  randomBar:[["vert","Vertical","垂直"],["horz","Horizontal","水平"]],blinds:[["vert","Vertical","垂直"],["horz","Horizontal","水平"]],comb:[["horz","Horizontal","水平"],["vert","Vertical","垂直"]],zoom:[["in","In","放大"],["out","Out","缩小"]],
  circle:[["circle","Circle","圆形"],["diamond","Diamond","菱形"],["plus","Plus","加号"]],morph:[["byObject","Objects","对象"],["byWord","Words","字"],["byChar","Characters","字符"]],
  reveal:[["smooth","Smoothly From Right","平滑地从右侧"],["black","Through Black From Right","全黑地从右侧"]],checker:[["horz","From Left","自左侧"],["vert","From Top","自顶部"]],
  cube:[["r","From Right","自右侧"],["l","From Left","自左侧"]],box:[["r","From Right","自右侧"],["l","From Left","自左侧"]],flip:[["r","Right","向右"],["l","Left","向左"]],gallery:[["r","From Right","自右侧"],["l","From Left","自左侧"]],
  doors:[["vert","Vertical","垂直"],["horz","Horizontal","水平"]],pan:[["b","From Bottom","自底部"],["l","From Left","自左侧"]],conveyor:[["r","From Right","自右侧"],["l","From Left","自左侧"]],rotate:[["r","From Right","自右侧"],["l","From Left","自左侧"]],
  window:[["vert","Vertical","垂直"],["horz","Horizontal","水平"]],orbit:[["r","From Right","自右侧"],["l","From Left","自左侧"]],flythrough:[["in","In","放大"],["out","Out","缩小"]],
  vortex:[["l","From Left","自左侧"],["r","From Right","自右侧"]],ripple:[["center","Center","居中"],["lu","From Top-Left","自左上部"]],glitter:[["diamond","Diamonds From Left","菱形自左侧"],["hexagon","Hexagons From Left","六边形自左侧"]]})[t]||[]}
PW_DYN.transOptions=()=>{const t=deck.slides[cur]?.transition||{type:"none"};const nm=(PWD.menus.mTransitions.items.flatMap(x=>x.items||[]).find(x=>x.tr===t.type))||{en:t.type,zh:t.type};return pwTransOpts(t.type).map(([v,en,zh],i)=>({t:"r",en:`${nm.en} ${en} Transition`,zh:`${nm.zh||nm.en} ${zh}`,vis:en,zvis:zh,a:"transOpt:"+v,chk:"transOpt:"+v}))};
PWA.trans=v=>{const idx=pwSelSlides();checkpoint();for(const i of idx){const s=deck.slides[i];const t0=s.transition||{};s.transition=v==="none"?{type:"none",...(t0.adv?{adv:t0.adv}:{}),...(t0.click===false?{click:false}:{})}:{type:v,spd:"med",dur:PW_TR_DUR[v]??1,dir:pwTransOpts(v)[0]?.[0],...(t0.adv?{adv:t0.adv}:{}),...(t0.click===false?{click:false}:{})}}changed(true);if(v!=="none")setTimeout(()=>{try{previewTransition()}catch{}},60)};
PWA.transOpt=v=>{const s=deck.slides[cur];if(!s.transition)return;checkpoint();s.transition={...s.transition,dir:v};changed();try{previewTransition()}catch{}};
PWA.applyAllTrans=()=>{checkpoint();const t=clone(deck.slides[cur].transition||{type:"none"});deck.slides.forEach(x=>x.transition=clone(t));changed(true);toast(pwT("Applied to every slide.","已应用到所有幻灯片。"),pwT("Undo","撤消"),undo)};
PWA.previewTrans=()=>{const t=deck.slides[cur]?.transition;if(!t||!t.type||t.type==="none"){toast(pwT("This slide has no transition.","此幻灯片没有切换效果。"));return}previewTransition()};
/* transitions this app does not draw play as a fade here; the .pptx gets PowerPoint's own element */
(function(){for(const id of PW_TR_NEW)if(!TRANS_IDS.includes(id)){TRANS_IDS.push(id);TRANS.push([id,id])}
  const tx0=transXml;transXml=function(t){if(!t||t.type==="none")return "";const dur=t.dur!=null?Math.round(t.dur*1000):null;const x=pwTransXml(t,dur);if(x)return x;let s=tx0(t);if(dur!=null&&s)s=pwWithDur(s,dur,t);return s};
  const rt=runTransition;runTransition=function(box,prevSc,t){if(t&&PW_TR_NEW.includes(t.type))return rt(box,prevSc,{...t,type:t.type==="morph"?"fade":"fade"});return rt(box,prevSc,t)};
  const rd=readTransition;readTransition=function(doc){const o=rd(doc);try{const ac=byTag(doc,"AlternateContent")[0];const ch=ac&&byTag(ac,"Choice")[0];const tr=ch&&[...ch.getElementsByTagName("*")].find(e=>e.localName==="transition");
    if(tr){const c=[...tr.children].find(x=>!["sndAc","extLst"].includes(x.localName));if(c){const map={prism:c.getAttribute("isContent")==="1"?(c.getAttribute("isInverted")==="1"?"orbit":"rotate"):(c.getAttribute("isInverted")==="1"?"box":"cube"),morph:"morph",reveal:"reveal",vortex:"vortex",switch:"switch",flip:"flip",gallery:"gallery",doors:"doors",ripple:"ripple",glitter:"glitter",pan:"pan",conveyor:"conveyor",window:"window",flythrough:"flythrough"};
      let ty=map[c.localName];if(c.localName==="prstTrans")ty={fallOver:"fallOver",drape:"drape",curtains:"curtains",wind:"wind",prestige:"prestige",fracture:"fracture",crush:"crush",peelOff:"peelOff",pageCurlDouble:"pageCurl",pageCurlSingle:"pageCurl",airplane:"airplane",origami:"origami"}[c.getAttribute("prst")];
      if(c.localName==="wheel"&&c.getAttribute("spokes")==="1")ty="clock";if(ty){o.type=ty;o.name=ty;o.dir=c.getAttribute("dir")||c.getAttribute("option")||o.dir}const d=tr.getAttribute("p14:dur")||tr.getAttributeNS("http://schemas.microsoft.com/office/powerpoint/2010/main","dur");if(d)o.dur=+d/1000}}}catch{}return o}})();
function pwWithDur(x,dur,t){return `<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" Requires="p14">${x.replace("<p:transition ",`<p:transition p14:dur="${dur}" `)}</mc:Choice><mc:Fallback>${x}</mc:Fallback></mc:AlternateContent>`}
function pwTransXml(t,dur){const ty=t.type;if(!PW_TR_NEW.includes(ty)&&ty!=="fade"&&ty!=="circle")return null;
  const adv=`${t.click===false?' advClick="0"':""}${t.adv>0?` advTm="${Math.round(t.adv*1000)}"`:""}`;const d=dur!=null?` p14:dur="${dur}"`:"";const dir=t.dir?` dir="${t.dir}"`:"";
  let inner,req="p14",ns='xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main"',fb="<p:fade/>";
  if(ty==="fade"){inner=t.dir==="black"?'<p:fade thruBlk="1"/>':"<p:fade/>";fb=inner;req=null}
  else if(ty==="circle"){inner=t.dir==="diamond"?"<p:diamond/>":t.dir==="plus"?"<p:plus/>":"<p:circle/>";fb=inner;req=null}
  else if(ty==="morph"){req="p159";ns='xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main"';inner=`<p159:morph option="${["byObject","byWord","byChar"].includes(t.dir)?t.dir:"byObject"}"/>`}
  else if(["fallOver","drape","curtains","wind","prestige","fracture","crush","peelOff","pageCurl","airplane","origami"].includes(ty)){req="p15";ns='xmlns:p15="http://schemas.microsoft.com/office/powerpoint/2012/main"';inner=`<p15:prstTrans prst="${ty==="pageCurl"?"pageCurlDouble":ty}"/>`}
  else if(ty==="clock"){inner='<p:wheel spokes="1"/>';fb=inner;req=null}
  else if(["cube","box","rotate","orbit"].includes(ty))inner=`<p14:prism${t.dir==="l"?' dir="l"':""}${ty==="box"||ty==="orbit"?' isInverted="1"':""}${ty==="rotate"||ty==="orbit"?' isContent="1"':""}/>`;
  else if(ty==="reveal")inner=`<p14:reveal${t.dir==="black"?' thruBlk="1"':""}/>`;
  else if(["doors","window"].includes(ty))inner=`<p14:${ty}${t.dir==="horz"?' dir="horz"':""}/>`;
  else if(ty==="glitter")inner=`<p14:glitter pattern="${t.dir==="hexagon"?"hexagon":"diamond"}"/>`;
  else if(ty==="ripple")inner=`<p14:ripple${t.dir==="lu"?' dir="lu"':""}/>`;
  else if(ty==="flythrough")inner=`<p14:flythrough${t.dir==="out"?' dir="out"':""}/>`;
  else inner=`<p14:${ty}${t.dir&&["l","r","u","d"].includes(t.dir)?` dir="${t.dir}"`:""}/>`;
  const tr=(body,p14)=>`<p:transition spd="${dur!=null&&dur<600?"fast":dur!=null&&dur>1000?"slow":"med"}"${p14?d:""}${adv}>${body}</p:transition>`;
  if(!req)return dur!=null?pwWithDur(tr(inner,false),dur,t):tr(inner,false);
  return `<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice ${ns} ${req!=="p14"?'xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" ':""}Requires="${req}">${tr(inner,true)}</mc:Choice><mc:Fallback>${tr(fb,false)}</mc:Fallback></mc:AlternateContent>`}
const _pwChk1=pwChk;pwChk=function(k){if(k&&k.startsWith("transOpt:")){const t=deck.slides[cur]?.transition;return !!t&&(t.dir||pwTransOpts(t.type)[0]?.[0])===k.slice(9)}return _pwChk1(k)};
/* ---------------- Animations ---------------- */
const PW_FX_MAP={split:"wipe",circle:"zoom",randomBar:"wipe",growTurn:"zoom",swivel:"wheel",bounce:"float",colorPulse:"pulse",teeter:"pulse",desat:"transp",darken:"transp",lighten:"transp",objColor:"pulse",compColor:"pulse",lineColor:"pulse",fillColor:"pulse"};
const PW_PATH_MAP={pathLine:"down",pathArc:"arc",pathTurn:"turn",pathCircle:"circle",pathLoop:"circle"};
PWA.anim=v=>{const [cls,fx]=v.split(":");const tg=animTargets();PW.animKeep=[...tg];PW.animKeepSlide=curS()?.id;if(!tg.length){toast(pwT("Select an object or click into a text first.","请先选择对象或单击文本。"));return}
  animEdit(()=>{const s=deck.slides[cur];s.anims=(s.anims||[]).filter(a=>!tg.includes(a.t));for(const t of tg){if(cls==="path"){const p=PATHS.find(x=>x[0]===PW_PATH_MAP[fx])||PATHS[0];s.anims.push({id:uid(),t,cls:"path",fx:p[0],pw:fx,path:p[2]||circlePath(),trig:"click",dur:2,delay:0,byPara:false})}
    else s.anims.push({id:uid(),t,cls,fx:PW_FX_MAP[fx]||fx,pw:fx,dir:"b",trig:"click",dur:FX_DUR[PW_FX_MAP[fx]||fx]??.5,delay:0,byPara:false})}});setTimeout(()=>{try{previewAnims(true)}catch{}},50)};
PWA.animNone=()=>{const tg=animTargets();if(!tg.length)return;animEdit(()=>{const s=deck.slides[cur];s.anims=(s.anims||[]).filter(a=>!tg.includes(a.t))})};
PWA.addAnim=()=>pwOpenMenu("mAnimations",$("pwCtxAnchor")||document.querySelector('#rpanes [data-pwm="mAnimations"]')||$("ribbon"));
PWA.animStart=v=>{const l=pwAnimSel();if(!l.length)return;animEdit(()=>l.forEach(a=>a.trig=v))};
PWA.animEarlier=()=>animMove(-1);PWA.animLater=()=>animMove(1);PWA.previewAnim=()=>{if(!deck.slides[cur].anims?.length){toast(pwT("This slide has no animations yet.","此幻灯片还没有动画。"));return}previewAnims()};
PW_DYN.animOptions=()=>{const l=pwAnimSel();if(!l.length)return [];const a=l[0];const out=[];
  if(["fly","wipe","float"].includes(a.fx)){const D=[["b","From Bottom","自底部"],["bl","From Bottom-Left","自左下部"],["l","From Left","自左侧"],["tl","From Top-Left","自左上部"],["t","From Top","自顶部"],["tr","From Top-Right","自右上部"],["r","From Right","自右侧"],["br","From Bottom-Right","自右下部"]];
    out.push({t:"h",en:"Direction",zh:"方向"},...D.map(([v,en,zh])=>({t:"r",en:en+" Animation",zh,a:"animDir:"+v,chk:"animDir:"+v})))}
  out.push({t:"h",en:"Sequence",zh:"序列"},{t:"r",en:"As One Object",zh:"作为一个对象",a:"animSeq:one",chk:"animSeq:one"},{t:"r",en:"By Paragraph",zh:"按段落",a:"animSeq:para",chk:"animSeq:para"});return out};
PWA.animDir=v=>{const l=pwAnimSel();animEdit(()=>l.forEach(a=>a.dir=v.length>1?v[1]==="l"?"l":"r":v))};PWA.animSeq=v=>{const l=pwAnimSel();animEdit(()=>l.forEach(a=>a.byPara=v==="para"))};
const _pwChk2=pwChk;pwChk=function(k){if(k&&k.startsWith("animDir:")){const a=pwAnimSel()[0];return !!a&&(a.dir||"b")===k.slice(8)}if(k&&k.startsWith("animSeq:")){const a=pwAnimSel()[0];return !!a&&(k.endsWith("para")?!!a.byPara:!a.byPara)}
  if(k&&k.startsWith("anim:")){const [,cls,fx]=k.split(":");const l=pwAnimSel();if(cls==="none"||cls==="other")return _pwChk2(k);return l.some(a=>a.cls===cls&&(a.pw||a.fx)===fx)}return _pwChk2(k)};
/* ---------------- spin boxes ---------------- */
function pwSpinStep(id,d){const i=document.querySelector(`#rpanes .rp:not([hidden]) [data-pwspin="${id}"],.pwgroupop [data-pwspin="${id}"]`);const v=parseFloat(pwSpinVal(id));if(isNaN(v))return;const st=+(i?.dataset.step||.1);pwSpinSet(id,(Math.round((v+d*st)/st)*st).toFixed(2))}
function pwSpinSet(id,raw){const v=parseFloat(String(raw).replace(/[^\d.\-]/g,""));if(isNaN(v)){pwSync();return}const IN=1/PXI,k=1;
  const {objs}=pwSelKinds();
  switch(id){case "transDur":{const s=deck.slides[cur];if(!s.transition||s.transition.type==="none")return;checkpoint();s.transition={...s.transition,dur:clamp(v,.01,59)};changed();break}
  case "animDur":{const l=pwAnimSel();animEdit(()=>l.forEach(a=>a.dur=clamp(v,.01,59)));break}case "animDelay":{const l=pwAnimSel();animEdit(()=>l.forEach(a=>a.delay=clamp(v,0,59)));break}
  case "shpWidth":case "picWidth":case "shpHeight":case "picHeight":{if(!objs.length)return;const wd=/Width/.test(id);const px=clamp(v,.01,56)*IN*k;objEdit(()=>objs.forEach(o=>{const ar=o.h/o.w;if(wd){o.w=px;if(o.lockAR||o.k==="pic")o.h=px*ar}else{o.h=px;if(o.lockAR||o.k==="pic")o.w=px/ar}if(o.k==="group")reGroup(o)}));break}
  case "tblWidth":case "tblHeight":{const t=pwTbl();if(!t)return;const px=clamp(v,.1,56)*IN*k;objEdit(()=>{const ar=t.h/t.w;if(id==="tblWidth"){t.w=px;if(t.lockAR)t.h=px*ar}else{t.h=px;if(t.lockAR)t.w=px/ar}});break}
  case "cellWidth":{const t=pwTbl();if(!t)return;const nc=Math.max(...t.rows.map(r=>r.length));const ci=pwCell()?.cellIndex||0;const cw=(t.cw&&t.cw.length===nc?[...t.cw]:Array(nc).fill(1/nc)).map(f=>f*t.w);cw[ci]=clamp(v,.05,56)*IN*k;const tot=cw.reduce((a,b)=>a+b,0);objEdit(()=>{t.w=tot;t.cw=cw.map(x=>x/tot)});break}
  case "cellHeight":{const t=pwTbl();if(!t)return;objEdit(()=>{t.h=clamp(v,.05,56)*IN*k*t.rows.length});break}}
  pwSync()}
/* ---------------- Slide Show / Review / View / Help ---------------- */
Object.assign(PWA,{showBegin:()=>present(0),showCurrent:()=>present(cur),presenterView:()=>present(cur,true),customShowEdit:()=>customShowModal(),customShow:i=>{const cs=(deck.customShows||[])[+i];if(cs)pwPresentCustom(cs)},
  reviewDeck:()=>pwAI("Review Presentation","Review this whole presentation: fix spelling, grammar and punctuation in every slide and in the speaker notes, and make the wording consistent (capitalisation of titles, terminology). Do not change the meaning, the layout or the order.",{zh:"审阅演示文稿"}),
  hideProof:()=>{PW.hideProof=!PW.hideProof;document.body.classList.toggle("pwnoproof",PW.hideProof);for(const e of document.querySelectorAll("#slideBox [contenteditable]"))e.spellcheck=!PW.hideProof},
  markRead:()=>CMD.markRead.run(),cmDelete:()=>pwCmDelete("one"),cmDeleteSlide:()=>pwCmDelete("slide"),cmDeleteAll:()=>pwCmDelete("all"),cmPrev:()=>cmGo(-1),cmNext:()=>cmGo(1),
  showMarkup:()=>{PW.markup=!PW.markup;document.body.classList.toggle("pwnomarkup",!PW.markup)},
  notes:()=>toggleNotes(),viewSorter:()=>{if($("sorter").hidden)CMD.viewSorter.run()},viewNormal:()=>{if(!$("sorter").hidden)closeSorter()},reader:()=>pwReader(),
  zoomDialog:()=>pwZoomDialog(),fit:()=>setZoom(1),help:()=>pwPane("help"),shortcuts:()=>pwShortcutsDialog(),whatsNew:()=>pwPane("whatsnew"),
  modeEdit:()=>setMode("edit"),modeView:()=>setMode("view"),ribLayout:v=>{PW.mode=v;store.set("pwRib",v);pwRenderRibbon()},ribShow:v=>{PW.show=v;PW.floating=false;store.set("pwRibShow",v);pwRibbonShow();requestAnimationFrame(()=>{layoutStage();drawSel()})}});
function pwCmAll(){if(!deck)return [];return deck.slides.flatMap((s,i)=>(s.comments||[]).map(c=>({c,i})))}
function pwCmDelete(kind){const s=deck.slides[cur];if(kind==="all"){if(!pwCmAll().length)return;checkpoint();deck.slides.forEach(x=>{x.comments=[]})}else if(kind==="slide"){if(!(s.comments||[]).length)return;checkpoint();s.comments=[]}
  else{const l=s.comments||[];if(!l.length){toast(pwT("There are no comments on this slide.","此幻灯片上没有批注。"));return}checkpoint();const sel=document.querySelector("#sideBody .cm.sel,#sideBody .cmc.on");const id=sel?.dataset.id;const i=id?l.findIndex(c=>c.id===id):l.length-1;l.splice(Math.max(0,i),1)}changed(true);if(!$("side").hidden)renderSide()}
PW_DYN.customShows=()=>(deck.customShows||[]).map((c,i)=>({t:"i",en:c.name,zh:c.name,a:"customShow:"+i}));
function pwPresentCustom(cs){const ids=new Set(cs.slides||cs.ids||[]);const first=deck.slides.findIndex(s=>ids.has(s.id));try{present(first<0?0:first,false,cs)}catch{present(Math.max(0,first))}}
PW_DYN.undoList=()=>{const n=hist.u.length;if(!n)return [{t:"i",en:"Can't Undo",zh:"无法撤消",dis:"always"}];return [{t:"i",en:"Undo",zh:"撤消",a:"undo",k:"⌘Z"},{t:"i",en:"Redo",zh:"恢复",a:"redo",k:"⌘Y",dis:hist.r.length?undefined:"always"}]};
PW_DYN.zoomList=()=>[];
PW_DYN.recentFiles=()=>{const l=(PW.recentList||[]).slice(0,8);return [{t:"h",en:"Recent",zh:"最近"},...(l.length?l.map(d=>({t:"i",en:d.title||"Untitled",zh:d.title||"未命名",a:"openDeck:"+d.id})):[{t:"i",en:"No recent presentations",zh:"没有最近的演示文稿",dis:"always"}])]};
PWA.openDeck=id=>{saveNow();openDeck(id)};
/* ---------------- File ---------------- */
Object.assign(PWA,{newBlank:async()=>{await saveNow();newDeckBlank()},browseTemplates:async()=>{await saveNow();setView("home");setTimeout(()=>document.querySelector("#tplRow,.newrow")?.scrollIntoView({block:"center"}),50)},openFile:()=>openFilePick(),
  createCopy:async()=>{await saveNow();const c=clone(deck);c.id=uid();c.title=(deck.title||"")+pwT(" - Copy"," - 副本");c.created=c.updated=Date.now();try{await DB.put(c)}catch{toast(pwT("This browser refused to store the copy.","此浏览器拒绝存储副本。"));return}toast(pwT("Copy created on this computer.","已在此计算机上创建副本。"),pwT("Open","打开"),()=>openDeck(c.id))},
  dlPptx:()=>exportPPTX(),dlPdf:()=>exportPDF(),dlImages:()=>exportPNG(false),dlOdp:()=>pwExportOdp(),
  printSlides:()=>pwPrint("slides"),printNotes:()=>pwPrint("notes"),printHandouts:()=>pwPrint("h3"),
  rename:()=>{const t=$("deckTitle");t.hidden=false;t.focus();t.select()},versions:()=>pwPane("versions"),
  fileProps:()=>pwFileProps(),fileLocation:a=>pwLocationFlyout(),buildInfo:()=>pwFileProps(),notices:()=>pwNotices()});
async function pwPrint(kind){if(kind==="slides")await exportPDF();else await exportPDFKind(kind);toast(pwT("The PDF is ready. Open it and print from your PDF viewer.","PDF 已生成。请在 PDF 查看器中打开并打印。"),null,null,4200)}
