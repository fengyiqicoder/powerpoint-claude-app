/*PW_LAYER: PowerPoint for the web chrome, generated from the live inventory (pw_data.js). Renders the tab row,
  the Classic and Single Line ribbons (incl. contextual tabs), every ribbon menu and gallery, and keeps their state
  in step with the deck. Actions live in pw_act.js; context menus, panes and dialogs in pw_ui.js. */
const PW={mode:null,show:null,tab:"home",ctxTabs:[],alignTo:"slide",hideProof:false,markup:true,hl:"FFFF00",fc:"FF0000",sf:null,so:null,tc:null,
  open:[],eraserKind:"stroke",pane:null,floating:false,penThick:{black:2,red:2,hl:13},penColor:{black:"000000",red:"FF0000",hl:"FFFF00"},cellPen:{w:"1 pt",c:"000000"}};
const pwMac=/Mac|iPhone|iPad/.test(navigator.platform||"");
const pwL=o=>(window.__ZH&&o.zh)?o.zh:o.en;
const pwT=(en,zh)=>window.__ZH?zh:en;
function pwKey(k){if(!k)return "";const parts=[];let rest=k;
  const take=(sym,mac,win)=>{if(rest.includes(sym)){rest=rest.replace(sym,"");parts.push(pwMac?mac:win)}};
  take("⌘","⌘","Ctrl");take("⇧","Shift","Shift");take("⌥","Option","Alt");rest=rest.replace("↩","Enter");if(rest)parts.push(rest);return parts.join("+")}
