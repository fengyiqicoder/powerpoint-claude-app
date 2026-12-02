# Independent QA r1 (2026-12-01). exec'd at the end of build.py.
# .pptx: the title / subtitle / body text of app-made slides is written as real placeholders (p:ph), so PowerPoint
# recognises the slide title (outline, accessibility checker, Designer, layout changes) instead of seeing plain text boxes.
rep('''    const doc=xml(x);
    {const seen=new Set();''', '''    const doc=xml(x);
    if(s.layout!=="free")for(const [pp,ty,ix] of [["title","title",null],["subtitle","subTitle","1"],["bullets",null,"1"]]){const sp=shapeByName(doc,"smel:"+pp);if(!sp)continue;const nv=[...sp.getElementsByTagName("*")].find(n=>n.localName==="nvPr");if(!nv||[...nv.children].some(n=>n.localName==="ph"))continue;const ph=doc.createElementNS("http://schemas.openxmlformats.org/presentationml/2006/main","p:ph");if(ty)ph.setAttribute("type",ty);if(ix)ph.setAttribute("idx",ix);nv.insertBefore(ph,nv.firstChild)}
    {const seen=new Set();''')
# Office Theme sizes as PowerPoint's: slide titles 44 pt, body text 28 pt (the layouts were written in px = 0.75 pt)
rep('''  if(th.id==="office")for(const e of E)if((e.k==="text"||e.k==="list")&&e.ph){''', '''  if(th.id==="office")for(const e of E){if(e.k==="list"||(e.k==="text"&&e.path?.[0]==="title"&&L!=="title"&&L!=="section")){e.size=Math.round(e.size*400/3)/100;if(e.k==="text")e.bold=false}}
  if(th.id==="office")for(const e of E)if((e.k==="text"||e.k==="list")&&e.ph){''')
# QA r1 fixer: placeholders turned into real objects (s.phConv lists the converted layout paths; build0 no longer draws them)
rep('''  if(th.id==="office")for(const e of E){if(e.k==="list"''', '''  if(s.phConv&&s.phConv.length)for(let i=E.length-1;i>=0;i--){const e=E[i];if(e.path&&(e.k==="text"||e.k==="list")&&s.phConv.includes(e.path.join(".")))E.splice(i,1)}
  if(th.id==="office")for(const e of E){if(e.k==="list"''')
# .pptx: converted placeholders (objects with phPath) are written as placeholders too
rep('''    {const seen=new Set();let mx=maxCId(doc);''', '''    if(s.layout!=="free"){let ix=2;for(const o of (s.objs||[]).filter(o=>o.phPath)){const sp=shapeByName(doc,"smobj:"+o.id);if(!sp)continue;const nv=[...sp.getElementsByTagName("*")].find(n=>n.localName==="nvPr");if(!nv||[...nv.children].some(n=>n.localName==="ph"))continue;const ph=doc.createElementNS("http://schemas.openxmlformats.org/presentationml/2006/main","p:ph");if(o.phPath==="title")ph.setAttribute("type","title");else if(o.phPath==="subtitle"){ph.setAttribute("type","subTitle");ph.setAttribute("idx","1")}else ph.setAttribute("idx",o.phPath==="bullets"?"1":String(ix++));nv.insertBefore(ph,nv.firstChild)}}
    {const seen=new Set();let mx=maxCId(doc);''')
