/* ======================= Ask Claude: plain words in, real changes to the deck out =======================
   Claude gets a small tool set (read the deck, find text, apply a batch of typed operations). Every request is one
   undo step. Each operation is checked in code after it runs; the summary card lists only what really changed. */
const ASK={turns:[],busy:false,ctl:null,last:""};
const R1=n=>Math.round(n*10)/10;
function askSlimStr(k,v){return typeof v==="string"&&v.length>400?v.length+":"+v.slice(0,60):v}
function askSig(x){return JSON.stringify(x,askSlimStr)}
function askObjView(o){const v={id:o.id,kind:o.k,x:R1(o.x),y:R1(o.y),w:R1(o.w),h:R1(o.h)};if(o.rot)v.rot=o.rot;if(o.shp&&o.k!=="line")v.shape=o.shp;if(o.fill)v.fill=o.fill;if(o.line)v.line=o.line;
  if(o.paras){v.text=o.paras.map(p=>stripTags(p.html)).join("\n");const p0=o.paras[0];if(p0){v.size=Math.round(p0.size*.75);v.color=p0.color;if(p0.align&&p0.align!=="left")v.align=p0.align;if(p0.b)v.bold=true;if(p0.bullet)v.bullets=true}}
  if(o.rows)v.rows=o.rows.map(r=>r.map(c=>stripTags(c)));if(o.chart)v.chart=o.chart;if(o.icon)v.icon=o.icon;if(o.k==="pic")v.alt=o.alt||"";if(o.kids)v.kids=o.kids.map(askObjView);return v}
function askSlideView(s,i,full){const v={slide:i+1,...slideAIView(s)};if(!full){for(const k of Object.keys(v))if(!["slide","layout","title","texts"].includes(k))delete v[k];if(v.texts)v.texts=v.texts.slice(0,2);if(!v.title&&v.texts)v.title=v.texts[0];return v}
  if(s.hidden)v.hidden=true;if(s.transition&&s.transition.type&&s.transition.type!=="none")v.transition=s.transition.type;const bg=s.layout==="free"?s.free?.bg:s.bgo?.color;if(bg)v.background=bg;
  if(s.objs?.length)v.objects=s.objs.map(askObjView);if(s.anims?.length)v.animations=s.anims.map(a=>({target:a.t,effect:a.fx,class:a.cls}));if(s.comments?.length)v.comments=s.comments.map(c=>c.text);const sec=sectionAt(i);if(sec)v.sectionStart=sec.name;return v}
function askState(){const full=deck.slides.map((s,i)=>askSlideView(s,i,true));let slides=full;let brief=false;if(JSON.stringify(full).length>70000){brief=true;slides=deck.slides.map((s,i)=>Math.abs(i-cur)<=1?full[i]:askSlideView(s,i,false))}
  const t=th();return {brief,json:JSON.stringify({title:stripTags(deck.title),slideSize:{w:W,h:H},theme:deck.theme,themeColors:{text:t.fg,background:t.bg,accent:t.accent},headerFooter:deck.hf||null,currentSlide:cur+1,selectedObjects:selObjs().map(o=>o.id),slides})}}