function pwEsc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const PWI={
 undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
 paste:'<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V3.5h6V5"/><path d="M9 11h6M9 15h4"/>',cut:'<circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.5 16L17 4M15.5 16L7 4"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',brush:'<path d="M4 4h12v5H4z"/><path d="M16 6.5h3v5h-8v3"/><path d="M10 14.5h2v6h-2z"/>',
 trash:'<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',newslide:'<rect x="3.5" y="5" width="17" height="12" rx="2"/><path d="M12 8v6M9 11h6"/><path d="M7 20h10"/>',
 layout:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M10 9.5v10"/>',dupslide:'<rect x="7" y="7" width="13" height="10" rx="1.5"/><path d="M4 14V5.5A1.5 1.5 0 0 1 5.5 4H16"/>',
 grow:'<path d="M3 19l5-13 5 13M5 14h6"/><path d="M17 10V4M14 7l3-3 3 3"/>',shrink:'<path d="M3 19l5-13 5 13M5 14h6"/><path d="M17 4v6M14 7l3 3 3-3"/>',
 case:'<path d="M2.5 18l4-11 4 11M4 14h5"/><path d="M14 18v-6a2.5 2.5 0 0 1 5 0v6M14 15h5"/>',clear:'<path d="M4 19l5-13 5 13M6 14h6"/><path d="M15 15l6 6M21 15l-6 6"/>',
 bold:'<text x="12" y="17.5" text-anchor="middle" font-size="16" font-weight="700" stroke="none" fill="currentColor" font-family="Arial">B</text>',
 italic:'<text x="12" y="17.5" text-anchor="middle" font-size="16" font-style="italic" stroke="none" fill="currentColor" font-family="Georgia">I</text>',
 underline:'<text x="12" y="15.5" text-anchor="middle" font-size="14" stroke="none" fill="currentColor" font-family="Arial">U</text><path d="M7 20h10"/>',
 strike:'<text x="12" y="17.5" text-anchor="middle" font-size="15" stroke="none" fill="currentColor" font-family="Arial">S</text><path d="M5 12.5h14"/>',
 sub:'<text x="9" y="15.5" text-anchor="middle" font-size="13" stroke="none" fill="currentColor" font-family="Arial">x</text><text x="17" y="20" text-anchor="middle" font-size="8" stroke="none" fill="currentColor" font-family="Arial">2</text>',
 sup:'<text x="9" y="17.5" text-anchor="middle" font-size="13" stroke="none" fill="currentColor" font-family="Arial">x</text><text x="17" y="9" text-anchor="middle" font-size="8" stroke="none" fill="currentColor" font-family="Arial">2</text>',
 highlight:'<path d="M5 15l7-9 4 3-7 9z"/><path d="M4 19h4"/><rect x="3" y="20" width="18" height="2.6" class="sw hlsw" stroke="none"/>',
 fcolor:'<path d="M7 16l5-12 5 12M9 12h6"/><rect x="3" y="19" width="18" height="3" class="sw fcsw" stroke="none"/>',
 bul:'<circle cx="5" cy="7" r="1.3"/><circle cx="5" cy="12" r="1.3"/><circle cx="5" cy="17" r="1.3"/><path d="M9 7h11M9 12h11M9 17h11"/>',num:'<path d="M4 5h1.5v4M4 9h3M4 14h3l-3 4h3"/><path d="M10 7h10M10 12h10M10 17h10"/>',
 outdent:'<path d="M4 5h16M11 10h9M11 14h9M4 19h16M8 9.5l-4 2.5 4 2.5"/>',indent:'<path d="M4 5h16M11 10h9M11 14h9M4 19h16M4 9.5l4 2.5-4 2.5"/>',
 ls:'<path d="M10 6h10M10 12h10M10 18h10"/><path d="M5 5v14M3 7l2-2 2 2M3 17l2 2 2-2"/>',valign:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 10h8M8 14h8"/>',
 al:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',ac:'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',ar:'<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',aj:'<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
 ltr:'<path d="M9 4v12M13 4v12M9 4h6M8 4a3 3 0 0 0 0 6h1"/><path d="M5 20h14M16 17l3 3-3 3"/>',rtl:'<path d="M11 4v12M15 4v12M11 4h6M10 4a3 3 0 0 0 0 6h1"/><path d="M5 20h14M8 17l-3 3 3 3"/>',
 launch:'<path d="M5 5h6M5 5v6M19 19l-8-8M19 13v6h-6"/>',shapes:'<rect x="3.5" y="9" width="10" height="10" rx="1"/><circle cx="16" cy="8" r="5"/>',
 arrange:'<rect x="3" y="3" width="11" height="11" rx="1.5"/><rect x="10" y="10" width="11" height="11" rx="1.5"/>',wand:'<path d="M5 19L16 8M14 6l4 4"/><path d="M18 3v3M16.5 4.5h3M6 5v2M5 6h2M19 14v2M18 15h2"/>',
 fill:'<path d="M5 12l7-7 6 6-7 7z"/><path d="M18 13s2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 2-3.5 2-3.5z"/><rect x="3" y="20" width="18" height="2.6" class="sw sfsw" stroke="none"/>',
 outline:'<path d="M4 18l4-1L19 6l-3-3L5 14z"/><rect x="3" y="20" width="18" height="2.6" class="sw sosw" stroke="none"/>',
 dup:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/><path d="M14 11v6M11 14h6"/>',
 find:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',replace:'<path d="M4 7h11l-3-3M20 17H9l3 3"/>',
 designer:'<rect x="3.5" y="4.5" width="17" height="13" rx="1.5"/><path d="M7 8.5h5M7 11.5h3"/><rect x="13.5" y="8" width="4" height="6" rx=".8"/><path d="M8 21h8"/>',
 textbox:'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M8 9h8M12 9v7"/>',table:'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15"/>',
 pic:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 audio:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',icons:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6l-5.3 2.8 1.2-6-4.5-4.1 6-.7z"/>',
 smart:'<rect x="3" y="4" width="7" height="5" rx="1"/><rect x="14" y="4" width="7" height="5" rx="1"/><rect x="8.5" y="15" width="7" height="5" rx="1"/><path d="M6.5 9v3h11V9M12 12v3"/>',
 chart:'<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7"/><rect x="11" y="6" width="3" height="12"/><rect x="16" y="13" width="3" height="5"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',comment:'<path d="M4 5h16v11H9l-5 4z"/>',
 hf:'<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M7 17h10"/>',omega:'<path d="M5 19h4v-2a6 6 0 1 1 6 0v2h4"/>',
 lasso:'<ellipse cx="12" cy="9" rx="8" ry="5" stroke-dasharray="2.5 2"/><path d="M8 13.5c-1 2.5 0 5 3 6.5"/>',eraser:'<path d="M4 16l9-10 7 6-7 8H8z"/><path d="M8 20h12"/>',
 pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><circle cx="19" cy="19" r="2.3" class="sw pkb" stroke="none"/>',penr:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><circle cx="19" cy="19" r="2.3" class="sw pkr" stroke="none"/>',
 hl:'<path d="M6 15l8-10 4 3-8 10z"/><rect x="3" y="20" width="10" height="2.6" class="sw pkh" stroke="none"/>',select:'<path d="M5 3l12 8-5 1.5L15 19l-2.5 1-3-6.5L5 17z"/>',
 touch:'<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11M12 10V9a1.5 1.5 0 0 1 3 0v2M15 11a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7c-2.5 0-4-1.5-5.5-4L4 14a1.5 1.5 0 0 1 2.5-1.5L9 15"/>',
 ruler:'<rect x="3" y="8" width="18" height="8" rx="1" transform="rotate(-30 12 12)"/><path d="M8 9.5l1 1.7M11 7.8l1.5 2.6M14 6l1 1.7"/>',size:'<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7 15l-1.5-3L7 9M17 9l1.5 3L17 15"/>',
 bg:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 15l5-5 4 4 3-3 5 5"/>',visual:'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><circle cx="8.5" cy="10" r="2"/><path d="M13 9h4M13 12h4M7 15.5h10"/>',
 play:'<path d="M7 5l12 7-12 7z"/>',trans:'<rect x="2.5" y="6" width="9" height="12" rx="1.5"/><path d="M14 9l4 3-4 3M18 12h-4"/>',apply:'<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="13" y="4" width="8" height="6" rx="1"/><rect x="3" y="14" width="8" height="6" rx="1"/><rect x="13" y="14" width="8" height="6" rx="1"/>',
 earlier:'<path d="M12 19V5M6 11l6-6 6 6"/>',later:'<path d="M12 5v14M6 13l6 6 6-6"/>',pane:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16M16.5 9h2M16.5 13h2"/>',
 start:'<path d="M5 5v14"/><path d="M9 5l11 7-11 7z"/>',playcur:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10 8.5l5 2.5-5 2.5z"/><path d="M8 20h8"/>',
 pv:'<rect x="3" y="4" width="11" height="8" rx="1.5"/><rect x="16" y="4" width="5" height="5" rx="1"/><path d="M3 16h18M3 19.5h12"/>',custom:'<rect x="3" y="5" width="7" height="5" rx="1"/><rect x="3" y="14" width="7" height="5" rx="1"/><path d="M13 7.5h8M13 16.5h8"/><path d="M14 11l3 1.5L14 14"/>',
 coach:'<circle cx="12" cy="7" r="3"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/><path d="M17 4l2-1M19 8h2"/>',review:'<rect x="4" y="3.5" width="13" height="17" rx="1.5"/><path d="M7.5 8h6M7.5 11.5h6M7.5 15h3"/><circle cx="17.5" cy="16.5" r="3"/><path d="M19.7 18.7L22 21"/>',
 abc:'<path d="M3 15l3-8 3 8M4 13h4"/><path d="M12 7v8M12 11a2 2 0 1 1 0 4"/><path d="M15 19l2 2 4-5"/>',a11y:'<circle cx="12" cy="5" r="2"/><path d="M5 9h14M12 9v6M8 21l4-6 4 6"/>',
 read:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5l2 2 4-4"/>',changes:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 8h8M8 12h5M14 15l2 2 3-4"/>',
 cmdel:'<path d="M4 5h16v11H9l-5 4z"/><path d="M10 8l4 5M14 8l-4 5"/>',cmprev:'<path d="M4 5h16v11H9l-5 4z"/><path d="M13 8l-3 2.5 3 2.5"/>',cmnext:'<path d="M4 5h16v11H9l-5 4z"/><path d="M11 8l3 2.5-3 2.5"/>',
 notes:'<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',sorter:'<rect x="3.5" y="4.5" width="7" height="6" rx="1"/><rect x="13.5" y="4.5" width="7" height="6" rx="1"/><rect x="3.5" y="13.5" width="7" height="6" rx="1"/><rect x="13.5" y="13.5" width="7" height="6" rx="1"/>',
 normal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M8 15h13"/>',reading:'<path d="M4 6c3-1.5 5-1.5 8 0v13c-3-1.5-5-1.5-8 0z"/><path d="M12 6c3-1.5 5-1.5 8 0v13c-3-1.5-5-1.5-8 0"/>',
 zoom:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5"/>',fit:'<rect x="5" y="7" width="14" height="10" rx="1"/><path d="M2 5v3M2 5h3M22 5v3M22 5h-3M2 19v-3M2 19h3M22 19v-3M22 19h-3"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',support:'<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3.5" y="13" width="4" height="6" rx="1.5"/><rect x="16.5" y="13" width="4" height="6" rx="1.5"/>',
 feedback:'<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h6"/>',kbd:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h1M9.5 10h1M13 10h1M16.5 10h1M7 14h10"/>',
 newf:'<path d="M12 3l2.2 5.8 6.2.4-4.8 3.9 1.6 6-5.2-3.4-5.2 3.4 1.6-6L3.6 9.2l6.2-.4z"/>',fwd:'<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M4 15V5a1 1 0 0 1 1-1h10"/>',
 bwd:'<rect x="4" y="4" width="11" height="11" rx="1.5"/><path d="M20 9v10a1 1 0 0 1-1 1H9" stroke-dasharray="2 2"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 alignobj:'<path d="M4 3v18"/><rect x="7" y="6" width="10" height="4" rx="1"/><rect x="7" y="14" width="6" height="4" rx="1"/>',groupobj:'<rect x="3" y="3" width="18" height="18" rx="1" stroke-dasharray="3 2"/><rect x="6" y="6" width="6" height="6"/><rect x="12" y="12" width="6" height="6"/>',
 rotate:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',autofix:'<path d="M5 19L16 8M14 6l4 4"/><rect x="3" y="3" width="6" height="6" rx="1"/>',
 chshape:'<rect x="3" y="11" width="9" height="9" rx="1"/><circle cx="16" cy="8" r="5"/><path d="M8 4l3 3-3 3"/>',alttext:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 15l3-6 3 6M8 13h4M15 9v6"/>',
 chpic:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 12a4 4 0 0 1 7-2.5M16 12a4 4 0 0 1-7 2.5M15 7v3h-3M9 17v-3h3"/>',reset:'<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/>',
 fmtpane:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16"/><path d="M6 9l3 3-3 3"/>',crop:'<path d="M6 2v16h16"/><path d="M2 6h16v16"/>',
 shade:'<path d="M5 12l7-7 6 6-7 7z"/><rect x="3" y="20" width="18" height="2.6" class="sw csw" stroke="none"/>',borders:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="2 2"/><path d="M4 20h16M4 4h16" />',
 weight:'<path d="M4 6h16" stroke-width="1"/><path d="M4 11h16" stroke-width="2"/><path d="M4 17h16" stroke-width="3.5"/>',pencolor:'<path d="M4 18l4-1L19 6l-3-3L5 14z"/><rect x="3" y="20" width="18" height="2.6" class="sw tpsw" stroke="none"/>',
 tbldel:'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M9 10l6 6M15 10l-6 6"/>',insabove:'<rect x="3.5" y="10" width="17" height="10" rx="1"/><path d="M12 2v6M9 5h6"/>',
 insbelow:'<rect x="3.5" y="4" width="17" height="10" rx="1"/><path d="M12 16v6M9 19h6"/>',insleft:'<rect x="10" y="3.5" width="10" height="17" rx="1"/><path d="M2 12h6M5 9v6"/>',
 insright:'<rect x="4" y="3.5" width="10" height="17" rx="1"/><path d="M16 12h6M19 9v6"/>',merge:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M5 12h3M16 12h3M9 9l3 3-3 3M15 9l-3 3 3 3"/>',
 split:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14"/><path d="M8 9l-3 3 3 3M16 9l3 3-3 3"/>',distrows:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16M4 15h16"/>',
 distcols:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M9 4v16M15 4v16"/>',atop:'<path d="M4 4h16M12 8v12M8 12l4-4 4 4"/>',amid:'<path d="M4 12h16M12 3v6M12 15v6M9 6l3 3 3-3M9 18l3-3 3 3"/>',
 abot:'<path d="M4 20h16M12 4v12M8 12l4 4 4-4"/>',margins:'<rect x="3" y="3" width="18" height="18" rx="1"/><rect x="7" y="7" width="10" height="10" stroke-dasharray="2 2"/>',
 satext:'<rect x="3" y="4" width="8" height="16" rx="1"/><path d="M5 8h4M5 12h4M5 16h3"/><rect x="14" y="8" width="7" height="8" rx="1"/>',promote:'<path d="M14 6l-6 6 6 6"/><path d="M20 12H8"/>',demote:'<path d="M10 6l6 6-6 6"/><path d="M4 12h12"/>',
 sacolors:'<circle cx="8" cy="9" r="4"/><circle cx="16" cy="9" r="4"/><circle cx="12" cy="15" r="4"/>',morefont:'<text x="9" y="17" text-anchor="middle" font-size="14" stroke="none" fill="currentColor" font-family="Arial">A</text><circle cx="17" cy="12" r="1"/><circle cx="20" cy="12" r="1"/>',
 morepara:'<path d="M4 6h10M4 10h10M4 14h10"/><circle cx="17" cy="18" r="1"/><circle cx="20" cy="18" r="1"/>',eyedrop:'<path d="M14 4l6 6-3 3-6-6zM11 7l-7 7v3h3l7-7"/>',
 cloud:'<path d="M7 18a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/><path d="M9.5 13.5l2 2 3.5-3.5"/>',more:'<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',
};
const pwIc=n=>n&&PWI[n]?`<svg class="i-${n}" viewBox="0 0 24 24" aria-hidden="true">${PWI[n]}</svg>`:"";
/* ---------------- rendering ---------------- */
function pwTip(o){const k=pwKey(o.k);return (o.tip?(window.__ZH&&o.ztip?o.ztip:o.tip):pwL(o))+(k?` (${k})`:"")}
/* Classic big buttons break their label before the last word, as Office does ("New | Slide", "Mark All as | Read") */
function pwBigLab(t,big){t=String(t||"");const i=t.lastIndexOf(" ");return big&&i>0?pwEsc(t.slice(0,i))+"<br>"+pwEsc(t.slice(i+1)):pwEsc(t)}
function pwCtl(o,ctx){const big=o.big&&ctx.classic?" big":"",lab=!o.nolab||o.big?`<span class="rl">${pwBigLab(o.vis&&ctx.classic?(window.__ZH&&o.zvis?o.zvis:o.vis):pwL(o),o.big&&ctx.classic)}</span>`:"";
  const id=o.id?` id="pw-${o.id}${ctx.sfx||""}"`:"",tg=o.tog?' aria-pressed="false"':"";
  switch(o.t){
  case "b":return `<button class="rb pwc${big}${o.nolab&&!o.big?" ic":""}"${id} data-pw="${pwEsc(o.a)}" aria-label="${pwEsc(pwL(o))}" title="${pwEsc(pwTip(o))}"${tg}>${pwIc(o.ic)}${o.nolab&&!o.big?"":lab}</button>`;
  case "sp":return `<span class="split pwsplit${big}"><button class="rb spm pwc${big}${o.nolab&&!o.big?" ic":""}"${id} data-pw="${pwEsc(o.a)}" aria-label="${pwEsc(pwL(o))}" title="${pwEsc(pwTip(o))}"${tg}>${pwIc(o.ic)}${o.nolab&&!o.big?"":lab}</button><button class="rb spc pwc${big}" data-pwm="${o.m}" aria-haspopup="menu" aria-expanded="false" aria-label="${pwEsc(window.__ZH?o.zmore:o.more)}" title="${pwEsc(window.__ZH?o.zmore:o.more)}"><i class="car"></i></button></span>`;
  case "dd":return `<button class="rb dd pwc${big}${o.nolab&&!o.big?" ic":""}"${id} data-pwm="${o.m}" aria-haspopup="menu" aria-expanded="false" aria-label="${pwEsc(pwL(o))}" title="${pwEsc(pwTip(o))}">${pwIc(o.ic)}${o.nolab&&!o.big?"":lab}<i class="car"></i></button>`;
  case "cb":return `${o.slab&&ctx.classic?`<span class="pwsl pwcbl">${pwIc("play")}${pwEsc(window.__ZH?o.zsvis:o.svis)}</span>`:""}<span class="pwcb" style="width:${o.w}px"><input role="combobox" aria-expanded="false" aria-label="${pwEsc(pwL(o))}" data-pwcb="${o.id}" spellcheck="false" autocomplete="off"><button class="pwcbb" data-pwm="${o.m}" aria-haspopup="menu" tabindex="-1"${o.id==="fontSize"?` aria-label="${pwEsc(pwL(o))}"`:' aria-label=""'}><i class="car"></i></button></span>`;
  case "spin":return `<span class="pwspin"><span class="pwsl">${pwEsc(pwL(o))}</span><input role="spinbutton" data-pwspin="${o.id}" aria-label="${pwEsc(pwL(o))}" style="width:${o.w||64}px" data-step="${o.step||.1}" data-unit="${pwEsc(o.unit||"")}"><span class="pwsb"><button data-pwsp="${o.id}:1" aria-label="${pwT("More","更多")}" tabindex="-1">▲</button><button data-pwsp="${o.id}:-1" aria-label="${pwT("Less","更少")}" tabindex="-1">▼</button></span></span>`;
  case "chk":return `<label class="pwchk"><input type="checkbox" data-pwchk="${pwEsc(o.a)}" data-st="${pwEsc(o.chk)}"><span>${pwEsc(pwL(o))}</span></label>`;
  case "gal":{const items=o.dyn?pwDyn(o.dyn,o)||[]:o.items;return `<span class="pwgal" role="radiogroup" aria-label="${pwT("Gallery","库")}" data-gal="${o.id}">${items.map(it=>pwTile(it,"radio")).join("")}<button class="rb pwgmore" data-pwm="${o.more}" aria-haspopup="menu" aria-label="${pwEsc(window.__ZH?o.moreZh:o.moreEn)}" title="${pwEsc(window.__ZH?o.moreZh:o.moreEn)}"><i class="car"></i></button></span>`}
  case "col":return `<div class="rcol">${o.c.map(x=>pwCtl(x,ctx)).join("")}</div>`;
  case "row":return `<div class="rrw">${o.c.map(x=>pwCtl(x,ctx)).join("")}</div>`;
  }return ""}
