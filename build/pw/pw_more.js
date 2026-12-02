/* PW layer: start page, presenter view, Animation pane, Accessibility tab, comments pane wording, symbols, notes zoom. */
/* ---------- Symbols dialog: PowerPoint's grid with Unicode names ---------- */
function pwSymName(c){const it=PWD.menus.mSymbol.items.find(x=>x.t==="tiles")?.items.find(x=>x.glyph===c);if(it)return pwL(it);const s=(PWD.syms||[]).find(x=>x[0]===c);return s?(window.__ZH?pwSymZh(s[1]):s[1]):"U+"+c.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")}
function pwSymZh(n){const R=[["Latin Capital Letter ","拉丁文大写字母 "],["Latin Small Letter ","拉丁文小写字母 "],["Latin Capital Ligature ","拉丁文大写连字 "],["Latin Small Ligature ","拉丁文小写连字 "],[" With Grave"," 带抑音符"],[" With Acute"," 带锐音符"],[" With Circumflex"," 带扬抑符"],[" With Tilde"," 带颚化符"],[" With Diaeresis"," 带分音符"],[" With Ring Above"," 带上圆圈"],[" With Cedilla"," 带软音符"],[" With Breve"," 带短音符"],[" With Dot Above"," 带上点"],["Sharp S","清音 S"],["Dotless I","无点 I"],["Inverted Question Mark","倒问号"],["Inverted Exclamation Mark","倒感叹号"],["Em Dash","长破折号"],["Horizontal Ellipsis","水平省略号"]];for(const [a,b] of R)n=n.replace(a,b);return n}
function pwSymbolDialog(){const chars=[...(PWD.menus.mSymbol.items.find(x=>x.t==="tiles")?.items||[]).map(x=>x.glyph),...(PWD.syms||[]).map(x=>x[0])];let pick=chars[0]||"•";
  const d=pwDialog(pwT("Symbol","符号"),`<div class="pwsymg" role="grid">${chars.map(c=>`<button class="pwsym" data-c="${pwEsc(c)}" aria-label="${pwEsc(pwSymName(c))}" title="${pwEsc(pwSymName(c))}">${pwEsc(c)}</button>`).join("")}</div><div class="pwfr"><label>${pwT("Unicode name:","Unicode 名称:")}</label><b id="symN">${pwEsc(pwSymName(pick))}</b></div>`,
  [[pwT("Insert","插入"),()=>pwInsertText(pick),true],[pwT("Close","关闭"),()=>{}]],{cls:"sym"});
  d.querySelector(".pwsymg").onclick=e=>{const b=e.target.closest(".pwsym");if(!b)return;pick=b.dataset.c;d.querySelectorAll(".pwsym").forEach(x=>x.classList.toggle("on",x===b));$("symN").textContent=b.getAttribute("aria-label")};
  d.querySelector(".pwsymg").ondblclick=e=>{const b=e.target.closest(".pwsym");if(b){pwInsertText(b.dataset.c);pwCloseDialog()}}}
/* ---------- Animation pane (PowerPoint for the web's own layout) ---------- */
PANE_R.anim=b=>{const s=curS();const list=s.anims||[];let step=0;const tg=animTargets();const sel=PW.animSel&&list.find(a=>a.id===PW.animSel)||pwAnimSel()[0];
  const name=a=>{const it=itemOf(a.t);const o=it?.o;const n=(s.objs||[]).indexOf(o)+1;return (o?.name)||(o?({shape:pwL({en:PW_PRST_NAME[o.shp]||"Shape",zh:SHAPE_ZH_JS(PW_PRST_NAME[o.shp])||"形状"}),text:pwT("TextBox","文本框"),pic:pwT("Picture","图片"),table:pwT("Table","表格"),chart:pwT("Chart","图表"),group:pwT("Group","组合")}[o.k]||o.k)+" "+n:pwT("Text","文本"))};
  const fxName=a=>{for(const it of PWD.menus.mAnimations.items)if(it.t==="tiles")for(const x of it.items)if(x.fx===a.cls+":"+(a.pw||a.fx))return pwL(x);return a.fx};
  const trig=a=>pwT({click:"On Click",with:"With Previous",after:"After Previous"}[a.trig||"click"],{click:"单击时",with:"与上一动画同时",after:"上一动画之后"}[a.trig||"click"]);
  b.innerHTML=`<div class="pwbar"><button class="btn sm pri" id="anAddP"${tg.length?"":" disabled"}>${pwT("Add Animation","添加动画")}</button><button class="btn sm" id="anPrevP">${pwIc("play")} ${pwT("Preview","预览")}</button></div>
   <div class="pwlist" role="grid" aria-label="${pwT("Animations on this slide","此幻灯片上的动画")}">${list.map((a,i)=>{if(a.trig==="click"||i===0)step+=a.trig==="click"?1:0;const lab=`${a.trig==="click"?step+". ":""}${name(a)} ${fxName(a)} ${trig(a)} ${(+(a.dur??.5)).toFixed(2)} s`;return `<div class="pwan${sel&&sel.id===a.id?" on":""}" role="row" data-id="${a.id}" tabindex="0" aria-label="${pwEsc(lab)}"><span role="gridcell">${pwEsc(lab)}</span><button class="rb ic" data-up="${a.id}" aria-label="${pwT("Reorder animation","重新排序动画")}" title="${pwT("Reorder animation","重新排序动画")}">${pwIc("earlier")}</button></div>`}).join("")||`<p class="pwhint">${pwT("Select an object on the slide, then choose Add Animation.","请选择幻灯片上的对象，然后选择“添加动画”。")}</p>`}</div>
   ${sel?`<div class="pwanedit"><div class="pwh">${pwT("Entrance","进入")}: ${pwEsc(fxName(sel))}</div><div class="pwtiles anim" role="radiogroup">${[["other","Existing","现有"],["none","None","无"],["appear","Appear","出现"],["fade","Fade","淡出"],["fly","Fly In","飞入"]].map(([k,e,z])=>`<button class="pwtile" role="radio" aria-checked="${k==="none"?"false":String((sel.pw||sel.fx)===k)}" data-anfx="${k}"${k==="other"?" disabled":""} aria-label="${pwT(e,z)}"><span class="tl">${pwT(e,z)}</span></button>`).join("")}<button class="btn sm" id="anAddMore" aria-label="${pwT("Add","添加")}">${pwT("Add","添加")}</button><button class="btn sm" id="anMore">${pwT("View more animations","查看更多动画")}</button></div>
    <label class="pwfr"><span>${pwT("Start:","启动:")}</span><select id="anStartP" role="combobox" aria-label="${pwT("Start:","启动:")}">${["click","with","after"].map(k=>`<option value="${k}"${(sel.trig||"click")===k?" selected":""}>${trig({trig:k})}</option>`).join("")}</select></label>
    ${pwNum("anDurP","Duration:","持续时间:",(+(sel.dur??.5)).toFixed(2),"")}</div>`:""}`;
  b.onclick=e=>{const r=e.target.closest(".pwan");const up=e.target.closest("[data-up]");if(up){PW.animSel=up.dataset.up;const a=list.find(x=>x.id===up.dataset.up);const i=list.indexOf(a);if(i>0)animEdit(()=>{list.splice(i,1);list.splice(i-1,0,a)});pwRenderPane();return}
    if(r){PW.animSel=r.dataset.id;const a=list.find(x=>x.id===r.dataset.id);if(a&&!SEL.includes(a.t)){setSel([a.t])}pwRenderPane();return}
    const f=e.target.closest("[data-anfx]");if(f&&sel){const k=f.dataset.anfx;if(k==="none")animEdit(()=>{s.anims=list.filter(x=>x!==sel)});else animEdit(()=>{sel.cls="entr";sel.fx=k;sel.pw=k});pwRenderPane();return}
    const st=e.target.closest("[data-st]");if(st&&sel){const d=+st.dataset.st.split(":")[1];animEdit(()=>{sel.dur=clamp(+((sel.dur??.5)+d*.25).toFixed(2),.01,59)});pwRenderPane();return}
    if(e.target.closest("#anAddP"))pwOpenMenu("mAnimations",$("anAddP"));if(e.target.closest("#anPrevP"))PWA.previewAnim();if(e.target.closest("#anMore"))pwOpenMenu("mAnimations",$("anMore"));if(e.target.closest("#anAddMore"))pwOpenMenu("mAnimations",$("anAddMore"))};
  b.onchange=e=>{if(!sel)return;if(e.target.id==="anStartP")animEdit(()=>{sel.trig=e.target.value});if(e.target.id==="anDurP")animEdit(()=>{sel.dur=clamp(parseFloat(e.target.value)||.5,.01,59)});pwRenderPane()}};
PW_PANES.anim=["Animation","动画"];
/* ---------- Accessibility contextual tab + More Options in the pane ---------- */
(function(){const g=(en,zh,c)=>({en,zh,c});const B=(a,en,zh,ic)=>({t:"b",a,en,zh,ic,big:1});
  const tab=[g("Review","审阅",[B("pane:a11y","Check Accessibility","检查辅助功能","a11y")]),g("Color & Contrast","颜色和对比度",[{t:"sp",a:"shapeFill",en:"Shape Fill",zh:"形状填充",ic:"fill",m:"mShapeFill",more:"Shape Fill Show More Options",zmore:"形状填充 显示更多选项"},{t:"sp",a:"fontColor",en:"Font Color",zh:"字体颜色",ic:"fcolor",m:"mFontColor",more:"Font Color Show More Options",zmore:"字体颜色 显示更多选项"}]),
    g("Screen Reader","屏幕阅读器",[B("pane:alt","Alt Text","替代文字","alttext"),B("pane:layers","Selection Pane","选择窗格","layers")])];
  PWD.tabs.push({en:"Accessibility",zh:"辅助功能",id:"accessibility",ctx:1});PWD.rib.classic.accessibility=tab;PWD.rib.single.accessibility=tab;
  PWD.menus.mA11yMore={items:[{t:"c",en:"Keep accessibility checker running while I work",zh:"在我工作时保持辅助功能检查器运行",a:"a11yKeep",chk:"a11yKeep"}]}})();
PWA.a11yKeep=()=>{PW.a11yKeep=!PW.a11yKeep};
const _pwChkA=pwChk;pwChk=function(k){if(k==="a11yKeep")return !!PW.a11yKeep;return _pwChkA(k)};
const _pwCtxFor=pwCtxFor;pwCtxFor=function(){const o=_pwCtxFor();if(["a11y","alt"].includes(PW.pane))o.push("accessibility");return o};
const _paneA11y=PANE_R.a11y;PANE_R.a11y=b=>{_paneA11y(b);b.querySelector(".pwbar")?.insertAdjacentHTML("beforeend",`<span style="flex:1"></span><button class="rb ic" data-pwm="mA11yMore" aria-haspopup="menu" aria-label="${pwT("More Options","更多选项")}" title="${pwT("More Options","更多选项")}">${pwIc("more")}</button>`);b.querySelector("[data-pwm]").onclick=e=>pwOpenMenu("mA11yMore",e.currentTarget)};
/* settings pane labels as PowerPoint */
const _paneSet=PANE_R.settings;PANE_R.settings=b=>{_paneSet(b);const el=$("pwPane");el.querySelector(".pwph b").outerHTML=`<button class="pwphb" aria-label="${pwT("Settings. Press tab to enter expanded region.","设置。按 Tab 进入展开的区域。")}">${pwT("Settings","设置")}</button>`;el.querySelector("[data-pwclose]").setAttribute("aria-label",pwT("Close pane","关闭窗格"))};
PW_PANES.replace=["Find & Replace","查找和替换"];
/* ---------- comments pane wording (local comments) ---------- */
(function(){if(typeof renderComments!=="function")return;const rc=renderComments;renderComments=function(box){rc(box);
  const post=[...box.querySelectorAll("button")].find(b=>/^(Post|发布)$/.test(b.textContent.trim()));if(post){post.textContent=pwT("Post comment","发布批注");post.setAttribute("aria-label",pwT("Post comment (⌘ + Return)","发布批注 (⌘ + Return)").replace("⌘",pwMac?"⌘":"Ctrl"));const c=document.createElement("button");c.className="btn sm";c.textContent=pwT("Cancel","取消");c.onclick=()=>{const t=box.querySelector("textarea");if(t)t.value=""};post.before(c)}
  const top=document.createElement("div");top.className="pwbar";top.innerHTML=`<button class="btn sm pri" id="cmNewTop">${pwT("New comment","新建批注")}</button>`;box.prepend(top);top.querySelector("button").onclick=()=>box.querySelector("textarea")?.focus()};
  const cl=$("side")?.querySelector('[aria-label="Close panel"],[title="Close panel"],.sh .ib:last-child');if(cl){cl.setAttribute("aria-label",pwT("Close","关闭"));cl.title=cl.getAttribute("aria-label")}})();
/* ---------- presenter view: PowerPoint for the web's controls ---------- */
function pwPresenter(){const bar=$("pv")?.querySelector(".bar");if(!bar||bar.dataset.pw)return;bar.dataset.pw=1;
  const lab=(id,en,zh,txt)=>{const e=$(id);if(!e)return;e.setAttribute("aria-label",pwT(en,zh));e.title=e.getAttribute("aria-label");if(txt!=null)e.textContent=txt};
  lab("pvPrev","Previous","上一条","‹");lab("pvNextB","Next","下一条","›");lab("pvExit","End Show","结束放映",pwT("End Show","结束放映"));lab("pvReset","Reset timer","重置计时器");
  $("pvPos").setAttribute("role","status");
  const mk=(html)=>{const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstChild};
  const all=mk(`<button id="pvAll" aria-label="${pwT("See All Slides","查看所有幻灯片")}" title="${pwT("See All Slides","查看所有幻灯片")}">▦</button>`);all.onclick=()=>$("pres").classList.toggle("pwstrip");
  const ptr=mk(`<button id="pvPtr" aria-haspopup="menu" aria-label="${pwT("Pointer Options","指针选项")}" title="${pwT("Pointer Options","指针选项")}">✎▾</button>`);ptr.onclick=e=>pwOpenMenu("mPointer",ptr);
  const more=mk(`<button id="pvMore" aria-haspopup="menu" aria-label="${pwT("More options","更多选项")}" title="${pwT("More options","更多选项")}">…</button>`);more.onclick=()=>pwOpenMenu("mPvMore",more);
  const fu=mk(`<button id="pvFontUp" aria-label="${pwT("Increase notes font size","增大备注字号")}" title="${pwT("Increase notes font size","增大备注字号")}">A⁺</button>`),fd=mk(`<button id="pvFontDn" aria-label="${pwT("Decrease notes font size","减小备注字号")}" title="${pwT("Decrease notes font size","减小备注字号")}">A⁻</button>`);
  fu.onclick=()=>{P.nfs=Math.min(60,(P.nfs||20)+2);store.set("nfs",P.nfs);renderPres()};fd.onclick=()=>{P.nfs=Math.max(10,(P.nfs||20)-2);store.set("nfs",P.nfs);renderPres()};
  $("pvNextB").after(all,ptr);$("pvExit").before(more);$("pvFont").replaceWith(fu,fd);$("pvAud").hidden=true;
  const strip=document.createElement("div");strip.id="pvStrip";strip.setAttribute("role","list");strip.setAttribute("aria-label",pwT("Slide strip","幻灯片条"));$("pv").append(strip);
  $("pvNotes").setAttribute("aria-label",pwT("Notes","备注"));$("pvNotes").setAttribute("role","note");all.onclick=()=>$("pres").classList.toggle("pwallsl");
  PWD.menus.mPvMore={items:[{t:"i",en:"Audience view",zh:"观众视图",a:"pvAud"},{t:"i",en:"Reset timer",zh:"重置计时器",a:"pvReset"},{t:"i",en:"Black Screen",zh:"黑屏",a:"pres:black"},{t:"i",en:"White Screen",zh:"白屏",a:"pres:white"}]};
  PWA.pvAud=()=>{P.pv=false;renderPres()};PWA.pvReset=()=>{P.t0=Date.now();tickPV()};
  const rp=renderPres;renderPres=function(){rp();if(!P.pv)return;$("pvPos").textContent=pwT(`${P.pos+1} of ${P.list.length}`,`第 ${P.pos+1} 张，共 ${P.list.length} 张`);if(!(deck.slides[P.list[P.pos]]?.notes))$("pvNotes").textContent=pwT("Notes from notes section will appear here...","备注部分中的备注将显示在这里...");
    const st=$("pvStrip");st.replaceChildren();P.list.forEach((si,i)=>{const b=document.createElement("button");b.className="pvs"+(i===P.pos?" on":"");b.setAttribute("role","listitem");b.setAttribute("aria-label",pwT("Slide ","幻灯片 ")+(si+1));try{b.append(thumb(deck.slides[si],th(),96))}catch{}b.onclick=()=>{P.pos=i;P.at=null;renderPres()};st.append(b)})}}
/* ---------- notes zoom + Slide List name ---------- */
function pwNotesZoom(){const w=$("notesWrap");if(!w||$("pwNz"))return;const b=document.createElement("button");b.id="pwNz";b.className="sb pwnz";let z=store.get("pwNotesZoom",100);const set=()=>{b.textContent=z+"%";b.setAttribute("aria-label",pwT("Notes zoom ","备注缩放 ")+z+"%");$("notes").style.fontSize=(13*z/100)+"px"};b.onclick=()=>{z=z>=200?50:z+25;store.set("pwNotesZoom",z);set()};set();w.append(b);
  $("thumbs")?.setAttribute("aria-label",pwT("Slide List","幻灯片列表"));$("thumbs")?.setAttribute("role","listbox")}
/* ---------- start page (PowerPoint for the web's home) ---------- */
function pwStart(){const home=$("home");if(!home||$("pwStart"))return;const w=document.createElement("section");w.id="pwStart";w.className="pwstart";
  w.innerHTML=`<h1>${pwT("Welcome","欢迎")}</h1><div class="pwsbtns"><button class="pwsnew" id="pwCreate">${pwIc("newslide")}<span>${pwT("Create blank presentation","创建空白演示文稿")}</span></button><button class="pwsnew" id="pwUpload">${pwIc("export")||pwIc("pic")}<span>${pwT("Upload file","上传文件")}</span></button></div>
   <h2>${pwT("My presentations","我的演示文稿")}</h2><div class="pwtabs" role="tablist"><button role="tab" id="pwTabRecent" aria-selected="true">${pwT("Recent","最近")}</button><button role="tab" id="pwTabFav" aria-selected="false">${pwT("Favorites","收藏夹")}</button><span style="flex:1"></span><input id="pwFilter" type="search" aria-label="${pwT("Filter by name","按名称筛选")}" placeholder="${pwT("Filter by name","按名称筛选")}"></div>
   <table class="pwftab"><thead><tr><th>${pwT("Name","姓名")}</th><th>${pwT("Opened","已打开")}</th><th>${pwT("Owner","所有者")}</th><th></th></tr></thead><tbody id="pwFiles"></tbody></table><button class="pwlink" id="pwShowAll">${pwT("Show all presentations","显示所有演示文稿")}</button>`;
  home.querySelector(".wrap,main,div")?.prepend?.(w)||home.prepend(w);
  let fav=false,all=false;const draw=async()=>{let l=(await DB.all()).sort((a,b)=>b.updated-a.updated);PW.recentList=l;const favs=store.get("pwFavs",[]);if(fav)l=l.filter(d=>favs.includes(d.id));const q=$("pwFilter").value.trim().toLowerCase();if(q)l=l.filter(d=>(d.title||"").toLowerCase().includes(q));
    $("pwFiles").innerHTML=(all?l:l.slice(0,10)).map(d=>`<tr data-id="${pwEsc(d.id)}"><td><button class="pwlink pwfopen">${pwEsc(d.title||pwT("Untitled","未命名"))}</button></td><td>${pwEsc(ago(d.updated))}</td><td>${pwT("Me","我")}</td><td><button class="rb ic pwfmore" aria-label="${pwT("More actions","更多操作")}" title="${pwT("More actions","更多操作")}">${pwIc("more")}</button><button class="rb ic pwffav" aria-pressed="${favs.includes(d.id)}" aria-label="${pwT("Favorite","收藏")}" title="${pwT("Favorite","收藏")}">${favs.includes(d.id)?"★":"☆"}</button></td></tr>`).join("")||`<tr><td colspan="4" class="pwhint">${pwT("Presentations you open or create appear here. They are saved on this computer.","打开或创建的演示文稿会显示在这里。它们保存在此计算机上。")}</td></tr>`};
  $("pwCreate").onclick=()=>$("blankBtn").click();$("pwUpload").onclick=()=>openFilePick();$("pwFilter").oninput=draw;$("pwShowAll").onclick=()=>{all=!all;draw()};
  $("pwTabRecent").onclick=()=>{fav=false;$("pwTabRecent").setAttribute("aria-selected","true");$("pwTabFav").setAttribute("aria-selected","false");draw()};$("pwTabFav").onclick=()=>{fav=true;$("pwTabFav").setAttribute("aria-selected","true");$("pwTabRecent").setAttribute("aria-selected","false");draw()};
  $("pwFiles").onclick=e=>{const tr=e.target.closest("tr[data-id]");if(!tr)return;const id=tr.dataset.id;if(e.target.closest(".pwfopen"))openDeck(id);else if(e.target.closest(".pwffav")){const f=store.get("pwFavs",[]);store.set("pwFavs",f.includes(id)?f.filter(x=>x!==id):[...f,id]);draw()}else if(e.target.closest(".pwfmore")){PWD.menus.__file={items:[{t:"i",en:"Open",zh:"打开",a:"openDeck:"+id},{t:"i",en:"Download a copy",zh:"下载副本",a:"dlById:"+id},{t:"i",en:"Rename",zh:"重命名",a:"renById:"+id},{t:"i",en:"Delete",zh:"删除",a:"delById:"+id}]};pwOpenMenu("__file",e.target.closest(".pwfmore"))}};
  PWA.dlById=async id=>{await openDeck(id);setTimeout(()=>exportPPTX(),400)};/* QA r2: no native confirm()/prompt() (an artifact frame may block them, which made Delete do nothing): the app's own dialog */
  PWA.delById=id=>{modal(pwT("Delete presentation","删除演示文稿"),pwT("Delete this presentation from this computer? This can't be undone.","要从此计算机删除此演示文稿吗？此操作无法撤消。"),[[pwT("Cancel","取消"),()=>{$("modal").hidden=true}],[pwT("Delete","删除"),async()=>{$("modal").hidden=true;await DB.del(id);draw();try{pwPickDraw()}catch{}},true]])};
  PWA.renById=async id=>{const d=await DB.get(id);if(!d)return;const inp=document.createElement("input");inp.className="s";inp.style.width="100%";inp.value=stripTags(d.title||"");inp.setAttribute("aria-label",pwT("File name","文件名"));
    const go=async()=>{const v=inp.value.trim();$("modal").hidden=true;if(!v)return;const x=await DB.get(id);if(!x)return;x.title=v;/* QA r3: titles are plain text (typed titles are stored as typed); esc() showed R&amp;D */await DB.put(x);if(deck&&deck.id===id){deck.title=x.title;try{$("deckTitle").value=v}catch{}}draw();try{pwPickDraw()}catch{}};
    inp.addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){e.preventDefault();go()}});
    modal(pwT("Rename","重命名"),inp,[[pwT("Cancel","取消"),()=>{$("modal").hidden=true}],[pwT("OK","确定"),go,true]]);setTimeout(()=>{inp.focus();inp.select()},30)};
  const sv=setView;setView=function(v){sv(v);if(v==="home")draw()};draw()}
