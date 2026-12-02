# ---------- paragraph format on layout placeholders (slide.pf) and on text from a .pptx ----------
rep('''.sl .ls>div::before{content:"";position:absolute;left:.12em;top:.5em;width:.3em;height:.3em;border-radius:50%;background:var(--ac)}''',
    '''.sl .ls>div::before{content:"";position:absolute;left:.12em;top:.5em;width:.3em;height:.3em;border-radius:50%;background:var(--ac)}
.sl .ls.l-none>div{padding-left:0}.sl .ls.l-none>div::before{display:none}
.sl .ls.l-num{counter-reset:pfn}.sl .ls.l-num>div{counter-increment:pfn;padding-left:1.5em}.sl .ls.l-num>div::before{content:counter(pfn) ".";background:none;width:auto;height:auto;border-radius:0;top:0;left:0;color:var(--ac);font-weight:600}
.sl .tx.l-bul,.sl .tx.l-num{position:relative;padding-left:1.1em}.sl .tx.l-bul::before{content:"";position:absolute;left:.12em;top:.5em;width:.3em;height:.3em;border-radius:50%;background:var(--ac)}.sl .tx.l-num::before{content:"1.";position:absolute;left:0;top:0;color:var(--ac);font-weight:600}''')
rep('''function build(s,th){''', '''const PF_AL=["left","center","right","justify"],PF_LIST=["bul","num","none"],PF_VA=["top","middle","bottom"];
function applyPf(s,E){if(!s.pf||typeof s.pf!=="object"||s.layout==="free")return E;for(const e of E){if(!e.path||(e.k!=="text"&&e.k!=="list"))continue;const f=s.pf[e.path.join(".")];if(!f||typeof f!=="object")continue;
  if(PF_AL.includes(f.align))e.align=f.align;const ls=+f.ls;if(isFinite(ls)&&ls>=.5&&ls<=5&&ls!==1){e.lh=+(e.lh*ls).toFixed(3);e.ls=ls}if(PF_LIST.includes(f.list))e.lst=f.list;if(PF_VA.includes(f.valign))e.valign=f.valign}return E}
function build(s,th){return applyPf(s,build9(s,th))}
function build9(s,th){''')
rep('''t.className=e.k==="list"?"ls":"tx";''', '''t.className=e.k==="list"?"ls":"tx";if(e.lst&&PF_LIST.includes(e.lst))t.classList.add("l-"+e.lst);''')
rep('''if(ri===0){o.bullet={indent:Math.round(pt*1.05)};o.paraSpaceAfter=+(pt*.42).toFixed(1)}''',
    '''if(ri===0){o.bullet=e.lst==="none"?false:e.lst==="num"?{type:"number",indent:Math.round(pt*1.5)}:{indent:Math.round(pt*1.05)};o.paraSpaceAfter=+(pt*.42).toFixed(1)}''')
rep('''runs=rs.map(r=>({text:r.text,options:{...base,...runOpts(r,pt),bold:base.bold||r.b,italic:base.italic||r.i}}))}''',
    '''runs=rs.map(r=>({text:r.text,options:{...base,...runOpts(r,pt),bold:base.bold||r.b,italic:base.italic||r.i}}));if(runs[0]&&(e.lst==="bul"||e.lst==="num"))runs[0].options.bullet=e.lst==="num"?{type:"number"}:{indent:Math.round(pt*1.05)}}''')
rep('''for(const k of["objs","anims","comments","bgo","hideMaster","transition","orig","imageAlt"])''', '''for(const k of["objs","anims","comments","bgo","hideMaster","transition","orig","imageAlt","pf"])''')
rep('''if(tplPara&&para.align&&para.align!==tplPara.align){if(!pPr){pPr=doc.createElementNS(NS_A,"a:pPr");P2.prepend(pPr)}pPr.setAttribute("algn",{left:"l",center:"ctr",right:"r",justify:"just"}[para.align]||"l")}''',
    '''if(tplPara&&para.align&&para.align!==tplPara.align){if(!pPr){pPr=doc.createElementNS(NS_A,"a:pPr");P2.prepend(pPr)}pPr.setAttribute("algn",{left:"l",center:"ctr",right:"r",justify:"just"}[para.align]||"l")}
      if(tplPara){const want=para.num?"num":para.bullet?"bul":"none",had=tplPara.num?"num":tplPara.bullet?"bul":"none";
        if(want!==had){if(!pPr){pPr=doc.createElementNS(NS_A,"a:pPr");P2.prepend(pPr)}for(const c of [...pPr.children])if(/^bu(None|AutoNum|Char|Blip)$/.test(c.localName))c.remove();
          const nb=A_(doc,want==="none"?"buNone":want==="num"?"buAutoNum":"buChar");if(want==="num")nb.setAttribute("type","arabicPeriod");if(want==="bul")nb.setAttribute("char","•");pprInsert(pPr,nb);
          if(want!=="none"&&!pPr.getAttribute("marL")){pPr.setAttribute("marL","342900");pPr.setAttribute("indent","-342900")}}
        const l1=para.ls||1,l0=tplPara.ls||1;if(Math.abs(l1-l0)>.001){if(!pPr){pPr=doc.createElementNS(NS_A,"a:pPr");P2.prepend(pPr)}for(const c of [...pPr.children])if(c.localName==="lnSpc")c.remove();if(l1!==1){const ln=A_(doc,"lnSpc"),pc=A_(doc,"spcPct");pc.setAttribute("val",String(Math.round(l1*100000)));ln.append(pc);pprInsert(pPr,ln)}}}''')
