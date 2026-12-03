# Shared copy (2026-12-03): Claude is switched off for anyone who opens someone else's shared artifact.
# Inside a Claude window ((window.claude&&window.claude.use) exists), "Claude unavailable" (no sample, or a call rejected with not_granted)
# now opens the "Make your own copy first" dialog (window.AppStoreCopyPrompt, data/install-prompt.js) and says how to copy.
# Outside Claude (plain browser) the old wording stays. exec'd last by build.py (after alt.js is in).
rep('let sample=null,downloads=null,desktop=null;\n',
    'let sample=null,downloads=null,desktop=null;\n'
    '/* shared copy: inside a Claude window, Claude unavailable means someone else\'s shared artifact => offer "Make your own copy" */\n'
    'function COPY_OFF(){return window.__ZH?"这是别人分享的副本，里面的 Claude 是关着的。点右上角的「分享」，再选「创建副本」，在你自己的副本里就能用 Ask Claude。":"Claude is switched off in this shared copy. Click Share at the top right, then Create a copy. Ask Claude works in your own copy.";}\n'
    'function claudeOff(msg){if(!(window.claude&&window.claude.use))return msg;try{window.AppStoreCopyPrompt&&window.AppStoreCopyPrompt.show();}catch{}return COPY_OFF();}\n')
# withAI (every ribbon / menu AI command): no sample, and not_granted
rep('if(!sample){toast("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them.");return null}',
    'if(!sample){toast(claudeOff("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them."));return null}')
rep('''toast(ERR[e?.code]||"Claude couldn't finish that. Try again.");if(e?.code==="not_granted"''',
    '''toast(e?.code==="not_granted"&&(window.claude&&window.claude.use)?claudeOff(""):ERR[e?.code]||"Claude couldn't finish that. Try again.");if(e?.code==="not_granted"''')
# slide AI / deck AI popovers
rep('d.textContent="AI editing needs the Claude app. Open PowerPoint AI Alt in Claude.";p.append(d);return}',
    'd.textContent=claudeOff("AI editing needs the Claude app. Open PowerPoint AI Alt in Claude.");p.append(d);return}')
rep('d.textContent="AI needs the Claude app. Open PowerPoint AI Alt in Claude.";p.append(d);return}',
    'd.textContent=claudeOff("AI needs the Claude app. Open PowerPoint AI Alt in Claude.");p.append(d);return}')
# Ask Claude pane: intro, send, not_granted reply, attach while off
rep('`<b>Ask Claude is off</b><span>Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them. Everything else here keeps working: the ribbon, shortcuts, opening and saving .pptx files, presenting.</span>`;log.append(d);',
    '((window.claude&&window.claude.use)?`<b>Ask Claude is off</b><span>${COPY_OFF()}</span>`:`<b>Ask Claude is off</b><span>Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them. Everything else here keeps working: the ribbon, shortcuts, opening and saving .pptx files, presenting.</span>`);log.append(d);')
rep('if(!sample){if($("ask").hidden)openAsk();askIntro();toast(T("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them."));return}',
    'if(!sample){if($("ask").hidden)openAsk();askIntro();toast(claudeOff(T("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them.")));return}')
rep('''T(ERR[err.code]||"Claude couldn't finish that. Try again.")+(applied.length?''',
    '''(err.code==="not_granted"&&(window.claude&&window.claude.use)?claudeOff(""):T(ERR[err.code]||"Claude couldn't finish that. Try again."))+(applied.length?''')
rep('disabled:()=>toast(T("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them.")),',
    'disabled:()=>toast(claudeOff(T("Claude features need the Claude app. Open PowerPoint AI Alt in Claude to use them."))),')
