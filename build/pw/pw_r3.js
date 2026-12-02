/* ===== Independent QA r3 (2026-12-02): real slide layouts in the .pptx =====
   pptxgenjs writes one empty layout "DEFAULT"; PowerPoint's New Slide / Layout then offer nothing useful.
   After the package is built, the layout part is replaced by one layout per app layout (PowerPoint's Office Theme names
   for the nine Office layouts, this app's names for its seven own), each with real placeholders (type / idx as in
   PowerPoint) at the app's positions, fonts, sizes and colours for the current theme and slide size. Every app-made slide
   points at its own layout, its placeholders carry the layout's type / idx, and empty placeholders are written too
   (with their position, so they also work after a merge into an imported file). Deleted placeholders stay deleted. */
const PW_LTYPE={title:"title",bullets:"obj",section:"secHead","two-col":"twoObj",comparison:"twoTxTwoObj","title-only":"titleOnly",blank:"blank",caption:"objTx",image:"picTx"};
/* layout id -> [[path, ph type (null = content), idx (null = none)]] in drawing order */
function pwPhMap(id){
  const T=["title","title",null];
  switch(id){
    case "title":return [["title","ctrTitle",null],["subtitle","subTitle",1]];
    case "bullets":case "chart":return [T,["bullets",null,1]];
    case "section":return [T,["subtitle","body",1]];
    case "two-col":return [T,["cols.0.bullets",null,1],["cols.1.bullets",null,2],["cols.0.heading","body",13],["cols.1.heading","body",14]];
    case "comparison":return [T,["cols.0.heading","body",1],["cols.0.bullets",null,2],["cols.1.heading","body",3],["cols.1.bullets",null,4]];
    case "title-only":case "table":return [T];
    case "blank":return [];
    case "caption":return [T,["bullets",null,1],["subtitle","body",2]];
    case "image":return [T,["@pic","pic",1],["subtitle","body",2],["bullets","body",3]];
    case "quote":return [["quote","body",1],["by","body",2]];
    case "big-number":return [T,["stat","body",1],["statLabel","body",2],["subtitle","body",3]];
    case "closing":return [T,["subtitle","body",1]];
    case "timeline":{const r=[T];for(let i=0;i<4;i++)r.push([`items.${i}.title`,"body",1+i*2],[`items.${i}.text`,"body",2+i*2]);return r}
    case "cards":{const r=[T];for(let i=0;i<3;i++)r.push([`items.${i}.title`,"body",1+i*2],[`items.${i}.text`,"body",2+i*2]);return r}
  }
  return [T];
}
function pwSlideLayoutId(s){if(!s||s.layout==="free")return "blank";const id=s.pwLayout||s.layout;return PW_LAYOUTS.some(x=>x[0]===id)?id:"bullets"}
function pwSampleSlide(id){const eng=id==="caption"?"image":id;const s=blankSlide(["title-only","blank"].includes(id)?"bullets":eng);if(id==="title-only"||id==="blank"||id==="caption")s.pwLayout=id;if(id==="title-only"||id==="blank")s.layout=id;return s}
/* drawn placeholder elements of a slide (or a sample slide) by path */
function pwPhEls(s,t){let E=[];try{E=build({...s,phConv:[]},t)}catch{try{E=build0({...s,phConv:[]},t)}catch{}}const m={};
  for(const e of E){if(e.path&&(e.k==="text"||e.k==="list"))m[e.path.join(".")]=e;if(e.k==="image"&&!m["@pic"])m["@pic"]=e}
  if(!m["@pic"]){const ic=E.find(e=>e.k==="icon"&&e.path&&e.path[0]==="icon");if(ic)m["@pic"]={x:80,y:96,w:Math.max(200,ic.x*2+ic.w-160),h:Math.max(200,H-192)}}
  return m}
