/* PW layer: PowerPoint preset shapes. Display name (PowerPoint for the web Shapes gallery) -> OOXML preset
   (prstGeom prst=...), and an SVG path for each preset drawn here (close to PowerPoint's default adjust values).
   The .pptx keeps the preset name, so PowerPoint draws its own geometry. */
const PW_SHAPES=[
 ["Lines",[["Line","line"],["Arrow","arrow"],["Double Arrow","dblArrow"],["Elbow Connector","bentConnector3"],["Elbow Arrow Connector","bentConnector3:a"],["Elbow Double-Arrow Connector","bentConnector3:aa"],["Curved Connector","curvedConnector3"],["Curved Arrow Connector","curvedConnector3:a"],["Curved Double-Arrow Connector","curvedConnector3:aa"]]],
 ["Rectangles",[["Rectangle","rect"],["Rounded Rectangle","roundRect"],["Snip Single Corner Rectangle","snip1Rect"],["Snip Same Side Corner Rectangle","snip2SameRect"],["Snip Diagonal Corner Rectangle","snip2DiagRect"],["Snip and Round Single Corner Rectangle","snipRoundRect"],["Round Single Corner Rectangle","round1Rect"],["Round Same Side Corner Rectangle","round2SameRect"],["Round Diagonal Corner Rectangle","round2DiagRect"]]],
 ["Basic Shapes",[["Text Box","textbox"],["Oval","ellipse"],["Isosceles Triangle","triangle"],["Right Triangle","rtTriangle"],["Parallelogram","parallelogram"],["Trapezoid","trapezoid"],["Diamond","diamond"],["Regular Pentagon","pentagon"],["Hexagon","hexagon"],["Heptagon","heptagon"],["Octagon","octagon"],["Decagon","decagon"],["Dodecagon","dodecagon"],["Pie","pie"],["Chord","chord"],["Teardrop","teardrop"],["Frame","frame"],["Half Frame","halfFrame"],["L-Shape","corner"],["Diagonal Stripe","diagStripe"],["Cross","plus"],["Plaque","plaque"],["Can","can"],["Cube","cube"],["Bevel","bevel"],["Donut","donut"],["\"No\" Symbol","noSmoking"],["Block Arc","blockArc"],["Folded Corner","foldedCorner"],["Smiley Face","smileyFace"],["Heart","heart"],["Lightning Bolt","lightningBolt"],["Sun","sun"],["Moon","moon"],["Cloud","cloud"],["Arc","arc"],["Double Bracket","bracketPair"],["Double Brace","bracePair"],["Left Bracket","leftBracket"],["Right Bracket","rightBracket"],["Left Brace","leftBrace"],["Right Brace","rightBrace"]]],
 ["Block Arrows",[["Right Arrow","rightArrow"],["Left Arrow","leftArrow"],["Up Arrow","upArrow"],["Down Arrow","downArrow"],["Left-Right Arrow","leftRightArrow"],["Up-Down Arrow","upDownArrow"],["Quad Arrow","quadArrow"],["Left-Right-Up Arrow","leftRightUpArrow"],["Bent Arrow","bentArrow"],["U-Turn Arrow","uturnArrow"],["Left-Up Arrow","leftUpArrow"],["Bent-Up Arrow","bentUpArrow"],["Curved Right Arrow","curvedRightArrow"],["Curved Left Arrow","curvedLeftArrow"],["Curved Up Arrow","curvedUpArrow"],["Curved Down Arrow","curvedDownArrow"],["Striped Right Arrow","stripedRightArrow"],["Notched Right Arrow","notchedRightArrow"],["Pentagon","homePlate"],["Chevron","chevron"],["Right Arrow Callout","rightArrowCallout"],["Down Arrow Callout","downArrowCallout"],["Left Arrow Callout","leftArrowCallout"],["Up Arrow Callout","upArrowCallout"],["Left-Right Arrow Callout","leftRightArrowCallout"],["Quad Arrow Callout","quadArrowCallout"],["Circular Arrow","circularArrow"]]],
 ["Equation Shapes",[["Plus","mathPlus"],["Minus","mathMinus"],["Multiply","mathMultiply"],["Division","mathDivide"],["Equal","mathEqual"],["Not Equal","mathNotEqual"]]],
 ["Flowchart",[["Flowchart: Process","flowChartProcess"],["Flowchart: Alternate Process","flowChartAlternateProcess"],["Flowchart: Decision","flowChartDecision"],["Flowchart: Data","flowChartInputOutput"],["Flowchart: Predefined Process","flowChartPredefinedProcess"],["Flowchart: Internal Storage","flowChartInternalStorage"],["Flowchart: Document","flowChartDocument"],["Flowchart: Multidocument","flowChartMultidocument"],["Flowchart: Terminator","flowChartTerminator"],["Flowchart: Preparation","flowChartPreparation"],["Flowchart: Manual Input","flowChartManualInput"],["Flowchart: Manual Operation","flowChartManualOperation"],["Flowchart: Connector","flowChartConnector"],["Flowchart: Off-page Connector","flowChartOffpageConnector"],["Flowchart: Card","flowChartPunchedCard"],["Flowchart: Punched Tape","flowChartPunchedTape"],["Flowchart: Summing Junction","flowChartSummingJunction"],["Flowchart: Or","flowChartOr"],["Flowchart: Collate","flowChartCollate"],["Flowchart: Sort","flowChartSort"],["Flowchart: Extract","flowChartExtract"],["Flowchart: Merge","flowChartMerge"],["Flowchart: Stored Data","flowChartOnlineStorage"],["Flowchart: Delay","flowChartDelay"],["Flowchart: Sequential Access Storage","flowChartMagneticTape"],["Flowchart: Magnetic Disk","flowChartMagneticDisk"],["Flowchart: Direct Access Storage","flowChartMagneticDrum"],["Flowchart: Display","flowChartDisplay"]]],
 ["Stars and Banners",[["Explosion 1","irregularSeal1"],["Explosion 2","irregularSeal2"],["4-Point Star","star4"],["5-Point Star","star5"],["6-Point Star","star6"],["7-Point Star","star7"],["8-Point Star","star8"],["10-Point Star","star10"],["12-Point Star","star12"],["16-Point Star","star16"],["24-Point Star","star24"],["32-Point Star","star32"],["Up Ribbon","ribbon2"],["Down Ribbon","ribbon"],["Curved Up Ribbon","ellipseRibbon2"],["Curved Down Ribbon","ellipseRibbon"],["Vertical Scroll","verticalScroll"],["Horizontal Scroll","horizontalScroll"],["Wave","wave"],["Double Wave","doubleWave"]]],
 ["Callouts",[["Rectangular Callout","wedgeRectCallout"],["Rounded Rectangular Callout","wedgeRoundRectCallout"],["Oval Callout","wedgeEllipseCallout"],["Cloud Callout","cloudCallout"],["Line Callout 1","borderCallout1"],["Line Callout 2","borderCallout2"],["Line Callout 3","borderCallout3"],["Line Callout 1 (Accent Bar)","accentCallout1"],["Line Callout 2 (Accent Bar)","accentCallout2"],["Line Callout 3 (Accent Bar)","accentCallout3"],["Line Callout 1 (No Border)","callout1"],["Line Callout 2 (No Border)","callout2"],["Line Callout 3 (No Border)","callout3"],["Line Callout 1 (Border and Accent Bar)","accentBorderCallout1"],["Line Callout 2 (Border and Accent Bar)","accentBorderCallout2"],["Line Callout 3 (Border and Accent Bar)","accentBorderCallout3"]]],
];
/* the "recently used" row PowerPoint for the web shows first (no heading) */
const PW_SHAPES_RECENT=[["Text Box","textbox"],["Rectangle","rect"],["Rounded Rectangle","roundRect"],["Oval","ellipse"],["Rounded Rectangular Callout","wedgeRoundRectCallout"],["5-Point Star","star5"],["Isosceles Triangle","triangle"],["Can","can"],["Cube","cube"],["Line","line"],["Arrow","arrow"],["Double Arrow","dblArrow"],["Right Arrow","rightArrow"],["Down Arrow","downArrow"],["Left Arrow","leftArrow"],["Up Arrow","upArrow"],["Up-Down Arrow","upDownArrow"],["Left-Right Arrow","leftRightArrow"]];
const PW_PRST_NAME={};for(const [,l] of PW_SHAPES)for(const [n,p] of l)if(!PW_PRST_NAME[p])PW_PRST_NAME[p]=n;
/* open outlines (no fill) */
const PW_OPEN=new Set(["arc","bracketPair","bracePair","leftBracket","rightBracket","leftBrace","rightBrace","callout1","callout2","callout3"]);
function pwShapeD(shp,w,h){
  const f=v=>(+v).toFixed(2),m=Math.min(w,h);
  const P=a=>"M"+a.map(p=>f(p[0])+","+f(p[1])).join("L")+"Z";
  const N=a=>P(a.map(p=>[p[0]*w,p[1]*h]));             /* normalised polygon */
  const E=(cx,cy,rx,ry)=>`M${f(cx-rx)},${f(cy)}A${f(rx)},${f(ry)} 0 1 1 ${f(cx+rx)},${f(cy)}A${f(rx)},${f(ry)} 0 1 1 ${f(cx-rx)},${f(cy)}Z`;
  const reg=(n,rot=-Math.PI/2)=>{const a=[];for(let i=0;i<n;i++){const t=rot+i*2*Math.PI/n;a.push([(Math.cos(t)+1)/2*w,(Math.sin(t)+1)/2*h])}return P(a)};
  const star=(n,ir)=>{const a=[];for(let i=0;i<2*n;i++){const r=i%2?ir:1,t=-Math.PI/2+i*Math.PI/n;a.push([(Math.cos(t)*r+1)/2*w,(Math.sin(t)*r+1)/2*h])}return P(a)};
  const rr=(r)=>`M${f(r)},0H${f(w-r)}A${f(r)},${f(r)} 0 0 1 ${f(w)},${f(r)}V${f(h-r)}A${f(r)},${f(r)} 0 0 1 ${f(w-r)},${f(h)}H${f(r)}A${f(r)},${f(r)} 0 0 1 0,${f(h-r)}V${f(r)}A${f(r)},${f(r)} 0 0 1 ${f(r)},0Z`;
  const arcPt=(cx,cy,rx,ry,a)=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
  switch(shp){
  case "rect":case "flowChartProcess":return `M0,0H${f(w)}V${f(h)}H0Z`;
  case "textbox":return `M0,0H${f(w)}V${f(h)}H0Z`;
  case "roundRect":return rr(m*.1667);
  case "flowChartAlternateProcess":return rr(m*.1667);
  case "snip1Rect":{const a=m*.1667;return P([[0,0],[w-a,0],[w,a],[w,h],[0,h]])}
  case "snip2SameRect":{const a=m*.1667;return P([[a,0],[w-a,0],[w,a],[w,h],[0,h],[0,a]])}
  case "snip2DiagRect":{const a=m*.1667;return P([[0,0],[w-a,0],[w,a],[w,h],[a,h],[0,h-a]])}
  case "snipRoundRect":{const a=m*.1667;return `M${f(a)},0H${f(w-a)}L${f(w)},${f(a)}V${f(h)}H0V${f(a)}A${f(a)},${f(a)} 0 0 1 ${f(a)},0Z`}
  case "round1Rect":{const a=m*.1667;return `M0,0H${f(w-a)}A${f(a)},${f(a)} 0 0 1 ${f(w)},${f(a)}V${f(h)}H0Z`}
  case "round2SameRect":{const a=m*.1667;return `M${f(a)},0H${f(w-a)}A${f(a)},${f(a)} 0 0 1 ${f(w)},${f(a)}V${f(h)}H0V${f(a)}A${f(a)},${f(a)} 0 0 1 ${f(a)},0Z`}
  case "round2DiagRect":{const a=m*.1667;return `M${f(a)},0H${f(w)}V${f(h-a)}A${f(a)},${f(a)} 0 0 1 ${f(w-a)},${f(h)}H0V${f(a)}A${f(a)},${f(a)} 0 0 1 ${f(a)},0Z`}
  case "ellipse":case "flowChartConnector":return E(w/2,h/2,w/2,h/2);
  case "triangle":case "flowChartExtract":return N([[.5,0],[1,1],[0,1]]);
  case "flowChartMerge":return N([[0,0],[1,0],[.5,1]]);
  case "rtTriangle":return N([[0,0],[1,1],[0,1]]);
  case "parallelogram":case "flowChartInputOutput":{const a=m*.25;return P([[a,0],[w,0],[w-a,h],[0,h]])}
  case "trapezoid":{const a=m*.25;return P([[a,0],[w-a,0],[w,h],[0,h]])}
  case "flowChartManualOperation":return N([[0,0],[1,0],[.8,1],[.2,1]]);
  case "diamond":case "flowChartDecision":return N([[.5,0],[1,.5],[.5,1],[0,.5]]);
  case "pentagon":return N([[.5,0],[1,.382],[.809,1],[.191,1],[0,.382]]);
  case "hexagon":{const a=m*.25;return P([[a,0],[w-a,0],[w,h/2],[w-a,h],[a,h],[0,h/2]])}
  case "flowChartPreparation":return N([[.2,0],[.8,0],[1,.5],[.8,1],[.2,1],[0,.5]]);
  case "heptagon":return reg(7);case "decagon":return reg(10,0);case "dodecagon":return reg(12,Math.PI/12);
  case "octagon":{const a=m*.2929;return P([[a,0],[w-a,0],[w,a],[w,h-a],[w-a,h],[a,h],[0,h-a],[0,a]])}
  case "plaque":{const a=m*.16;return `M${f(a)},0H${f(w-a)}A${f(a)},${f(a)} 0 0 0 ${f(w)},${f(a)}V${f(h-a)}A${f(a)},${f(a)} 0 0 0 ${f(w-a)},${f(h)}H${f(a)}A${f(a)},${f(a)} 0 0 0 0,${f(h-a)}V${f(a)}A${f(a)},${f(a)} 0 0 0 ${f(a)},0Z`}
  case "pie":{const [x1,y1]=arcPt(w/2,h/2,w/2,h/2,0),[x2,y2]=arcPt(w/2,h/2,w/2,h/2,-Math.PI/2);return `M${f(w/2)},${f(h/2)}L${f(x1)},${f(y1)}A${f(w/2)},${f(h/2)} 0 1 1 ${f(x2)},${f(y2)}Z`}
  case "chord":{const [x1,y1]=arcPt(w/2,h/2,w/2,h/2,Math.PI*.25),[x2,y2]=arcPt(w/2,h/2,w/2,h/2,-Math.PI/2);return `M${f(x1)},${f(y1)}A${f(w/2)},${f(h/2)} 0 1 1 ${f(x2)},${f(y2)}Z`}
  case "teardrop":return `M${f(w/2)},0H${f(w)}V${f(h/2)}A${f(w/2)},${f(h/2)} 0 1 1 ${f(w/2)},0Z`;
  case "frame":{const a=m*.125;return `M0,0H${f(w)}V${f(h)}H0Z M${f(a)},${f(a)}V${f(h-a)}H${f(w-a)}V${f(a)}Z`}
  case "halfFrame":{const a=m*.333,b=m*.333;return P([[0,0],[w,0],[w-(w*.333*a/w),a],[a,a],[a,h-b*(h/h)],[0,h]])}
  case "corner":{const a=m*.5;return P([[0,0],[a,0],[a,h-a],[w,h-a],[w,h],[0,h]])}
  case "diagStripe":return N([[0,.5],[.5,0],[1,0],[0,1]]);
  case "plus":{const a=m*.25;return P([[a,0],[w-a,0],[w-a,a],[w,a],[w,h-a],[w-a,h-a],[w-a,h],[a,h],[a,h-a],[0,h-a],[0,a],[a,a]])}
  case "can":case "flowChartMagneticDisk":{const r=Math.min(h*.25,w*.25)/2*1.0,ry=h*.125;return `M0,${f(ry)}A${f(w/2)},${f(ry)} 0 0 1 ${f(w)},${f(ry)}V${f(h-ry)}A${f(w/2)},${f(ry)} 0 0 1 0,${f(h-ry)}Z M0,${f(ry)}A${f(w/2)},${f(ry)} 0 0 0 ${f(w)},${f(ry)}`}
  case "flowChartMagneticDrum":{const rx=w*.125;return `M${f(rx)},0H${f(w-rx)}A${f(rx)},${f(h/2)} 0 0 1 ${f(w-rx)},${f(h)}H${f(rx)}A${f(rx)},${f(h/2)} 0 0 1 ${f(rx)},0Z M${f(w-rx)},0A${f(rx)},${f(h/2)} 0 0 0 ${f(w-rx)},${f(h)}`}
  case "cube":{const a=m*.25;return `M0,${f(a)}L${f(a)},0H${f(w)}V${f(h-a)}L${f(w-a)},${f(h)}H0Z M0,${f(a)}H${f(w-a)}V${f(h)} M${f(w-a)},${f(a)}L${f(w)},0`}
  case "bevel":{const a=m*.125;return `M0,0H${f(w)}V${f(h)}H0Z M${f(a)},${f(a)}H${f(w-a)}V${f(h-a)}H${f(a)}Z M0,0L${f(a)},${f(a)}M${f(w)},0L${f(w-a)},${f(a)}M${f(w)},${f(h)}L${f(w-a)},${f(h-a)}M0,${f(h)}L${f(a)},${f(h-a)}`}
  case "donut":{const a=m*.25;return E(w/2,h/2,w/2,h/2)+E(w/2,h/2,w/2-a,h/2-a)}
  case "noSmoking":{const a=m*.18;const rx=w/2-a,ry=h/2-a;const t=Math.atan2(h,w);const d=a*.6;
    return E(w/2,h/2,w/2,h/2)+`M${f(w/2-rx*Math.cos(t)+d)},${f(h/2-ry*Math.sin(t)-d*0)}`+` `+E(w/2,h/2,rx,ry)}
  case "blockArc":{const a=m*.25;return `M0,${f(h/2)}A${f(w/2)},${f(h/2)} 0 0 1 ${f(w)},${f(h/2)}H${f(w-a)}A${f(w/2-a)},${f(h/2-a)} 0 0 0 ${f(a)},${f(h/2)}Z`}
  case "foldedCorner":{const a=m*.1667;return `M0,0H${f(w)}V${f(h-a)}L${f(w-a)},${f(h)}H0Z M${f(w-a)},${f(h)}L${f(w-a*.8)},${f(h-a*.8)}L${f(w)},${f(h-a)}`}
  case "smileyFace":return E(w/2,h/2,w/2,h/2)+E(w*.34,h*.37,w*.05,h*.06)+E(w*.66,h*.37,w*.05,h*.06)+`M${f(w*.27)},${f(h*.66)}Q${f(w/2)},${f(h*.86)} ${f(w*.73)},${f(h*.66)}`;
  case "heart":return `M${f(w/2)},${f(h*.25)}C${f(w*.5)},${f(-h*.05)} ${f(-w*.05)},${f(h*.05)} ${f(w*.05)},${f(h*.4)}C${f(w*.1)},${f(h*.6)} ${f(w*.4)},${f(h*.8)} ${f(w/2)},${f(h)}C${f(w*.6)},${f(h*.8)} ${f(w*.9)},${f(h*.6)} ${f(w*.95)},${f(h*.4)}C${f(w*1.05)},${f(h*.05)} ${f(w*.5)},${f(-h*.05)} ${f(w/2)},${f(h*.25)}Z`;
  case "lightningBolt":return N([[.39,0],[.62,.29],[.53,.33],[.79,.58],[.71,.62],[1,1],[.47,.69],[.57,.65],[.22,.43],[.33,.38],[0,.16]]);
  case "sun":{let s=E(w/2,h/2,w*.25,h*.25);for(let i=0;i<8;i++){const t=i*Math.PI/4,c=Math.cos(t),d=Math.sin(t);const p1=[w/2+c*w*.33,h/2+d*h*.33],p2=[w/2+c*w*.5,h/2+d*h*.5],q=[-d*w*.05,c*h*.05];s+=P([[p1[0]+q[0],p1[1]+q[1]],[p2[0],p2[1]],[p1[0]-q[0],p1[1]-q[1]]])}return s}
  case "moon":return `M${f(w)},0A${f(w)},${f(h/2)} 0 0 0 ${f(w)},${f(h)}A${f(w*.5)},${f(h/2)} 0 0 1 ${f(w)},0Z`;
  case "cloud":case "cloudCallout":{const s=`M${f(w*.1)},${f(h*.55)}C${f(-w*.05)},${f(h*.45)} ${f(w*.05)},${f(h*.2)} ${f(w*.22)},${f(h*.25)}C${f(w*.25)},${f(h*.05)} ${f(w*.45)},${f(0)} ${f(w*.55)},${f(h*.15)}C${f(w*.65)},${f(0)} ${f(w*.85)},${f(h*.05)} ${f(w*.85)},${f(h*.25)}C${f(w*1.02)},${f(h*.28)} ${f(w*1.02)},${f(h*.55)} ${f(w*.9)},${f(h*.62)}C${f(w*.98)},${f(h*.85)} ${f(w*.75)},${f(h*.95)} ${f(w*.62)},${f(h*.85)}C${f(w*.52)},${f(h*1.02)} ${f(w*.3)},${f(h*1.0)} ${f(w*.25)},${f(h*.85)}C${f(w*.05)},${f(h*.9)} ${f(-w*.02)},${f(h*.7)} ${f(w*.1)},${f(h*.55)}Z`;
    return shp==="cloud"?s:s+E(w*.2,h*1.05,w*.04,h*.04)+E(w*.12,h*1.15,w*.025,h*.025)}
  case "arc":return `M${f(w/2)},0A${f(w/2)},${f(h/2)} 0 0 1 ${f(w)},${f(h/2)}`;
  case "bracketPair":{const a=m*.1667;return `M${f(a)},${f(h)}A${f(a)},${f(a)} 0 0 1 0,${f(h-a)}V${f(a)}A${f(a)},${f(a)} 0 0 1 ${f(a)},0M${f(w-a)},0A${f(a)},${f(a)} 0 0 1 ${f(w)},${f(a)}V${f(h-a)}A${f(a)},${f(a)} 0 0 1 ${f(w-a)},${f(h)}`}
  case "bracePair":{const a=m*.083;return `M${f(2*a)},${f(h)}A${f(a)},${f(a)} 0 0 1 ${f(a)},${f(h-a)}V${f(h/2+a)}A${f(a)},${f(a)} 0 0 0 0,${f(h/2)}A${f(a)},${f(a)} 0 0 0 ${f(a)},${f(h/2-a)}V${f(a)}A${f(a)},${f(a)} 0 0 1 ${f(2*a)},0M${f(w-2*a)},0A${f(a)},${f(a)} 0 0 1 ${f(w-a)},${f(a)}V${f(h/2-a)}A${f(a)},${f(a)} 0 0 0 ${f(w)},${f(h/2)}A${f(a)},${f(a)} 0 0 0 ${f(w-a)},${f(h/2+a)}V${f(h-a)}A${f(a)},${f(a)} 0 0 1 ${f(w-2*a)},${f(h)}`}
  case "leftBracket":{const a=Math.min(w,h*.083);return `M${f(w)},${f(h)}A${f(w)},${f(a)} 0 0 1 0,${f(h-a)}V${f(a)}A${f(w)},${f(a)} 0 0 1 ${f(w)},0`}
  case "rightBracket":{const a=Math.min(w,h*.083);return `M0,0A${f(w)},${f(a)} 0 0 1 ${f(w)},${f(a)}V${f(h-a)}A${f(w)},${f(a)} 0 0 1 0,${f(h)}`}
  case "leftBrace":{const a=h*.083;return `M${f(w)},${f(h)}A${f(w/2)},${f(a)} 0 0 1 ${f(w/2)},${f(h-a)}V${f(h/2+a)}A${f(w/2)},${f(a)} 0 0 0 0,${f(h/2)}A${f(w/2)},${f(a)} 0 0 0 ${f(w/2)},${f(h/2-a)}V${f(a)}A${f(w/2)},${f(a)} 0 0 1 ${f(w)},0`}
  case "rightBrace":{const a=h*.083;return `M0,0A${f(w/2)},${f(a)} 0 0 1 ${f(w/2)},${f(a)}V${f(h/2-a)}A${f(w/2)},${f(a)} 0 0 0 ${f(w)},${f(h/2)}A${f(w/2)},${f(a)} 0 0 0 ${f(w/2)},${f(h/2+a)}V${f(h-a)}A${f(w/2)},${f(a)} 0 0 1 0,${f(h)}`}
  case "rightArrow":{const x=w-m*.5;return P([[0,h*.25],[x,h*.25],[x,0],[w,h/2],[x,h],[x,h*.75],[0,h*.75]])}
  case "leftArrow":{const x=m*.5;return P([[w,h*.25],[x,h*.25],[x,0],[0,h/2],[x,h],[x,h*.75],[w,h*.75]])}
  case "upArrow":{const y=m*.5;return P([[w*.25,h],[w*.25,y],[0,y],[w/2,0],[w,y],[w*.75,y],[w*.75,h]])}
  case "downArrow":{const y=h-m*.5;return P([[w*.25,0],[w*.25,y],[0,y],[w/2,h],[w,y],[w*.75,y],[w*.75,0]])}
  case "leftRightArrow":{const a=m*.5;return P([[0,h/2],[a,0],[a,h*.25],[w-a,h*.25],[w-a,0],[w,h/2],[w-a,h],[w-a,h*.75],[a,h*.75],[a,h]])}
  case "upDownArrow":{const a=m*.5;return P([[w/2,0],[w,a],[w*.75,a],[w*.75,h-a],[w,h-a],[w/2,h],[0,h-a],[w*.25,h-a],[w*.25,a],[0,a]])}
  case "quadArrow":return N([[.5,0],[.69,.19],[.6,.19],[.6,.4],[.81,.4],[.81,.31],[1,.5],[.81,.69],[.81,.6],[.6,.6],[.6,.81],[.69,.81],[.5,1],[.31,.81],[.4,.81],[.4,.6],[.19,.6],[.19,.69],[0,.5],[.19,.31],[.19,.4],[.4,.4],[.4,.19],[.31,.19]]);
  case "leftRightUpArrow":return N([[.5,0],[.69,.28],[.6,.28],[.6,.62],[.8,.62],[.8,.43],[1,.72],[.8,1],[.8,.82],[.2,.82],[.2,1],[0,.72],[.2,.43],[.2,.62],[.4,.62],[.4,.28],[.31,.28]]);
  case "bentArrow":return N([[0,1],[0,.45],[.05,.35],[.15,.3],[.7,.3],[.7,.1],[1,.4],[.7,.7],[.7,.5],[.25,.5],[.25,1]]);
  case "uturnArrow":return `M0,${f(h)}V${f(h*.4)}A${f(w*.4)},${f(h*.4)} 0 0 1 ${f(w*.8)},${f(h*.4)}V${f(h*.55)}H${f(w)}L${f(w*.65)},${f(h*.85)}L${f(w*.3)},${f(h*.55)}H${f(w*.5)}V${f(h*.4)}A${f(w*.1)},${f(h*.1)} 0 0 0 ${f(w*.3)},${f(h*.4)}V${f(h)}Z`;
  case "leftUpArrow":return N([[0,.75],[.25,.5],[.25,.65],[.65,.65],[.65,.25],[.5,.25],[.75,0],[1,.25],[.85,.25],[.85,.85],[.25,.85],[.25,1]]);
  case "bentUpArrow":return N([[0,.65],[.6,.65],[.6,.25],[.45,.25],[.7,0],[.95,.25],[.8,.25],[.8,1],[0,1]]);
  case "curvedRightArrow":return `M0,${f(h*.35)}A${f(w*.9)},${f(h*.35)} 0 0 1 ${f(w*.8)},${f(h*.05)}V0L${f(w)},${f(h*.15)}L${f(w*.8)},${f(h*.4)}V${f(h*.3)}A${f(w*.8)},${f(h*.3)} 0 0 0 ${f(w*.2)},${f(h)}H0Z`;
  case "curvedLeftArrow":return `M${f(w)},${f(h*.35)}A${f(w*.9)},${f(h*.35)} 0 0 0 ${f(w*.2)},${f(h*.05)}V0L0,${f(h*.15)}L${f(w*.2)},${f(h*.4)}V${f(h*.3)}A${f(w*.8)},${f(h*.3)} 0 0 1 ${f(w*.8)},${f(h)}H${f(w)}Z`;
  case "curvedUpArrow":return `M${f(w*.35)},0A${f(w*.35)},${f(h*.9)} 0 0 0 ${f(w*.05)},${f(h*.8)}H0L${f(w*.15)},${f(h)}L${f(w*.4)},${f(h*.8)}H${f(w*.3)}A${f(w*.3)},${f(h*.8)} 0 0 1 ${f(w)},${f(h*.2)}V0Z`;
  case "curvedDownArrow":return `M${f(w*.35)},${f(h)}A${f(w*.35)},${f(h*.9)} 0 0 1 ${f(w*.05)},${f(h*.2)}H0L${f(w*.15)},0L${f(w*.4)},${f(h*.2)}H${f(w*.3)}A${f(w*.3)},${f(h*.8)} 0 0 0 ${f(w)},${f(h*.8)}V${f(h)}Z`;
  case "stripedRightArrow":{const x=w-m*.5;return P([[w*.12,h*.25],[x,h*.25],[x,0],[w,h/2],[x,h],[x,h*.75],[w*.12,h*.75]])+P([[0,h*.25],[w*.03,h*.25],[w*.03,h*.75],[0,h*.75]])+P([[w*.06,h*.25],[w*.09,h*.25],[w*.09,h*.75],[w*.06,h*.75]])}
  case "notchedRightArrow":{const x=w-m*.5;return P([[0,h*.25],[x,h*.25],[x,0],[w,h/2],[x,h],[x,h*.75],[0,h*.75],[m*.25,h/2]])}
  case "homePlate":{const a=m*.5;return P([[0,0],[w-a,0],[w,h/2],[w-a,h],[0,h]])}
  case "chevron":{const a=m*.5;return P([[0,0],[w-a,0],[w,h/2],[w-a,h],[0,h],[a,h/2]])}
  case "rightArrowCallout":return N([[0,0],[.6,0],[.6,.38],[.8,.38],[.8,.25],[1,.5],[.8,.75],[.8,.62],[.6,.62],[.6,1],[0,1]]);
  case "leftArrowCallout":return N([[1,0],[.4,0],[.4,.38],[.2,.38],[.2,.25],[0,.5],[.2,.75],[.2,.62],[.4,.62],[.4,1],[1,1]]);
  case "downArrowCallout":return N([[0,0],[1,0],[1,.6],[.62,.6],[.62,.8],[.75,.8],[.5,1],[.25,.8],[.38,.8],[.38,.6],[0,.6]]);
  case "upArrowCallout":return N([[0,1],[1,1],[1,.4],[.62,.4],[.62,.2],[.75,.2],[.5,0],[.25,.2],[.38,.2],[.38,.4],[0,.4]]);
  case "leftRightArrowCallout":return N([[.25,0],[.75,0],[.75,.38],[.85,.38],[.85,.25],[1,.5],[.85,.75],[.85,.62],[.75,.62],[.75,1],[.25,1],[.25,.62],[.15,.62],[.15,.75],[0,.5],[.15,.25],[.15,.38],[.25,.38]]);
  case "quadArrowCallout":return N([[.5,0],[.62,.12],[.56,.12],[.56,.25],[.75,.25],[.75,.44],[.88,.44],[.88,.38],[1,.5],[.88,.62],[.88,.56],[.75,.56],[.75,.75],[.56,.75],[.56,.88],[.62,.88],[.5,1],[.38,.88],[.44,.88],[.44,.75],[.25,.75],[.25,.56],[.12,.56],[.12,.62],[0,.5],[.12,.38],[.12,.44],[.25,.44],[.25,.25],[.44,.25],[.44,.12],[.38,.12]]);
  case "circularArrow":return `M${f(w*.1)},${f(h/2)}A${f(w*.4)},${f(h*.4)} 0 1 1 ${f(w*.9)},${f(h/2)}H${f(w)}L${f(w*.8)},${f(h*.7)}L${f(w*.6)},${f(h/2)}H${f(w*.75)}A${f(w*.25)},${f(h*.25)} 0 1 0 ${f(w*.25)},${f(h/2)}Z`;
  case "mathPlus":{const a=m*.12;return P([[w/2-a,h*.1],[w/2+a,h*.1],[w/2+a,h/2-a],[w*.9,h/2-a],[w*.9,h/2+a],[w/2+a,h/2+a],[w/2+a,h*.9],[w/2-a,h*.9],[w/2-a,h/2+a],[w*.1,h/2+a],[w*.1,h/2-a],[w/2-a,h/2-a]])}
  case "mathMinus":return N([[.1,.38],[.9,.38],[.9,.62],[.1,.62]]);
  case "mathMultiply":return N([[.2,.1],[.5,.38],[.8,.1],[.9,.2],[.62,.5],[.9,.8],[.8,.9],[.5,.62],[.2,.9],[.1,.8],[.38,.5],[.1,.2]]);
  case "mathDivide":return N([[.1,.42],[.9,.42],[.9,.58],[.1,.58]])+E(w/2,h*.22,m*.09,m*.09)+E(w/2,h*.78,m*.09,m*.09);
  case "mathEqual":return N([[.1,.24],[.9,.24],[.9,.42],[.1,.42]])+N([[.1,.58],[.9,.58],[.9,.76],[.1,.76]]);
  case "mathNotEqual":return N([[.1,.24],[.9,.24],[.9,.42],[.1,.42]])+N([[.1,.58],[.9,.58],[.9,.76],[.1,.76]])+N([[.6,.05],[.7,.1],[.4,.95],[.3,.9]]);
  case "flowChartPredefinedProcess":return `M0,0H${f(w)}V${f(h)}H0Z M${f(w*.125)},0V${f(h)}M${f(w*.875)},0V${f(h)}`;
  case "flowChartInternalStorage":return `M0,0H${f(w)}V${f(h)}H0Z M${f(w*.2)},0V${f(h)}M0,${f(h*.2)}H${f(w)}`;
  case "flowChartDocument":return `M0,0H${f(w)}V${f(h*.83)}C${f(w*.75)},${f(h*.65)} ${f(w*.4)},${f(h*1.15)} 0,${f(h*.92)}Z`;
  case "flowChartMultidocument":return `M0,${f(h*.15)}H${f(w*.85)}V${f(h*.85)}C${f(w*.62)},${f(h*.7)} ${f(w*.32)},${f(h*1.12)} 0,${f(h*.92)}Z M${f(w*.07)},${f(h*.15)}V${f(h*.08)}H${f(w*.92)}V${f(h*.75)}H${f(w*.85)}M${f(w*.14)},${f(h*.08)}V0H${f(w)}V${f(h*.68)}H${f(w*.92)}`;
  case "flowChartTerminator":{const r=Math.min(h/2,w/2);return `M${f(r)},0H${f(w-r)}A${f(r)},${f(h/2)} 0 0 1 ${f(w-r)},${f(h)}H${f(r)}A${f(r)},${f(h/2)} 0 0 1 ${f(r)},0Z`}
  case "flowChartManualInput":return N([[0,.2],[1,0],[1,1],[0,1]]);
  case "flowChartOffpageConnector":return N([[0,0],[1,0],[1,.8],[.5,1],[0,.8]]);
  case "flowChartPunchedCard":return N([[.2,0],[1,0],[1,1],[0,1],[0,.2]]);
  case "flowChartPunchedTape":return `M0,${f(h*.1)}Q${f(w*.25)},${f(h*.3)} ${f(w/2)},${f(h*.1)}T${f(w)},${f(h*.1)}V${f(h*.9)}Q${f(w*.75)},${f(h*.7)} ${f(w/2)},${f(h*.9)}T0,${f(h*.9)}Z`;
  case "flowChartSummingJunction":{const c=Math.SQRT1_2;return E(w/2,h/2,w/2,h/2)+`M${f(w/2-w/2*c)},${f(h/2-h/2*c)}L${f(w/2+w/2*c)},${f(h/2+h/2*c)}M${f(w/2+w/2*c)},${f(h/2-h/2*c)}L${f(w/2-w/2*c)},${f(h/2+h/2*c)}`}
  case "flowChartOr":return E(w/2,h/2,w/2,h/2)+`M${f(w/2)},0V${f(h)}M0,${f(h/2)}H${f(w)}`;
  case "flowChartCollate":return N([[0,0],[1,0],[0,1],[1,1]]);
  case "flowChartSort":return N([[.5,0],[1,.5],[.5,1],[0,.5]])+`M0,${f(h/2)}H${f(w)}`;
  case "flowChartOnlineStorage":return `M${f(w*.17)},0H${f(w)}A${f(w*.17)},${f(h/2)} 0 0 0 ${f(w)},${f(h)}H${f(w*.17)}A${f(w*.17)},${f(h/2)} 0 0 1 ${f(w*.17)},0Z`;
  case "flowChartDelay":return `M0,0H${f(w/2)}A${f(w/2)},${f(h/2)} 0 0 1 ${f(w/2)},${f(h)}H0Z`;
  case "flowChartMagneticTape":return `M${f(w/2)},${f(h)}A${f(w/2)},${f(h/2)} 0 1 1 ${f(w*.85)},${f(h*.85)}H${f(w)}V${f(h)}Z`;
  case "flowChartDisplay":return `M0,${f(h/2)}L${f(w*.17)},0H${f(w*.83)}A${f(w*.17)},${f(h/2)} 0 0 1 ${f(w*.83)},${f(h)}H${f(w*.17)}Z`;
  case "irregularSeal1":return N([[.42,.28],[.5,0],[.58,.25],[.76,.05],[.72,.3],[.98,.2],[.8,.42],[1,.55],[.78,.6],[.9,.82],[.66,.72],[.62,1],[.5,.76],[.38,.95],[.34,.72],[.1,.86],[.2,.62],[0,.52],[.18,.42],[.04,.2],[.3,.3],[.28,.04]]);
  case "irregularSeal2":return N([[.4,.24],[.56,.02],[.6,.22],[.82,.08],[.76,.32],[1,.3],[.82,.48],[.96,.64],[.74,.66],[.78,.9],[.58,.76],[.46,1],[.38,.78],[.18,.92],[.2,.68],[0,.62],[.16,.46],[.02,.3],[.22,.3],[.16,.1]]);
  case "star4":return star(4,.38);case "star5":return star(5,.382);case "star6":return star(6,.58);case "star7":return star(7,.6);case "star8":return star(8,.62);
  case "star10":return star(10,.75);case "star12":return star(12,.75);case "star16":return star(16,.75);case "star24":return star(24,.75);case "star32":return star(32,.75);
  case "ribbon2":return N([[0,1],[.12,.85],[0,.7],[.2,.7],[.2,.15],[.8,.15],[.8,.7],[1,.7],[.88,.85],[1,1],[.7,1],[.7,.85],[.3,.85],[.3,1]]);
  case "ribbon":return N([[0,0],[.3,0],[.3,.15],[.7,.15],[.7,0],[1,0],[.88,.15],[1,.3],[.8,.3],[.8,.85],[.2,.85],[.2,.3],[0,.3],[.12,.15]]);
  case "ellipseRibbon2":return `M0,${f(h)}L${f(w*.12)},${f(h*.8)}L0,${f(h*.6)}Q${f(w/2)},${f(h*.35)} ${f(w)},${f(h*.6)}L${f(w*.88)},${f(h*.8)}L${f(w)},${f(h)}Q${f(w/2)},${f(h*.75)} 0,${f(h)}Z M${f(w*.2)},${f(h*.55)}V${f(h*.05)}Q${f(w/2)},${f(-h*.15)} ${f(w*.8)},${f(h*.05)}V${f(h*.55)}`;
  case "ellipseRibbon":return `M0,0L${f(w*.12)},${f(h*.2)}L0,${f(h*.4)}Q${f(w/2)},${f(h*.65)} ${f(w)},${f(h*.4)}L${f(w*.88)},${f(h*.2)}L${f(w)},0Q${f(w/2)},${f(h*.25)} 0,0Z M${f(w*.2)},${f(h*.45)}V${f(h*.95)}Q${f(w/2)},${f(h*1.15)} ${f(w*.8)},${f(h*.95)}V${f(h*.45)}`;
  case "verticalScroll":{const a=m*.125;return `M${f(a)},${f(a)}H${f(w-a)}V0H${f(w)}V${f(h-a)}H${f(a)}V${f(h)}H0V${f(a)}Z M${f(a*2)},${f(a)}V${f(h-a)}`}
  case "horizontalScroll":{const a=m*.125;return `M0,${f(a)}H${f(w-a)}V0H${f(w)}V${f(h-a)}H${f(a)}V${f(h)}H0Z M${f(a)},${f(a*2)}H${f(w-a)}`}
  case "wave":return `M0,${f(h*.12)}C${f(w*.33)},${f(-h*.1)} ${f(w*.66)},${f(h*.35)} ${f(w)},${f(h*.12)}V${f(h*.88)}C${f(w*.66)},${f(h*1.1)} ${f(w*.33)},${f(h*.65)} 0,${f(h*.88)}Z`;
  case "doubleWave":return `M0,${f(h*.1)}C${f(w*.17)},${f(-h*.05)} ${f(w*.33)},${f(h*.25)} ${f(w/2)},${f(h*.1)}S${f(w*.83)},${f(-h*.05)} ${f(w)},${f(h*.1)}V${f(h*.9)}C${f(w*.83)},${f(h*1.05)} ${f(w*.67)},${f(h*.75)} ${f(w/2)},${f(h*.9)}S${f(w*.17)},${f(h*1.05)} 0,${f(h*.9)}Z`;
  case "wedgeRectCallout":return `M0,0H${f(w)}V${f(h)}H${f(w*.4167)}L${f(w*.2917)},${f(h*1.125)}L${f(w*.1667)},${f(h)}H0Z`;
  case "wedgeRoundRectCallout":{const r=m*.1667;return `M${f(r)},0H${f(w-r)}A${f(r)},${f(r)} 0 0 1 ${f(w)},${f(r)}V${f(h-r)}A${f(r)},${f(r)} 0 0 1 ${f(w-r)},${f(h)}H${f(w*.4167)}L${f(w*.2917)},${f(h*1.125)}L${f(w*.1667)},${f(h)}H${f(r)}A${f(r)},${f(r)} 0 0 1 0,${f(h-r)}V${f(r)}A${f(r)},${f(r)} 0 0 1 ${f(r)},0Z`}
  case "wedgeEllipseCallout":return `M${f(w*.3)},${f(h*.95)}L${f(w*.29)},${f(h*1.125)}L${f(w*.42)},${f(h*.99)}A${f(w/2)},${f(h/2)} 0 1 0 ${f(w*.3)},${f(h*.95)}Z`;
  case "borderCallout1":case "borderCallout2":case "borderCallout3":case "accentBorderCallout1":case "accentBorderCallout2":case "accentBorderCallout3":
  case "accentCallout1":case "accentCallout2":case "accentCallout3":case "callout1":case "callout2":case "callout3":{
    const box=/^callout|^accentCallout/.test(shp)?"":`M0,0H${f(w)}V${f(h)}H0Z`;const bar=/accent/.test(shp)?`M${f(-w*.04)},0V${f(h)}`:"";const n=+shp.slice(-1);
    const leader=n===1?`M0,${f(h*.19)}L${f(-w*.38)},${f(h*1.12)}`:n===2?`M0,${f(h*.19)}L${f(-w*.16)},${f(h*.19)}L${f(-w*.46)},${f(h*1.12)}`:`M0,${f(h*.19)}L${f(-w*.16)},${f(h*.19)}L${f(-w*.16)},${f(h*1.12)}L${f(-w*.46)},${f(h*1.12)}`;
    return box+bar+leader}
  default:return typeof __pwShapeD0==="function"?__pwShapeD0(shp,w,h):`M0,0H${f(w)}V${f(h)}H0Z`}}
/* shapes whose outline is only lines (callouts draw their leader) */
function pwShapeOpenParts(shp){return PW_OPEN.has(shp)}