/* extra icons */
PWI.export='<path d="M12 15V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/>';PWI.present='<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/><path d="M10 7.5l4 2.5-4 2.5z"/>';

function SHAPE_ZH_JS(en){for(const id of ["mShapes"])for(const it of PWD.menus[id].items)if(it.items)for(const x of it.items)if(x.en===en)return x.zh;return null}
/* ---------- .pptx post-processing for what the base writer does not know ---------- */
(function(){const ip=inlineProps;inlineProps=function(c){const o=ip(c);if(c.tagName==="A"){const h=c.getAttribute("href")||"";if(/^#slide=\d+$/.test(h))o.href=h}return o}})();
(function(){if(typeof finalizePkg!=="function")return;const f0=finalizePkg;finalizePkg=async function(buf,fp){const out=await f0(buf,fp);try{return await pwPostPkg(out)}catch(e){console.error("pw post",e);return out}}})();
async function pwPostPkg(buf){const Z=await waitFor(()=>window.JSZip,"Zip library");const z=await Z.loadAsync(buf);let dirty=false;
  const pres=await z.file("ppt/presentation.xml")?.async("string");if(pres){const n=pres.replace(/<p:sldSz cx="(\d+)" cy="(\d+)"/,(m,cx,cy)=>{const fix=v=>{for(const s of [12192000,9144000,6858000,12801600,9601200,10287000,7772400,10058400])if(Math.abs(+v-s)<400)return s;return +v};return `<p:sldSz cx="${fix(cx)}" cy="${fix(cy)}"`});if(n!==pres){z.file("ppt/presentation.xml",n);dirty=true}}
  const byId={};const walk=o=>{byId[o.id]=o;(o.kids||[]).forEach(walk)};deck.slides.forEach(s=>(s.objs||[]).forEach(walk));
  for(const name of Object.keys(z.files).filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n))){let x=await z.file(name).async("string");const x0=x;
    x=x.replace(/<p:(sp|cxnSp|pic|graphicFrame|grpSp)\b[\s\S]*?<\/p:\1>/g,el=>{const m=el.match(/name="sm(?:obj|kid):(?:[^":]+:)?([^"]+)"/);const o=m&&byId[m[1]];if(!o)return el;let e=el;
      if(o.k==="line"&&o.conn)e=e.replace(/prst="line"/,`prst="${o.conn==="bent"?"bentConnector3":"curvedConnector3"}"`);
      if(o.hid)e=e.replace(/(<p:cNvPr [^>]*?)(\/?>)/,(q,a,b)=>a.includes("hidden=")?q:a+' hidden="1"'+b);
      if(o.sketch&&o.sketch!=="none")e=e.replace(/<a:ln( [^>]*)?>/,q=>q).replace(/(<a:ln\b[^>]*>)([\s\S]*?)(<\/a:ln>)/,(q,a,b,c)=>b.includes("lineSketch")?q:a+b+`<a:extLst><a:ext uri="{C807C97D-BFC1-408E-A445-0C87EB9F89A2}"><ask:lineSketchStyleProps xmlns:ask="http://schemas.microsoft.com/office/drawing/2018/sketchyshapes" sd="1219033472"><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><ask:type><ask:lineSketch${o.sketch==="freehand"?"Freehand":o.sketch==="scribble"?"Scribble":"Curved"}/></ask:type></ask:lineSketchStyleProps></a:ext></a:extLst>`+c);
      return e});
    if(deck.lang)x=x.replace(/lang="en-US"/g,`lang="${deck.lang}"`);
    if(x!==x0){z.file(name,x);dirty=true}}
  return dirty?await z.generateAsync({type:"arraybuffer",compression:"DEFLATE"}):buf}

/* animation preview must not drop the selection (PowerPoint keeps it) */
(function(){if(typeof previewAnims!=="function")return;const pa=previewAnims;previewAnims=async function(...a){const keep=[...SEL];const pr=pa.apply(this,a);if(keep.length&&!SEL.length&&view==="editor")setSel(keep);const r=await pr;if(keep.length&&!SEL.length&&view==="editor")setSel(keep);return r}})();

/* ===== Independent QA r1 (2026-12-01) fixes ===== */
/* 1. clicking the empty area of a text placeholder (inside its dashed box, off the prompt text) starts typing in it, as in PowerPoint */
document.addEventListener("pointerdown",e=>{if(e.button!==0||typeof view==="undefined"||view!=="editor")return;if(typeof drawMode!=="undefined"&&drawMode)return;
  const el=e.target.closest?.("#slideBox .sl > .el.tb");if(!el||e.target.closest("[contenteditable]"))return;const tx=el.querySelector('[contenteditable="true"]');if(!tx)return;
  e.preventDefault();e.stopPropagation();try{if(SEL.length){setSel([]);pwUpdateCtx();pwSync()}}catch{}/* QA r2: the other object no longer stays selected */tx.focus();const r=document.createRange();let ok=false;try{const c=document.caretRangeFromPoint?.(e.clientX,e.clientY);if(c&&tx.contains(c.startContainer)){r.setStart(c.startContainer,c.startOffset);ok=true}}catch{}
  if(!ok){r.selectNodeContents(tx);r.collapse(false)}const sl=getSelection();sl.removeAllRanges();sl.addRange(r)},true);
/* 2. Font / Font Size boxes: remember the text selection before the box takes focus, so a typed name or size applies to it */
document.addEventListener("pointerdown",e=>{if(e.target.closest?.("#ribbon [data-pwcb]")&&typeof editingEl==="function"&&editingEl())pwComboKeepSel()},true);
{const keep0=pwComboKeepSel;pwComboKeepSel=function(){const ed=editingEl();if(!ed&&pwKeptRange&&pwKeptRange.ed.isConnected)return;keep0()}}
/* 3. Font Size box shows points, independent of the zoom level */
{const cb0=pwCbVal;pwCbVal=function(id){if(id==="fontSize"&&editingEl()){const s=pwCaretStyle("fontSize");const k=parseFloat(getComputedStyle(editingEl()).getPropertyValue("--k"))||1;if(s)return String(Math.round(parseFloat(s)/k*.75*2)/2)}return cb0(id)}}
/* 4. ⌘F / Ctrl+F opens Find with the cursor in "Find what" */
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==="f"&&typeof view!=="undefined"&&view==="editor")setTimeout(()=>{const i=[...document.querySelectorAll("#pwPane input")].find(x=>x.offsetWidth&&/find/i.test((x.getAttribute("aria-label")||x.placeholder||"")+(x.id||"")))||document.querySelector("#pwPane input");i?.focus();i?.select?.()},80)});
/* 5. presenter view: "Notes" heading, as in PowerPoint's presenter window */
{const rp1=renderPres;renderPres=function(){rp1();const n=$("pvNotes");if(n)n.dataset.h=pwT("Notes","备注")}}
/* 6. start page: welcome band (dark, as in PowerPoint for the web) + app bar colour while the start page shows */
{const st0=pwStart;pwStart=function(){st0();const w=$("pwStart");if(!w||w.querySelector(".pwhero"))return;const h=document.createElement("div");h.className="pwhero";h.append(w.querySelector("h1"),w.querySelector(".pwsbtns"));w.prepend(h)}}
{const sv1=setView;setView=function(v){sv1(v);document.body.classList.toggle("pwhomev",v!=="editor")}}
setTimeout(()=>{try{document.body.classList.toggle("pwhomev",typeof view==="undefined"||view!=="editor")}catch{}},0);
/* 7. Accessibility contextual tab with the original's groups (captured live: d-Check_Accessibility_pane.jpg):
      Review | Color & Contrast | Screen Reader | Captions & Subtitles | Resources */