const PW_GIC={Font:"fcolor",Paragraph:"al",Drawing:"textbox",Editing:"find",Slides:"layout",Claude:"designer",Illustration:"shapes",Media:"pic",Text:"textbox",Timing:"pane",Reorder:"earlier","Table Style Options":"table","Rows & Columns":"insbelow","Cell Size":"distrows",Alignment:"al","Table Size":"table",Arrange:"arrange",Size:"size","Create Graphic":"satext","Screen Reader":"alttext","Color & Contrast":"fcolor"};
function pwGroup(gr,ctx){const lab=pwEsc(pwL(gr));
  const first=PW_GIC[gr.en]?{ic:PW_GIC[gr.en]}:gr.c.find(c=>c.ic)||gr.c.flatMap(c=>c.c||[]).find(c=>c.ic)||gr.c.flatMap(c=>c.c||[]).flatMap(c=>c.c||[]).find(c=>c.ic)||{};
  return `<div class="rg pwg" role="group" aria-label="${lab}" data-g="${lab}" data-gid="${pwEsc(gr.en||"")}">${ctx.classic?`<button class="rb big pwcol-btn" aria-haspopup="true" aria-label="${lab}" title="${lab}">${pwIc(first.ic||"more")}<span class="rl">${lab}</span><i class="car"></i></button>`:""}<div class="rgb">${gr.c.map(c=>pwCtl(c,ctx)).join("")}</div>${ctx.classic?`<div class="rgn">${lab}${gr.launch?pwCtl(gr.launch,{classic:false}).replace('class="rb','class="rb pwlaunch'):""}</div>`:""}${!ctx.classic&&gr.launch?"":""}</div>`}
/* tile preview content for galleries / tile menus */
function pwTile(it,role){const dis=it.dis==="always"||(it.dis&&pwDis(it.dis));const lab=pwL(it);
  const tip=pwEsc(lab+(it.desc&&(!window.__ZH||it.zdesc)?" "+(window.__ZH?it.zdesc:it.desc):""));
  return `<button class="pwtile${it.th?" th":it.tr?" tr":it.fx?" fx":it.ts?" ts":it.ps!=null?" ps":it.sa?" sa":it.vr?" vr":""}" role="${role||"menuitem"}" ${role==="radio"||it.t==="r"?'aria-checked="false"':""} data-pw="${pwEsc(it.a||"")}" data-st="${pwEsc(it.chk||"")}" aria-label="${pwEsc(lab)}" title="${tip}"${dis?' aria-disabled="true" disabled':""}>${(()=>{const pv=pwPrev(it);return pv+(it.th||it.tr||it.fx||it.vr||it.lay||!pv?`<span class="tl">${pwEsc(lab)}</span>`:"")})()}</button>`}