rep('''for(const e of s.free.els){if(e.k!=="ftext"||e.src==null||e.src<0||e.del)continue;if(hashStr(JSON.stringify(e.paras))===e.h0)continue;''',
    '''for(const e of s.free.els){if(e.k!=="ftext"||e.src==null||e.src<0||e.del||e.va0===undefined||e.va0===(e.valign||"top"))continue;const sp=sps[e.src],bp=sp&&kidPath(sp,"txBody","bodyPr");if(bp)bp.setAttribute("anchor",{top:"t",middle:"ctr",bottom:"b"}[e.valign]||"t")}
  for(const e of s.free.els){if(e.k!=="ftext"||e.src==null||e.src<0||e.del)continue;if(hashStr(JSON.stringify(e.paras))===e.h0)continue;''')
rep('''function A_(doc,n){return doc.createElementNS(NS_A,"a:"+n)}''', '''function A_(doc,n){return doc.createElementNS(NS_A,"a:"+n)}
const PPR_ORDER=["lnSpc","spcBef","spcAft","buClrTx","buClr","buSzTx","buSzPct","buSzPts","buFontTx","buFont","buNone","buAutoNum","buChar","buBlip","tabLst","defRPr","extLst"];
function pprInsert(pPr,n){const k=PPR_ORDER.indexOf(n.localName);const before=[...pPr.children].find(c=>PPR_ORDER.indexOf(c.localName)>k);pPr.insertBefore(n,before||null)}''')
rep('''P.list=deck.slides.map((s,i)=>i).filter(i=>!deck.slides[i].hidden||i===from);''', '''P.list=present.only?.length?present.only.filter(i=>i>=0&&i<deck.slides.length):deck.slides.map((s,i)=>i).filter(i=>!deck.slides[i].hidden||i===from);''')
# import: read line spacing (spcPct) and auto-numbering so they show and survive a round trip
rep('''for(const c of p.children){const n=c.localName;if(n==="buNone")o.bullet=false;else if(n==="buChar"||n==="buAutoNum"||n==="buBlip")o.bullet=true;else if(n==="defRPr")rprProps(c,C,o)}return o}''',
    '''for(const c of p.children){const n=c.localName;if(n==="buNone"){o.bullet=false;o.num=false}else if(n==="buChar"||n==="buAutoNum"||n==="buBlip"){o.bullet=true;o.num=n==="buAutoNum"}else if(n==="lnSpc"){const pc=kid(c,"spcPct");const v=pc?+pc.getAttribute("val")/100000:NaN;if(v>=.5&&v<=5)o.ls=+v.toFixed(2)}else if(n==="defRPr")rprProps(c,C,o)}return o}''')
rep('''paras.push({html,pt:o.sz,size:+(o.sz*scale*12700*C.S).toFixed(1),color:o.color,b:!!o.b,i:!!o.i,align:o.align,bullet:!!o.bullet&&!!stripTags(html).trim(),lvl,font:o.font});''',
    '''paras.push({html,pt:o.sz,size:+(o.sz*scale*12700*C.S).toFixed(1),color:o.color,b:!!o.b,i:!!o.i,align:o.align,bullet:!!o.bullet&&!!stripTags(html).trim(),lvl,font:o.font,...(o.num&&o.bullet&&stripTags(html).trim()?{num:true}:{}),...(o.ls&&o.ls!==1?{ls:o.ls}:{})});''')
# Cmd/Ctrl+Return in a comment or reply box posts it; it must not also start the slide show
rep('''if(mod&&k==="Enter"){e.preventDefault();present(cur);return}''', '''if(mod&&k==="Enter"&&!e.defaultPrevented&&!e.target.closest?.("textarea,input")){e.preventDefault();present(cur);return}''')