(function(){const g=(en,zh,c)=>({en,zh,c});const B=(a,en,zh,ic,o={})=>({t:"b",a,en,zh,ic,big:1,...o});
  const SP=(a,en,zh,ic,m)=>({t:"sp",a,en,zh,ic,m,big:1,more:en+" Show More Options",zmore:zh+" 显示更多选项"});const DD=(en,zh,ic,m)=>({t:"dd",en,zh,ic,m,big:1});
  const tab=[g("Review","审阅",[B("pane:a11y","Check Accessibility","检查辅助功能","a11y",{tog:1})]),
    g("Color & Contrast","颜色和对比度",[SP("fontColor","Font Color","字体颜色","fcolor","mFontColor"),SP("highlight","Highlight","突出显示","highlight","mHighlight"),SP("shapeFill","Shape Fill","形状填充","fill","mShapeFill"),SP("shapeOutline","Shape Outline","形状轮廓","outline","mShapeOutline"),B("a11yGray","Inspect without Color","不带颜色检查","bg",{tog:1})]),
    g("Screen Reader","屏幕阅读器",[DD("Slide Title","幻灯片标题","textbox","mA11yTitle"),B("pane:layers","Selection Pane","选择窗格","layers",{tog:1}),B("pane:alt","Alt Text","替代文字","alttext",{tog:1}),B("a11yDecor","Mark as Decorative","标记为装饰性","alttext",{tog:1}),DD("Group Objects","组合对象","groupobj","mGroupObj"),B("tblOpt:head","Insert Header Row","插入标题行","table"),B("link","Link Text","链接文本","link")]),
    g("Captions & Subtitles","字幕",[B("a11yCaptions","Edit Captions","编辑字幕","video")]),g("Resources","资源",[B("help","Help","帮助","help")])];
  PWD.rib.classic.accessibility=tab;PWD.rib.single.accessibility=tab;
  PWD.menus.mA11yTitle={items:[{t:"i",en:"Add Slide Title",zh:"添加幻灯片标题",a:"a11yTitle"}]}})();