function pwPrev(it){if(it.th)return `<span class="thp" data-th="${pwEsc(it.th)}"></span>`;if(it.vr)return `<span class="thp" data-vr="${it.vr}"></span>`;
  if(it.tr)return `<span class="trp">${pwIc("trans")}</span>`;if(it.fx)return `<span class="fxp ${it.fx.split(":")[0]}">${pwIc("newf")}</span>`;
  if(it.glyph!=null)return `<span class="gly">${pwEsc(/^m\d$/.test(it.glyph)?["• ◦ ▪","❖ ➢ ▪","□ ➢ •"][+it.glyph[1]-1]:it.glyph==="none"?pwT("None","无"):it.glyph.replace(/\|/g," "))}</span>`;
  if(it.ts)return `<span class="tsp" data-ts="${pwEsc(it.ts)}"></span>`;if(it.ps!=null)return `<span class="psp" data-ps="${it.ps}"></span>`;
  if(it.sa)return `<span class="sap">${pwIc("smart")}</span>`;if(it.ck)return `<span class="chp">${pwIc("chart")}</span>`;if(it.cc!=null)return `<span class="ccp" data-cc="${it.cc}"></span>`;if(it.ss!=null)return `<span class="ssp" data-ss="${it.ss}"></span>`;
  if(it.lay)return `<span class="layp" data-lay="${it.lay}"></span>`;if(it.sst!=null){const st=pwStyleList()[it.sst];return st?`<span class="sstp" style="${[`background:#${th().bg};border:2px solid #${st.c}`,`background:#${st.c}`,`background:#${st.c};border:2px solid #fff;outline:1px solid #${st.c}`,`background:#${mix(st.c,"FFFFFF",.8)};border:1px solid #${st.c}`,`background:#${st.c};box-shadow:1px 2px 3px rgba(0,0,0,.4)`,`background:linear-gradient(#${mix(st.c,"FFFFFF",.3)},#${st.c});box-shadow:1px 2px 4px rgba(0,0,0,.5)`][st.k]}">Abc</span>`:""}
  if(it.icon&&typeof iconSvg==="function")return iconSvg(it.icon,"currentColor",1.6);
  if(it.shp)return `<svg class="shpp" viewBox="-2 -2 28 28" aria-hidden="true"><path d="${pwShapeIcon(it.shp)}"/></svg>`;return ""}
function pwShapeIcon(p){if(p==="textbox")return "M2,2H22V22H2Z M7,8H17M12,8V18";if(p==="line")return "M2,22L22,2";if(p==="arrow")return "M2,22L22,2M14,2H22V10";if(p==="dblArrow")return "M2,22L22,2M14,2H22V10M2,14V22H10";
  if(/^bentConnector/.test(p))return "M2,4H12V20H22"+(/:a/.test(p)?"M18,16L22,20L18,24":"");if(/^curvedConnector/.test(p))return "M2,4C14,4 10,20 22,20";
  try{return pwShapeD(p,24,24)}catch{return "M2,2H22V22H2Z"}}
function pwRenderTabs(){const rt=$("rtabs");if(!rt)return;
  const tabs=PWD.tabs.filter(t=>!t.ctx||PW.ctxTabs.includes(t.id));
  const right=$("pwRight")||rt.querySelector(".tright");
  rt.querySelectorAll(".rt[data-tab],#fileTab,.pwfile").forEach(e=>e.remove());
  const frag=document.createDocumentFragment();
  const f=document.createElement("button");f.className="rt file pwfile";f.id="fileTab";f.setAttribute("aria-haspopup","menu");f.dataset.pwm="mFile";f.textContent=pwT("File","文件");frag.append(f);
  for(const t of tabs){const b=document.createElement("button");b.className="rt"+(t.ctx?" ctx":"");b.setAttribute("role","tab");b.dataset.tab=t.id;b.textContent=pwL(t);b.setAttribute("aria-selected",String(PW.tab===t.id));if(PW.tab===t.id)b.classList.add("on");frag.append(b)}
  rt.prepend(frag);requestAnimationFrame(pwTight)}
function pwRenderRibbon(){const host=$("rpanes");if(!host)return;const classic=PW.mode==="classic";
  let leg=$("pwLegacy");if(!leg){leg=document.createElement("div");leg.id="pwLegacy";leg.hidden=true;leg.setAttribute("inert","");leg.style.display="none";document.body.append(leg);for(const p of [...host.querySelectorAll(":scope > .rp")])leg.append(p)}
  host.querySelectorAll(":scope > .rp.pwrp").forEach(e=>e.remove());
  const R=PWD.rib[classic?"classic":"single"];
  for(const t of PWD.tabs){const p=document.createElement("div");p.className="rp pwrp"+(classic?" classic":" single");p.dataset.tab=t.id;p.setAttribute("role","tabpanel");p.setAttribute("aria-label",pwL(t));p.hidden=PW.tab!==t.id;
    p.innerHTML=R[t.id].map(g=>pwGroup(g,{classic})).join("")+(`<div class="rg pwg pwmoreg" role="group" aria-label="${pwT("More Options","更多选项")}" hidden><div class="rgb"><button class="rb ic pwovf" data-pwovf="1" aria-haspopup="menu" aria-label="${pwT("More Options","更多选项")}" title="${pwT("More Options","更多选项")}">${pwIc("more")}</button></div></div>`);
    host.insertBefore(p,$("ribToggle"))}
  document.body.classList.toggle("pwclassic",classic);document.body.classList.toggle("pwsingle",!classic);
  if(typeof WEB!=="undefined")WEB.simple=!classic;
  pwSync();requestAnimationFrame(pwFit)}
/* overflow: Single Line hides groups from the right into "More Options"; Classic collapses groups into one button */
function pwTight(){const rt=$("rtabs");if(!rt)return;rt.classList.remove("pwtight");if(rt.scrollWidth>rt.clientWidth+1)rt.classList.add("pwtight")}
function pwFit(){pwTight();const p=document.querySelector("#rpanes > .rp.pwrp:not([hidden])");if(!p||!p.clientWidth)return;const gs=[...p.querySelectorAll(":scope > .pwg:not(.pwmoreg)")];
  gs.forEach(g=>{g.hidden=false;g.classList.remove("pwcol")});p.classList.remove("pwcompact");const mg=p.querySelector(".pwmoreg");if(mg)mg.hidden=true;
  const avail=()=>p.clientWidth+1;const used=()=>p.scrollWidth;
  if(used()<=avail())return;
  if(PW.mode==="classic"){p.classList.add("pwcompact");for(let i=gs.length-1;i>=0&&used()>avail();i--){gs[i].classList.add("pwcol")}
    /* still too wide with every group collapsed: the rest goes into "More Options", never a scrolling or clipped ribbon */
    if(used()>avail()&&mg){mg.hidden=false;for(let i=gs.length-1;i>=0&&used()>avail();i--)gs[i].hidden=true}return}
  if(mg)mg.hidden=false;for(let i=gs.length-1;i>=0&&used()>avail();i--)gs[i].hidden=true}
addEventListener("resize",()=>{clearTimeout(pwFit.t);pwFit.t=setTimeout(()=>{pwFit();pwRibbonShow()},60)});
function pwSetTab(t,keep){if(!PWD.tabs.some(x=>x.id===t)||(PWD.tabs.find(x=>x.id===t).ctx&&!PW.ctxTabs.includes(t)))t="home";PW.tab=t;try{store.set("rtab",PWD.tabs.find(x=>x.id===t).ctx?"home":t)}catch{}
  for(const b of $("rtabs").querySelectorAll(".rt[data-tab]")){const on=b.dataset.tab===t;b.classList.toggle("on",on);b.setAttribute("aria-selected",String(on))}
  for(const p of $("rpanes").querySelectorAll(":scope > .rp.pwrp"))p.hidden=p.dataset.tab!==t;
  if(t!=="draw"){if(typeof drawMode!=="undefined"&&drawMode?.kind==="ink")setDrawMode(null);if(typeof eraseMode!=="undefined"&&eraseMode)setErase(false)}
  if(PW.show==="tabs"&&!keep){PW.floating=true;document.body.classList.add("pwfloat")}
  pwSync();requestAnimationFrame(()=>{pwFit();if(view==="editor"){layoutStage();drawSel()}})}
/* ribbon display: always / tabs only / adjust automatically */
function pwRibbonShow(){const tabsOnly=PW.show==="tabs"||(PW.show==="auto"&&innerHeight<520);document.body.classList.toggle("ribmin",tabsOnly&&!PW.floating);document.body.classList.toggle("pwtabsonly",tabsOnly)}
/* ---------------- state ---------------- */
function pwSelKinds(){const items=typeof selItems==="function"?selItems():[];const objs=items.filter(i=>i.o).map(i=>i.o);return {items,objs,flat:typeof flatObjs==="function"?flatObjs(objs):objs}}
function pwCtxFor(){const {objs,items}=pwSelKinds();const out=[];const ed=typeof editingEl==="function"&&editingEl();
  const tbl=objs.some(o=>o.k==="table")||!!(document.activeElement&&document.activeElement.closest?.("#slideBox td"));
  if(objs.some(o=>o.k==="pic"))out.push("picture");
  if(objs.some(o=>o.sa))out.push("smartart");
  else if(objs.some(o=>o.k==="shape"||o.k==="text"||o.k==="line"||o.k==="group"||o.k==="icon")||(items.length&&items.some(i=>!i.o))||(ed&&!tbl))out.push("shape");
  if(tbl){out.push("tdesign","tlayout")}
  return out}
function pwUpdateCtx(){if(view!=="editor")return;const want=pwCtxFor();if(want.join()===PW.ctxTabs.join())return;const wasCtx=!!PWD.tabs.find(x=>x.id===PW.tab)?.ctx;PW.ctxTabs=want;pwRenderTabs();if(wasCtx&&!want.includes(PW.tab))pwSetTab("home",true)}
function pwDis(k){if(typeof deck==="undefined"||!deck)return true;const {objs,flat,items}=pwSelKinds();
  switch(k){case "obj":return !objs.length&&!items.length;case "multi":return objs.length<2;case "multi3":return items.length<3;case "group":return !objs.some(o=>o.k==="group");
  case "text":return !(typeof paraTargets==="function"&&paraTargets().length);case "line":return !flat.some(o=>o.k==="line");case "cell":return !pwCell();case "always":return true}return false}
function pwCell(){const a=document.activeElement;return a&&a.closest?.("#slideBox td[contenteditable]")?a.closest("td"):null}
function pwChk(k){if(!k||typeof deck==="undefined"||!deck)return false;const s=deck.slides[cur]||{};const [a,b,c]=k.split(":");let ps=null;try{ps=typeof paraState==="function"?paraState():null}catch{}
  const {flat,objs}=pwSelKinds();const o=flat[0]||{};
  switch(a){case "mode":return (typeof WEB!=="undefined"?WEB.mode:"edit")===b;case "rib":return PW.mode===b;case "ribshow":return PW.show===b;
  case "al":return ps?.align===b;case "va":return ps?.valign===b;case "ls":return !!ps&&Math.abs((ps.ls||1)-parseFloat(b))<.01;
  case "bul":return !!ps&&(b==="none"?ps.list==="none":ps.list==="bul"&&pwParaBc()===b);case "num":return !!ps&&(b==="none"?ps.list==="none":ps.list==="num"&&pwParaNf()===b);
  case "numOn":return ps?.list==="num";case "fmt":return pwFmtOn(b);
  case "pane":return PW.pane===b||(b==="comments"&&!$("side").hidden&&typeof sideTab!=="undefined"&&sideTab==="cm")||(b==="anim"&&!$("side").hidden&&typeof sideTab!=="undefined"&&sideTab==="anim")||(b==="ask"&&!$("ask").hidden);
  case "alignTo":return PW.alignTo===b;case "lw":return Math.abs(((o.lw||0)*.75)-pwPt(b))<.05;case "dash":return (o.dash||"solid")===pwDashIn(b);case "sk":return (o.sketch||"none")===b;
  case "arr":return `${o.head||"none"}|${o.tail||"none"}`===b;case "hidden":return !!s.hidden;case "hf":return !!deck.hf?.footerOn;case "theme":return pwThemeName()===b;case "variant":return (deck.pwVariant||1)===+b;
  case "size":return b==="16x9"?Math.abs(W/H-16/9)<.01:Math.abs(W/H-4/3)<.01;case "trans":return ((s.transition?.type)||"none")===b;case "anim":return pwAnimChk(b,c);case "as":return pwAnimStart()===b;
  case "crop":return typeof cropMode!=="undefined"&&cropMode;case "to":return !!pwTbl()?.ts?.[b];case "tblLock":return !!pwTbl()?.lockAR;case "ts":return pwTbl()?.ts?.name===k.slice(3);
  case "ps":return o.k==="pic"&&o.ps===+b;case "sa":return objs.some(x=>x.sa===k.slice(3));case "sac":return objs.some(x=>x.sac===+b);case "sas":return objs.some(x=>x.sas===+b);
  case "satext":return PW.pane==="satext";case "ruler":return !!VIEW.rulers;case "hideProof":return PW.hideProof;case "markup":return PW.markup;case "cm":return pwTbl()?.cm===b;
  case "pt":return PW.penThick[b]===+c;case "er":return PW.eraserKind===b;case "pw":return PW.cellPen.w===k.slice(3);case "bd":return false;
  case "ptr":return typeof P!=="undefined"&&P.tool===b}return false}
function pwPt(s){s=String(s).replace(" pt","");const m={"¼":.25,"½":.5,"¾":.75,"1½":1.5,"2¼":2.25,"4½":4.5};return m[s]??parseFloat(s)}
function pwDashIn(v){return {sysDot:"dot",sysDash:"sqdot",dash:"dash",dashDot:"dashDot",lgDash:"lgDash",lgDashDot:"lgDashDot",lgDashDotDot:"lgDashDotDot",solid:"solid"}[v]||v}
function pwFmtOn(b){const ed=editingEl();try{if(ed)return document.queryCommandState(b==="strike"?"strikeThrough":b==="sub"?"subscript":"superscript")}catch{}const p0=textObjs()[0]?.paras?.[0];return b==="strike"?!!p0?.s:false}
function pwParaFirst(){try{const s=curS(),t=paraTargets()[0];if(!t)return null;if(t.field!=null)return null;const r=tgParas(s,t);return r?.ps[0]||r?.o.paras[0]||null}catch{return null}}
function pwParaBc(){const p=pwParaFirst();return p?.bc||"•"}
function pwParaNf(){const p=pwParaFirst();return p?.nf||"1."}
function pwTbl(){const o=pwSelKinds().objs.find(x=>x.k==="table");if(o)return o;const td=document.activeElement?.closest?.("#slideBox [data-sel]");if(td){const k=td.dataset.sel;const it=itemOf(k);if(it?.o?.k==="table")return it.o}return null}
function pwThemeName(){return deck?.pwTheme||PW_THEME_DEFAULT}
function pwAnimSel(){const s=curS();let tg=typeof animTargets==="function"?animTargets():[];if(!tg.length&&PW.animKeep&&PW.animKeepSlide===s?.id)tg=PW.animKeep;return (s?.anims||[]).filter(a=>tg.includes(a.t))}
function pwAnimChk(cls,fx){const l=pwAnimSel();if(cls==="none")return !l.length&&pwSelKinds().items.length>0;if(cls==="other")return l.some(a=>a.fx==="other");return l.some(a=>a.cls===cls&&a.fx===fx)}
function pwAnimStart(){const a=pwAnimSel()[0];return a?.trig||"click"}
/* sync every pressed / checked / value state of the visible ribbon */
function pwSync(){if(typeof deck==="undefined"||!deck||view!=="editor")return;pwUpdateCtx();const p=document.querySelector("#rpanes > .rp.pwrp:not([hidden])");if(!p)return;
  const ro=typeof WEB!=="undefined"&&WEB.mode==="view";
  for(const b of p.querySelectorAll("[data-pw][aria-pressed]")){b.setAttribute("aria-pressed",String(pwPressed(b.dataset.pw)));b.classList.toggle("on",b.getAttribute("aria-pressed")==="true")}
  for(const b of p.querySelectorAll(".pwtile[data-st]")){const on=pwChk(b.dataset.st);b.setAttribute("aria-checked",String(on));b.classList.toggle("on",on)}
  for(const c of p.querySelectorAll("[data-pwchk]")){c.checked=pwChk(c.dataset.st);c.disabled=!pwTbl()}
  for(const b of p.querySelectorAll('[data-pw="undo"]'))b.disabled=!hist.u.length||ro;for(const b of p.querySelectorAll('[data-pw="redo"]'))b.disabled=!hist.r.length||ro;
  for(const sp of p.querySelectorAll(".pwsplit")){const m=sp.querySelector('[data-pw="undo"]');if(m)sp.querySelector(".spc").disabled=m.disabled}
  const sd=(sel,on)=>{for(const b of p.querySelectorAll(sel))b.disabled=!on};
  const hasO=pwSelKinds().items.length>0,{objs,flat}=pwSelKinds();
  sd('[data-pw="delete"]',true);sd('[data-pwm="mGroupObj"]',objs.length>1||objs.some(o=>o.k==="group"));sd('[data-pw="autoFix"]',hasO);
  const tr=deck.slides[cur]?.transition;sd("#pw-transOptBtn",tr&&tr.type&&tr.type!=="none"&&tr.type!=="other"&&pwTransOpts(tr.type).length>0);
  sd("#pw-animOptBtn",pwAnimSel().length>0);
  sd('[data-pwm="mCustomShow"]',deck.slides.length>0);
  sd('[data-pw="cmDelete"],[data-pwm="mDeleteComment"]',pwCmAll().length>0);sd('[data-pw="cmPrev"],[data-pw="cmNext"]',pwCmAll().length>0);
  sd('[data-pw="previewAnim"]',true);sd('[data-pw="previewTrans"]',true);
  sd('[data-pw="tblMerge"]',!!pwTbl());sd('[data-pw="tblSplit"]',!!pwTbl());
  sd('[data-pw="cropShape"],[data-pw="crop"]',flat.some(o=>o.k==="pic"));
  /* combos and spins */
  for(const i of p.querySelectorAll("[data-pwcb]"))if(document.activeElement!==i)i.value=pwCbVal(i.dataset.pwcb);
  for(const i of p.querySelectorAll("[data-pwspin]")){const v=pwSpinVal(i.dataset.pwspin);if(document.activeElement!==i)i.value=v==null?"":v;i.disabled=v==null;for(const b of i.parentElement.querySelectorAll("button"))b.disabled=v==null}
  /* colour bars on split buttons */
  document.documentElement.style.setProperty("--pw-hl","#"+PW.hl);document.documentElement.style.setProperty("--pw-fc","#"+PW.fc);
  document.documentElement.style.setProperty("--pw-sf","#"+(PW.sf||th().accent));document.documentElement.style.setProperty("--pw-so","#"+(PW.so||th().fg));
  document.documentElement.style.setProperty("--pw-pkb","#"+PW.penColor.black);document.documentElement.style.setProperty("--pw-pkr","#"+PW.penColor.red);document.documentElement.style.setProperty("--pw-pkh","#"+PW.penColor.hl);
  /* split-button labels follow the current colour, as PowerPoint does ("Font Color Red") */
  for(const b of p.querySelectorAll('[data-pw="fontColor"]')){const n=pwColorName(PW.fc);b.setAttribute("aria-label",pwT("Font Color ","字体颜色 ")+n);b.title=b.getAttribute("aria-label");const m=b.nextElementSibling;if(m){m.setAttribute("aria-label",b.getAttribute("aria-label")+pwT(" Show More Options"," 显示更多选项"));m.title=m.getAttribute("aria-label")}}
  for(const b of p.querySelectorAll('[data-pw="highlight"]')){const n=pwColorName(PW.hl);b.setAttribute("aria-label",pwT("Highlight Color ","高亮颜色 ")+n);b.title=b.getAttribute("aria-label");const m=b.nextElementSibling;if(m){m.setAttribute("aria-label",b.getAttribute("aria-label")+pwT(" Show More Options"," 显示更多选项"));m.title=m.getAttribute("aria-label")}}
  /* Hide Slide label in Single Line */
  pwPaintPreviews(p)}
function pwPressed(a){const [n,v]=a.split(":");const {flat}=pwSelKinds();let ps=null;try{ps=paraState()}catch{}
  switch(n){case "bold":case "italic":case "underline":{const ed=editingEl();try{if(ed)return document.queryCommandState(n)}catch{}const p0=textObjs()[0]?.paras?.[0];return !!p0?.[{bold:"b",italic:"i",underline:"u"}[n]]}
  case "strike":case "sub":case "sup":return pwFmtOn(n);case "align":return ps?.align===v;case "bullet":return ps?.list==="bul";case "number":return ps?.list==="num";
  case "painter":return typeof painter!=="undefined"&&!!painter;case "hideSlide":return !!deck.slides[cur]?.hidden;case "pane":return pwChk("pane:"+v);
  case "drawSelect":return !drawMode&&!eraseMode;case "drawTouch":return drawMode?.kind==="ink";case "lasso":return !!PW.lasso;case "eraser":return !!eraseMode;
  case "pen":return drawMode?.kind==="ink"&&drawMode.pen===v;case "drawRuler":case "ruler":return !!VIEW.rulers;case "notes":return !$("notesWrap").hidden;
  case "viewSorter":return !$("sorter").hidden;case "viewNormal":return $("sorter").hidden;case "crop":return typeof cropMode!=="undefined"&&cropMode;
  case "cellAlign":{const c=pwCell();return !!c&&(c.style.textAlign||"left")===v}case "cellVAlign":{const c=pwCell();return !!c&&(c.style.verticalAlign||"top")===v}
  case "saText":return PW.pane==="satext";case "saRtl":return !!pwSelKinds().objs.find(o=>o.sa)?.saRtl}return false}
function pwColorName(hex){hex=String(hex||"").toUpperCase();const n={"FF0000":["Red","红色"],"FFFF00":["Yellow","黄色"],"00FF00":["Green","绿色"],"00FFFF":["Cyan","青色"],"FF00FF":["Magenta","洋红"],"0000FF":["Blue","蓝色"],"000080":["Dark Blue","深蓝"],"008080":["Dark Cyan","深青色"],"008000":["Dark Green","深绿"],"800080":["Dark Magenta","深洋红"],"800000":["Dark Red","深红"],"808000":["Dark Yellow","深黄"],"808080":["Grey","灰色"],"C0C0C0":["Light Grey","浅灰色"],"000000":["Black","黑色"],"FFFFFF":["White","白色"],"C00000":["Dark Red","深红"],"FFC000":["Orange","橙色"],"92D050":["Light Green","浅绿"],"00B050":["Green","绿色"],"00B0F0":["Light Blue","浅蓝"],"0070C0":["Blue","蓝色"],"002060":["Dark Blue","深蓝"],"7030A0":["Purple","紫色"]}[hex];
  if(n)return pwT(n[0],n[1]);const t=pwPalette().find(c=>c.hex===hex);return t?pwL(t):"#"+hex}
function pwCbVal(id){const p0=textObjs()[0]?.paras?.[0];const ed=editingEl();
  if(id==="fontName"){if(ed){const f=pwCaretStyle("fontFamily");if(f)return f.split(",")[0].replace(/['"]/g,"").trim()}return p0?(p0.font||th().bf):""}
  if(id==="fontSize"){if(ed){const s=pwCaretStyle("fontSize");const k=parseFloat(getComputedStyle($("slideBox")).getPropertyValue("--k"))||slideScale||1;if(s)return String(Math.round(parseFloat(s)/k*.75*2)/2)}return p0?String(Math.round(p0.size*.75*2)/2):""}
  if(id==="animStart"){const a=pwAnimSel()[0];return a?pwT({click:"On Click",with:"With Previous",after:"After Previous"}[a.trig||"click"],{click:"单击时",with:"与上一动画同时",after:"上一动画之后"}[a.trig||"click"]):""}return ""}
function pwCaretStyle(prop){const sl=getSelection();if(!sl.rangeCount)return null;let n=sl.getRangeAt(0).startContainer;if(n.nodeType===3)n=n.parentElement;return n?getComputedStyle(n)[prop]:null}
function pwSpinVal(id){const {flat,objs}=pwSelKinds();const o=objs[0];const IN=1/PXI;const r=v=>Math.round(v*100)/100;
  const tr=deck.slides[cur]?.transition;
  switch(id){case "transDur":return tr&&tr.type&&tr.type!=="none"?(tr.dur??pwTransDur(tr.type)).toFixed(2):(0).toFixed(2);
  case "animDur":{const a=pwAnimSel()[0];return a?(+(a.dur??.5)).toFixed(2):null}case "animDelay":{const a=pwAnimSel()[0];return a?(+(a.delay||0)).toFixed(2):null}
  case "shpWidth":case "picWidth":return o?r(o.w/IN*pwSlideInch())+'"':null;case "shpHeight":case "picHeight":return o?r(o.h/IN*pwSlideInch())+'"':null;
  case "tblWidth":{const t=pwTbl();return t?r(t.w/IN*pwSlideInch()):null}case "tblHeight":{const t=pwTbl();return t?r(t.h/IN*pwSlideInch()):null}
  case "cellWidth":{const t=pwTbl(),c=pwCell();if(!t)return null;const nc=Math.max(...t.rows.map(x=>x.length));const ci=c?c.cellIndex:0;const cw=t.cw&&t.cw.length===nc?t.cw[ci]:1/nc;return r(cw*t.w/IN*pwSlideInch())}
  case "cellHeight":{const t=pwTbl();if(!t)return null;return r(t.h/t.rows.length/IN*pwSlideInch())}}return null}
/* slide px -> inches: the slide is W px wide; PowerPoint's widescreen slide is 13.333 in */
function pwSlideInch(){return 1}
/* ---------------- menus ---------------- */
let pwMenus=[];
function pwCloseMenus(level=0){while(pwMenus.length>level){const m=pwMenus.pop();m.el.remove();if(m.anchor){m.anchor.setAttribute?.("aria-expanded","false");m.anchor.classList?.remove("open")}}if(!pwMenus.length)document.removeEventListener("pointerdown",pwOutside,true)}
function pwOutside(e){if(e.target.closest?.(".pwm"))return;if(pwMenus.length&&pwMenus[0].anchor&&pwMenus[0].anchor.contains?.(e.target))return;pwCloseMenus()}
function pwMenuItems(id){const M=PWD.menus[id];if(!M)return [];const out=[];for(const it of M.items){if(it.t==="dyn"){out.push(...(pwDyn(it.fn,it)||[]))}else out.push(it)}
  /* no separator at the start, at the end, or twice in a row */
  const c=[];for(const it of out){if(it.t==="-"&&(!c.length||c[c.length-1].t==="-"||c[c.length-1].t==="h"))continue;c.push(it)}while(c.length&&c[c.length-1].t==="-")c.pop();return c}
function pwOpenMenu(id,anchor,opt={}){const level=opt.level||0;if(!level&&pwMenus.length&&pwMenus[0].id===id&&pwMenus[0].anchor===anchor&&!opt.at){pwCloseMenus();return}
  pwCloseMenus(level);const M=PWD.menus[id]||{items:[]};const el=document.createElement("div");el.className="pwm"+(M.cls?" "+M.cls:"");el.setAttribute("role","menu");el.tabIndex=-1;
  const title=M.title?(window.__ZH&&M.zt?M.zt:pwT(M.title,({"Insert Table":"插入表格"})[M.title]||M.title)):(anchor?.getAttribute?.("aria-label")||"");el.setAttribute("aria-label",title);el.dataset.menu=id;
  if(M.title)el.insertAdjacentHTML("beforeend",`<div class="pwmh" role="presentation">${pwEsc(title)}</div>`);
  for(const it of pwMenuItems(id))el.append(pwItemEl(it,level));
  document.body.append(el);pwPlace(el,anchor,opt);pwMenus.push({id,el,anchor,level});if(anchor?.setAttribute){anchor.setAttribute("aria-expanded","true");anchor.classList.add("open")}
  if(pwMenus.length===1)document.addEventListener("pointerdown",pwOutside,true);
  pwPaintPreviews(el);if(opt.focus!==false)setTimeout(()=>{const f=el.querySelector('[role^=menuitem]:not([aria-disabled="true"]),.pwtile:not([disabled]),input');f?.focus({preventScroll:true})},0);return el}
function pwPlace(el,anchor,opt){const r=opt.at?{left:opt.at.x,right:opt.at.x,top:opt.at.y,bottom:opt.at.y}:anchor.getBoundingClientRect();const w=el.offsetWidth,h=el.offsetHeight;let x,y;
  if(opt.side){x=r.right-2;y=r.top-4;if(x+w>innerWidth-6)x=r.left-w+2}else{x=opt.alignRight?r.right-w:r.left;y=r.bottom+2}
  if(x+w>innerWidth-6)x=innerWidth-6-w;if(x<6)x=6;if(y+h>innerHeight-6){y=opt.side?innerHeight-6-h:r.top-h-2;if(y<6){y=6;el.style.maxHeight=(innerHeight-12)+"px"}}
  el.style.left=x+"px";el.style.top=y+"px"}
function pwItemEl(it,level){const d=document.createElement("div");
  if(it.t==="-"){d.className="pwsep";d.setAttribute("role","separator");return d}
  if(it.t==="h"){d.className="pwh";d.setAttribute("role","presentation");d.textContent=pwL(it);return d}
  if(it.t==="pal")return pwPalEl(it);if(it.t==="sw")return pwSwEl(it);if(it.t==="grid")return pwGridEl(it);
  if(it.t==="tiles"||it.t==="shapes"){d.className="pwtiles "+(it.cls||it.t);d.setAttribute("role","group");for(const x of it.items){const w=document.createElement("span");w.innerHTML=pwTile(x,x.t==="r"?"menuitemradio":"menuitem");const b=w.firstElementChild;if(x.t==="r")b.setAttribute("aria-checked",String(pwChk(x.chk)));if(x.shp)b.classList.add("shp");d.append(b)}return d}
  if(it.t==="split"){d.className="pwi pwisplit";d.setAttribute("role","menuitemcheckbox");d.tabIndex=-1;d.setAttribute("aria-checked",String(pwChk(it.chk)));d.setAttribute("aria-haspopup","true");d.dataset.pw=it.a;
    d.innerHTML=`<span class="pwic">${pwIc("num")}</span><span class="pwt">${pwEsc(pwL(it))}</span><span class="pwsub">›</span>`;d.dataset.sub=it.m;return d}
  const role=it.t==="c"?"menuitemcheckbox":it.t==="r"?"menuitemradio":"menuitem";d.className="pwi";d.setAttribute("role",role);d.tabIndex=-1;
  const dis=it.dis==="always"||(it.dis&&pwDis(it.dis))||(typeof WEB!=="undefined"&&WEB.mode==="view"&&it.a&&!PW_RO.has(it.a.split(":")[0]));if(dis)d.setAttribute("aria-disabled","true");
  if(it.t==="c"||it.t==="r")d.setAttribute("aria-checked",String(pwChk(it.chk)));
  if(it.a)d.dataset.pw=it.a;if(it.t==="s"){d.setAttribute("aria-haspopup","menu");d.setAttribute("aria-expanded","false");d.dataset.sub=it.m}
  const k=pwKey(it.k);const desc=it.desc?(window.__ZH?(it.zdesc||(/[A-Za-z]{3}/.test(it.desc)?"":it.desc)):it.desc):"";
  const vtx=it.vis?(window.__ZH&&it.zvis?it.zvis:it.vis):pwL(it);if(it.vis)d.setAttribute("aria-label",pwL(it));
  d.innerHTML=`<span class="pwic">${it.t==="c"||it.t==="r"?'<span class="pwck" aria-hidden="true">✓</span>':pwIc(it.ic)}</span><span class="pwt">${pwEsc(vtx)}${desc?`<span class="pwd">${pwEsc(desc)}</span>`:""}</span>${k?`<span class="pwk">${pwEsc(k)}</span>`:""}${it.t==="s"?'<span class="pwsub">›</span>':""}`;
  if(desc&&!it.vis)d.setAttribute("aria-label",pwL(it)+" "+desc);return d}
function pwPalette(){const t=th();const P=pwThemePalette(t);const names=pwThemeColorNames(t);const out=[];
  const shade=(hex,l)=>{if(typeof hexToHsl!=="function")return hex;const [h,s,ll]=hexToHsl(hex);return hslToHex(h,s,Math.max(0,Math.min(1,l)))};
  const tints=(hex,i)=>{const [h,s,l]=hexToHsl(hex);if(l<.2)return [[.5,"Lighter 50%"],[.35,"Lighter 35%"],[.25,"Lighter 25%"],[.15,"Lighter 15%"],[.05,"Lighter 5%"]].map(([d,n])=>[shade(hex,l+d+(d>.3?0:0)),n]);
    if(l>.85)return [[.05,"Darker 5%"],[.15,"Darker 15%"],[.25,"Darker 25%"],[.35,"Darker 35%"],[.5,"Darker 50%"]].map(([d,n])=>[shade(hex,l-d),n]);
    return [[.8,"Lighter 80%"],[.6,"Lighter 60%"],[.4,"Lighter 40%"],[-.25,"Darker 25%"],[-.5,"Darker 50%"]].map(([d,n])=>[d>0?shade(hex,l+(1-l)*d):shade(hex,l*(1+d)),n])};
  P.forEach((hex,i)=>{out.push({hex,en:names[i].en,zh:names[i].zh,row:0,col:i});tints(hex,i).forEach(([h2,n],r)=>out.push({hex:h2.toUpperCase(),en:names[i].en+", "+n,zh:names[i].zh+", "+n.replace("Lighter","淡色").replace("Darker","深色"),row:r+1,col:i}))});
  return out}
const PW_STD=[["C00000","Dark Red","深红"],["FF0000","Red","红色"],["FFC000","Orange","橙色"],["FFFF00","Yellow","黄色"],["92D050","Light Green","浅绿"],["00B050","Green","绿色"],["00B0F0","Light Blue","浅蓝"],["0070C0","Blue","蓝色"],["002060","Dark Blue","深蓝"],["7030A0","Purple","紫色"]];
function pwPalEl(it){const d=document.createElement("div");d.className="pwpal";d.setAttribute("role","group");
  const pal=pwPalette();const g=document.createElement("div");g.className="pwgrid10";
  d.insertAdjacentHTML("beforeend",`<div class="pwh">${pwT("Theme Colors","主题颜色")}</div>`);
  for(let r=0;r<6;r++)for(let c=0;c<10;c++){const x=pal.find(p=>p.row===r&&p.col===c);if(!x)continue;g.append(pwSwatch(x.hex,pwL(x),it.a))}
  d.append(g);d.insertAdjacentHTML("beforeend",`<div class="pwh">${pwT("Standard Colors","标准颜色")}</div>`);const s=document.createElement("div");s.className="pwgrid10";for(const [h,en,zh] of PW_STD)s.append(pwSwatch(h,pwT(en,zh),it.a));d.append(s);
  const rec=(PW.recent||[]).slice(0,10);if(rec.length){d.insertAdjacentHTML("beforeend",`<div class="pwh">${pwT("Recent Colors","最近使用的颜色")}</div>`);const rr=document.createElement("div");rr.className="pwgrid10";for(const h of rec)rr.append(pwSwatch(h,"#"+h,it.a));d.append(rr)}
  return d}
function pwSwatch(hex,name,a){const b=document.createElement("button");b.className="pwsw";b.setAttribute("role","menuitem");b.tabIndex=-1;b.style.background="#"+hex;b.setAttribute("aria-label",name);b.title=name;b.dataset.pw=a+":"+hex;return b}
function pwSwEl(it){const d=document.createElement("div");d.className="pwgrid10 pwswrow "+(it.cls||"");d.setAttribute("role","group");for(const c of it.cols)d.append(pwSwatch(c.c,pwL(c),it.a));return d}
function pwGridEl(it){const d=document.createElement("div");d.className="pwtgrid";const lab=document.createElement("div");lab.className="pwh";lab.textContent=pwT("Insert Table","插入表格");
  const g=document.createElement("div");g.className="pwtg";g.style.gridTemplateColumns=`repeat(${it.c},18px)`;
  for(let r=1;r<=it.r;r++)for(let c=1;c<=it.c;c++){const b=document.createElement("button");b.dataset.r=r;b.dataset.c=c;b.setAttribute("role","menuitem");b.tabIndex=-1;b.setAttribute("aria-label",pwT(`${c} by ${r} table`,`${c} x ${r} 表格`));b.dataset.pw=`${it.a}:${r}x${c}`;
    b.onmouseenter=b.onfocus=()=>{lab.textContent=pwT(`${c} x ${r} Table`,`${c} x ${r} 表格`);g.querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.r<=r&&+x.dataset.c<=c))};g.append(b)}
  d.append(lab,g);return d}
/* menu interaction */
document.addEventListener("click",e=>{const m=e.target.closest?.(".pwm");if(!m)return;const it=e.target.closest("[data-pw],[data-sub]");if(!it||it.getAttribute("aria-disabled")==="true"||it.disabled)return;
  if(it.dataset.sub&&!(it.classList.contains("pwisplit")&&!e.target.closest(".pwsub"))){pwOpenSub(it);return}
  const a=it.dataset.pw;const lvl=pwMenus.find(x=>x.el===m);pwCloseMenus();if(a)pwRun(a,it,e)});
document.addEventListener("mouseover",e=>{const m=e.target.closest?.(".pwm");if(!m)return;const it=e.target.closest("[role^=menuitem]");if(!it)return;const L=pwMenus.findIndex(x=>x.el===m);
  if(it.dataset.sub&&it.getAttribute("aria-disabled")!=="true"){clearTimeout(pwOpenSub.t);pwOpenSub.t=setTimeout(()=>pwOpenSub(it),180)}else if(L>=0&&pwMenus.length>L+1){clearTimeout(pwOpenSub.t);pwOpenSub.t=setTimeout(()=>pwCloseMenus(L+1),250)}});
function pwOpenSub(it){const m=it.closest(".pwm");const L=pwMenus.findIndex(x=>x.el===m);if(L<0)return;if(pwMenus[L+1]?.anchor===it)return;pwOpenMenu(it.dataset.sub,it,{side:true,level:L+1,focus:false})}
document.addEventListener("keydown",e=>{if(!pwMenus.length||e.isComposing||e.keyCode===229)return;const top=pwMenus[pwMenus.length-1];const m=top.el;
  if(e.target.closest?.(".pwm input"))return;
  const items=[...m.querySelectorAll('[role^=menuitem],.pwtile')].filter(x=>x.getAttribute("aria-disabled")!=="true"&&!x.disabled);const i=items.indexOf(document.activeElement);
  if(e.key==="Escape"){e.preventDefault();e.stopPropagation();const a=top.anchor;pwCloseMenus(pwMenus.length-1);(pwMenus.length?pwMenus[pwMenus.length-1].el.querySelector("[aria-expanded=true]")||a:a)?.focus?.();return}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();e.stopPropagation();const n=items.length;if(!n)return;const j=e.key==="ArrowDown"?(i+1)%n:(i-1+n)%n;items[j].focus();return}
  if(e.key==="ArrowRight"){const cur0=document.activeElement;if(cur0?.dataset?.sub){e.preventDefault();pwOpenSub(cur0);setTimeout(()=>pwMenus[pwMenus.length-1]?.el.querySelector("[role^=menuitem]:not([aria-disabled=true]),.pwtile")?.focus(),0)}else if(items.length&&cur0?.classList.contains("pwtile")||cur0?.classList.contains("pwsw")){e.preventDefault();const j=(i+1)%items.length;items[j].focus()}return}
  if(e.key==="ArrowLeft"){if(pwMenus.length>1){e.preventDefault();const a=top.anchor;pwCloseMenus(pwMenus.length-1);a?.focus?.()}else if(i>=0&&(document.activeElement.classList.contains("pwtile")||document.activeElement.classList.contains("pwsw"))){e.preventDefault();items[(i-1+items.length)%items.length].focus()}return}
  if(e.key==="Enter"||e.key===" "){const c=document.activeElement;if(c&&m.contains(c)&&c.matches("[role^=menuitem],.pwtile")){e.preventDefault();e.stopPropagation();c.click()}}
  if(e.key==="Tab"){e.preventDefault();pwCloseMenus()}},true);
/* ---------------- dynamic menu content ---------------- */
const PW_DYN={};
function pwDyn(fn,it){try{return PW_DYN[fn]?PW_DYN[fn](it):[]}catch(e){console.error("pw dyn",fn,e);return []}}
/* ---------------- ribbon events ---------------- */
function pwWireRibbon(){const host=$("ribbon");
  host.addEventListener("click",e=>{const t=e.target.closest("button,input");if(!t||t.disabled||t.closest("#pwRight")||t.id==="fileTab")return;
    if(t.dataset.tab){e.stopPropagation();if(PW.tab===t.dataset.tab&&PW.mode==="classic"&&PW.show!=="tabs"){PW.show=PW.show==="always"?"tabs":PW.show==="auto"?"tabs":"always";if(PW.show==="tabs")PW.floating=false;store.set("pwRibShow",PW.show);pwRibbonShow();return}pwSetTab(t.dataset.tab);if(PW.show==="tabs"){PW.floating=true;pwRibbonShow()}return}
    if(t.dataset.pwovf){pwOverflowMenu(t);return}
    if(t.classList.contains("pwcol-btn")){pwGroupPop(t);return}
    if(t.dataset.pwm){e.stopPropagation();pwOpenMenu(t.dataset.pwm,t.closest(".pwcb")||t);return}
    if(t.dataset.pwsp){const [id,d]=t.dataset.pwsp.split(":");pwSpinStep(id,+d);return}
    if(t.dataset.pw){pwRun(t.dataset.pw,t,e);if(PW.floating&&!t.dataset.pwm){PW.floating=false;pwRibbonShow()}return}},true);
  host.addEventListener("dblclick",e=>{const t=e.target.closest(".rt[data-tab]");if(!t)return;PW.show=PW.show==="tabs"?"always":"tabs";PW.floating=false;store.set("pwRibShow",PW.show);pwRibbonShow()});
  host.addEventListener("change",e=>{const c=e.target.closest("[data-pwchk]");if(c)pwRun(c.dataset.pwchk,c,e)});
  host.addEventListener("keydown",e=>{const i=e.target.closest("[data-pwcb],[data-pwspin]");if(!i||e.isComposing||e.keyCode===229)return;
    if(e.key==="Enter"){e.preventDefault();e.stopPropagation();i.dataset.pwcb?pwComboSet(i.dataset.pwcb,i.value):pwSpinSet(i.dataset.pwspin,i.value);i.blur()}
    else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();pwSync();i.blur()}
    else if((e.key==="ArrowUp"||e.key==="ArrowDown")&&i.dataset.pwspin){e.preventDefault();pwSpinStep(i.dataset.pwspin,e.key==="ArrowUp"?1:-1)}
    else if(e.key==="ArrowDown"&&i.dataset.pwcb){e.preventDefault();pwOpenMenu(i.dataset.pwcb==="fontName"?"mFontName":i.dataset.pwcb==="fontSize"?"mFontSize":"mAnimStart",i.closest(".pwcb"))}});
  host.addEventListener("focusin",e=>{const i=e.target.closest("[data-pwcb]");if(i){pwComboKeepSel();setTimeout(()=>{if(document.activeElement===i)i.select()},0)}});
  host.addEventListener("focusout",e=>{const i=e.target.closest("[data-pwcb],[data-pwspin]");if(!i)return;setTimeout(()=>{if(document.activeElement!==i)pwSync()},0)});
  addEventListener("pointerdown",e=>{if(PW.floating&&!e.target.closest("#ribbon,.pwm")){PW.floating=false;pwRibbonShow()}},true)}
/* remember the text selection while a combo box has focus, so typing a font applies to it */
let pwKeptRange=null;
function pwComboKeepSel(){const ed=editingEl();const sl=getSelection();pwKeptRange=ed&&sl.rangeCount?{ed,r:sl.getRangeAt(0).cloneRange()}:null}
function pwRestoreSel(){if(!pwKeptRange||!pwKeptRange.ed.isConnected)return false;pwKeptRange.ed.focus();const sl=getSelection();sl.removeAllRanges();sl.addRange(pwKeptRange.r);return true}
/* overflow menus */
function pwOverflowMenu(btn){const p=btn.closest(".rp");const hidden=[...p.querySelectorAll(":scope > .pwg[hidden]:not(.pwmoreg)")];const items=[];
  for(const g of hidden){items.push({t:"h",en:g.dataset.g,zh:g.dataset.g});for(const c of g.querySelectorAll("[data-pw],[data-pwm]")){if(c.classList.contains("spc")||c.classList.contains("pwcbb")||c.closest(".pwgal"))continue;const lab=c.getAttribute("aria-label")||"";if(!lab)continue;
    if(c.dataset.pwm)items.push({t:"s",en:lab,zh:lab,m:c.dataset.pwm});else{const sp=c.closest(".pwsplit");items.push(sp?{t:"s",en:lab,zh:lab,m:sp.querySelector(".spc").dataset.pwm}:{t:"i",en:lab,zh:lab,a:c.dataset.pw})}}
    for(const gal of g.querySelectorAll(".pwgal")){const mb=gal.querySelector(".pwgmore");items.push({t:"s",en:mb.getAttribute("aria-label"),zh:mb.getAttribute("aria-label"),m:mb.dataset.pwm})}}
  PWD.menus.__ovf={items};pwOpenMenu("__ovf",btn)}
function pwGroupPop(btn){const g=btn.closest(".pwg");const el=document.createElement("div");el.className="pwm pwgroupop";el.setAttribute("role","dialog");el.setAttribute("aria-label",g.dataset.g);
  const body=g.querySelector(".rgb").cloneNode(true);body.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));el.append(body);el.insertAdjacentHTML("beforeend",`<div class="rgn pwgfl">${pwEsc(g.dataset.g||"")}</div>`);document.body.append(el);pwPlace(el,btn,{});pwMenus.push({id:"__grp",el,anchor:btn,level:0});document.addEventListener("pointerdown",pwOutside,true);
  el.addEventListener("click",e=>{const t=e.target.closest("button");if(!t||t.disabled)return;if(t.dataset.pwm){pwOpenMenu(t.dataset.pwm,t,{side:false,level:1});return}if(t.dataset.pwsp){const [id,d]=t.dataset.pwsp.split(":");pwSpinStep(id,+d);return}if(t.dataset.pw){pwCloseMenus();pwRun(t.dataset.pw,btn,e)}});pwSync()}