const ASK_RULES=()=>`You are the assistant built into a presentation editor that looks and works like PowerPoint. The person asks in plain words; you change THEIR deck by calling tools, then tell them briefly what you did.

DOCUMENT MODEL
- A deck is an ordered list of slides, numbered from 1. Slide coordinates are pixels on a ${W}×${H} canvas (origin top-left). Colors are 6-digit hex without "#".
- Layout slides have "layout" (${LAYOUT_IDS.join(", ")}) and content fields: title, subtitle, bullets[], cols[2]{heading,bullets[]}, items[]{title,text,icon}, quote, by, stat, statLabel, chart{kind,labels,series[{name,values}]}, table[[...]], notes.
- Slides opened from a .pptx have "layout":"original-design" and "texts":[...] (their text boxes in order). You can replace texts (same count), format text, set notes, background, transition, hide, move, duplicate, delete, add objects. Changing their layout re-flows them into this app's theme.
- Any slide can also carry free "objects" (text boxes, shapes, lines, tables, charts, icons, pictures) with id, kind, x, y, w, h and style.

TOOLS
- get_deck: full JSON of slides (use when the snapshot below is marked brief or you need details).
- find_text: where a phrase occurs.
- apply_ops: run a batch of operations in order. Returns, per operation, ok:true with what changed or ok:false with the reason. Slide numbers are evaluated when each operation runs, so after add/delete/move later numbers shift.

OPERATIONS (objects in the "ops" array, each {"op":"name", ...})
- add_slide {at?:number, slide:{layout,title,bullets,...,notes}}   (at = position, default end)
- delete_slide {slide}   duplicate_slide {slide}   move_slide {slide,to}
- set_slide {slide, fields:{title?,subtitle?,bullets?,cols?,items?,quote?,by?,stat?,statLabel?,chart?,table?,texts?,notes?,layout?,hidden?}}   (only the fields you pass change)
- format_text {slides:"all"|[numbers], target:"title"|"body"|"all", color?, bold?, italic?, underline?, font?, scale?:number, align?:"left"|"center"|"right"|"justify", line_spacing?:number, list?:"bullets"|"numbers"|"none"}   (scale 1.2 = 20% larger; line_spacing 1.5 = one and a half lines; works on layout placeholders, text from .pptx files and text boxes)
- replace_text {find, replace, match_case?, whole_word?, slides?:"all"|[numbers]}
- set_background {slides:"all"|[numbers], color?:hex|null, gradient?:[hex,hex]}   (null resets to the theme)
- set_transition {slides:"all"|[numbers], type:"${TRANS_IDS.join("|")}", speed?:"slow|med|fast", advance_after?:seconds}
- set_theme {theme:"${THEMES.map(t=>t.id).join("|")}"}   set_brand {accent?,background?,text?,heading_font?,body_font?}
- set_header_footer {slide_number?:bool, date?:bool, footer?:string, not_on_title?:bool}
- set_slide_size {width_in, height_in}   (16:9 is 13.333×7.5, 4:3 is 10×7.5)
- add_object {slide, object:{kind:"text|shape|line|table|chart|icon", x,y,w,h, text?, shape?:"${SHAPES.slice(0,14).map(x=>x[0]).join("|")}", fill?, line?, line_width?, color?, size?:points, bold?, align?:"left|center|right", bullets?:bool, rows?:[[...]], chart?:{kind,labels,series}, icon?}}
- set_object {slide, id, props:{x?,y?,w?,h?,rot?,text?,fill?,line?,line_width?,color?,size?,bold?,italic?,align?,font?,shadow?,alt?,rows?,chart?}}
- delete_object {slide, id}
- arrange {slide, ids:[...], action:"align_left|align_center|align_right|align_top|align_middle|align_bottom|distribute_h|distribute_v|front|back|group|ungroup"}
- add_animation {slide, target:object id or "title"|"bullets"|"subtitle", effect:"${FX.entr.map(f=>f[0]).join("|")}", class?:"entr|emph|exit", by_paragraph?:bool}   clear_animations {slide}
- add_comment {slide, text}   add_section {slide, name}   goto_slide {slide}
Icons: ${ICON_NAMES.slice(0,40).join(", ")}.

RULES
- Do the work with apply_ops; do not just describe it. Prefer one apply_ops call with all operations.
- Never say a change was made unless apply_ops returned ok:true for it. If an operation failed, say so and offer the closest thing you can do.
- If something is impossible here (live video from the web, co-authoring, macros, printing), say so in one sentence and suggest the nearest thing that works.
- Keep the person's language for slide content. Keep replies short: one or two sentences, no lists of what the summary card already shows.${__ZH?"\n- Reply in Simplified Chinese.":""}`;
function askSlideRef(n){const i=Math.round(Number(n))-1;if(!Number.isFinite(i)||i<0||i>=deck.slides.length)throw new Error(__t(`There is no slide ${n}. The deck has ${deck.slides.length} slides.`,`没有第 ${n} 张幻灯片，这份演示文稿共 ${deck.slides.length} 张。`));return i}
function askSlideList(v){if(v==null||v==="all"||v==="*")return deck.slides.map((_,i)=>i);const a=Array.isArray(v)?v:[v];return [...new Set(a.map(askSlideRef))]}
const askHex=c=>{if(c==null||c===""||c==="none")return null;const m=String(c).trim().replace(/^#/,"");if(/^[0-9a-f]{6}$/i.test(m))return m.toUpperCase();if(/^[0-9a-f]{3}$/i.test(m))return m.split("").map(x=>x+x).join("").toUpperCase();const named=v=>{_cx.fillStyle="#010203";_cx.fillStyle=v;const r1=_cx.fillStyle;_cx.fillStyle="#040506";_cx.fillStyle=v;return r1===_cx.fillStyle};const h=/^[a-z]{3,20}$/i.test(String(c).trim())&&named(String(c).trim())?cssHex(String(c).trim()):null;if(!h)throw new Error(__t(`"${c}" is not a color I can use. Give a 6-digit hex like 1F4E79.`,`“${c}”不是可用的颜色，需要 1F4E79 这样的 6 位十六进制色值。`));return h};
const askNum=(v,d,lo,hi)=>{const n=Number(v);return Number.isFinite(n)?clamp(n,lo,hi):d};
const askFont=f=>String(f||"").replace(/[;"'<>\\{}()]/g,"").slice(0,60).trim();
function askObj(s,id){const want=String(id||"").replace(/^obj:/,"");let hit=null;const w=o=>{if(o.id===want)hit=o;(o.kids||[]).forEach(w)};(s.objs||[]).forEach(w);if(!hit)throw new Error(__t(`No object with id "${id}" on that slide. Call get_deck to see object ids.`,`那张幻灯片上没有 id 为“${id}”的对象。`));return hit}
function restyleHtml(h,st){const t=document.createElement("template");t.innerHTML=String(h||"");if(!t.content.textContent.trim())return h;
  t.content.querySelectorAll("span,font").forEach(e=>{if(st.color){e.style.color="";e.removeAttribute("color")}if(st.font){e.style.fontFamily="";e.removeAttribute("face")}if(st.em)e.style.fontSize=""});
  const un=tag=>t.content.querySelectorAll(tag).forEach(e=>e.replaceWith(...e.childNodes));
  if(st.bold!=null){un("b");un("strong")}if(st.italic!=null){un("i");un("em")}if(st.underline!=null)un("u");
  let inner=t.innerHTML;if(st.bold)inner=`<b>${inner}</b>`;if(st.italic)inner=`<i>${inner}</i>`;if(st.underline)inner=`<u>${inner}</u>`;
  const css=[st.color&&`color:#${st.color}`,st.font&&`font-family:${st.font}`,st.em&&`font-size:${st.em}em`].filter(Boolean).join(";");
  return sanitizeInline(css?`<span style="${css}">${inner}</span>`:inner)}
function askTextTargets(s,target){ /* [{get,set,title:boolean}] over every text run container of a slide */
  const out=[];const add=(o,k,title)=>out.push({get:()=>o[k]||"",set:v=>{o[k]=v},title});
  if(s.layout!=="free"){add(s,"title",true);for(const k of["subtitle","quote","by","stat","statLabel"])add(s,k,false);s.bullets.forEach((b,i)=>add(s.bullets,i,false));s.cols.forEach(c=>{add(c,"heading",false);c.bullets.forEach((b,i)=>add(c.bullets,i,false))});s.items.forEach(it=>{add(it,"title",false);add(it,"text",false)});(s.table||[]).forEach(r=>r.forEach((c,i)=>add(r,i,false)))}
  else{let first=true;const hasRole=s.free.els.some(e=>e.k==="ftext"&&/title/i.test(e.role||""));for(const e of s.free.els){if(e.k!=="ftext"||e.del||e.deco)continue;const isT=hasRole?/title/i.test(e.role||""):first;first=false;e.paras.forEach(p=>out.push({get:()=>p.html||"",set:v=>{p.html=v;if(p.color&&/color:#/.test(v)){}},title:isT,para:p}))}}
  const ob=o=>{(o.paras||[]).forEach(p=>out.push({get:()=>p.html||"",set:v=>{p.html=v},title:false,para:p}));(o.rows||[]).forEach(r=>r.forEach((c,i)=>add(r,i,false)));(o.kids||[]).forEach(ob)};(s.objs||[]).forEach(ob);
  return out.filter(f=>target==="all"||!target||(target==="title"?f.title:!f.title)).filter(f=>stripTags(f.get()).trim())}
function askParaFmt(s,target,pf){let n=0;const want=t=>target==="all"||(target==="title"?t:!t);
  const onPara=p=>{if(pf.align)p.align=pf.align;if(pf.ls)p.ls=pf.ls;if(pf.list){p.bullet=pf.list!=="none";p.num=pf.list==="num"}n++};
  if(s.layout!=="free"){let E=[];try{E=build(s,th())}catch{}for(const e of E){if(!e.path||(e.k!=="text"&&e.k!=="list"))continue;const v=getPath(s,e.path);if(!(Array.isArray(v)?v.length:stripTags(v||"").trim()))continue;if(!want(e.path[0]==="title"))continue;
      if(!s.pf||typeof s.pf!=="object"||Array.isArray(s.pf))s.pf={};const key=e.path.join(".");const f={...(s.pf[key]||{})};if(pf.align)f.align=pf.align;if(pf.ls)f.ls=pf.ls===1?undefined:pf.ls;
      if(pf.list)f.list=(e.k==="list"?pf.list==="bul":pf.list==="none")?undefined:pf.list;for(const k of Object.keys(f))if(f[k]==null)delete f[k];if(Object.keys(f).length)s.pf[key]=f;else delete s.pf[key];n++}}
  else{let first=true;const hasRole=s.free.els.some(e=>e.k==="ftext"&&/title/i.test(e.role||""));for(const e of s.free.els){if(e.k!=="ftext"||e.del||e.deco)continue;const isT=hasRole?/title/i.test(e.role||""):first;first=false;if(want(isT))e.paras.filter(p=>stripTags(p.html).trim()).forEach(onPara)}}
  if(target!=="title")for(const o of flatObjs(s.objs||[]))(o.paras||[]).filter(p=>stripTags(p.html).trim()).forEach(onPara);
  return n}
const ASK_ALIGN={align_left:"l",align_center:"c",align_right:"r",align_top:"t",align_middle:"m",align_bottom:"b",distribute_h:"dh",distribute_v:"dv"};
const OPS={
  add_slide(a){const src=a.slide&&typeof a.slide==="object"?a.slide:a;const at=clamp(Math.round(askNum(a.at,deck.slides.length+1,1,1e4)),1,deck.slides.length+1)-1;const s=normSlide(src);deck.slides.splice(at,0,s);cur=at;
    if(deck.slides[at]!==s)throw new Error("The slide was not added.");return __t(`Added slide ${at+1}${stripTags(s.title)?`: “${stripTags(s.title).slice(0,60)}”`:""} (${s.layout})`,`新增第 ${at+1} 张幻灯片${stripTags(s.title)?`：“${stripTags(s.title).slice(0,60)}”`:""}`)},
  delete_slide(a){const i=askSlideRef(a.slide);if(deck.slides.length<=1)throw new Error(__t("A deck needs at least one slide.","演示文稿至少要保留一张幻灯片。"));const s=deck.slides[i];const sec=(deck.sections||[]).find(x=>x.at===s.id);if(sec){const nx=deck.slides[i+1];if(nx&&!deck.sections.some(x=>x.at===nx.id))sec.at=nx.id;else deck.sections=deck.sections.filter(x=>x!==sec)}
    deck.slides.splice(i,1);cur=clamp(cur>=i?cur-1:cur,0,deck.slides.length-1);return __t(`Deleted slide ${i+1}${stripTags(s.title)?` (“${stripTags(s.title).slice(0,50)}”)`:""}`,`删除了第 ${i+1} 张幻灯片${stripTags(s.title)?`（“${stripTags(s.title).slice(0,50)}”）`:""}`)},
  duplicate_slide(a){const i=askSlideRef(a.slide);const c=clone(deck.slides[i]);c.id=uid();deck.slides.splice(i+1,0,c);cur=i+1;return __t(`Duplicated slide ${i+1}`,`复制了第 ${i+1} 张幻灯片`)},
  move_slide(a){const i=askSlideRef(a.slide);const to=clamp(Math.round(askNum(a.to,i+1,1,deck.slides.length)),1,deck.slides.length)-1;if(to===i)throw new Error("That slide is already in that position.");const [m]=deck.slides.splice(i,1);deck.slides.splice(to,0,m);cur=to;return __t(`Moved slide ${i+1} to position ${to+1}`,`把第 ${i+1} 张幻灯片移到第 ${to+1} 位`)},
  set_slide(a){const i=askSlideRef(a.slide);const s=deck.slides[i];const f=a.fields&&typeof a.fields==="object"?a.fields:a;const did=[];
    if(typeof f.layout==="string"&&f.layout!==s.layout){if(!LAYOUT_IDS.includes(f.layout))throw new Error(`Unknown layout "${f.layout}". Use one of: ${LAYOUT_IDS.join(", ")}.`);toLayout(s,f.layout);did.push("layout → "+f.layout)}
    if(s.layout==="free"){if(Array.isArray(f.texts)){const n=freeTexts(s).length;if(f.texts.length!==n)throw new Error(`This slide has ${n} text boxes; pass exactly ${n} texts.`);mergeText(s,{texts:f.texts});did.push("text")}
      else if(typeof f.title==="string"){const tt=askTextTargets(s,"title")[0];if(!tt)throw new Error("This slide has no title text box.");tt.set(fromAI(f.title));did.push("title")}
      else if(["bullets","subtitle","cols","items","quote","stat","chart","table"].some(k=>k in f))throw new Error('This slide keeps its original PowerPoint design. Pass "texts" (same count as now), or set "layout" to re-flow it into a theme layout first.')}
    else{const keys=["title","subtitle","bullets","cols","items","quote","by","stat","statLabel","chart","table"].filter(k=>k in f);if(keys.length){const src={layout:s.layout};for(const k of keys)src[k]=f[k];const ns=normSlide(src);for(const k of keys){if(k==="chart"){if(!ns.chart)throw new Error("The chart needs labels and at least one series of numbers.");s.chart=ns.chart}else if(k==="table"){if(!ns.table)throw new Error("The table needs rows.");s.table=ns.table}else s[k]=ns[k]}coerce(s,s.layout);did.push(...keys)}}
    if(typeof f.notes==="string"){s.notes=f.notes.trim();did.push("notes")}
    if(typeof f.hidden==="boolean"){if(f.hidden)s.hidden=true;else delete s.hidden;did.push(f.hidden?"hidden":"shown")}
    if(!did.length)throw new Error("No fields to change were given.");cur=i;return __t(`Slide ${i+1}: updated ${did.join(", ")}`,`第 ${i+1} 张：已更新 ${did.join("、")}`)},
  format_text(a){const idx=askSlideList(a.slides??a.slide);const target=["title","body","all"].includes(a.target)?a.target:"all";const st={};
    if(a.color!=null)st.color=askHex(a.color);if(typeof a.bold==="boolean")st.bold=a.bold;if(typeof a.italic==="boolean")st.italic=a.italic;if(typeof a.underline==="boolean")st.underline=a.underline;if(a.font)st.font=askFont(a.font);if(a.scale!=null)st.em=+askNum(a.scale,1,.3,4).toFixed(3);
    const pf={};if(["left","center","right","justify"].includes(a.align))pf.align=a.align;if(a.line_spacing!=null)pf.ls=+askNum(a.line_spacing,1,.5,5).toFixed(2);if(["bullets","numbers","none"].includes(a.list))pf.list={bullets:"bul",numbers:"num",none:"none"}[a.list];
    if(!Object.keys(st).length&&!Object.keys(pf).length)throw new Error("Give at least one of color, bold, italic, underline, font, scale, align, line_spacing, list.");let n=0;
    if(Object.keys(pf).length)for(const i of idx)n+=askParaFmt(deck.slides[i],target,pf);
    if(Object.keys(st).length)for(const i of idx)for(const f of askTextTargets(deck.slides[i],target)){const b=f.get();const c=restyleHtml(b,st);if(f.para){if(st.color)f.para.color=st.color;if(st.font)f.para.font=st.font;if(st.bold!=null)f.para.b=st.bold;if(st.italic!=null)f.para.i=st.italic}if(c!==b||f.para){f.set(c);n++}}
    if(!n)throw new Error(`Found no ${target==="all"?"text":target+" text"} on ${idx.length===deck.slides.length?"any slide":"those slides"}.`);
    const what=__ZH?[st.color&&"颜色 #"+st.color,st.bold!=null&&(st.bold?"加粗":"取消加粗"),st.italic!=null&&(st.italic?"倾斜":"取消倾斜"),st.underline!=null&&(st.underline?"下划线":"取消下划线"),st.font&&"字体 "+st.font,st.em&&"字号 ×"+st.em].filter(Boolean).join("、"):[st.color&&"color #"+st.color,st.bold!=null&&(st.bold?"bold":"not bold"),st.italic!=null&&(st.italic?"italic":"not italic"),st.underline!=null&&(st.underline?"underlined":"not underlined"),st.font&&"font "+st.font,st.em&&"size ×"+st.em].filter(Boolean).join(", ");
    return __t(`Formatted ${n} ${target==="title"?"title":target==="body"?"body text":"text"} block${n===1?"":"s"} on ${idx.length} slide${idx.length===1?"":"s"}: ${what}`,`已设置 ${idx.length} 张幻灯片上 ${n} 处${target==="title"?"标题":target==="body"?"正文":"文字"}的格式：${what}`)},
  replace_text(a){const q=String(a.find||"");if(!q)throw new Error("Nothing to find.");const re=findRe(q,{case:!!a.match_case,word:!!a.whole_word});const idx=askSlideList(a.slides);let n=0;const rep=String(a.replace??"");
    for(const i of idx)for(const f of slideFields(deck.slides[i])){const h=f.get();const c=(stripTags(h).match(re)||[]).length;if(c){f.set(replaceInHtml(h,re,rep));n+=c}}
    if(!n)throw new Error(__t(`“${q}” was not found.`,`没有找到“${q}”。`));return __t(`Replaced ${n} occurrence${n===1?"":"s"} of “${q}” with “${rep}”`,`把 ${n} 处“${q}”替换成了“${rep}”`)},
  set_background(a){const idx=askSlideList(a.slides??a.slide);let gr=null,col=null;if(Array.isArray(a.gradient)&&a.gradient.length>=2){const c1=askHex(a.gradient[0]),c2=askHex(a.gradient[1]);gr={type:"linear",ang:45,stops:[{pos:0,color:c1,alpha:1},{pos:100,color:c2,alpha:1}]};col=c1}else col=askHex(a.color);
    for(const i of idx){const s=deck.slides[i];if(s.layout==="free"){s.free.bg=col||"FFFFFF";delete s.free.bgImage;if(gr)s.free.bgGrad=gr;else delete s.free.bgGrad}else{if(gr)s.bgo={grad:gr,color:col};else if(col)s.bgo={color:col};else delete s.bgo}}
    return __t(`Background ${gr?"gradient":col?"#"+col:"reset to the theme"} on ${idx.length} slide${idx.length===1?"":"s"}`,`${idx.length} 张幻灯片的背景${gr?"改为渐变":col?"改为 #"+col:"恢复为主题背景"}`)},
  set_transition(a){const idx=askSlideList(a.slides??a.slide);const ty=String(a.type||"fade");if(!TRANS_IDS.includes(ty))throw new Error(`Unknown transition "${ty}". Use one of: ${TRANS_IDS.join(", ")}.`);
    for(const i of idx){const s=deck.slides[i];const t0=s.transition||{};const t=ty==="none"?{type:"none"}:{type:ty,spd:["slow","med","fast"].includes(a.speed)?a.speed:(t0.spd||"med"),dir:TRANS_DIRS[ty]?.[0]?.[0]||undefined};const adv=a.advance_after!=null?askNum(a.advance_after,0,0,3600):t0.adv;if(adv)t.adv=adv;if(t0.click===false)t.click=false;s.transition=t}
    return __t(`Transition “${TRANS.find(x=>x[0]===ty)[1]}” on ${idx.length} slide${idx.length===1?"":"s"}`,`${idx.length} 张幻灯片的切换效果设为“${__tr(TRANS.find(x=>x[0]===ty)[1])}”`)},
  set_theme(a){const t=THEMES.find(x=>x.id===a.theme||x.name?.toLowerCase()===String(a.theme||"").toLowerCase());if(!t)throw new Error(`Unknown theme. Use one of: ${THEMES.map(x=>x.id).join(", ")}.`);deck.theme=t.id;return __t(`Theme set to ${t.name}`,`主题改为 ${__tr(t.name)}`)},
  set_brand(a){const b={...(deck.brand||{})};if(a.accent!=null)b.accent=askHex(a.accent);if(a.background!=null)b.bg=askHex(a.background);if(a.text!=null)b.fg=askHex(a.text);if(a.heading_font)b.hf=askFont(a.heading_font);if(a.body_font)b.bf=askFont(a.body_font);if(askSig(b)===askSig(deck.brand||{}))throw new Error("Give accent, background, text, heading_font or body_font.");deck.brand=b;return __t("Theme colors and fonts updated (slides from a .pptx keep their own design)","已更新主题颜色和字体（从 .pptx 打开的幻灯片保留原设计）")},
  set_header_footer(a){const hf={num:false,date:false,dateText:"",footer:"",notTitle:true,...(deck.hf||{})};if(typeof a.slide_number==="boolean")hf.num=a.slide_number;if(typeof a.date==="boolean")hf.date=a.date;if(typeof a.footer==="string")hf.footer=a.footer.slice(0,200);if(typeof a.not_on_title==="boolean")hf.notTitle=a.not_on_title;deck.hf=hf;
    const free=deck.slides.filter(s=>s.layout==="free").length;return __t(`Header & footer: slide numbers ${hf.num?"on":"off"}, date ${hf.date?"on":"off"}, footer ${hf.footer?"“"+hf.footer+"”":"off"}${free?` (${free} slide${free===1?"":"s"} from the .pptx keep their own footers)`:""}`,`页眉和页脚：编号${hf.num?"开":"关"}，日期${hf.date?"开":"关"}，页脚${hf.footer?"“"+hf.footer+"”":"关"}${free?`（${free} 张从 .pptx 打开的幻灯片保留自己的页脚）`:""}`)},
  set_slide_size(a){const w=askNum(a.width_in,0,1,56),h=askNum(a.height_in,0,1,56);if(!w||!h)throw new Error("Give width_in and height_in in inches.");const b=hist.u.length;applySlideSize(w,h,"fit");if(hist.u.length>b)hist.u.length=b;return __t(`Slide size set to ${+(W*PXI).toFixed(2)} × ${+(H*PXI).toFixed(2)} in`,`幻灯片大小改为 ${+(W*PXI).toFixed(2)} × ${+(H*PXI).toFixed(2)} 英寸`)},
  add_object(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];const d=a.object&&typeof a.object==="object"?a.object:a;const kind=String(d.kind||"text");const t=th();let o;
    const x=askNum(d.x,NaN,-W,2*W),y=askNum(d.y,NaN,-H,2*H);
    const paraSet=p=>{if(d.text!=null){const lines=String(d.text).split(/\n/);o.paras=lines.map(l=>({...p,html:fromAI(l)}))}for(const q of o.paras){if(d.size!=null)q.size=+(askNum(d.size,18,4,400)/.75).toFixed(2);if(d.color!=null)q.color=askHex(d.color)||t.fg;if(typeof d.bold==="boolean")q.b=d.bold;if(["left","center","right","justify"].includes(d.align))q.align=d.align;if(d.bullets)q.bullet=true;if(d.font)q.font=askFont(d.font)}};
    if(kind==="text"){o=newTextBox(0,0,askNum(d.w,520,20,4*W));delete o.hint;paraSet(o.paras[0]);if(d.h!=null){o.h=askNum(d.h,46,10,4*H)}else o.h=Math.max(46,Math.ceil(o.paras.reduce((n,p)=>n+p.size*1.35,0))+12);if(d.fill!=null)o.fill=askHex(d.fill)}
    else if(kind==="shape"||kind==="line"){const shp=kind==="line"?(SHAPES.some(z=>z[0]===d.shape&&LINE_SHP.includes(d.shape))?d.shape:"line"):(SHAPES.some(z=>z[0]===d.shape&&!LINE_SHP.includes(d.shape))?d.shape:"rect");o=newShape(shp,0,0,askNum(d.w,240,1,4*W),askNum(d.h,kind==="line"?0:160,0,4*H));
      if(o.k==="shape"){if("fill" in d)o.fill=askHex(d.fill);if(o.fill)o.paras[0].color=onColor(o.fill);paraSet(o.paras[0])}if(d.line!=null)o.line=askHex(d.line);if(d.line_width!=null)o.lw=askNum(d.line_width,2,.25,60)}
    else if(kind==="table"){const rows=Array.isArray(d.rows)&&d.rows.length?d.rows.slice(0,40).map(r=>(Array.isArray(r)?r:[r]).slice(0,12).map(c=>fromAI(c))):null;if(!rows)throw new Error("A table needs rows: [[...],[...]].");const nc=Math.max(...rows.map(r=>r.length));rows.forEach(r=>{while(r.length<nc)r.push("")});o=newTable(rows.length,nc);o.rows=rows;if(d.w!=null)o.w=askNum(d.w,o.w,40,4*W)}
    else if(kind==="chart"){const ns=normSlide({layout:"chart",chart:d.chart});if(!d.chart||!ns.chart)throw new Error("A chart needs {kind, labels, series:[{name,values}]}.");o=newChart(ns.chart.kind);o.chart=ns.chart;if(d.w!=null)o.w=askNum(d.w,800,60,4*W);if(d.h!=null)o.h=askNum(d.h,460,60,4*H)}
    else if(kind==="icon"){const ic=ICON_NAMES.includes(d.icon)?d.icon:guessIcon(String(d.icon||d.text||""));const sz=askNum(d.w,140,10,2000);o={id:uid(),k:"icon",icon:ic,color:d.color!=null?askHex(d.color)||t.accent:t.accent,x:0,y:0,w:sz,h:askNum(d.h,sz,10,2000),rot:0}}
    else throw new Error(`Can't add a "${kind}". Kinds: text, shape, line, table, chart, icon. Pictures, video and audio are added by the person from Insert.`);
    const dx=Number.isFinite(x)?x:(W-o.w)/2,dy=Number.isFinite(y)?y:(H-o.h)/2;moveObj(o,dx-o.x,dy-o.y);if(d.rot!=null)o.rot=((askNum(d.rot,0,-3600,3600)%360)+360)%360;
    s.objs=s.objs||[];s.objs.push(o);cur=i;if(!s.objs.includes(o))throw new Error("The object was not added.");return __t(`Slide ${i+1}: added ${kind}${d.text?` “${String(d.text).slice(0,40)}”`:""} (id ${o.id})`,`第 ${i+1} 张：添加了${({text:"文本框",shape:"形状",line:"线条",table:"表格",chart:"图表",icon:"图标"})[kind]||kind}${d.text?`“${String(d.text).slice(0,40)}”`:""}`)},
  set_object(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];const o=askObj(s,a.id);const p=a.props&&typeof a.props==="object"?a.props:a;const before=askSig(o);const t=th();
    const nb={x:o.x,y:o.y,w:o.w,h:o.h};let geo=false;for(const k of["x","y","w","h"])if(p[k]!=null){nb[k]=askNum(p[k],nb[k],k==="w"||k==="h"?1:-4*W,4*W);geo=true}
    if(geo){if(o.k==="group"){const b0=objBox(o);const walk=k=>{scaleObj(k,b0,nb);(k.kids||[]).forEach(walk)};o.kids.forEach(walk);reGroup(o)}else Object.assign(o,nb)}
    if(p.rot!=null)o.rot=((askNum(p.rot,0,-3600,3600)%360)+360)%360;
    const leaf=flatObjs([o]);
    for(const x of leaf){if("fill" in p&&(x.k==="shape"||x.k==="text"))x.fill=askHex(p.fill);if("line" in p&&x.k!=="pic")x.line=askHex(p.line)||(x.k==="line"?"000000":null);if(p.line_width!=null)x.lw=askNum(p.line_width,2,.25,60);if(typeof p.shadow==="boolean")x.shadow=p.shadow;
      if(x.k==="icon"&&p.color!=null)x.color=askHex(p.color)||t.accent;if(x.k==="icon"&&p.icon&&ICON_NAMES.includes(p.icon))x.icon=p.icon;if(x.k==="pic"&&typeof p.alt==="string")x.alt=p.alt.slice(0,500);
      if(x.paras){if(p.text!=null){const base=x.paras[0]||para0(t);x.paras=String(p.text).split(/\n/).map((l,j)=>({...(x.paras[j]||base),html:fromAI(l)}))}
        for(const q of x.paras){if(p.size!=null)q.size=+(askNum(p.size,18,4,400)/.75).toFixed(2);if(p.color!=null){q.color=askHex(p.color)||t.fg;q.html=restyleHtml(q.html,{color:q.color}).replace(/^<span style="color:#[0-9A-F]{6}">([\s\S]*)<\/span>$/,"$1")}if(typeof p.bold==="boolean")q.b=p.bold;if(typeof p.italic==="boolean")q.i=p.italic;if(["left","center","right","justify"].includes(p.align))q.align=p.align;if(p.font)q.font=askFont(p.font);if(typeof p.bullets==="boolean")q.bullet=p.bullets}}
      if(x.k==="table"&&Array.isArray(p.rows)&&p.rows.length){const rows=p.rows.slice(0,40).map(r=>(Array.isArray(r)?r:[r]).slice(0,12).map(c=>fromAI(c)));const nc=Math.max(...rows.map(r=>r.length));rows.forEach(r=>{while(r.length<nc)r.push("")});x.rows=rows;delete x.cw;delete x.cf;delete x.merge}
      if(x.k==="chart"&&p.chart){const ns=normSlide({layout:"chart",chart:p.chart});if(!ns.chart)throw new Error("The chart needs labels and series of numbers.");x.chart=ns.chart}}
    if(askSig(o)===before)throw new Error(__t("Nothing changed on that object. Check the property names and that they apply to this kind of object.","这个对象没有任何变化，可能这些属性不适用于它。"));cur=i;return __t(`Slide ${i+1}: updated ${o.k==="pic"?"picture":o.k} ${o.id}`,`第 ${i+1} 张：修改了一个${__tr(({eq:"Equation",shape:"Shape",text:"Text box",line:"Line",pic:"Picture",table:"Table",chart:"Chart",icon:"Icon",ink:"Drawing",video:"Video",audio:"Audio",group:"Group"})[o.k]||"Object")}`)},
  delete_object(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];const o=askObj(s,a.id);const rm=list=>{const k=list.indexOf(o);if(k>=0){list.splice(k,1);return true}return list.some(x=>x.kids&&rm(x.kids))};rm(s.objs);s.anims=(s.anims||[]).filter(x=>x.t!=="obj:"+o.id);cur=i;return __t(`Slide ${i+1}: deleted ${o.k} ${o.id}`,`第 ${i+1} 张：删除了一个${__tr(({eq:"Equation",shape:"Shape",text:"Text box",line:"Line",pic:"Picture",table:"Table",chart:"Chart",icon:"Icon",ink:"Drawing",video:"Video",audio:"Audio",group:"Group"})[o.k]||"Object")}`)},
  arrange(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];const ids=(Array.isArray(a.ids)?a.ids:[a.ids??a.id]).filter(Boolean);if(!ids.length)throw new Error("Give the ids of the objects to arrange.");const objs=ids.map(id=>askObj(s,id));const act=String(a.action||"");
    const before=askSig(s.objs);const was=cur,wasSel=SEL;cur=i;SEL=objs.filter(o=>s.objs.includes(o)).map(o=>"obj:"+o.id);const b=hist.u.length;const quiet=toast;
    try{toast=()=>{};const cs=changed,ds=drawSel,ro=renderObar;changed=()=>{};drawSel=()=>{};renderObar=()=>{};try{
      if(ASK_ALIGN[act])alignSel(ASK_ALIGN[act]);else if(act==="front"||act==="back")zorder(act);else if(act==="group")groupSel();else if(act==="ungroup")ungroupSel();else throw new Error(`Unknown action "${act}".`)}finally{changed=cs;drawSel=ds;renderObar=ro}}
    finally{toast=quiet;if(hist.u.length>b)hist.u.length=b;SEL=[];void was;void wasSel}
    if(askSig(s.objs)===before)throw new Error(act.startsWith("distribute")?"Distribute needs three or more objects.":act==="group"?"Group needs two or more objects.":"Those objects were already arranged that way.");return __t(`Slide ${i+1}: ${act.replace(/_/g," ")} (${objs.length} object${objs.length===1?"":"s"})`,`第 ${i+1} 张：${({align_left:"左对齐",align_center:"水平居中",align_right:"右对齐",align_top:"顶端对齐",align_middle:"垂直居中",align_bottom:"底端对齐",distribute_h:"横向分布",distribute_v:"纵向分布",front:"置于顶层",back:"置于底层",group:"组合",ungroup:"取消组合"})[act]}（${objs.length} 个对象）`)},
  add_animation(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];let t=String(a.target||"");const cls=["entr","emph","exit"].includes(a.class)?a.class:"entr";const fx=(FX[cls].find(f=>f[0]===a.effect)||FX[cls].find(f=>f[1].toLowerCase()===String(a.effect||"").toLowerCase())||FX[cls][1])[0];
    if(["title","subtitle","bullets","quote","stat"].includes(t)){if(s.layout==="free")throw new Error("On slides from a .pptx, animate an object id instead.");if(!s[t]||(Array.isArray(s[t])&&!s[t].length))throw new Error(`This slide has no ${t}.`);t="el:"+t}else{const o=askObj(s,t);t="obj:"+o.id}
    s.anims=s.anims||[];s.anims.push({id:uid(),t,cls,fx,dir:"b",trig:"click",dur:FX_DUR[fx],delay:0,byPara:!!a.by_paragraph});cur=i;return __t(`Slide ${i+1}: ${CLS_NAME[cls].toLowerCase()} animation “${FX[cls].find(f=>f[0]===fx)[1]}” on ${t.replace(/^el:|^obj:/,"")}`,`第 ${i+1} 张：添加了${__tr(CLS_NAME[cls])}动画“${__tr(FX[cls].find(f=>f[0]===fx)[1])}”`)},
  clear_animations(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];const n=s.anims?.length||0;if(!n)throw new Error("That slide has no animations.");s.anims=[];return __t(`Slide ${i+1}: removed ${n} animation${n===1?"":"s"}`,`第 ${i+1} 张：移除了 ${n} 个动画`)},
  add_comment(a){const i=askSlideRef(a.slide??cur+1);const s=deck.slides[i];const v=String(a.text||"").trim();if(!v)throw new Error("The comment is empty.");s.comments=s.comments||[];s.comments.push({id:uid(),text:v.slice(0,2000),by:"Claude",t:Date.now(),done:false,replies:[]});return __t(`Slide ${i+1}: added a comment`,`第 ${i+1} 张：添加了一条批注`)},
  add_section(a){const i=askSlideRef(a.slide);deck.sections=deck.sections||[];const id=deck.slides[i].id;const name=String(a.name||"").trim().slice(0,80)||"Untitled Section";const ex=deck.sections.find(x=>x.at===id);if(ex){ex.name=name;return __t(`Renamed the section at slide ${i+1} to “${name}”`,`第 ${i+1} 张处的节改名为“${name}”`)}if(!deck.sections.length&&i>0)deck.sections.push({id:uid(),name:__t("Default Section","默认节"),at:deck.slides[0].id});deck.sections.push({id:uid(),name,at:id});return __t(`Section “${name}” starts at slide ${i+1}`,`从第 ${i+1} 张开始新建节“${name}”`)},
  goto_slide(a){const i=askSlideRef(a.slide);cur=i;return {nav:true,did:__t(`Went to slide ${i+1}`,`跳到第 ${i+1} 张`)}},
};
function askRunOps(ops,log){if(!Array.isArray(ops))throw new Error('Pass {"ops":[...]} with an array of operations.');const res=[];
  for(const op of ops.slice(0,200)){const name=String(op?.op||op?.type||"");const fn=Object.prototype.hasOwnProperty.call(OPS,name)?OPS[name]:null;
    if(!fn){const r={op:name,ok:false,error:__t(`Unknown operation "${name}".`,`这里做不了“${name}”这个操作。`)};res.push(r);log.push(r);continue}
    const snap=JSON.stringify(deck);const before=askSig(deck);const cur0=cur;
    try{let out=fn(op||{});const nav=typeof out==="object"&&out?.nav;if(nav)out=out.did;
      if(!nav&&askSig(deck)===before)throw new Error(__t("Nothing in the presentation changed.","演示文稿没有任何变化。"));
      const r={op:name,ok:true,did:out,nav:!!nav};res.push(r);log.push(r)}
    catch(e){deck=JSON.parse(snap);cur=clamp(cur0,0,deck.slides.length-1);const r={op:name,ok:false,error:String(e?.message||e).slice(0,300)};res.push(r);log.push(r)}}
  setDeckSize(deck);cur=clamp(cur,0,deck.slides.length-1);return res}
function askTools(log,onStep){return [
  {name:"get_deck",description:"Returns the full JSON of slides (content fields, objects with ids, notes). Optional from/to slide numbers limit the range. Use when the snapshot in the prompt is brief or you need object ids.",inputSchema:{type:"object",properties:{from:{type:"number"},to:{type:"number"}}},
   execute(i){const a=clamp(Math.round(Number(i?.from)||1),1,deck.slides.length),b=clamp(Math.round(Number(i?.to)||deck.slides.length),a,deck.slides.length);onStep(T("Reading the slides…"));let out=deck.slides.slice(a-1,b).map((s,k)=>askSlideView(s,a-1+k,true));let js=JSON.stringify(out);while(js.length>30000&&out.length>1){out=out.slice(0,Math.ceil(out.length/2));js=JSON.stringify(out)}return {slides:out,note:out.length<b-a+1?`Only slides ${a}-${a+out.length-1} fit; call again from ${a+out.length}.`:undefined}}},
  {name:"find_text",description:"Finds a phrase in slide text and notes. Returns up to 40 matches with slide number and a snippet.",inputSchema:{type:"object",properties:{query:{type:"string"},match_case:{type:"boolean"}},required:["query"]},
   execute(i){onStep(T("Searching the slides…"));const hits=findAll(String(i?.query||""),{case:!!i?.match_case,word:false});return {count:hits.length,matches:hits.slice(0,40).map(h=>({slide:h.si+1,where:h.label,snippet:h.snip}))}}},
  {name:"apply_ops",description:"Applies a batch of typed operations to the presentation, in order. Returns one result per operation: ok:true with what changed, or ok:false with the reason (that operation changed nothing).",inputSchema:{type:"object",properties:{ops:{type:"array",items:{type:"object"}}},required:["ops"]},
   execute(i,ctx){if(ctx?.signal?.aborted)throw new Error("Stopped.");onStep(T("Changing the presentation…"));const r=askRunOps(i?.ops,log);return {results:r.map(x=>x.ok?{op:x.op,ok:true,did:x.did}:{op:x.op,ok:false,error:x.error}),slideCount:deck.slides.length}}},
]}
/* ---------- pane ---------- */
function askEl(cls,text){const d=document.createElement("div");d.className=cls;d.dataset.noI18n="";if(text!=null)d.textContent=text;$("askLog").append(d);$("askLog").scrollTop=1e9;return d}
function askIntro(){const log=$("askLog");log.replaceChildren();const d=document.createElement("div");d.className="aintro";
  d.innerHTML=sample?`<b>What should change?</b><span>Say it in plain words. Claude edits the presentation itself, each request is one step you can undo, and the card under each answer lists exactly what changed.</span>`:`<b>Ask Claude is off</b><span>Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them. Everything else here keeps working: the ribbon, shortcuts, opening and saving .pptx files, presenting.</span>`;log.append(d);
  const sug=$("askSug");sug.replaceChildren();if(!sample)return;
  const S=[["Make every title dark blue and bold",null],["Add slide numbers and a footer with today’s date",null],["Add a summary slide at the end",null],["Rewrite this slide",()=>CMD.rewriteAI.run()],["Speaker notes for every slide",()=>CMD.notesAllAI.run()],["Redesign this slide",()=>CMD.designer.run()],["Summarize this deck",()=>CMD.summarize.run()]];
  for(const [t,fn] of S){const b=document.createElement("button");b.textContent=t;b.onclick=()=>{if(fn)fn();else askSend(T(t))};sug.append(b)}}
function openAsk(text,send){const a=$("ask");if(a.hidden){a.hidden=false;if(!$("askLog").children.length)askIntro();requestAnimationFrame(()=>{layoutStage();drawSel()})}ribbonSync();
  const inp=$("askIn");if(text!=null){inp.value=text}if(send&&text)askSend(text);else{inp.focus();setTimeout(()=>{if(!$("ask").hidden&&document.activeElement!==inp&&!document.activeElement?.closest?.("#pop,#modal"))inp.focus()},30)}}
function closeAsk(){$("ask").hidden=true;ribbonSync();requestAnimationFrame(()=>{layoutStage();drawSel()})}
function toggleAsk(){if($("ask").hidden)openAsk();else if(document.activeElement!==$("askIn"))$("askIn").focus();else closeAsk()}
function askAbort(){if(ASK.ctl)ASK.ctl.abort()}
function askBusy(on){ASK.busy=on;const b=$("askSend");b.textContent=T(on?"Stop":"Send");b.classList.toggle("pri",!on);$("askIn").disabled=false}
function askCard(log,snap,note){const applied=log.filter(r=>r.ok&&!r.nav),failed=log.filter(r=>!r.ok);if(!log.length&&!note)return null;const c=askEl("acard");c.removeAttribute("data-no-i18n");
  const h=document.createElement("div");h.innerHTML=`<b>${esc(applied.length?T(applied.length===1?"1 change applied":"{n} changes applied").replace("{n}",applied.length):T("No changes were made to the presentation."))}</b>`;c.append(h);
  if(note){const n=document.createElement("div");n.className="hint";n.textContent=note;c.append(n)}
  if(applied.length||failed.length){const ul=document.createElement("ul");ul.dataset.noI18n="";for(const r of applied.slice(0,30)){const li=document.createElement("li");li.textContent=r.did;ul.append(li)}if(applied.length>30){const li=document.createElement("li");li.textContent=`+${applied.length-30}`;ul.append(li)}
    for(const r of failed.slice(0,10)){const li=document.createElement("li");li.className="bad";li.textContent=`${T("Not done")} (${r.op||"?"}): ${r.error}`;ul.append(li)}c.append(ul)}
  if(applied.length){const row=document.createElement("div");row.className="row";const u=document.createElement("button");u.className="btn sm";u.textContent=T("Undo");const st=document.createElement("span");st.className="hint";
    u.onclick=()=>{if(ASK.busy){toast(T("Wait for Claude to finish, or press Stop."));return}if(c.classList.contains("rev")){ /* redo */ if(hist.r.length&&c._redoSig===hist.r[hist.r.length-1]){redo();c.classList.remove("rev");u.textContent=T("Undo");st.textContent=""}else toast(T("The presentation changed since then. Use Undo and Redo in the title bar."));return}
      if(hist.u.length&&hist.u[hist.u.length-1]===snap){undo();c._redoSig=hist.r[hist.r.length-1]}else{checkpoint();deck=JSON.parse(snap);setDeckSize(deck);cur=clamp(cur,0,deck.slides.length-1);setSel([]);changed(true);c._redoSig=null}
      c.classList.add("rev");st.textContent=T("Reverted.");u.textContent=c._redoSig?T("Redo"):T("Reverted");if(!c._redoSig)u.disabled=true};
    row.append(u,st);c.append(row)}
  $("askLog").scrollTop=1e9;return c}
async function askSend(text,ao){text=String(text??$("askIn").value).trim();const AX=window.ASKX||null;let att=ao&&ao.att||null;if(!text&&!att&&!(AX&&AX.count()))return; /* ASK_ATTACH: files in the composer go with this question */
  if(ASK.busy){toast(T("Claude is still working. Press Stop first."));return}
  if(WEB.mode==="view"){openAsk();const b=askEl("am a err",T("You're in Viewing mode, so Claude can't change the presentation. Switch to Editing first."));b.removeAttribute("data-no-i18n");return}
  if(!sample){if($("ask").hidden)openAsk();askIntro();toast(T("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them."));return}
  if(aiCtl){toast("Claude is still working on the last request. Stop it first.");return}
  if(masterMode)exitMaster();if($("ask").hidden)openAsk();
  const ae=document.activeElement;if(ae&&ae.isContentEditable)ae.blur();
  if(!att&&AX)att=AX.take();if(!text&&att)text=AX.defaultQuestion(att);if(!text)return;
  $("askIn").value="";$("askIn").style.height="";$("askLog").querySelector(".aintro")?.remove();$("askSug").replaceChildren();ASK.last=text;
  {const ub=askEl("am u",text);if(att)ub.append(AX.sentChips(att))}const bubble=askEl("am a wait",T("Thinking…"));
  const ctl=new AbortController();ASK.ctl=ctl;aiCtl=ctl;askBusy(true);
  const snap=JSON.stringify(deck);const log=[];let streamed="";
  const st=askState();const hist6=ASK.turns.slice(-6).map(t=>`${t.role==="user"?"Person":"You"}: ${t.text}`).join("\n");
  const mkPrompt=ax=>`${ASK_RULES()}

CURRENT PRESENTATION${st.brief?" (brief: only slides near the current one are complete; call get_deck for the rest)":""}
${st.json}
${hist6?`\nEARLIER IN THIS CHAT\n${hist6}\n`:""}${ax.text?`\n${ax.text}\n`:""}
REQUEST
${text}`;
  const onStep=m=>{if(!streamed){bubble.textContent=m}};
  let reply="",err=null,truncated=false,usedTools=true;
  try{
    if(att&&att.files.some(f=>f.state==="reading"))onStep(T("Reading the attached files…"));
    const ax=AX?await Promise.race([AX.compose(att),new Promise((_,rej)=>{if(ctl.signal.aborted)rej({code:"cancelled"});ctl.signal.addEventListener("abort",()=>rej({code:"cancelled"}))})]):{text:"",images:[]};
    const prompt=mkPrompt(ax);const imgOpt=ax.images.length?{images:ax.images}:{};
    let lim=null;try{lim=await sample.limits?.()}catch{}
    if(lim&&new Blob([prompt]).size>(lim.maxPromptBytes||262144)-2000)throw {code:"prompt_too_large"};
    if(lim&&!lim.tools)usedTools=false;
    if(usedTools){
      try{const r=await sample(prompt,{...imgOpt,signal:ctl.signal,tools:askTools(log,onStep),modelTier:"default",onText:({text})=>{streamed=text;bubble.classList.remove("wait");bubble.textContent=text;$("askLog").scrollTop=1e9}});reply=r?.text||"";truncated=!!r?.truncated}
      catch(e){if(e?.code==="tools_unavailable"&&!log.length)usedTools=false;else throw e}}
    if(!usedTools){
      const r=await sample.json(prompt+`\n\nTools are not available in this view, so answer with ONE JSON object and nothing else: {"reply":"one or two sentences for the person","ops":[ ...operations exactly as documented above... ]}. Use "ops":[] when the request is a question or cannot be done.`,{...imgOpt,signal:ctl.signal,modelTier:"default",cache:false});
      if(!r||typeof r!=="object"||Array.isArray(r)||("ops" in r&&!Array.isArray(r.ops)))throw {code:"invalid_json"};
      if(ctl.signal.aborted)throw {code:"cancelled"};
      onStep(T("Changing the presentation…"));askRunOps(r.ops||[],log);reply=typeof r.reply==="string"?r.reply:""}
  }catch(e){err=e||{code:"unknown"};if(e?.text&&!reply)reply=e.text}
  finally{if(aiCtl===ctl)aiCtl=null;ASK.ctl=null;askBusy(false)}
  const applied=log.filter(r=>r.ok&&!r.nav);
  if(applied.length){hist.u.push(snap);if(hist.u.length>100)hist.u.shift();hist.r=[];updUndo();setSel([]);changed(true);if(!$("sorter").hidden)renderSorter();$("deckTitle").value=deck.title}
  else if(log.some(r=>r.nav)){setSel([]);renderRail();renderStage()}
  bubble.classList.remove("wait");
  const cancelled=err&&(err.code==="cancelled"||err.name==="AbortError"||ctl.signal.aborted);
  if(err){bubble.classList.toggle("err",!cancelled);
    const msg=cancelled?T(applied.length?"Stopped. The changes already made are listed below; Undo takes them back.":"Stopped. Nothing was changed."):T(ERR[err.code]||"Claude couldn't finish that. Try again.")+(applied.length?" "+T("The changes already made are listed below; Undo takes them back."):"");
    bubble.textContent=(reply&&!cancelled?reply+"\n\n":"")+msg;
    if(err.code==="images_unavailable"||err.code==="image_rejected")window.ASKX?.refresh();
    if(err.code==="not_granted"||err.code==="sampling_disabled"){sample=null;updAI()}
    else if(!cancelled){const rb=document.createElement("button");rb.className="btn sm";rb.textContent=T("Try again");rb.style.marginTop="6px";rb.onclick=()=>{rb.remove();askSend(text,{att})};const w=askEl("aretry");w.removeAttribute("data-no-i18n");w.append(rb)}}
  else{const claims=!applied.length&&!log.length;bubble.textContent=reply.trim()||T(applied.length?"Done.":"I couldn't do that here.");void claims}
  let note=truncated?T("Claude's answer was cut short. Only the changes listed here were applied."):null;
  askCard(log,snap,note);
  if(att&&AX)AX.commit(att);
  ASK.turns.push({role:"user",text:text.slice(0,600)+(att&&att.names.length?` [attached: ${att.names.join(", ")}]`:"")},{role:"assistant",text:(reply.trim().slice(0,400)||"(no reply)")+(applied.length?` [applied: ${applied.map(r=>r.did).join("; ").slice(0,500)}]`:" [no changes applied]")});
  $("askLog").scrollTop=1e9;setTimeout(()=>$("askIn").focus(),30);
}
function wireAsk(){$("askClose").onclick=closeAsk;$("askNew").onclick=()=>{if(ASK.busy){toast(T("Claude is still working. Press Stop first."));return}ASK.turns=[];window.ASKX?.reset();askIntro();$("askIn").focus()};
  $("askSend").onclick=()=>{if(ASK.busy)askAbort();else askSend()};
  const inp=$("askIn");inp.addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"&&!e.shiftKey&&!e.altKey){e.preventDefault();if(!ASK.busy)askSend()}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();if(ASK.busy)askAbort();else closeAsk()}});
  inp.addEventListener("input",()=>{inp.style.height="auto";inp.style.height=Math.min(140,inp.scrollHeight+2)+"px"})}
/* ---------- start ---------- */
defineCommands();defineWebCommands();installWrappers();buildGalleries();wireRibbon();wireTell();wireAsk();wireWeb();
$("brand").lastChild.textContent=__t("PowerPoint AI Alt","PowerPoint AI 替代");
if(__ZH){for(const e of document.querySelectorAll("[data-zh]"))e.textContent=e.dataset.zh;for(const e of document.querySelectorAll("[data-zht]")){e.title=e.dataset.zht;e.setAttribute("aria-label",e.dataset.zht)}}
function altReady(){ /* called once capabilities are known */ if(!$("ask").hidden)askIntro();for(const b of document.querySelectorAll("#ribbon .rb.ai,#askBtn"))b.title=b.title+(sample?"":" — "+T("needs the Claude app"));ribbonSync()}
if(window.__capsReady)altReady();