PWA.a11yGray=()=>{PW.gray=!PW.gray;$("slideBox")?.style.setProperty("filter",PW.gray?"grayscale(1)":"");pwSync()};
PWA.a11yDecor=()=>{const l=pwSelKinds().flat;if(!l.length)return pwNeedObj();const on=!l.every(x=>x.deco);objEdit(()=>l.forEach(x=>{x.deco=on}));pwSync()};
PWA.a11yTitle=()=>{const t=document.querySelector('#slideBox .tx[data-path=\'["title"]\']');if(t){t.focus();const r=document.createRange();r.selectNodeContents(t);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}else toast(pwT("This slide's layout has no title. Choose Home › Slide Layout › Title Only, then type the title.","此幻灯片的版式没有标题。请选择“开始 › 幻灯片版式 › 仅标题”，然后输入标题。"))};
PWA.a11yCaptions=()=>{const v=pwSelKinds().flat.find(o=>o.k==="video"||o.k==="media");if(!v){toast(pwT("Select a video on the slide first.","请先在幻灯片上选择一个视频。"));return}pwAI("Edit Captions","Write captions for the selected video ("+SEL.join(", ")+") as WebVTT and store them as the video's caption text.",{zh:"编辑字幕"})};
{const c3=pwChk;pwChk=function(k){if(k==="a11yGray")return !!PW.gray;if(k==="a11yDecor"){const l=pwSelKinds().flat;return !!l.length&&l.every(x=>x.deco)}return c3(k)}}
/* 8. Check Accessibility / Alt Text open the Accessibility contextual tab, as in the original */
{const pr0=PWA.pane;PWA.pane=function(arg,...r){const out=pr0.call(this,arg,...r);if((arg==="a11y"||arg==="alt")&&PW.pane===arg)pwSetTabSoon("accessibility");return out}}
/* 4b. Find / Replace panes open with the cursor in "Find what" (⌘F, Ctrl+F, ribbon Find, Replace) */
{const pp0=pwPane;pwPane=function(n,...r){const o=pp0.call(this,n,...r);if(n==="find"||n==="replace")setTimeout(()=>{const i=$("pwFindIn")||document.querySelector("#pwPane input[type=search],#pwPane input");if(i&&document.activeElement!==i){i.focus();i.select?.()}},30);return o}}
/* 2b. after Enter in Font / Font Size the text keeps focus and its selection, so the next command applies to it (as in PowerPoint) */
{const cs0=pwComboSet;pwComboSet=function(id,v){const k=pwKeptRange;cs0(id,v);let ed=editingEl(),r=null;const sl=getSelection();if(ed&&sl.rangeCount&&ed.contains(sl.anchorNode))r=sl.getRangeAt(0).cloneRange();else if(k&&k.ed.isConnected){ed=k.ed;r=k.r}if(!ed||!r)return;setTimeout(()=>{if(!ed.isConnected)return;ed.focus();const s=getSelection();s.removeAllRanges();s.addRange(r);try{pwSync()}catch{}},0)}}
/* 2c. a size change keeps the text selected (the engine's font→span rewrite used to collapse it) */
{const fa0=fmtAfter;fmtAfter=function(ed){const fonts=[...ed.querySelectorAll("font[size='7']")];const sl=getSelection();const had=fonts.length&&sl.rangeCount&&ed.contains(sl.anchorNode);
  const tw=f=>{const w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT);const a=[];let n;while(n=w.nextNode())a.push(n);return a};const t=had?fonts.flatMap(tw):[];
  fa0(ed);if(t.length&&t[0].isConnected){const r=document.createRange();r.setStart(t[0],0);const z=t[t.length-1];r.setEnd(z,z.length);sl.removeAllRanges();sl.addRange(r)}}}