/* paint gallery previews (themes, table styles ...) */
function pwPaintPreviews(root){for(const s of root.querySelectorAll(".thp[data-th]")){const t=pwThemeDef(s.dataset.th,1);s.style.cssText=`background:#${t.bg};border-color:#${t.accent}`;s.innerHTML=`<i style="background:#${t.accent}"></i><b style="color:#${t.fg};font-family:${fontCss(t.hf)}">Aa</b>`}
  for(const s of root.querySelectorAll(".thp[data-vr]")){const t=pwThemeDef(pwThemeName(),+s.dataset.vr);s.style.cssText=`background:#${t.bg}`;s.innerHTML=`<i style="background:#${t.accent}"></i><i style="background:#${t.accent2||t.accent}"></i><b style="color:#${t.fg}">Aa</b>`}
  for(const s of root.querySelectorAll(".tsp[data-ts]")){s.innerHTML=pwTableStylePreview(s.dataset.ts)}
  for(const s of root.querySelectorAll(".psp[data-ps]")){s.innerHTML=`<span style="${pwPicStyleCss(+s.dataset.ps,true)}"></span>`}
  for(const s of root.querySelectorAll(".ccp[data-cc]")){s.innerHTML=pwSaColorPreview(+s.dataset.cc)}
  for(const s of root.querySelectorAll(".ssp[data-ss]")){s.innerHTML=`<span class="ssb s${s.dataset.ss}"></span>`}}
