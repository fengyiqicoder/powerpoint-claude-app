/* PowerPoint AI Alt: the one Ask Claude entry (apps/ASK_ATTACH.md part 2) from the shared AskEntry (pw/ask_entry.js, unchanged copy).
   The button is the LAST control of the title row (#top, top-right corner of the window); the old tab-row button is removed.
   Same icon + clay on the Claude ribbon group (Designer), the AI buttons in panes, the Ask Claude pane header, Send and the paperclip. */
(function(){if(!window.AskEntry||typeof PWI==="undefined")return;
  /* the shared Ask Claude icon (chat bubble with three dots cut out, 24-unit grid) as the pw "spark" and "designer" icons */
  const I=AskEntry.ICON||AskEntry.SPARKLE;const P=(I.match(/ d="([^"]+)"/)||[])[1];
  if(P){PWI.spark=`<path class="ask-spk" fill-rule="evenodd" clip-rule="evenodd" d="${P}" fill="currentColor" stroke="none"/>`;PWI.designer=PWI.spark}
})();
function askEntryInit(){if(!window.AskEntry)return;const top=$("top");if(!top)return;
  const old=$("askBtn");if(old&&!old.classList.contains("ask-entry"))old.remove();
  let b=$("askBtn");const lab=pwT("Ask Claude","问 Claude");
  if(!b){b=AskEntry.button({label:lab,tip:`${lab} (${pwKey("⌘⇧Y")})`,onClick:e=>{if(!$("ask").hidden)closeAsk();else pwRun("ask",b,e)}});b.id="askBtn";b.dataset.noI18n="";b.querySelector(".ask-entry-label").classList.add("tb-label")}
  if(top.lastElementChild!==b)top.appendChild(b);
  const fit=()=>b.classList.toggle("is-narrow",innerWidth<760);fit();if(!askEntryInit.r){askEntryInit.r=1;addEventListener("resize",fit)}
  AskEntry.setOpen(b,!$("ask").hidden);
  const s=$("askSend");if(s)s.classList.add("ask-clay-send");if(window.ASKX)ASKX.el.button.classList.add("ask-clay-icon");
  const h=document.querySelector("#ask .askt svg");if(h&&!h.classList.contains("ask-entry-ic")){h.outerHTML=(AskEntry.ICON||AskEntry.SPARKLE)}
  /* keep the open state in step with the pane (openAsk/closeAsk are used everywhere) */
  if(!askEntryInit.o){askEntryInit.o=1;new MutationObserver(()=>AskEntry.setOpen($("askBtn"),!$("ask").hidden)).observe($("ask"),{attributes:true,attributeFilter:["hidden"]});
    new MutationObserver(()=>{const x=$("pwRight")?.querySelector("#askBtn:not(.ask-entry)");if(x)askEntryInit()}).observe($("rtabs"),{childList:true,subtree:true})}
}