/* 9. tab row never scrolls or wraps: tabs that do not fit go into a "More tabs" ⋯ menu (the active tab always stays visible) */
function pwTabFit(){const rt=$("rtabs");if(!rt)return;rt.querySelectorAll(".rt.pwtovf").forEach(t=>t.classList.remove("pwtovf"));$("pwTabMore")?.remove();
  const first=rt.querySelector(".rt[data-tab]");const over=()=>{if(rt.scrollWidth>rt.clientWidth+1)return true;const v=[...rt.querySelectorAll(".rt[data-tab]:not(.pwtovf),#pwTabMore")].pop();return !!(v&&first&&v.offsetTop>first.offsetTop+4)};if(!over())return;
  const b=document.createElement("button");b.id="pwTabMore";b.className="rt mini";b.setAttribute("aria-haspopup","menu");b.setAttribute("aria-label",pwT("More tabs","更多选项卡"));b.title=b.getAttribute("aria-label");b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const tabs=[...rt.querySelectorAll(".rt[data-tab]")];tabs[tabs.length-1].after(b);
  for(let i=tabs.length-1;i>0&&over();i--){if(tabs[i].classList.contains("on"))continue;tabs[i].classList.add("pwtovf")}
  b.onclick=()=>{PWD.menus.mTabMore={items:[...rt.querySelectorAll(".rt.pwtovf")].map(t=>({t:"i",en:t.textContent,zh:t.textContent,a:"pwTabGo:"+t.dataset.tab}))};pwOpenMenu("mTabMore",b)}}
PWA.pwTabGo=id=>{pwSetTab(id);pwTabFit()};
{const pt0=pwTight;pwTight=function(){const rt=$("rtabs");rt?.querySelectorAll(".rt.pwtovf").forEach(t=>t.classList.remove("pwtovf"));$("pwTabMore")?.remove();pt0();try{pwTabFit()}catch{}}}
{const st1=pwSetTab;pwSetTab=function(...a){const r=st1.apply(this,a);try{pwTabFit()}catch{}return r}}
/* 10. clicking the slide area takes focus out of side inputs (Ask Claude box, pane fields), so ⌘Z / Ctrl+Z then undoes in the deck */
document.addEventListener("pointerdown",e=>{if(!e.target.closest?.("#slideWrap,#stage,#thumbs"))return;const a=document.activeElement;if(a&&a!==document.body&&a.matches?.("input,textarea,select")&&!a.closest("#slideWrap"))a.blur()},true);
/* 11. New Comment always leaves the cursor in the new comment box, also when the side panel was showing another tab */
{const nc0=PWA.newComment;PWA.newComment=function(...a){const r=nc0.apply(this,a);const t0=Date.now();const f=()=>{const t=$("cmNew");const ae=document.activeElement;if(t&&ae!==t&&(!ae||ae===document.body))t.focus();if(Date.now()-t0<1500)setTimeout(f,60)};setTimeout(f,60);return r}}
/* 12. with nothing selected, text and shape formatting controls are disabled, as in PowerPoint (they used to do nothing silently) */
const PW_NEEDTXT=/^(bold|italic|underline|strike|sub|sup|grow|shrink|clearFmt|highlight|fontColor|bullet|number|outdent|indent|align|dir|paraDialog)(:|$)/;
const PW_NEEDOBJ=/^(shapeFill|shapeOutline|painter|anim|animNone|previewAnim)(:|$)/;
function pwDisSync(){if(typeof view==="undefined"||view!=="editor"||!deck)return;const ed=editingEl();const k=pwSelKinds();const any=!!ed||k.items.length>0;
  for(const b of document.querySelectorAll('#rpanes .rp.pwrp [data-pw],#rpanes .rp.pwrp [data-pwm],#rpanes .rp.pwrp [data-pwcb]')){
    const a=b.dataset.pw||b.closest('.pwsplit')?.querySelector('.spm')?.dataset.pw||'';const cb=b.dataset.pwcb||b.closest('.pwcb')?.querySelector('[data-pwcb]')?.dataset.pwcb;
    if(!(cb==='fontName'||cb==='fontSize'||PW_NEEDTXT.test(a)||PW_NEEDOBJ.test(a)))continue;
    const off=!any;if(b.disabled!==off){b.disabled=off;if(off)b.setAttribute('aria-disabled','true');else b.removeAttribute('aria-disabled')}}}
{const sy0=pwSync;pwSync=function(...a){const r=sy0.apply(this,a);try{pwDisSync()}catch{}return r}}
/* 12b. Move Earlier / Move Later are disabled when the selected animation cannot move (first / last / only one), as in PowerPoint */
{const ds0=pwDisSync;pwDisSync=function(){ds0();if(typeof deck==="undefined"||!deck)return;const s=deck.slides[cur];const an=s?.anims||[];let i=-1;try{const a=pwAnimSel()[0];i=an.indexOf(a)}catch{}
  for(const [act,off] of [["animEarlier",i<=0],["animLater",i<0||i>=an.length-1]])for(const b of document.querySelectorAll(`#rpanes .rp.pwrp [data-pw="${act}"]`)){if(b.disabled!==off){b.disabled=off;if(off)b.setAttribute("aria-disabled","true");else b.removeAttribute("aria-disabled")}}}}
/* ===== QA r1 fixer: placeholders of app-made slides become real objects on first object-level use =====
   (border click / drag, Esc from typing): selectable, movable, resizable, rotatable, Shape Fill / Outline, Delete.
   The slide keeps its layout; s.phConv lists the converted placeholder paths (build0 skips them) and each object
   carries phPath, so the .pptx still writes real placeholders and the slide's fields (title, bullets…) stay in sync. */
function pwPhRole(p){return p}
/* QA r2: the object must look exactly like the placeholder it replaces: use the drawn elements (build = slide-size scaling +
   the slide's paragraph formats), no text insets (placeholders are drawn without), the layout's line height, the font size
   the placeholder was shrunk to, and theme colour / font tokens so a later theme change still recolours the text. */
function pwPhTok(t){return {fg:t.fg,bg:t.bg,muted:t.muted,accent:t.accent,accent2:t.accent2,card:t.card,on:(()=>{try{return onColor(t.accent)}catch{return null}})()}}
function pwPhConvert(s){if(!s||s.layout==="free")return null;const t=th();let E;try{E=build(s,t)}catch{try{E=build0(s,t)}catch{return null}}
  const ph=E.filter(e=>e.path&&(e.k==="text"||e.k==="list")&&!(s.phConv||[]).includes(e.path.join(".")));if(!ph.length)return null;
  s.phConv=[...(s.phConv||[])];s.objs=s.objs||[];const made=[];const tok=pwPhTok(t);const onStage=s===curS();
  ph.forEach((e,i)=>{const v=getPath(s,e.path);let size=e.size;
    if(onStage){const n=$("slideBox")?.querySelector(`.sl > .el [contenteditable][data-path='${JSON.stringify(e.path)}']`);const c=+n?.dataset.cur;if(c>0&&c<size)size=+c.toFixed(1)}
    const phc=Object.keys(tok).find(k=>tok[k]&&String(tok[k]).toUpperCase()===String(e.color||"").toUpperCase());const phf=e.font===t.hf?"hf":e.font===t.bf?"bf":null;
    const base={size,color:e.color,align:e.align||"left",b:!!e.bold,i:!!e.italic,bullet:false,lvl:0,font:e.font,ls:+((e.lh||1.18)/1.18).toFixed(4)};
    if(phc){base.phc=phc;base.phcv=e.color}if(phf){base.phf=phf;base.phfv=e.font}
    let paras;if(e.k==="list"){const arr=(Array.isArray(v)?v:[]);paras=(arr.length?arr:[""]).map(h=>({...base,html:h||"",bullet:e.lst!=="none",num:e.lst==="num"}))}
    else paras=[{...base,html:(v&&e.prefix?esc(e.prefix):"")+(v||"")}];
    const o={id:uid(),k:"text",x:e.x,y:e.y,w:e.w,h:e.h,rot:0,fill:null,line:null,lw:2,paras,valign:e.valign||"top",ins:[0,0,0,0],hint:__tr(e.ph||"Click to add text"),fixH:true,phPath:e.path.join(".")};if(e.prefix)o.phPre=e.prefix;
    s.objs.splice(made.length,0,o);made.push(o);s.phConv.push(o.phPath)});
  return made}
/* theme / variant / brand change: converted placeholder text whose colour or font the person did not change follows the theme */
function pwPhTheme(){if(typeof deck==="undefined"||!deck)return;let t;try{t=th()}catch{return}const tok=pwPhTok(t);
  for(const s of deck.slides||[]){if(!s?.phConv?.length)continue;for(const o of s.objs||[]){if(!o.phPath)continue;for(const p of o.paras||[]){
    if(p.phc&&tok[p.phc]){if(p.color===p.phcv&&p.color!==tok[p.phc])p.color=tok[p.phc];if(p.color===tok[p.phc])p.phcv=p.color}
    if(p.phf&&t[p.phf]){if(p.font===p.phfv&&p.font!==t[p.phf])p.font=t[p.phf];if(p.font===t[p.phf])p.phfv=p.font}}}}}