const pwE=v=>Math.round((+v||0)*9525);
const pwHex=c=>{const h=String(c||"").replace("#","").toUpperCase();return /^[0-9A-F]{6}$/.test(h)?h:null};
function pwPhXml(id,name,ph,e,txt,opts={}){const [path,type,idx]=ph;const pa=`${type?` type="${type}"`:""}${idx!=null?` idx="${idx}"`:""}${opts.prompt?' hasCustomPrompt="1"':""}`;
  const xf=e?`<a:xfrm><a:off x="${pwE(e.x)}" y="${pwE(e.y)}"/><a:ext cx="${pwE(Math.max(1,e.w))}" cy="${pwE(Math.max(1,e.h))}"/></a:xfrm>`:"";
  if(type==="pic")return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${esc(name)}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph${pa}/></p:nvPr></p:nvSpPr><p:spPr>${xf}</p:spPr>${opts.layout?`<p:txBody><a:bodyPr/><a:lstStyle><a:lvl1pPr marL="0" indent="0"><a:buNone/><a:defRPr sz="2000"/></a:lvl1pPr></a:lstStyle><a:p><a:r><a:rPr lang="en-US"/><a:t>${esc(txt||"")}</a:t></a:r></a:p></p:txBody>`:""}</p:sp>`;
  let lst="<a:lstStyle/>",body="<a:bodyPr/>";
  if(opts.layout&&e){const sz=Math.round((+e.size||24)*.75*100);const col=pwHex(e.color);const al={center:"ctr",right:"r",justify:"just"}[e.align]||"l";const an={middle:"ctr",bottom:"b"}[e.valign]||"t";
    const isList=e.k==="list"&&type!=="body"||type===null;
    body=`<a:bodyPr lIns="0" tIns="0" rIns="0" bIns="0" anchor="${an}"><a:normAutofit/></a:bodyPr>`;
    const rp=`<a:defRPr sz="${Math.max(100,Math.min(400000,sz))}"${e.bold?' b="1"':' b="0"'}${e.italic?' i="1"':""}>${col?`<a:solidFill><a:srgbClr val="${col}"/></a:solidFill>`:""}${e.font?`<a:latin typeface="${esc(e.font)}"/><a:ea typeface="${esc(e.font)}"/><a:cs typeface="${esc(e.font)}"/>`:""}</a:defRPr>`;
    lst=`<a:lstStyle><a:lvl1pPr algn="${al}"${isList?"":' marL="0" indent="0"'}>${isList?"":"<a:buNone/>"}${rp}</a:lvl1pPr></a:lstStyle>`}
  const p=opts.layout?`<a:p><a:r><a:rPr lang="en-US" dirty="0"/><a:t>${esc(txt||"")}</a:t></a:r></a:p>`:`<a:p><a:endParaRPr lang="en-US" dirty="0"/></a:p>`;
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${esc(name)}"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph${pa}/></p:nvPr></p:nvSpPr><p:spPr>${xf}</p:spPr><p:txBody>${body}${lst}${p}</p:txBody></p:sp>`}
function pwPhName(ph,n){const [path,type]=ph;return (type==="title"||type==="ctrTitle"?"Title":type==="subTitle"?"Subtitle":type==="pic"?"Picture Placeholder":type==="body"?"Text Placeholder":"Content Placeholder")+" "+n}
function pwLayoutXml(id,name,t){const s=pwSampleSlide(id);const els=pwPhEls(s,t);let n=1;const sps=[];
  for(const ph of pwPhMap(id)){const e=els[ph[0]];if(!e)continue;n++;const hint=ph[0]==="@pic"?__tr("Picture"):__tr(e.ph||"Click to add text");sps.push(pwPhXml(n,pwPhName(ph,n-1),ph,e,hint,{layout:true,prompt:true}))}
  const ty=PW_LTYPE[id];const bg=pwHex(t.bg);
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n<p:sldLayout xmlns:a="${NS_A}" xmlns:r="${NS_R}" xmlns:p="${NS_P}"${ty?` type="${ty}"`:""} preserve="1"><p:cSld name="${esc(name)}">${bg?`<p:bg><p:bgPr><a:solidFill><a:srgbClr val="${bg}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>`:""}<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${sps.join("")}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`}
/* slide side: placeholder type / idx from the layout map; empty placeholders written; returns the layout number */
function pwFixSlidePh(doc,s,t){const id=pwSlideLayoutId(s);if(s.layout==="free")return id;const map=pwPhMap(id);const P="http://schemas.openxmlformats.org/presentationml/2006/main";
  const tree=byTag(doc,"spTree")[0];if(!tree)return id;let mx=maxCId(doc);const els=pwPhEls(s,t);const conv=s.phConv||[];
  const setPh=(sp,ph)=>{const nv=[...sp.getElementsByTagName("*")].find(n=>n.localName==="nvPr");if(!nv)return;for(const o of [...nv.children])if(o.localName==="ph")o.remove();const e=doc.createElementNS(P,"p:ph");if(ph[1])e.setAttribute("type",ph[1]);if(ph[2]!=null)e.setAttribute("idx",String(ph[2]));nv.insertBefore(e,nv.firstChild)};
  const done=new Set();
  for(const ph of map){const path=ph[0];if(path==="@pic")continue;
    const o=(s.objs||[]).find(o=>o.phPath===path);let sp=o?shapeByName(doc,"smobj:"+o.id):shapeByName(doc,"smel:"+path);
    if(sp&&sp.localName==="sp"){setPh(sp,ph);done.add(path);continue}
    if(conv.includes(path)&&!o)continue; /* the person deleted this placeholder */
    /* an empty converted placeholder is not written by the object writer: write it empty at the object's place */
    const e=o?(o.rot?null:{x:o.x,y:o.y,w:o.w,h:o.h}):els[path];if(!e)continue;
    const x=xml(`<r xmlns:a="${NS_A}" xmlns:p="${P}">${pwPhXml(++mx,pwPhName(ph,mx-1),ph,e,"")}</r>`).documentElement.firstElementChild;
    const ext=kid(tree,"extLst");tree.insertBefore(doc.importNode(x,true),ext||null);done.add(path)}
  /* a converted placeholder path that this layout does not have (after a layout change): keep it as ordinary text */
  for(const sp of byTag(doc,"sp")){const nm=cNvPrOf(sp)?.getAttribute("name")||"";const ph=byTag(sp,"ph")[0];if(!ph)continue;const path=nm.startsWith("smel:")?nm.slice(5):nm.startsWith("smobj:")?(s.objs||[]).find(o=>"smobj:"+o.id===nm)?.phPath:null;
    if(path!=null&&!done.has(path))ph.remove()}
  return id}
{const fx0=fixPptx;fixPptx=async function(buf,meta){const out=await fx0(buf,meta);try{return await pwLayoutsPkg(out)}catch(e){console.error("layouts",e);return out}}}
async function pwLayoutsPkg(buf){const Z=await waitFor(()=>window.JSZip,"Zip library");const zip=await Z.loadAsync(buf);const t=th();
  const mp="ppt/slideMasters/slideMaster1.xml",mr="ppt/slideMasters/_rels/slideMaster1.xml.rels";if(!zip.file(mp)||!zip.file(mr))return buf;
  const ids=PW_LAYOUTS.map(x=>x[0]);const num={};ids.forEach((id,i)=>num[id]=i+1);
  for(const name of Object.keys(zip.files).filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n))){const idx=+name.match(/(\d+)\.xml$/)[1]-1;const s=deck.slides[idx];if(!s)continue;
    const doc=xml(await zip.file(name).async("string"));const id=pwFixSlidePh(doc,s,t);try{pwFixFreePh(doc,s)}catch(e){console.warn("free ph",e)}zip.file(name,ser(doc));
    const rp=name.replace("ppt/slides/","ppt/slides/_rels/")+".rels";const rf=zip.file(rp);if(rf){let r=await rf.async("string");r=r.replace(/Target="\.\.\/slideLayouts\/slideLayout\d+\.xml"/,`Target="../slideLayouts/slideLayout${num[id]}.xml"`);zip.file(rp,r)}}
  for(const n of Object.keys(zip.files).filter(n=>/^ppt\/slideLayouts\//.test(n)))zip.remove(n);
  let ct=await zip.file("[Content_Types].xml").async("string");ct=ct.replace(/<Override PartName="\/ppt\/slideLayouts\/[^"]+"[^>]*\/>/g,"");
  let rels=await zip.file(mr).async("string");rels=rels.replace(/<Relationship [^>]*Type="[^"]*\/slideLayout"[^>]*\/>/g,"");
  const lst=[];
  ids.forEach((id,i)=>{const n=i+1;const nm=PW_LAYOUTS[i][1];zip.file(`ppt/slideLayouts/slideLayout${n}.xml`,pwLayoutXml(id,nm,t));
    zip.file(`ppt/slideLayouts/_rels/slideLayout${n}.xml.rels`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`);
    ct=ct.replace("</Types>",`<Override PartName="/ppt/slideLayouts/slideLayout${n}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/></Types>`);
    rels=rels.replace("</Relationships>",`<Relationship Id="rIdL${n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout${n}.xml"/></Relationships>`);
    lst.push(`<p:sldLayoutId id="${2147483649+i}" r:id="rIdL${n}"/>`)});
  zip.file("[Content_Types].xml",ct);zip.file(mr,rels);
  let m=await zip.file(mp).async("string");m=m.replace(/<p:sldLayoutIdLst>[\s\S]*?<\/p:sldLayoutIdLst>/,`<p:sldLayoutIdLst>${lst.join("")}</p:sldLayoutIdLst>`);zip.file(mp,m);
  return await zip.generateAsync({type:"arraybuffer",compression:"DEFLATE",mimeType:"application/vnd.openxmlformats-officedocument.presentationml.presentation"})}
