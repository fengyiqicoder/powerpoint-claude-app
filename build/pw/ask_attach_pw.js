/* PowerPoint AI Alt adapter for AskAttach (pw/ask_attach.js). The Ask Claude pane is #ask, its composer .askin
   (#askIn + #askSend); askSend() in alt_c.js takes the files (ASKX.take), adds ASKX.compose() text before REQUEST and
   its images to sample's `images`, shows ASKX.sentChips() in the question bubble and ASKX.commit()s the turn.
   Attachments are reference material only: an attached .pptx never opens or replaces the current presentation. */
var ASKX=null;
(function(){
  const panel=$("ask"),composer=document.querySelector("#ask .askin"),input=$("askIn"),send=$("askSend");
  if(!panel||!composer||!input||!window.AskAttach)return;
  ASKX=window.ASKX=AskAttach.mount({panel,composer,input,sendButton:send,
    zh:()=>!!window.__ZH,
    limits:async()=>(typeof sample!=="undefined"&&sample&&sample.limits)?await sample.limits():null,
    enabled:()=>typeof sample!=="undefined"&&!!sample,
    disabled:()=>toast(T("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them.")),
    rules:"These files are NOT the open presentation: an attached .pptx is someone's reference deck, and the deck you change with apply_ops is only the CURRENT PRESENTATION above. Use the files as source material when the person asks (e.g. turn a report into slides, take figures from a spreadsheet). You cannot place an attached image or file on a slide with your tools: if asked, say so in one sentence and tell the person to use Insert › Pictures; you can still describe the image or use what it shows."});
  Object.assign(ERR,{images_unavailable:"Claude can't see images in this view. Remove the images and ask again.",image_rejected:"Claude couldn't take one of the attached images. Remove it and ask again."});
  const ar=typeof altReady==="function"?altReady:null;
  altReady=function(){if(ar)ar.apply(this,arguments);ASKX.refresh()};
  if(window.__capsReady)ASKX.refresh();
})();