/* a copied / duplicated placeholder object is an ordinary text box (only the slide's own one is its placeholder) */
{const co0=cloneObj;cloneObj=function(...a){const c=co0.apply(this,a);const st=x=>{if(!x)return;delete x.phPath;(x.kids||[]).forEach(st)};st(c);return c}}
/* empty converted placeholders keep PowerPoint's dashed outline while editing */
{const rs0=renderSlide;renderSlide=function(s,t,mode,...a){const n=rs0.call(this,s,t,mode,...a);try{if(s?.phConv?.length)for(const o of s.objs||[])if(o.phPath)n.querySelector?.(`:scope > [data-sel="obj:${o.id}"]`)?.classList.add("pwph")}catch{}return n}}
function pwPhObj(s,path){return (s.objs||[]).find(o=>o.phPath===path)}
/* object text → slide fields (thumbnail names, outline, Claude's view of the slide, layout changes) */
function pwPhSync(s){if(!s?.phConv?.length)return;for(const p of s.phConv){const o=pwPhObj(s,p);const parts=p.split(".").map(x=>/^\d+$/.test(x)?+x:x);const isList=Array.isArray(getPath(s,parts))||/bullets$/.test(p);
  let val=o?(isList?o.paras.map(q=>q.html).filter(h=>stripTags(h).trim()):o.paras.map(q=>q.html).join("<br>")):(isList?[]:"");
  if(o?.phPre&&typeof val==="string"){const pe=esc(o.phPre);if(val.startsWith(pe))val=val.slice(pe.length);else if(val.startsWith(o.phPre))val=val.slice(o.phPre.length)}try{setPath(s,parts,val)}catch{}}}
/* slide fields → objects (Claude's set_slide, Replace All on fields) */
function pwPhPush(s){if(!s?.phConv?.length)return;for(const p of s.phConv){const o=pwPhObj(s,p);if(!o)continue;const parts=p.split(".").map(x=>/^\d+$/.test(x)?+x:x);const v=getPath(s,parts);const b=o.paras[0]||{};
  const want=Array.isArray(v)?v:(v?[(o.phPre?esc(o.phPre):"")+String(v)]:[""]);const have=o.paras.map(q=>q.html);if(Array.isArray(v)?JSON.stringify(want)===JSON.stringify(have.filter(h=>stripTags(h).trim())):have.join("<br>")===(v||""))continue;
  o.paras=(want.length?want:[""]).map(h=>({...b,html:h}))}}
function pwPhUnconvert(s){if(!s?.phConv?.length)return;pwPhSync(s);s.objs=(s.objs||[]).filter(o=>!o.phPath);delete s.phConv}
{const ch0=changed;changed=function(...a){try{if(deck&&!masterMode)pwPhSync(curS())}catch{}try{pwPhTheme()}catch{}return ch0.apply(this,a)}}
if(typeof OPS!=="undefined"&&OPS.set_slide){const ss0=OPS.set_slide;OPS.set_slide=function(a){const r=ss0.call(this,a);try{pwPhPush(deck.slides[askSlideRef(a.slide)])}catch{}return r}}
{const sl0=pwSetLayout;pwSetLayout=function(id){try{for(const i of pwSelSlides())pwPhUnconvert(deck.slides[i])}catch{}return sl0(id)}}
function pwPhSelect(path,ev){const s=curS();const made=pwPhConvert(s);if(!made)return null;changed(true);const o=pwPhObj(s,path);if(o){setSel(["obj:"+o.id]);pwUpdateCtx();pwSync()}return o}
/* border of a layout placeholder: select it as an object and start moving */
document.addEventListener("pointerdown",e=>{if(e.button!==0||typeof view==="undefined"||view!=="editor"||masterMode)return;if(typeof drawMode!=="undefined"&&drawMode)return;
  const el=e.target.closest?.("#slideBox .sl > .el.tb");if(!el)return;const tx=el.querySelector('[contenteditable="true"][data-path]');if(!tx)return;
  const r=el.getBoundingClientRect(),m=7;const onEdge=e.clientX-r.left<m||r.right-e.clientX<m||e.clientY-r.top<m||r.bottom-e.clientY<m;if(!onEdge)return;
  e.preventDefault();e.stopImmediatePropagation();if(document.activeElement?.isContentEditable)document.activeElement.blur();
  const o=pwPhSelect(JSON.parse(tx.dataset.path).join("."));if(o)startMove(e,slidePt(e))},true);
/* Esc while typing in a placeholder selects the placeholder (PowerPoint), Esc again clears the selection */
document.addEventListener("keydown",e=>{if(e.key!=="Escape"||e.isComposing||e.keyCode===229)return;const a=document.activeElement;if(!a?.isContentEditable)return;
  const lay=a.closest?.("#slideBox .sl > .el")&&a.dataset.path;const hit=a.closest?.("#slideBox .sl > [data-sel]");if(!lay&&!hit)return;
  e.preventDefault();e.stopImmediatePropagation();a.blur();armType();
  if(lay){pwPhSelect(JSON.parse(a.dataset.path).join("."))}else{setSel([hit.dataset.sel]);pwUpdateCtx();pwSync()}},true);
/* 13. Start page with the original's structure (captured: bench/ppt/01-start.jpg): welcome band + Create blank / Upload file,
   "Pick up where you left off" (the last presentation saved on this computer), "Create with a template" (category chips, Search
   templates, a row of built-in templates drawn by this app; the first card opens Create with Claude), "My presentations". */
const PW_TPL_CATS=[["Suggested","建议"],["Celebrations","庆祝"],["Creative design","创意设计"],["Photo albums","相册"],["Trip planning","旅程规划"],["Business","商务"]];
const PW_TPL=[["Office Theme",5],["Celestial",1],["Gradient Rise",1],["Dark Gradient",2],["Film Burn",3],["Bohemian",2],["Venice Beach",4],["Wood Type",3],["Organic",4],["Savon",1],["Ion Boardroom",5],["Integral",5],["Metropolitan",5],["Parallax",2],["Facet",5],["Dividend",5],["Madison",2],["Shoji",3],["Atlas",4],["Retrospect",3]];
function pwStart2(){const w=$("pwStart");if(!w||w.querySelector(".pwpick"))return;const h2=w.querySelector("h2");
  const pick=document.createElement("div");pick.className="pwpick";pick.innerHTML=`<h2>${pwT("Pick up where you left off","跳转回")}</h2><div class="pwpickc" id="pwPick"></div>`;
  const tp=document.createElement("div");tp.className="pwtpl";tp.innerHTML=`<h2>${pwT("Create with a template","使用模板创建")}</h2><div class="pwtplbar"><span class="pwchips" role="tablist">${PW_TPL_CATS.map((c,i)=>`<button role="tab" data-c="${i}" aria-selected="${i===0}">${pwEsc(pwT(c[0],c[1]))}</button>`).join("")}</span><span style="flex:1"></span><input id="pwTplQ" type="search" aria-label="${pwT("Search templates","搜索模板")}" placeholder="${pwT("Search templates","搜索模板")}"></div><div class="pwtplrow" id="pwTplRow"></div>`;
  w.insertBefore(pick,h2);w.insertBefore(tp,h2);
  let cat=0;const draw=()=>{const q=$("pwTplQ").value.trim().toLowerCase();const row=$("pwTplRow");row.replaceChildren();
    const ai=document.createElement("button");ai.className="pwtplc pwtplai";ai.innerHTML=`<span class="pwtplt">${pwIc("spark")}<b>${pwT("Create with Claude","让 Claude 创建")}</b><small>${pwT("Describe it, review the outline, get the slides","描述主题，先看大纲，再生成幻灯片")}</small></span><span class="pwtpln">${pwT("Create with Claude","让 Claude 创建")}</span>`;ai.onclick=()=>pwStartClaude(true);if(!q||/claude|ai/.test(q))row.append(ai);
    for(const [n,c] of PW_TPL){if(cat&&c!==cat)continue;if(q&&!n.toLowerCase().includes(q))continue;const b=document.createElement("button");b.className="pwtplc";b.setAttribute("aria-label",n);
      const tw=document.createElement("span");tw.className="pwtplt";try{const s=blankSlide("title");s.title=n==="Office Theme"?pwT("Presentation title","演示文稿标题"):n;s.subtitle=pwT("Subtitle","副标题");tw.append(thumb(s,n==="Office Theme"?themeOf("office"):pwThemeDef(n,1),232))}catch{}
      b.append(tw);b.insertAdjacentHTML("beforeend",`<span class="pwtpln">${pwEsc(n==="Office Theme"?pwT("Blank presentation","空白演示文稿"):n)}</span>`);
      b.onclick=()=>{$("blankBtn").click();if(n!=="Office Theme")setTimeout(()=>{try{PWA.theme(n);hist.u=[];updUndo()}catch{}},50)};row.append(b)}
    if(!row.children.length)row.insertAdjacentHTML("beforeend",`<p class="pwpicke">${pwT("No templates match your search.","没有与搜索匹配的模板。")}</p>`)};
  tp.querySelectorAll(".pwchips button").forEach(b=>b.onclick=()=>{cat=+b.dataset.c;tp.querySelectorAll(".pwchips button").forEach(x=>x.setAttribute("aria-selected",String(x===b)));draw()});$("pwTplQ").oninput=draw;draw();
  /* Create with Claude: the builder's generator lives on in a panel opened from the first template card; the separate "Bring your files" card is gone (Upload file does it) */
  const home=$("home");const gen=document.createElement("div");gen.id="pwClaudeGen";gen.hidden=true;gen.className="pwclaude";
  const hero=home.querySelector(".hero");const parts=[hero?.querySelector(".h2c"),hero?.querySelector(".h2c+p"),$("ctabs"),home.querySelector(".card.create"),$("examples")].filter(Boolean);parts.forEach(x=>gen.append(x));
  tp.append(gen);if(hero)hero.hidden=true;$("bring")?.setAttribute("hidden","");const bs=$("bring");if(bs)bs.style.display="none";
  const body=document.createElement("div");body.className="pwsbody";[...w.children].filter(x=>!x.classList.contains("pwhero")).forEach(x=>body.append(x));w.append(body);
  const nx=document.createElement("button");nx.className="pwtplnext";nx.setAttribute("aria-label",pwT("Next","下一个"));nx.textContent="›";nx.onclick=()=>$("pwTplRow").scrollBy({left:740,behavior:"smooth"});tp.querySelector(".pwtplrow").before(nx);
  pwPickDraw()}