/* QA r3: a layout change turns converted placeholders back into layout text before its undo step was taken, so Undo
   brought the slide back without the moved / resized / filled placeholders. The undo step now holds the deck as it was. */
{const sl1=pwSetLayout;pwSetLayout=function(id){const pre=typeof deck!=="undefined"&&deck?JSON.stringify(deck):null;const top=hist.u[hist.u.length-1];const r=sl1(id);if(pre&&hist.u.length&&hist.u[hist.u.length-1]!==top)hist.u[hist.u.length-1]=pre;return r}}
/* QA r3: a single click in a table cell puts the caret in that cell, as in PowerPoint (before: the first click only
   selected the table, the text needed a second click). The outer 4 px of the table still select / move it. */
{const ce1=clickEdits;clickEdits=function(e,hit){if(ce1(e,hit))return true;if(painter||eraseMode||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return false;const o=hit?._o;if(o?.k!=="table")return false;
  const td=document.elementFromPoint(e.clientX,e.clientY)?.closest?.("td[contenteditable]");if(!td||!hit.contains(td))return false;const R=hit.getBoundingClientRect(),m=4;
  return e.clientX-R.left>m&&R.right-e.clientX>m&&e.clientY-R.top>m&&R.bottom-e.clientY>m}}
/* QA r3: slides of an opened PowerPoint file keep which placeholder each text came from (type / idx), so a slide added from
   one of the file's layouts, or an edited slide that has to be rebuilt, is saved with real placeholders again (title,
   content, text...), including the empty ones, instead of plain text boxes / nothing. */
{const rf0=readFreeText;readFreeText=function(n,...a){const t=rf0.call(this,n,...a);try{const ph=t&&n&&byTag(n,"ph")[0];if(ph){t.phT=ph.getAttribute("type")||"obj";const ix=ph.getAttribute("idx");if(ix!=null)t.phI=+ix}}catch{}return t}}
function pwFixFreePh(doc,s){if(s.layout!=="free"||!s.free?.els||!deck.src?.fileId)return;const P="http://schemas.openxmlformats.org/presentationml/2006/main";const tree=byTag(doc,"spTree")[0];if(!tree)return;
  const used=new Set(byTag(doc,"ph").map(ph=>`${ph.getAttribute("type")||"obj"}:${ph.getAttribute("idx")||0}`));let mx=maxCId(doc);
  const cands=byTag(doc,"sp").filter(sp=>!byTag(sp,"ph").length&&kid(sp,"txBody"));
  const xf=sp=>{const o=byTag(sp,"off")[0],e=byTag(sp,"ext")[0];return o&&e?{x:+o.getAttribute("x"),y:+o.getAttribute("y"),w:+e.getAttribute("cx"),h:+e.getAttribute("cy")}:null};
  for(const e of s.free.els){if(e.k!=="ftext"||e.del||e.deco||!e.phT||["dt","ftr","sldNum","hdr","pic"].includes(e.phT))continue;const key=`${e.phT}:${e.phI||0}`;if(used.has(key))continue;
    const want={x:pwE(e.x),y:pwE(e.y),w:pwE(e.w),h:pwE(e.h)};const tol=2*9525;
    const sp=cands.find(sp=>{const b=xf(sp);return b&&Math.abs(b.x-want.x)<tol&&Math.abs(b.y-want.y)<tol&&Math.abs(b.w-want.w)<tol});
    const ph=[null,e.phT==="obj"?null:e.phT,e.phI??null];
    if(sp){cands.splice(cands.indexOf(sp),1);const nv=[...sp.getElementsByTagName("*")].find(n=>n.localName==="nvPr");if(!nv)continue;const el=doc.createElementNS(P,"p:ph");if(ph[1])el.setAttribute("type",ph[1]);if(ph[2]!=null)el.setAttribute("idx",String(ph[2]));nv.insertBefore(el,nv.firstChild);used.add(key);continue}
    if((e.paras||[]).some(q=>stripTags(q.html||"").trim()))continue; /* has text but was not found: leave as written */
    const x=xml(`<r xmlns:a="${NS_A}" xmlns:p="${P}">${pwPhXml(++mx,(e.role==="title"?"Title ":"Placeholder ")+(mx-1),ph,e,"")}</r>`).documentElement.firstElementChild;
    const ext=kid(tree,"extLst");tree.insertBefore(doc.importNode(x,true),ext||null);used.add(key)}}