function pwStartClaude(open){const g=$("pwClaudeGen");if(!g)return;g.hidden=!open;if(open){g.scrollIntoView({block:"nearest",behavior:"smooth"});setTimeout(()=>$("topicIn")?.focus(),60)}}
async function pwPickDraw(){const box=$("pwPick");if(!box)return;let l=[];try{l=(await DB.all()).sort((a,b)=>b.updated-a.updated)}catch{}const d=l[0];
  if(!d){box.innerHTML=`<p class="pwpicke">${pwT("Presentations you open or create appear here. They are saved on this computer.","你打开或创建的演示文稿会显示在这里，它们保存在此计算机上。")}</p>`;return}
  const when=new Date(d.updated);box.innerHTML=`<div class="pwpickt"><small>${pwEsc(pwT("You opened this ","你于 ")+when.toLocaleString(undefined,{weekday:"short",hour:"2-digit",minute:"2-digit"})+pwT(""," 上次打开此"))}</small><b>${pwEsc(d.title||pwT("Untitled","未命名"))}</b><button class="pwsnew" id="pwPickOpen">${pwIc("present")||""}<span>${pwT("Open","打开")}</span></button></div><span class="pwpickth"></span>`;
  try{box.querySelector(".pwpickth").append(thumb(d.slides[0],deckTheme(d),260))}catch{}
  $("pwPickOpen").onclick=()=>openDeck(d.id)}
{const st2=pwStart;pwStart=function(){st2();try{pwStart2()}catch(e){console.error(e)}}}
{const sv2=setView;setView=function(v){sv2(v);if(v!=="editor")try{pwPickDraw();pwStartClaude(false)}catch{}}}
/* 14. Classic ribbon shrinks the way PowerPoint for the web does (bench/office-narrow/ppt): first small buttons lose their labels
   and Font / Paragraph re-flow to three rows, then groups collapse into group buttons in PowerPoint's order (Home: Drawing,
   Slides, Font + Paragraph), Undo and Clipboard never collapse; tabs that do not fit go into the "More tabs" chevron. */
const PW_COLLAPSE={home:["Drawing","Slides","Font","Paragraph","Editing","Claude","Delete"],insert:["Illustration","Media","Text","Footer","Symbols","Comments","Links","Slides"]};
const PW_REFLOW={home:["Font","Paragraph"]};
const PW_STEPS={home:[[1400,"compact"],[1300,"Drawing"],[1150,"Slides"],[960,"Font","Paragraph"]],insert:[[800,"Illustration"]]};
{const fit0=pwFit;pwFit=function(){if(PW.mode!=="classic")return fit0();pwTight();const p=document.querySelector("#rpanes > .rp.pwrp:not([hidden])");if(!p||!p.clientWidth)return;
  const gs=[...p.querySelectorAll(":scope > .pwg:not(.pwmoreg)")];const mg=p.querySelector(".pwmoreg");gs.forEach(g=>{g.hidden=false;g.classList.remove("pwcol","pw3")});p.classList.remove("pwcompact");if(mg)mg.hidden=true;
  const over=()=>p.scrollWidth>p.clientWidth+1;const tab=p.dataset.tab;const byId=id=>gs.find(g=>g.dataset.gid===id);const iw=innerWidth;
  /* PowerPoint's own steps by window width (Home): ≤1400 labels drop + 3-row Font/Paragraph, ≤1300 Drawing, ≤1150 Slides, ≤960 Font + Paragraph */
  const steps=PW_STEPS[tab]||[];let forced=false;
  for(const [wmax,...ids] of steps){if(iw>wmax)continue;forced=true;if(ids[0]==="compact"){p.classList.add("pwcompact");for(const id of PW_REFLOW[tab]||[])byId(id)?.classList.add("pw3")}else ids.forEach(id=>byId(id)?.classList.add("pwcol"))}
  if(!over())return;
  p.classList.add("pwcompact");for(const id of PW_REFLOW[tab]||[])byId(id)?.classList.add("pw3");if(!over())return;
  const keep=new Set(["Undo","Clipboard"]);const order=[...(PW_COLLAPSE[tab]||[]).map(byId).filter(Boolean),...gs.slice().reverse()];
  for(const g of order){if(keep.has(g.dataset.gid)||g.classList.contains("pwcol"))continue;g.classList.add("pwcol");if(!over())return}
  if(mg){mg.hidden=false;for(let i=gs.length-1;i>=0&&over();i--)gs[i].hidden=true}}}
/* 15. narrow windows: Present goes into a "…" button at the right of the tab row, as in PowerPoint for the web (≤ 940 px) */
function pwTopMoreInit(){const r=$("pwRight");if(!r||$("pwTopMore"))return;const b=document.createElement("button");b.id="pwTopMore";b.className="tbtn pwtopmore";b.setAttribute("aria-haspopup","menu");b.setAttribute("aria-label",pwT("More options","更多选项"));b.title=b.getAttribute("aria-label");b.innerHTML=pwIc("more")||"…";
  PWD.menus.mTopMore={items:[{t:"i",en:"Present",zh:"演示",a:"showCurrent"},{t:"i",en:"Start from Beginning",zh:"从头开始",a:"showBegin"},{t:"i",en:"Presenter View",zh:"演示者视图",a:"presenterView"}]};
  b.onclick=()=>pwOpenMenu("mTopMore",b,{alignRight:true});const ask=$("askBtn");if(ask&&ask.parentElement===r)ask.before(b);else r.append(b)}
setTimeout(pwTopMoreInit,0);{const sv3=setView;setView=function(v){sv3(v);try{pwTopMoreInit()}catch{}}}
/* 16. SmartArt gallery previews drawn per layout family and per style (they were one repeated icon / blank) */
function pwSaPreviewSvg(n){const c="var(--pwa-blue)";let cat="List";try{cat=pwSaCat(n)}catch{}const B=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${c}" opacity=".85"/>`;
  if(/Pyramid/.test(n))return `<path d="M24 4L40 32H8z" fill="${c}" opacity=".85"/><path d="M14 22h20" stroke="#fff"/>`;
  if(/Chevron/.test(n))return [4,17,30].map(x=>`<path d="M${x} 12h10l4 6-4 6H${x}l4-6z" fill="${c}" opacity=".85"/>`).join("");
  switch(cat){case "Cycle":return [0,1,2,3,4].map(i=>{const a=i/5*Math.PI*2-Math.PI/2;return `<circle cx="${24+11*Math.cos(a)}" cy="${18+11*Math.sin(a)}" r="4.5" fill="${c}" opacity=".85"/>`}).join("");
  case "Process":return [3,18,33].map(x=>B(x,12,11,12)).join("")+`<path d="M15 18h2.5M30 18h2.5" stroke="${c}" stroke-width="1.6"/>`;
  case "Hierarchy":return B(18,4,12,8)+B(4,24,12,8)+B(18,24,12,8)+B(32,24,12,8)+`<path d="M24 12v6M10 18h28M10 18v6M38 18v6M24 18v6" stroke="${c}" fill="none"/>`;
  case "Timeline":return `<path d="M4 18h40" stroke="${c}" stroke-width="2"/>`+[10,24,38].map(x=>`<circle cx="${x}" cy="18" r="3" fill="${c}"/>`).join("");
  default:return B(6,5,36,7)+B(6,15,36,7)+B(6,25,36,7)}}
{const pp0=pwPaintPreviews;pwPaintPreviews=function(root){pp0(root);
  for(const t of root.querySelectorAll(".pwtile.sa")){const sp=t.querySelector(".sap");if(sp&&!sp.dataset.done){sp.dataset.done=1;sp.innerHTML=`<svg viewBox="0 0 48 36" width="44" height="33" aria-hidden="true">${pwSaPreviewSvg((t.dataset.pw||"").replace(/^[A-Za-z]+:/,"")||t.getAttribute("aria-label")||"")}</svg>`}}
  for(const s of root.querySelectorAll(".ssp[data-ss]")){const k=+s.dataset.ss;const st=["background:var(--pwa-blue)","background:var(--pwa-blue);border:2px solid #fff;outline:1px solid var(--pwa-blue)","background:var(--pwa-blue);box-shadow:1px 2px 3px rgba(0,0,0,.45)","background:linear-gradient(#7FB2E5,var(--pwa-blue))","background:var(--pwa-blue);box-shadow:inset 0 -3px 0 rgba(0,0,0,.35)","background:#fff;border:2px solid var(--pwa-blue)"][k%6];
    s.innerHTML=[0,1,2].map(()=>`<i style="display:inline-block;width:10px;height:14px;margin:0 1px;border-radius:2px;${st}"></i>`).join("")}}}
/* QA r2: the engine's "swallow the mousedown of this gesture" flag leaked: Chrome sends no mousedown after a cancelled pointerdown,
   so after dragging a selected object (or a marquee) the NEXT click into a placeholder lost its caret and the typing went nowhere.
   The flag now only lives for one gesture. */
window.addEventListener("pointerdown",()=>{try{suppressMouse=false}catch{}},true);

/* QA r2: list levels in a layout body placeholder (Tab / Shift+Tab, Increase / Decrease List Level). The layout list has no levels,
   so the placeholder becomes a real object first (same as a border click) and the level goes on its paragraphs; one undo step. */
function pwLvlInField(t,d){if(!t?.dataset?.path||masterMode)return false;const path=JSON.parse(t.dataset.path);const s=curS();if(!s||s.layout==="free")return false;
  const sl=getSelection();const firstDiv=t.firstChild?.nodeType===1&&/^(DIV|P)$/.test(t.firstChild.tagName);
  const lineAt=(node,offset)=>{const pre=document.createRange();pre.selectNodeContents(t);try{pre.setEnd(node,offset)}catch{return{i:0,off:0}}const d=document.createElement("div");d.append(pre.cloneContents());
    const tops=[...d.childNodes];const divs=tops.filter(n=>n.nodeType===1&&/^(DIV|P)$/.test(n.tagName));const i=Math.max(0,divs.length-(firstDiv?1:0));
    const lastDiv=divs[divs.length-1];let off=0;if(lastDiv){const k=tops.indexOf(lastDiv);off=(firstDiv||k>0)&&lastDiv===tops[tops.length-1]?lastDiv.textContent.length:tops.slice(k+1).map(n=>n.textContent).join("").length}else off=d.textContent.length;return{i,off}};
  const idx=new Set();let off=0;if(sl.rangeCount){const r=sl.getRangeAt(0);const A=lineAt(r.startContainer,r.startOffset),B=lineAt(r.endContainer,r.endOffset);off=A.off;for(let i=A.i;i<=B.i;i++)idx.add(i)}if(!idx.size)idx.add(0);
  t.blur();checkpoint();pwPhConvert(s);const o=pwPhObj(s,path.join("."));if(!o){hist.u.pop();updUndo();return false}
  for(const i of idx){const q=o.paras[i];if(q)q.lvl=clamp((q.lvl||0)+d,0,8)}changed(true);
  setTimeout(()=>{const fx=$("slideBox").querySelector(`[data-sel="obj:${o.id}"] .fx`);if(!fx)return;try{setSel(["obj:"+o.id])}catch{}fx.focus();const k=fx.children[[...idx][0]]||fx.firstElementChild;if(!k)return;
    const w=document.createTreeWalker(k,NodeFilter.SHOW_TEXT);let n,left=off,r=document.createRange();r.setStart(k,0);while((n=w.nextNode())){if(left<=n.length){r.setStart(n,left);break}left-=n.length}r.collapse(true);const g=getSelection();g.removeAllRanges();g.addRange(r);try{drawSel();pwSync()}catch{}},60);return true}
document.addEventListener("keydown",e=>{if(e.key!=="Tab"||e.isComposing||e.keyCode===229||e.metaKey||e.ctrlKey||e.altKey)return;const a=document.activeElement;
  if(!a?.isContentEditable||!a.classList.contains("ls")||!a.closest?.("#slideBox .sl > .el"))return;e.preventDefault();e.stopImmediatePropagation();pwLvlInField(a,e.shiftKey?-1:1)},true);
{const lc0=lvlCmd;lvlCmd=function(d){const a=editingEl?.();if(a&&a.classList?.contains("ls")&&a.closest?.("#slideBox .sl > .el")){pwLvlInField(a,d);return}return lc0(d)}}
/* QA r2: a click anywhere inside a text box or a placeholder (not only on its letters) puts the caret in it, as in PowerPoint;
   the frame (outer 6 px) still selects it. Converted placeholders used to need a double-click after their first selection. */
{const ce0=clickEdits;clickEdits=function(e,hit){if(ce0(e,hit))return true;if(painter||eraseMode||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return false;const o=hit?._o;if(o?.k!=="text")return false;
  const r=hit.getBoundingClientRect(),m=6;return e.clientX-r.left>m&&r.right-e.clientX>m&&e.clientY-r.top>m&&r.bottom-e.clientY>m}}
/* QA r2: Claude's operations on slides whose placeholders became objects. format_text / replace_text / set_slide etc. wrote the
   slide fields, which a converted slide no longer draws (format_text "title" did nothing visible but reported success). Now:
   the converted title object counts as title text; after every operation the side that changed (object or field) wins. */
{const tt0=askTextTargets;askTextTargets=function(s,target){if(!s?.phConv?.length)return tt0(s,target);const all=tt0(s,"all");
  const tp=new Set();for(const o of s.objs||[])if(o.phPath==="title")(o.paras||[]).forEach(p=>tp.add(p));for(const f of all)if(f.para&&tp.has(f.para))f.title=true;
  return all.filter(f=>target==="all"||!target||(target==="title"?f.title:!f.title))}}
{const pf0=askParaFmt;askParaFmt=function(s,target,pf){let n=pf0(s,target,pf);if(target==="title"&&s?.phConv?.length)for(const o of s.objs||[])if(o.phPath==="title")for(const p of o.paras||[]){if(!stripTags(p.html||"").trim())continue;if(pf.align)p.align=pf.align;if(pf.ls)p.ls=pf.ls;if(pf.list){p.bullet=pf.list!=="none";p.num=pf.list==="num"}n++}return n}}
function pwPhOne(s,path,fn){const keep=s.phConv;s.phConv=[path];try{fn(s)}finally{s.phConv=keep}}
if(typeof OPS!=="undefined")for(const k of Object.keys(OPS)){if(typeof OPS[k]!=="function"||/^(get_|find)/.test(k))continue;const f0=OPS[k];
  OPS[k]=function(...a){const snap=new Map();for(const s of deck.slides||[]){if(!s?.phConv?.length)continue;pwPhSync(s);for(const p of s.phConv){const o=pwPhObj(s,p);const parts=p.split(".").map(x=>/^\d+$/.test(x)?+x:x);let fv;try{fv=JSON.stringify(getPath(s,parts))}catch{}snap.set(s.id+"|"+p,{f:fv,o:JSON.stringify(o?.paras||null)})}}
    const r=f0.apply(this,a);
    for(const s of deck.slides||[]){if(!s?.phConv?.length)continue;for(const p of s.phConv){const b=snap.get(s.id+"|"+p);if(!b)continue;const o=pwPhObj(s,p);const parts=p.split(".").map(x=>/^\d+$/.test(x)?+x:x);let fv;try{fv=JSON.stringify(getPath(s,parts))}catch{}
      const oCh=JSON.stringify(o?.paras||null)!==b.o,fCh=fv!==b.f;if(oCh)pwPhOne(s,p,pwPhSync);else if(fCh)pwPhOne(s,p,pwPhPush)}}
    return r}}
/* QA r2: a double-click on Send no longer cancels the request it just sent (the button turns into Stop under the second click) */
{const sb=$("askSend");if(sb){const on0=sb.onclick;let t0=0;sb.onclick=e=>{if(typeof ASK!=="undefined"&&ASK.busy&&Date.now()-t0<350)return;if(!(typeof ASK!=="undefined"&&ASK.busy))t0=Date.now();return on0?.call(sb,e)}}}
/* QA r2: with sections the slide list also holds section headers, so the quick thumbnail refresh picked the wrong child
   (a page error, and the edited slide's thumbnail stayed stale until the next full redraw) */
refreshThumb=function(i){const t=[...$("thumbs").querySelectorAll(".th")].filter(x=>!x.classList.contains("mth0"))[i];if(!t||!deck.slides[i])return;const w=t.querySelector(".tw");if(!w)return;const nt=thumb(deck.slides[i],th(),w.clientWidth||160);w.replaceChildren(nt);requestAnimationFrame(()=>fitAll(nt))};
/* QA r2: New Slide (button, Ctrl+M) on a slide opened from a .pptx added an empty slide with no placeholders. PowerPoint adds a
   slide with the current slide's layout (after a Title Slide: Title and Content) from the file's own layouts. */
{const ns0=PWA.newSlide;PWA.newSlide=function(...a){const s=deck?.slides?.[cur];if(!s||pwLayoutOf(s)!=="free")return ns0.apply(this,a);
  const Ls=deck.src?.layouts||[];const tc=Ls.find(l=>/^(Title and Content|标题和内容)$/i.test(l.name||""))||Ls.find(l=>/content|内容/i.test(l.name||""));let L=Ls.find(l=>l.path&&l.path===s.orig?.layoutPath);
  if(L&&/^(Title Slide|标题幻灯片)$/i.test(L.name||""))L=tc||L;if(!L)L=tc;if(L&&L.name!=="DEFAULT"&&deck.src?.fileId)return newFromLayout(L);/* a file written by this app has one empty "DEFAULT" layout */return pwNewSlide("bullets")}}
document.addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229||typeof view==="undefined"||view!=="editor"||!deck||(typeof P!=="undefined"&&P.on))return;if(!(e.ctrlKey||e.metaKey)||e.shiftKey||e.altKey||(e.key||"").toLowerCase()!=="m")return;
  if(e.target.closest?.("#askIn,#tellMe,#modal,input,textarea"))return;e.preventDefault();e.stopImmediatePropagation();try{editingEl()?.blur()}catch{}PWA.newSlide()},true);
/* QA r2: a click on the grey area around the slide clears the selection (and ends text editing), as in PowerPoint */
document.getElementById("stage")?.addEventListener("pointerdown",e=>{if(e.button!==0||e.target!==e.currentTarget||typeof view==="undefined"||view!=="editor")return;try{const a=editingEl();if(a)a.blur();if(SEL.length){setSel([]);pwUpdateCtx();pwSync()}}catch{}});
