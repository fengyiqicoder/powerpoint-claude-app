# PowerPoint AI Alt: feature map against PowerPoint for the web

Target: **PowerPoint for the web** (powerpoint.cloud.microsoft, build 20261126.13), inventoried live on 2026-12-01 from a free personal account, English and Chinese UI (2,533 controls; the inventory and its raw dumps are in the scratch folder `bench/ppt/`, not in this repo). This app follows the owner's rule: **100% of PowerPoint for the web's layout, minus what needs Microsoft's servers or other people, plus a first-level Claude entry.** Many-users-and-frequent controls run as code; pickers, continuous manipulation, live modes and exact file output run as code in any quadrant; features that were already hand-built stay hand-built; the rest are done by Claude behind the same control.

Implementation values: **CODE** = hand-built, behaves like PowerPoint · **AI** = the control sends a prepared request to Claude, which changes the deck through the same tools as Ask Claude (`get_deck`, `find_text`, `apply_ops` with typed operations: add_slide, delete_slide, duplicate_slide, move_slide, set_slide, format_text, replace_text, set_background, set_transition, set_header_footer, add_object, set_object, delete_object, arrange, add_animation, clear_animations, set_theme, set_brand, add_section, add_comment, set_slide_size, goto_slide); the result is one undo step with a checked change list, "No changes were made" when Claude changed nothing, and a plain reason when Claude is unavailable · **LOCAL** = the networked control's local equivalent in the same slot · **REMOVED** = needs Microsoft's servers, an account or other people; not shown at all (no disabled button) · **OWNER** = cannot work inside a browser artifact for a non-network reason; not shown, waiting for the owner.

## Layout map (PowerPoint for the web → PowerPoint AI Alt)

| Region | PowerPoint for the web | PowerPoint AI Alt |
|---|---|---|
| Start page | Welcome, Create blank presentation, Upload file, Create with a template (online), My presentations (Recent · Favorites · Shared with me, filter, Name · Opened · Owner, row … and ☆, Show all presentations), app launcher, account | Welcome, Create blank presentation, Upload file (opens a file from this computer), My presentations (Recent · Favorites, filter by name, Name · Opened · Owner = Me, More actions … and ☆, Show all presentations). Online templates, Shared with me, app launcher, account and "Install Microsoft 365 apps" are removed. Below them: "Bring your PowerPoint files" and "Create with Claude" (deck from a topic, notes or a file) |
| Title bar | App launcher · PowerPoint home link · file name (click to rename) · cloud "Saved" icon + location flyout · Search (Option + Q) · Buy Microsoft 365 · Settings · account | App icon (opens the start page) · file name (click to rename) · "Saved on this computer" icon with a location flyout (red with "Not saved" when the browser refuses storage) · Search (Option + Q): Suggested / Find in Document / every command, falling through to "Ask Claude to: …" · Settings (local pane) |
| Tab row | File (menu) · Home · Insert · Draw · Design · Transitions · Animations · Slide Show · Review · View · Help + orange contextual Shape / Picture / Table Design / Table Layout / SmartArt / Accessibility; right: Comments · Catch up · Present ▾ · ✎ Editing ▾ · Share ▾ | Same tabs, same order, same contextual tabs. Right: Comments (local) · Present ▾ · Editing ▾ (Editing / Viewing) · Share ▾ (Download a copy / Download as PDF / Export to images) · **✦ Ask Claude (⌘⇧Y / Ctrl+Shift+Y)**. Catch up removed |
| Ribbon | Single Line by default + "Adjust automatically"; chevron = Ribbon Display Options (Classic / Single Line; Always show / Show tabs only / Adjust automatically) | Same default, all five options; Single Line overflow goes into "More Options" ⋯; Classic first hides small-button labels, then collapses groups from the right into one group button |
| Left | Slide List (numbered thumbnails, sections, ★ marks), Hide thumbnails, resize handle | Same (drag to reorder, multi-select, right-click menus) |
| Slide | Slide with placeholders, selection with 8 handles + rotate handle, smart guides | Same |
| Below the slide | Notes "Click to add notes" (toggled by View › Notes and the status bar) | Same, plus a notes zoom button |
| Right | One task pane at a time: Comments, Designer, Animation, Selection/Layers, Alt Text, Accessibility, Format Options (Format Shape / Format Picture), Find / Find & Replace, Settings, Help, What's New | Same panes, same names and sections. The Claude conversation opens in its own panel beside them |
| Status bar | Slide n of N · proofing language · Give Feedback · Notes · Editing View · Slide Sorter · Slide Show · Zoom − slider + % · Fit | Same without Give Feedback; the language button marks the text language (spell check and .pptx) |
| Slide show / presenter view | Full-window show; Presenter View in a separate window (Previous, n of N, Next, See All Slides, Pointer Options, Subtitles, Camera, End Show, Options …, timer, notes, A⁺ A⁻, slide strip) | Full-window show; **Presenter View in the same window** (an artifact cannot open a second window): same controls except Subtitles (removed: speech service) and Camera (owner decides) |

## Owner rules applied that change PowerPoint's own behaviour
- No Copilot exists on the studied account; **Ask Claude** (owner 2026-12-03: one entry in every app) is the last control of the title row, top-right corner, clay pill with the shared chat-bubble icon, icon only below 760 px; it was at the right end of the tab row before and opens with ⌘⇧Y / Ctrl+Shift+Y (owner 2026-12-01: every original shortcut keeps its meaning, so ⌘J / Ctrl+J is Justify and ⌘K / Ctrl+K Insert Link, as in PowerPoint). The Home group PowerPoint labels "Copilot" (holding Designer) is labelled "Claude" here: the button is this app's Designer pane, not Microsoft's.
- Comments are kept as notes-to-self (one author: you) and are written to the .pptx.
- Show Changes lists edits made on this computer; Version history is the local history.
- Share (tab row and File menu) saves on this computer; nothing is uploaded.
- Charts: PowerPoint for the web needs a OneDrive workbook to insert a chart (it failed on the studied account). Here every chart type in the gallery is drawn and saved by the app with its own data (Edit Data); Treemap and Sunburst are built by Claude from shapes.
- Office Theme layout names: PowerPoint for the web shows the default theme's layouts in the account language even in the English UI (标题幻灯片 …); this app shows them in the UI language.

## Typical tasks walked from launch to saved result (evidence for the quadrants)
| # | task | controls on the path |
|---|---|---|
| T1 | Pitch deck from scratch | Create blank presentation → type title → New Slide (Title and Content) → bullets → Themes → Variants → Present |
| T2 | Fix up a received deck | Upload file → Slide Layout → Font / Size / Bold → Bulleted Library → Align → Shape Fill → Download a copy |
| T3 | Visual slide | Insert › Pictures / Shapes / Table / SmartArt / Chart → Arrange / Align / Group → Shape Styles → Format Options |
| T4 | Motion | Transitions gallery → Options → Duration → Apply to All → Animations gallery → Effect Options → Start / Duration → Animation Pane |
| T5 | Deliver | Notes → Slide Sorter (reorder, hide) → Presenter View → Print / Download as PDF |

## Counts
| inventory rows | CODE | AI | LOCAL | REMOVED | owner decides | missing (not found by the layout check) |
|---|---|---|---|---|---|---|
| 2533 | 2197 | 9 | 63 | 264 | 0 | 0 (builder's text-match check; the independent QA r1 crawl below found misses it did not) |

Quadrants of the kept rows (users / frequency, the research's first estimate): many / frequent 194, many / occasional 831, few / occasional 1245. Every many + frequent row is CODE. Rows in the other quadrants are CODE when they are pickers, continuous manipulation, live modes or exact file output, or were already hand-built in this app (the owner's rule keeps hand-built features); the rest are AI. Layout check: 2246 rows matched at their location by label, 24 behaviour rows checked by the behaviour tests instead of by label.

## Control inventory (one row per control of PowerPoint for the web, grouped as in the inventory)

Columns: # (inventory order) · name en · name zh (PowerPoint's own zh-CN label captured live; `—` = not captured, this app uses its own zh) · kind · users / freq · evidence · implementation · note (reason for REMOVED / LOCAL, tool operations for AI).

### Start page (powerpoint.cloud.microsoft)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1 | App launcher (9 dots) | 应用启动器 | button | few / occasional | start page, secondary | REMOVED | Microsoft 365 app launcher |
| 2 | PowerPoint (link to home) | PowerPoint | link | few / occasional | start page, secondary | CODE |  |
| 3 | Settings gear | 设置 | button | few / occasional | start page, secondary | REMOVED | Microsoft 365 start-page settings |
| 4 | Account (avatar) | 客户经理 | button | few / occasional | start page, secondary | REMOVED | Microsoft account |
| 5 | Create blank presentation | 创建空白演示文稿 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 6 | Upload file | 上传文件 | button | many / frequent | first screen of every session | LOCAL | File › Open › Browse opens a .pptx from this computer |
| 7 | Pick up where you left off: last opened file card + Open in PowerPoint | 跳转回: 在 PowerPoint 中打开 | card | few / occasional | start page, secondary | LOCAL | the last presentation saved on this computer with its first slide and Open (QA r1 fixer; was REMOVED) |
| 8 | Template category tabs: Suggested · Celebrations · Creative design · Photo albums · Trip planning · Business | 建议 · 庆祝 · 创意设计 · 相册 · 旅程规划 · 商务 | tabs | few / occasional | start page, secondary | LOCAL | filter the built-in templates drawn by this app |
| 9 | Search templates | (无标签输入框) | search box | few / occasional | start page, secondary | LOCAL | searches the built-in templates (says so when nothing matches) |
| 10 | Template carousel (30 cards) with Next › | 使用模板创建 / 下一个 | carousel | few / occasional | start page, secondary | LOCAL | built-in templates from this app's themes; first card Create with Claude |
| 11 | My presentations tabs: Recent · Favorites · Shared with me | 我的演示文稿: 最近 · 收藏夹 · 与我共享的内容 | tabs | many / frequent | first screen of every session | LOCAL | Recent presentations stored on this computer |
| 12 | Filter by name or person | 按姓名或人员筛选 | text box | few / occasional | start page, secondary | CODE |  |
| 13 | File table columns: Name · Opened · Owner (N recent files) | 姓名 · 已打开 · 所有者 | table | many / frequent | first screen of every session | LOCAL | local library: name and date opened |
| 14 | Row actions: More actions … / Favorite ☆ | 更多操作 / 收藏 | buttons | few / occasional | start page, secondary | CODE |  |
| 15 | Show all presentations | 显示所有演示文稿 | link | few / occasional | start page, secondary | CODE |  |
| 16 | Install Microsoft 365 apps | 安装 Microsoft 365 应用版 | link | few / occasional | start page, secondary | REMOVED | store upsell |
| 17 | Give feedback | 提供反馈 | button | few / occasional | start page, secondary | REMOVED | sends feedback to Microsoft |

### Title bar

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 18 | App launcher | — | button → dialog | many / occasional | default-visible; a few uses per deck | REMOVED | Microsoft 365 app launcher |
| 19 | PowerPoint, click to open PowerPoint home page | — | link | many / occasional | default-visible; a few uses per deck | LOCAL | app icon opens this app's start page |
| 20 | File name (click to rename) | — | text box | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 21 | Saved to OneDrive — cloud status icon (click: file location flyout) | — | button → flyout | many / occasional | default-visible; a few uses per deck | LOCAL | "Saved on this computer" icon with a location flyout (red when the browser refuses storage) |
| 22 | Search (Option + Q) | — | search box | many / occasional | default-visible; a few uses per deck | CODE |  |
| 23 | Buy Microsoft 365 | — | button (upsell) | few / occasional | paid upsell | REMOVED | subscription upsell |
| 24 | Settings | 设置 | button → pane | many / occasional | default-visible; a few uses per deck | CODE |  |
| 25 | Account manager | — | button → card | many / occasional | default-visible; a few uses per deck | REMOVED | Microsoft account |

### Title bar > App launcher

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 26 | Find Microsoft 365 apps | 查找 Microsoft 365应用 | search box | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 27 | Copilot will be opened in new tab | Copilot 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 28 | Outlook will be opened in new tab | Outlook 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 29 | OneDrive will be opened in new tab | OneDrive 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 30 | Clipchamp will be opened in new tab | Clipchamp 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 31 | Designer will be opened in new tab | Designer 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 32 | Word will be opened in new tab | Word 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 33 | Excel will be opened in new tab | Excel 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 34 | PowerPoint will be opened in new tab | PowerPoint 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 35 | OneNote will be opened in new tab | OneNote 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 36 | Forms will be opened in new tab | Forms 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 37 | Calendar will be opened in new tab | 日历 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 38 | To Do will be opened in new tab | 微软待办 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 39 | Teams will be opened in new tab | Teams 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 40 | More apps will be opened in new tab | 更多应用 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 41 | Document will be opened in new tab | 文档 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 42 | Workbook will be opened in new tab | 工作簿 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 43 | Presentation will be opened in new tab | 演示文稿 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 44 | Survey will be opened in new tab | 调查 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |
| 45 | Create more will be opened in new tab | 创建更多 将在新 | tile | many / occasional | default-visible chrome | REMOVED | Microsoft 365 app launcher (account, other web apps) |

### Title bar > Saved to OneDrive flyout

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 46 | Last saved: 29 minutes ago Click the cloud icon to view file location | — | dropdown | many / occasional | default-visible chrome | LOCAL | location flyout: This computer |
| 47 | OneDrive | — | link | many / occasional | default-visible chrome | REMOVED | OneDrive location link |
| 48 | Documents | — | link | many / occasional | default-visible chrome | REMOVED | OneDrive folder link |

### Title bar > Search (Option + Q) (focus)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 49 | Text Box | 文本框 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 50 | Play Slides from Beginning | 从头开始播放幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 51 | Change Slide Layout | 更改幻灯片版式 | submenu ▸ | many / occasional | default-visible chrome | CODE |  |
| 52 | Show matching text results | 显示匹配的文本结果 | menu item | many / occasional | default-visible chrome | CODE |  |
| 53 | Tell us what you think about Search | 请告诉我们你对搜索的看法 | menu item | many / occasional | default-visible chrome | REMOVED | sends feedback to Microsoft |

### Tab row

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 54 | File | 文件 | button → menu | many / occasional | default-visible; a few uses per deck | CODE |  |
| 55 | Home | 开始 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 56 | Insert | 插入 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 57 | Draw | 绘图 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 58 | Design | 设计 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 59 | Transitions | 切换 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 60 | Animations | 动画 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 61 | Slide Show | 幻灯片放映 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 62 | Review | 审阅 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 63 | View | 视图 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 64 | Help | 帮助 | tab | many / occasional | default-visible; a few uses per deck | LOCAL | local help pane + Ask Claude |
| 65 | Shape (contextual: shape or placeholder selected) | 形状 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 66 | Picture (contextual: picture selected) | 图片 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 67 | Table Design (contextual: table selected) | 表格设计 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 68 | Table Layout (contextual: table selected) | 表格布局 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 69 | SmartArt (contextual: SmartArt selected) | 表格设计 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |
| 70 | Accessibility (contextual: opens with Check Accessibility / Alt Text) | 辅助功能 | tab | many / occasional | default-visible; a few uses per deck | CODE |  |

### Tab row (right) / ribbon edge

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 71 | Comments | 批注 | toggle → pane | many / occasional | default-visible; a few uses per deck | LOCAL | comments are notes-to-self kept in the file (one author: you) |
| 72 | Catch up | — | toggle → pane | many / occasional | default-visible; a few uses per deck | REMOVED | activity feed of other people (server) |
| 73 | Present (split: start slide show from current slide) | — | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 74 | Present ▾ | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 75 | Editing ▾ (Mode Menu) | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 76 | Share ▾ | 共享 ▾ | split dropdown | many / occasional | default-visible; a few uses per deck | LOCAL | Share ▾ lists Download a copy / Download as PDF / Export to images |
| 77 | Ribbon Display Options ▾ (chevron, ribbon right end) | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |

### Tab row (right) / ribbon edge > Present ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 78 | Start from Beginning | — | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 79 | Presenter View | 演示者视图 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 80 | Rehearse with Coach | — | menu item | many / occasional | default-visible chrome | REMOVED | Speaker Coach is a Microsoft speech service (microphone, camera, server) |
| 81 | Present Live — absent from Present ▾ on this account (menu shows only Start from Beginning, Presenter View, Re | — | note | many / occasional | default-visible chrome | REMOVED | live presenting to other people's devices (server) |

### Tab row (right) / ribbon edge > Editing ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 82 | Editing Make any changes | 编辑 进行任何更改 | option (radio) | many / occasional | default-visible chrome | CODE |  |
| 83 | Viewing View the file, but make no changes | 查看 查看文件但不更改 | option (radio) | many / occasional | default-visible chrome | CODE |  |
| 84 | Open in Desktop | 在桌面版中打开 | menu item | many / occasional | default-visible chrome | REMOVED | opens Microsoft's desktop app through its protocol handler |

### Tab row (right) / ribbon edge > Share ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 85 | Share… (dialog: invite people, link settings) — not opened, unverified | — | menu item | many / occasional | default-visible chrome; unverified | REMOVED | share links, invitations, access management, embedding (server, other people) |
| 86 | Copy link — not opened, unverified | — | menu item | many / occasional | default-visible chrome; unverified | REMOVED | share links, invitations, access management, embedding (server, other people) |
| 87 | Manage access — not opened, unverified | — | menu item | many / occasional | default-visible chrome; unverified | REMOVED | share links, invitations, access management, embedding (server, other people) |
| 88 | Embed — not opened, unverified | — | menu item | many / occasional | default-visible chrome; unverified | REMOVED | share links, invitations, access management, embedding (server, other people) |

### Ribbon Display Options ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 89 | Classic Ribbon | 经典功能区 | option (radio) | few / occasional | secondary chrome | CODE |  |
| 90 | Single Line Ribbon | 单行功能区 | option (radio) | few / occasional | secondary chrome | CODE |  |
| 91 | Always show ribbon | 始终显示功能区 | option (radio) | few / occasional | secondary chrome | CODE |  |
| 92 | Show tabs only | 仅显示选项卡 | option (radio) | few / occasional | secondary chrome | CODE |  |
| 93 | Adjust automatically | 自动调整 | option (radio) | few / occasional | secondary chrome | CODE |  |

### Ribbon > Home (Single Line ribbon, default)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 94 | Clipboard | 剪贴板 | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 95 | Hide Slide | 隐藏幻灯片 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 96 | More Font Options | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 97 | Text Alignment | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 98 | More Paragraph Options | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 99 | Clipboard ▾ | 剪贴板 ▾ | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 100 | More Slide Options (overflow group menu) | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 101 | More Font Options (overflow group menu) | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 102 | More Paragraph Options (overflow group menu) | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 103 | More Drawing Options (overflow group menu) | — | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 104 | Voice ▾ | — | dropdown | many / occasional | default-visible; a few uses per deck | REMOVED | Dictate (Microsoft speech service) |

### Ribbon > Home (Single Line ribbon, default) > Clipboard ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 105 | Cut | 剪切 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 106 | Copy | 复制 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 107 | Paste | 粘贴 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 108 | Duplicate | 复制 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home (Single Line ribbon, default) > Text Alignment ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 109 | Align Left | 左对齐 | option (radio) | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 110 | Center | 居中 | option (radio) | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 111 | Align Right | 右对齐 | option (radio) | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 112 | Justify | 两端对齐 | option (radio) | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 113 | Top | 偏上 | option (radio) | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 114 | Middle | 居中 | option (radio) | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 115 | Bottom | 靠下 | option (radio) | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |

### Ribbon > Home (Single Line ribbon, default) > More Paragraph Options ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 116 | Numbering Library | 编号库 | checkbox | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 117 | Numbering Library | 编号库 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 118 | Decrease List Level | 降低列表级别 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 119 | Increase List Level | 提高列表级别 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 120 | Line Spacing | 行距 | submenu ▸ | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 121 | Left To Right | 从左向右 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 122 | Right To Left | 从右向左 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 123 | Paragraph Options | — | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |

### Ribbon > Home > Clipboard

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 124 | Paste | 粘贴 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 125 | Cut | 剪切 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 126 | Copy | 复制 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 127 | Format Painter | 格式刷 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home > Delete

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 128 | Delete | 删除 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home > Slides

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 129 | New Slide | 新建幻灯片 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 130 | Slide Layout | 幻灯片版式 | submenu ▸ | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 131 | Duplicate Slide | 复制幻灯片 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home > Font

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 132 | Font Name | 字体名称 | combobox | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 133 | Font Size | 字体大小 | combobox | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 134 | Font Size | 字体大小 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 135 | Increase Font Size | 增大字号 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 136 | Decrease Font Size | 减小字号 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 137 | Change Case | 更改大小写 | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 138 | Clear Formatting | 清除格式 | button | many / occasional | default-visible; a few uses per deck | CODE |  |
| 139 | Bold | 加粗 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 140 | Italic | 斜体 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 141 | Underline | 带下划线 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 142 | Strikethrough | 删除线 | toggle | many / occasional | default-visible; a few uses per deck | CODE |  |
| 143 | Subscript | 下标 | toggle | many / occasional | default-visible; a few uses per deck | CODE |  |
| 144 | Superscript | 上标 | toggle | many / occasional | default-visible; a few uses per deck | CODE |  |
| 145 | Highlight Color Yellow | 高亮颜色 黄色 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 146 | Font Color Red | 字体颜色 红色 | split button | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Paragraph

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 147 | Bulleted Library | 项目符号库 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 148 | Numbering Library | 编号库 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 149 | Decrease List Level | 降低列表级别 | button | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 150 | Increase List Level | 提高列表级别 | button | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 151 | Line Spacing | 行距 | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 152 | Align Text | 文本对齐 | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 153 | Align Left | 左对齐 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 154 | Center | 居中 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 155 | Align Right | 右对齐 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 156 | Justify | 两端对齐 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 157 | Left To Right | 从左向右 | button | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 158 | Right To Left | 从右向左 | button | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |

### Ribbon > Home > Drawing

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 159 | Paragraph Options | — | button | many / occasional | default-visible; a few uses per deck | CODE |  |
| 160 | Shapes | 形状 | dropdown | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 161 | Arrange | 排列方式 | dropdown | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 162 | Shape Styles | 形状样式​​ | dropdown | many / occasional | default-visible; a few uses per deck | CODE |  |
| 163 | Shape Fill | 形状填充 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 164 | Shape Outline | 形状轮廓 | split button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 165 | Duplicate | 复制 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home > Editing

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 166 | Find | 查找 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 167 | Replace | 替换 | button | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home > Dictate

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 168 | Dictate | 听写 | split button | many / occasional | default-visible; a few uses per deck | REMOVED | Microsoft speech service and microphone |

### Ribbon > Home > Add-ins

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 169 | Add-ins | 加载项 | dropdown | many / occasional | default-visible; a few uses per deck | REMOVED | Office Store add-ins |

### Ribbon > Home > Copilot

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 170 | Designer | — | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | LOCAL | Designer pane: layout ideas built on this computer + "More ideas from Claude" |

### Ribbon > Home > Paste ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 171 | Paste | 粘贴 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |

### Ribbon > Home > Slide Layout ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 172 | 标题幻灯片 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 173 | 标题和内容 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 174 | 节标题 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 175 | 两栏内容 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 176 | 比较 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 177 | 仅标题 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 178 | 空白 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 179 | 内容与标题 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 180 | 图片与标题 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |

### Ribbon > Home > Shapes ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 181 | Text Box | 文本框 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 182 | Rectangle | — | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 183 | Rounded Rectangle | — | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 184 | Oval | — | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 185 | Rounded Rectangular Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 186 | 5-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 187 | Isosceles Triangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 188 | Can | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 189 | Cube | 立方体 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 190 | Line | — | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 191 | Arrow | — | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 192 | Double Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 193 | Right Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 194 | Down Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 195 | Left Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 196 | Up Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 197 | Up-Down Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 198 | Left-Right Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 199 | Elbow Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 200 | Elbow Arrow Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 201 | Elbow Double-Arrow Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 202 | Curved Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 203 | Curved Arrow Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 204 | Curved Double-Arrow Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 205 | Snip Single Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 206 | Snip Same Side Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 207 | Snip Diagonal Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 208 | Snip and Round Single Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 209 | Round Single Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 210 | Round Same Side Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 211 | Round Diagonal Corner Rectangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 212 | Right Triangle | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 213 | Parallelogram | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 214 | Trapezoid | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 215 | Diamond | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 216 | Regular Pentagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 217 | Hexagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 218 | Heptagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 219 | Octagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 220 | Decagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 221 | Dodecagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 222 | Pie | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 223 | Chord | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 224 | Teardrop | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 225 | Frame | 框架 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 226 | Half Frame | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 227 | L-Shape | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 228 | Diagonal Stripe | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 229 | Cross | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 230 | Plaque | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 231 | Bevel | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 232 | Donut | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 233 | "No" Symbol | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 234 | Block Arc | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 235 | Folded Corner | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 236 | Smiley Face | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 237 | Heart | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 238 | Lightning Bolt | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 239 | Sun | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 240 | Moon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 241 | Cloud | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 242 | Arc | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 243 | Double Bracket | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 244 | Double Brace | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 245 | Left Bracket | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 246 | Right Bracket | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 247 | Left Brace | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 248 | Right Brace | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 249 | Quad Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 250 | Left-Right-Up Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 251 | Bent Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 252 | U-Turn Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 253 | Left-Up Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 254 | Bent-Up Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 255 | Curved Right Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 256 | Curved Left Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 257 | Curved Up Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 258 | Curved Down Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 259 | Striped Right Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 260 | Notched Right Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 261 | Pentagon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 262 | Chevron | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 263 | Right Arrow Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 264 | Down Arrow Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 265 | Left Arrow Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 266 | Up Arrow Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 267 | Left-Right Arrow Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 268 | Quad Arrow Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 269 | Circular Arrow | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 270 | Plus | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 271 | Minus | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 272 | Multiply | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 273 | Division | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 274 | Equal | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 275 | Not Equal | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 276 | Flowchart: Process | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 277 | Flowchart: Alternate Process | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 278 | Flowchart: Decision | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 279 | Flowchart: Data | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 280 | Flowchart: Predefined Process | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 281 | Flowchart: Internal Storage | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 282 | Flowchart: Document | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 283 | Flowchart: Multidocument | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 284 | Flowchart: Terminator | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 285 | Flowchart: Preparation | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 286 | Flowchart: Manual Input | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 287 | Flowchart: Manual Operation | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 288 | Flowchart: Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 289 | Flowchart: Off-page Connector | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 290 | Flowchart: Card | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 291 | Flowchart: Punched Tape | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 292 | Flowchart: Summing Junction | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 293 | Flowchart: Or | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 294 | Flowchart: Collate | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 295 | Flowchart: Sort | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 296 | Flowchart: Extract | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 297 | Flowchart: Merge | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 298 | Flowchart: Stored Data | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 299 | Flowchart: Delay | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 300 | Flowchart: Sequential Access Storage | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 301 | Flowchart: Magnetic Disk | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 302 | Flowchart: Direct Access Storage | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 303 | Flowchart: Display | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 304 | Explosion 1 | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 305 | Explosion 2 | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 306 | 4-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 307 | 6-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 308 | 7-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 309 | 8-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 310 | 10-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 311 | 12-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 312 | 16-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 313 | 24-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 314 | 32-Point Star | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 315 | Up Ribbon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 316 | Down Ribbon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 317 | Curved Up Ribbon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 318 | Curved Down Ribbon | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 319 | Vertical Scroll | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 320 | Horizontal Scroll | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 321 | Wave | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 322 | Double Wave | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 323 | Rectangular Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 324 | Oval Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 325 | Cloud Callout | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 326 | Line Callout 1 | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 327 | Line Callout 2 | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 328 | Line Callout 3 | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 329 | Line Callout 1 (Accent Bar) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 330 | Line Callout 2 (Accent Bar) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 331 | Line Callout 3 (Accent Bar) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 332 | Line Callout 1 (No Border) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 333 | Line Callout 2 (No Border) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 334 | Line Callout 3 (No Border) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 335 | Line Callout 1 (Border and Accent Bar) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 336 | Line Callout 2 (Border and Accent Bar) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 337 | Line Callout 3 (Border and Accent Bar) | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Arrange ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 338 | Bring to Front | 对象置前 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 339 | Send to Back | 对象置后 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 340 | Bring Forward | 上移一层 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 341 | Send Backward | 下移一层 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 342 | Group | 组合 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 343 | Ungroup | 取消组合 | menu item | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 344 | Auto Fix | 自动修复 | menu item | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | AI | set_object (x, y, w, h) on the selected objects |
| 345 | Align Shapes | 对齐形状 | submenu ▸ | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 346 | Rotate | 旋转 | submenu ▸ | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 347 | Selection Pane | 选择窗格 | checkbox | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Dictate ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 348 | Dictate | 听写 | button | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 349 | Chinese (China) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 350 | English (Australia) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 351 | English (Canada) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 352 | English (India) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 353 | English (U.K.) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 354 | English (U.S.) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 355 | French (Canada) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 356 | French (France) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 357 | German (Germany) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 358 | Hindi | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 359 | Italian (Italy) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 360 | Japanese | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 361 | Portuguese (Brazil) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 362 | Spanish (International Sort) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 363 | Spanish (Mexico) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 364 | Arabic (Bahrain) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 365 | Arabic (Egypt) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 366 | Arabic (Saudi Arabia) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 367 | Bulgarian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 368 | Chinese (Hong Kong S.A.R.) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 369 | Chinese (Taiwan) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 370 | Croatian (Croatia) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 371 | Czech | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 372 | Danish | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 373 | Dutch (Netherlands) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 374 | English (New Zealand) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 375 | Estonian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 376 | Finnish | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 377 | Greek | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 378 | Gujarati | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 379 | Hebrew | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 380 | Hungarian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 381 | Irish (Ireland) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 382 | Korean | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 383 | Latvian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 384 | Lithuanian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 385 | Maltese | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 386 | Marathi | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 387 | Norwegian (Bokmål) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 388 | Polish | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 389 | Portuguese (Portugal) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 390 | Romanian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 391 | Russian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 392 | Slovak | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 393 | Slovenian | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 394 | Swedish (Sweden) | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 395 | Tamil | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 396 | Telugu | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 397 | Thai | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 398 | Turkish | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |
| 399 | Vietnamese | — | option (radio) | many / occasional | default-visible; a few uses per deck | REMOVED | dictation is a Microsoft speech service (and needs the microphone) |

### Ribbon > Home > Add-ins ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 400 | Clear search | 清除搜索 | button | many / occasional | default-visible; a few uses per deck | REMOVED | Office Store add-ins run from Microsoft's store and the vendors' servers |
| 401 | More Add-ins | 更多加载项 | menu item | many / occasional | default-visible; a few uses per deck | REMOVED | Office Store add-ins run from Microsoft's store and the vendors' servers |
| 402 | Office Store add-in list (30 featured add-ins, each with Add + Terms & Conditions; search box) | — | list | many / occasional | default-visible; a few uses per deck | REMOVED | Office Store add-ins run from Microsoft's store and the vendors' servers |

### Ribbon > Home > Change Case ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 403 | Sentence case. | 句首字母大写。 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 404 | lower case | 小写 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 405 | UPPER CASE | 大写 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 406 | Capitalize Each Word | 每个单词首字母大写 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 407 | tOGGLE cASE | 切换大小写 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Highlight Color Yellow ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 408 | Yellow | 黄色 | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 409 | Green | 绿色 | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 410 | Cyan | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 411 | Magenta | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 412 | Blue | 蓝色 | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 413 | Red | 红色 | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 414 | Dark Blue | 深蓝 | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 415 | Dark Cyan | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 416 | Dark Green | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 417 | Dark Magenta | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 418 | Dark Red | 深红 | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 419 | Dark Yellow | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 420 | Grey | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 421 | Light Grey | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 422 | Black | — | grid cell | many / occasional | default-visible; a few uses per deck | CODE |  |
| 423 | Eyedropper | 取色器 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 424 | No Color | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Font Color Red ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 425 | More Font Colors... | 其他字体颜色... | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 426 | Eyedropper | 取色器 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 427 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | many / occasional | default-visible; a few uses per deck | CODE | ; colour / size grid |

### Ribbon > Home > Bulleted Library ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 428 | None | 无 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 429 | Filled Round Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 430 | Hollow Round Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 431 | Filled Square Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 432 | Hollow Square Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 433 | Star Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 434 | Arrow Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 435 | Checkmark Bullets | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 436 | Level 1 bulleted filled round; Level 2 bulleted hollow round; Level 3 bulleted s | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 437 | Level 1 bulleted four small diamonds; Level 2 bulleted hollow arrow; Level 3 bul | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 438 | Level 1 bulleted hollow square; Level 2 bulleted hollow arrow; Level 3 bulleted | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Numbering Library ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 439 | None | 无 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 440 | Numbers with periods | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 441 | Numbers with close parentheses | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 442 | Uppercase roman numerals with periods | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 443 | Uppercase letters with periods | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 444 | Lowercase letters with close parentheses | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 445 | Lowercase letters with periods | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 446 | Lowercase roman numerals with periods | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 447 | Level 1, I; Level 2, A; Level 3, 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 448 | Level 1, 1; Level 2, a; Level 3, i | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 449 | Level 1, A; Level 2, a; Level 3, i | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Line Spacing ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 450 | Line Spacing 1.0 | 行距 1.0 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 451 | Line Spacing 1.5 | 行距 1.5 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 452 | Line Spacing 2.0 | 行距 2.0 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 453 | Line Spacing 2.5 | 行距 2.5 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 454 | Line Spacing 3.0 | 行距 3.0 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE |  |
| 455 | Line Spacing Options... | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > Align Text ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 456 | Top | 偏上 | checkbox | many / occasional | default-visible; a few uses per deck | CODE |  |
| 457 | Middle | 居中 | checkbox | many / occasional | default-visible; a few uses per deck | CODE |  |
| 458 | Bottom | 靠下 | checkbox | many / occasional | default-visible; a few uses per deck | CODE |  |

### Ribbon > Home > New Slide ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 459 | Title with Picture | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 460 | Content | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 461 | Title with Picture 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 462 | Title | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 463 | Section Header | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 464 | Agenda | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 465 | Agenda with Picture | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 466 | Content 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 467 | Content 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 468 | Content with Picture | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 469 | Content with Picture 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 470 | Content with Picture 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 471 | Content with Picture 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 472 | Content with Picture 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 473 | Content with Picture 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 474 | Content with Picture 7 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 475 | Content with Picture 8 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 476 | Content with Picture 9 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 477 | Number Large | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 478 | Statement | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 479 | Quote | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 480 | Two Content | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 481 | Comparison | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 482 | Title Only | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 483 | Empty | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 484 | Conclusion | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 485 | Conclusion 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 486 | 标题幻灯片 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 487 | 标题和内容 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |

### Ribbon > Home > Shape Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 488 | Colored Outline - Black, Dark 1 | 彩色轮廓 - 黑色, 深色 1 | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 489 | Colored Outline - Gray-50%, Accent 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 490 | Colored Outline - Brown, Accent 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 491 | Colored Outline - Brown, Accent 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 492 | Colored Outline - Tan, Accent 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 493 | Colored Outline - Blue Gray, Accent 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 494 | Colored Outline - Gray-50%, Accent 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 495 | Colored Fill - Black, Dark 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 496 | Colored Fill - Gray-50%, Accent 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 497 | Colored Fill - Brown, Accent 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 498 | Colored Fill - Brown, Accent 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 499 | Colored Fill - Tan, Accent 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 500 | Colored Fill - Blue Gray, Accent 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 501 | Colored Fill - Gray-50%, Accent 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 502 | Light Outline, Colored Fill - Black, Dark 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 503 | Light Outline, Colored Fill - Gray-50%, Accent 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 504 | Light Outline, Colored Fill - Brown, Accent 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 505 | Light Outline, Colored Fill - Brown, Accent 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 506 | Light Outline, Colored Fill - Tan, Accent 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 507 | Light Outline, Colored Fill - Blue Gray, Accent 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 508 | Light Outline, Colored Fill - Gray-50%, Accent 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 509 | Subtle Effect - Black, Dark 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 510 | Subtle Effect - Gray-50%, Accent 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 511 | Subtle Effect - Brown, Accent 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 512 | Subtle Effect - Brown, Accent 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 513 | Subtle Effect - Tan, Accent 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 514 | Subtle Effect - Blue Gray, Accent 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 515 | Subtle Effect - Gray-50%, Accent 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 516 | Moderate Effect - Black, Dark 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 517 | Moderate Effect - Gray-50%, Accent 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 518 | Moderate Effect - Brown, Accent 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 519 | Moderate Effect - Brown, Accent 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 520 | Moderate Effect - Tan, Accent 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 521 | Moderate Effect - Blue Gray, Accent 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 522 | Moderate Effect - Gray-50%, Accent 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 523 | Intense Effect - Black, Dark 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 524 | Intense Effect - Gray-50%, Accent 1 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 525 | Intense Effect - Brown, Accent 2 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 526 | Intense Effect - Brown, Accent 3 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 527 | Intense Effect - Tan, Accent 4 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 528 | Intense Effect - Blue Gray, Accent 5 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |
| 529 | Intense Effect - Gray-50%, Accent 6 | — | option (radio) | many / occasional | default-visible; a few uses per deck | CODE | ; theme-dependent name (colour names follow the current theme) |

### Ribbon > Home > Shape Fill ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 530 | No Shape Fill | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 531 | More Shape Fill Colors... | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 532 | Eyedropper | 取色器 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 533 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | many / occasional | default-visible; a few uses per deck | CODE | ; colour / size grid |

### Ribbon > Home > Shape Outline ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 534 | No Shape Outline | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 535 | More Shape Outline Colors... | — | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 536 | Eyedropper | 取色器 | menu item | many / occasional | default-visible; a few uses per deck | CODE |  |
| 537 | Shape Outline Width | — | submenu ▸ | many / occasional | default-visible; a few uses per deck | CODE |  |
| 538 | Dashes | — | submenu ▸ | many / occasional | default-visible; a few uses per deck | CODE |  |
| 539 | Sketched | — | submenu ▸ | many / occasional | default-visible; a few uses per deck | CODE |  |
| 540 | Arrows | — | submenu ▸ | many / occasional | default-visible; a few uses per deck; disabled in the test deck at cap | CODE |  |
| 541 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | many / occasional | default-visible; a few uses per deck | CODE | ; colour / size grid |

### Ribbon > Home > Arrange ▾ > Align Shapes ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 542 | Align Shape Left | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 543 | Align Shape Center | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 544 | Align Shape Right | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 545 | Align Shape Top | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 546 | Align Shape Middle | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 547 | Align Shape Bottom | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 548 | Distribute Horizontally | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 549 | Distribute Vertically | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 550 | Align to Slide | — | option (radio) | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 551 | Align Selected Objects | — | option (radio) | many / occasional | inside a Home dropdown; chosen once per deck; disabled in the test dec | CODE |  |

### Ribbon > Home > Arrange ▾ > Rotate ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 552 | Rotate Right 90° | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 553 | Rotate Left 90° | — | menu item | many / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 554 | Flip Vertical | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 555 | Flip Horizontal | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 556 | More Rotation Options... | — | checkbox | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |

### Ribbon > Home > Shape Outline ▾ > Weight ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 557 | No Shape Outline | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 558 | More Shape Outline Colors... | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 559 | Eyedropper | 取色器 | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 560 | Shape Outline Width | — | submenu ▸ | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 561 | Dashes | — | submenu ▸ | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 562 | Sketched | — | submenu ▸ | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 563 | Arrows | — | submenu ▸ | many / occasional | inside a Home dropdown; chosen once per deck; disabled in the test dec | CODE |  |
| 564 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few / occasional | inside a Home dropdown; chosen once per deck | CODE | ; colour / size grid |

### Ribbon > Home > Shape Outline ▾ > Dashes ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 565 | Solid | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 566 | Round Dot | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 567 | Dash | 短划线 | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |

### Ribbon > Home > Shape Outline ▾ > Arrows ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 568 | No Shape Outline | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 569 | More Shape Outline Colors... | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 570 | Eyedropper | 取色器 | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 571 | Shape Outline Width | — | submenu ▸ | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 572 | Dashes | — | submenu ▸ | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 573 | Sketched | — | submenu ▸ | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 574 | Arrows | — | submenu ▸ | many / occasional | inside a Home dropdown; chosen once per deck; disabled in the test dec | CODE |  |
| 575 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few / occasional | inside a Home dropdown; chosen once per deck | CODE | ; colour / size grid |

### Ribbon > Home > Shape Outline ▾ > Sketched ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 576 | Solid | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 577 | Curved | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 578 | Freehand | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |
| 579 | Scribble | — | menu item | few / occasional | inside a Home dropdown; chosen once per deck | CODE |  |

### Ribbon > Home

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 580 | Dictate (microphone — not triggered) | 听写 | toggle | many / occasional | default-visible; a few uses per deck | REMOVED | Microsoft speech service and microphone |

### Ribbon > Insert > Slides

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 581 | New Slide | 新建幻灯片 | split button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Insert > Text

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 582 | Text Box | 文本框 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 583 | Table | 表格 | dropdown | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Insert > Media

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 584 | Pictures | 图片 | dropdown | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 585 | Cameo | 精彩片段 | button | few / occasional | needs a tab switch | REMOVED | camera feed |
| 586 | Video | 视频 | dropdown | few / occasional | needs a tab switch | CODE |  |
| 587 | Audio | 音频 | button | few / occasional | needs a tab switch | CODE |  |

### Ribbon > Insert > Illustration

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 588 | Shapes | 形状 | dropdown | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 589 | Insert From M365 Stock Images | 从 M365 图像集插入 | button | few / occasional | needs a tab switch | REMOVED | Microsoft 365 stock library |
| 590 | Icons | 图标 | button | many / occasional | needs a tab switch; a few times per deck | LOCAL | this app's built-in icon set |
| 591 | SmartArt | 表格设计 | dropdown | many / occasional | needs a tab switch; a few times per deck | CODE |  |
| 592 | Chart | 图表 | dropdown | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Insert > Links

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 593 | Link | 链接 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Insert > Comments

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 594 | New Comment | 新建批注 | button | few / occasional | needs a tab switch | LOCAL | local comment |

### Ribbon > Insert > Footer

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 595 | Footer | 页脚 | dropdown | many / occasional | needs a tab switch; a few times per deck | CODE |  |

### Ribbon > Insert > Symbols

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 596 | Symbol | 符号 | dropdown | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > Insert > New Slide ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 597 | 标题幻灯片 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 598 | 标题和内容 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 599 | 节标题 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 600 | 两栏内容 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 601 | 比较 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 602 | 仅标题 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 603 | 空白 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 604 | 内容与标题 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 605 | 图片与标题 | — | option (radio) | few / occasional | needs a tab switch | CODE | ; layout names follow the current theme (Office Theme layouts here) |

### Ribbon > Insert > Table ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 606 | table size grid (80 cells, 10 columns x 8 rows, hover previews the table) | — | grid picker | few / occasional | needs a tab switch | CODE | ; colour / size grid |

### Ribbon > Insert > Pictures ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 607 | This Device | — | menu item | few / occasional | needs a tab switch | CODE |  |
| 608 | Stock Images | — | menu item | few / occasional | needs a tab switch | REMOVED | Microsoft 365 stock library |
| 609 | Search on Web | — | menu item | few / occasional | needs a tab switch | REMOVED | Bing image search |
| 610 | This Device (OS file chooser — not triggered) | — | menu item | few / occasional | needs a tab switch | CODE |  |

### Ribbon > Insert > Video ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 611 | This Device | — | menu item | few / occasional | needs a tab switch | CODE |  |
| 612 | Stock Videos | — | menu item | few / occasional | needs a tab switch | REMOVED | Microsoft 365 stock library |
| 613 | Online Video | — | menu item | few / occasional | needs a tab switch | REMOVED | online video services |
| 614 | This Device (OS file chooser — not triggered) | — | menu item | few / occasional | needs a tab switch | CODE |  |

### Ribbon > Insert > Shapes ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 615 | Text Box | 文本框 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 616 | Rectangle | — | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 617 | Rounded Rectangle | — | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 618 | Oval | — | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 619 | Rounded Rectangular Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 620 | 5-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 621 | Isosceles Triangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 622 | Can | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 623 | Cube | 立方体 | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 624 | Line | — | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 625 | Arrow | — | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 626 | Double Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 627 | Right Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 628 | Down Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 629 | Left Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 630 | Up Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 631 | Up-Down Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 632 | Left-Right Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 633 | Elbow Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 634 | Elbow Arrow Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 635 | Elbow Double-Arrow Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 636 | Curved Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 637 | Curved Arrow Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 638 | Curved Double-Arrow Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 639 | Snip Single Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 640 | Snip Same Side Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 641 | Snip Diagonal Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 642 | Snip and Round Single Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 643 | Round Single Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 644 | Round Same Side Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 645 | Round Diagonal Corner Rectangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 646 | Right Triangle | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 647 | Parallelogram | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 648 | Trapezoid | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 649 | Diamond | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 650 | Regular Pentagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 651 | Hexagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 652 | Heptagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 653 | Octagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 654 | Decagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 655 | Dodecagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 656 | Pie | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 657 | Chord | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 658 | Teardrop | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 659 | Frame | 框架 | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 660 | Half Frame | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 661 | L-Shape | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 662 | Diagonal Stripe | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 663 | Cross | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 664 | Plaque | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 665 | Bevel | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 666 | Donut | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 667 | "No" Symbol | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 668 | Block Arc | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 669 | Folded Corner | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 670 | Smiley Face | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 671 | Heart | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 672 | Lightning Bolt | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 673 | Sun | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 674 | Moon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 675 | Cloud | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 676 | Arc | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 677 | Double Bracket | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 678 | Double Brace | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 679 | Left Bracket | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 680 | Right Bracket | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 681 | Left Brace | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 682 | Right Brace | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 683 | Quad Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 684 | Left-Right-Up Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 685 | Bent Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 686 | U-Turn Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 687 | Left-Up Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 688 | Bent-Up Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 689 | Curved Right Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 690 | Curved Left Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 691 | Curved Up Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 692 | Curved Down Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 693 | Striped Right Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 694 | Notched Right Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 695 | Pentagon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 696 | Chevron | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 697 | Right Arrow Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 698 | Down Arrow Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 699 | Left Arrow Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 700 | Up Arrow Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 701 | Left-Right Arrow Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 702 | Quad Arrow Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 703 | Circular Arrow | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 704 | Plus | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 705 | Minus | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 706 | Multiply | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 707 | Division | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 708 | Equal | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 709 | Not Equal | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 710 | Flowchart: Process | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 711 | Flowchart: Alternate Process | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 712 | Flowchart: Decision | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 713 | Flowchart: Data | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 714 | Flowchart: Predefined Process | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 715 | Flowchart: Internal Storage | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 716 | Flowchart: Document | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 717 | Flowchart: Multidocument | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 718 | Flowchart: Terminator | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 719 | Flowchart: Preparation | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 720 | Flowchart: Manual Input | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 721 | Flowchart: Manual Operation | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 722 | Flowchart: Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 723 | Flowchart: Off-page Connector | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 724 | Flowchart: Card | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 725 | Flowchart: Punched Tape | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 726 | Flowchart: Summing Junction | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 727 | Flowchart: Or | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 728 | Flowchart: Collate | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 729 | Flowchart: Sort | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 730 | Flowchart: Extract | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 731 | Flowchart: Merge | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 732 | Flowchart: Stored Data | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 733 | Flowchart: Delay | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 734 | Flowchart: Sequential Access Storage | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 735 | Flowchart: Magnetic Disk | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 736 | Flowchart: Direct Access Storage | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 737 | Flowchart: Display | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 738 | Explosion 1 | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 739 | Explosion 2 | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 740 | 4-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 741 | 6-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 742 | 7-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 743 | 8-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 744 | 10-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 745 | 12-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 746 | 16-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 747 | 24-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 748 | 32-Point Star | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 749 | Up Ribbon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 750 | Down Ribbon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 751 | Curved Up Ribbon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 752 | Curved Down Ribbon | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 753 | Vertical Scroll | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 754 | Horizontal Scroll | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 755 | Wave | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 756 | Double Wave | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 757 | Rectangular Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 758 | Oval Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 759 | Cloud Callout | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 760 | Line Callout 1 | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 761 | Line Callout 2 | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 762 | Line Callout 3 | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 763 | Line Callout 1 (Accent Bar) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 764 | Line Callout 2 (Accent Bar) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 765 | Line Callout 3 (Accent Bar) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 766 | Line Callout 1 (No Border) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 767 | Line Callout 2 (No Border) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 768 | Line Callout 3 (No Border) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 769 | Line Callout 1 (Border and Accent Bar) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 770 | Line Callout 2 (Border and Accent Bar) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |
| 771 | Line Callout 3 (Border and Accent Bar) | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > Insert > SmartArt ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 772 | Basic Block List | 中度样式 2 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 773 | Basic Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 774 | Chevron List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 775 | Converging Arrows | 中度样式 2 - 强调 2 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 776 | Detailed Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 777 | Diverging Arrows | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 778 | Vertical Bullet List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 779 | Equation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 780 | Grouped List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 781 | Horizontal Bullet List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 782 | Linear Venn | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 783 | Pyramid List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 784 | Radial List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 785 | Vertical Chevron List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 786 | Stacked List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 787 | Table List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 788 | Trapezoid List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 789 | Upward Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 790 | Vertical Arrow List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 791 | Vertical Box List | 中度样式 2 - 强调 3 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 792 | Vertical Equation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 793 | Basic Cycle | 中度样式 2 - 强调 1 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 794 | Block Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 795 | Continuous Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 796 | Multidirectional Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 797 | Nondirectional Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 798 | Text Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 799 | Accent Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 800 | Alternating Flow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 801 | Basic Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 802 | Basic Chevron Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 803 | Basic Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 804 | Vertical Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 805 | Circular Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 806 | Closed Chevron Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 807 | Continuous Arrow Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 808 | Continuous Block Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 809 | Vertical Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 810 | Process Arrows | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 811 | Process List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 812 | Repeating Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 813 | Segmented Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 814 | Basic Pyramid | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 815 | Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 816 | Hierarchy List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 817 | Horizontal Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 818 | Horizontal Labeled Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 819 | Inverted Pyramid | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 820 | Labeled Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 821 | Organization Chart | 中度样式 2 - 强调 4 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 822 | Table Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 823 | Hexagon Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 824 | Rounded Rectangle Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 825 | Drop Pin Timeline | 中度样式 2 - 强调 5 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 826 | Horizontal Labels Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 827 | Horizontal Path Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 828 | Accent Home Chevron Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > Insert > Chart ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 829 | Clustered Column Compare values across categories by using vertical rectangles. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 830 | Stacked Column Compare the contribution of each value to a total across categori | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 831 | 100% Stacked Column Compare the percentage that each value contributes to a tota | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 832 | Line Display trend over time (dates, years) or ordered categories. Useful when t | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 833 | Stacked Line Display the trend of the contribution of each value over time or or | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 834 | 100% Stacked Line Display the trend of the percentage each value contributes ove | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 835 | Line with Markers Display trend over time (dates, years) or ordered categories. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 836 | Stacked Line with Markers Display the trend of the contribution of each value ov | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 837 | 100% Stacked Line with Markers Display the trend of the percentage each value co | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 838 | Pie Display the contribution of each value to a total. Use it when the values ca | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 839 | Doughnut Display the contribution of each value to a total like a pie chart, but | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 840 | Clustered Bar Compare values across categories using horizontal rectangles.Use i | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 841 | Stacked Bar Compare the contribution of each value to a total across categories | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 842 | 100% Stacked Bar Compare the percentage each value contributes to a total across | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 843 | Area Display the trend of values over time or categories. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 844 | Stacked Area Display the trend of the contribution of each value over time or ca | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 845 | 100% Stacked Area Display the trend of the percentage each value contributes ove | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 846 | Scatter with only Markers Compare pairs of values. Use it when the values are no | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 847 | Scatter with Smooth Lines and Markers Compare pairs of values. Use it when there | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 848 | Scatter with Smooth Lines Compare pairs of values. Use it when there are many da | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 849 | Scatter with Straight Lines and Markers Compare pairs of values. Use it when the | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 850 | Scatter with Straight Lines Compare pairs of values. Use it when there are many | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 851 | Column Clustered - Line Highlight different types of information. Use it when yo | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 852 | Column Clustered - Line on Secondary Axis Highlight different types of informati | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 853 | Stacked Area - Column Clustered Highlight different types of information Use it | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 854 | Waterfall Show cumulative effect of a series of positive and negative values. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 855 | Funnel Show progressively smaller stages in a process. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 856 | Treemap Compare values across hierarchy levels. Show proportions within hierarch | — | option (radio) | few / occasional | needs a tab switch | AI | add_object (rectangles + labels), arrange (group) |
| 857 | Sunburst Compare values across hierarchy levels. Show proportions within hierarc | — | option (radio) | few / occasional | needs a tab switch | AI | add_object (ring segments + labels), arrange (group) |
| 858 | Histogram Show the distribution of the data grouped into bins. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 859 | Pareto Show the relative proportion of each factor to the total. Show the most s | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 860 | Box and Whisker Display variation within a set of data. | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 861 | Radar Display values relative to a center point. Use it when the categories are | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 862 | Radar with Markers Display values relative to a center point. Use it when the ca | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 863 | Filled Radar Display values relative to a center point. Use it when the categori | — | option (radio) | few / occasional | needs a tab switch | CODE |  |
| 864 | Inserting a chart needs a linked Excel workbook created in OneDrive; on this account it failed with 'Unable to | — | note | few / occasional | needs a tab switch; networked | LOCAL | charts are drawn and saved by this app with their own data (Edit Data) (behaviour row) |

### Ribbon > Insert > Footer ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 865 | Footer | 页脚 | checkbox | many / occasional | needs a tab switch; a few times per deck | CODE |  |
| 866 | Slide Number | — | menu item | few / occasional | needs a tab switch | CODE |  |

### Ribbon > Insert > Symbol ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 867 | Bullet | 项目符号 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 868 | Euro Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 869 | Pound Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 870 | Yen Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 871 | Copyright Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 872 | Registered Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 873 | Trade Mark Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 874 | Plus-Minus Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 875 | Not Equal To | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 876 | Less-Than Or Equal To | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 877 | Greater-Than Or Equal To | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 878 | Division Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 879 | Multiplication Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 880 | Infinity | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 881 | Micro Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 882 | Greek Small Letter Alpha | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 883 | Greek Small Letter Beta | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 884 | Greek Small Letter Pi | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 885 | Ohm Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 886 | N-Ary Summation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 887 | Degree Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 888 | Capital Letter Delta | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 889 | White Smiling Face | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 890 | Black Heart Suit | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 891 | Indian Rupee Sign | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 892 | More Symbols... | — | menu item | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > Insert

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 893 | Audio (OS file chooser — not triggered) | 音频 | button | few / occasional | needs a tab switch | CODE |  |
| 894 | Cameo (camera — not triggered) | 精彩片段 | button | few / occasional | needs a tab switch | REMOVED | camera feed |

### Ribbon > Draw > Tools

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 895 | Select | 选择 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 896 | Draw with Touch | 通过触摸绘制 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > Draw > Pens

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 897 | Lasso Select | 套索选择 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 898 | Eraser | 橡皮擦 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 899 | Pen: Black | 笔: 黑色 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 900 | Pen: Red | 笔: 红色 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 901 | Highlighter: Yellow | 荧光笔: 黄色 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > Draw > Stencils

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 902 | Ruler | 标尺 | toggle | many / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > Draw > Pen: Black (click again) ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 903 | Pink | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 904 | Indigo | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 905 | Plum | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 906 | Sky Blue | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 907 | Dark Gray | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 908 | Gray | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 909 | White | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 910 | colour swatch grid (11 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few / occasional | needs a tab switch; rarely used in a typical deck | CODE | ; colour / size grid |

### Ribbon > Draw > Highlighter: Yellow (click again) ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 911 | Lime | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 912 | Aqua | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 913 | Pink | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 914 | Orange | 橙色 | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 915 | Yellow | 黄色 | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 916 | Light Green | 浅绿 | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 917 | Pale Blue | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 918 | Rose | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 919 | Crimson | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 920 | Green | 绿色 | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 921 | Blue | 蓝色 | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 922 | Lavender | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 923 | Red | 红色 | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 924 | Light Gray | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 925 | Gray | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |
| 926 | Black | — | grid cell | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > Design > Themes

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 927 | Archway | 拱门 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 928 | Axis | 轴线 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 929 | Bjorn | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 930 | Dark Gradient | 深色渐变 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 931 | Dune | 沙丘 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 932 | Editorial | 报刊版式 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 933 | Film Burn | 胶片漏光 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 934 | More Themes | 更多主题 | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Design > Variants

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 935 | Variant 1 | 变体 1 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 936 | Variant 2 | 变体 2 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 937 | Variant 3 | 变体 3 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 938 | Variant 4 | 变体 4 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 939 | More Variants | 更多变体 | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Design > Customize

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 940 | Slide Layout | 幻灯片版式 | submenu ▸ | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 941 | Slide Size | 幻灯片大小 | dropdown | many / occasional | needs a tab switch; a few times per deck | CODE |  |
| 942 | Background | 背景 | dropdown | many / occasional | needs a tab switch; a few times per deck | CODE |  |

### Ribbon > Design > Edit

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 943 | Visualize Slide | — | button | few / occasional | needs a tab switch; disabled in the test deck at capture time | AI | set_slide (layout + fields) on the current slide |
| 944 | Design Suggestions | — | toggle | few / occasional | needs a tab switch | LOCAL | same Designer pane |

### Ribbon > Design (Single Line ribbon, default)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 945 | More Design Options (overflow group menu) | — | dropdown | few / occasional | needs a tab switch | CODE |  |

### Ribbon > Design > More Themes ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 946 | Archway | 拱门 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 947 | Axis | 轴线 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 948 | Bjorn | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 949 | Dark Gradient | 深色渐变 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 950 | Dune | 沙丘 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 951 | Editorial | 报刊版式 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 952 | Film Burn | 胶片漏光 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 953 | Helena | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 954 | Lines | 线条 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 955 | Modulo | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 956 | Orange Experience | 橙色体验 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 957 | School Days | 校园时光 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 958 | Shoji | 障子 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 959 | Accent Box | 特色框 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 960 | Dash | 短划线 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 961 | Vanilla | 香草 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 962 | Chronicle | 编年史 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 963 | Portal | 门户 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 964 | Dylan | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 965 | Juxtapose | 并置 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 966 | Boho Vogue | 波西米亚时尚 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 967 | Venice Beach | 威尼斯海滩 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 968 | Gradient Rise | 渐变上升 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 969 | Bohemian | 波希米亚 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 970 | Office Theme | Office 主题 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 971 | Office 2013 - 2022 Theme | Office 2013 - 2022 主题 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 972 | Atlas | 阿特拉斯 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 973 | Madison | 麦迪逊 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 974 | Ion | 离子 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 975 | Organic | 环保 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 976 | Frame | 框架 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 977 | Ion Boardroom | 离子会议室 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 978 | Mesh | 网状 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 979 | Retrospect | 回顾 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 980 | Slice | 切片 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 981 | Savon | 肥皂 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 982 | Banded | 带状 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 983 | Quotable | 引用 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 984 | Wood Type | 木材纹理 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 985 | Basis | 基础 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 986 | Integral | 积分 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 987 | Wisp | 丝状 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 988 | Dividend | 红利 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 989 | Celestial | 天体 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 990 | Parallax | 视差 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 991 | Metropolitan | 大都市 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 992 | Facet | 平面 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 993 | View | 视图 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Design > Slide Layout ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 994 | Title with Picture | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 995 | Content | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 996 | Title with Picture 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 997 | Title | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 998 | Section Header | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 999 | Agenda | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1000 | Agenda with Picture | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1001 | Content 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1002 | Content 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1003 | Content with Picture | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1004 | Content with Picture 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1005 | Content with Picture 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1006 | Content with Picture 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1007 | Content with Picture 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1008 | Content with Picture 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1009 | Content with Picture 7 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1010 | Content with Picture 8 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1011 | Content with Picture 9 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1012 | Number Large | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1013 | Statement | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1014 | Quote | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1015 | Two Content | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1016 | Comparison | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1017 | Title Only | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1018 | Empty | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1019 | Conclusion | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1020 | Conclusion 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1021 | 标题幻灯片 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1022 | 标题和内容 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; layout names follow the current theme (Office Theme layouts here) |

### Ribbon > Design > Slide Size ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1023 | Standard Slide (4:3) | 标准幻灯片(4:3) | checkbox | few / occasional | needs a tab switch | CODE |  |
| 1024 | Widescreen Slide (16:9) | 宽屏幻灯片(16:9) | checkbox | few / occasional | needs a tab switch | CODE |  |
| 1025 | Custom Slide Size... | 自定义幻灯片大小... | menu item | many / occasional | needs a tab switch; a few times per deck | CODE |  |

### Ribbon > Design > Background ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1026 | Solid Fill | 实心填充 | submenu ▸ | few / occasional | needs a tab switch | CODE |  |
| 1027 | Solid Fill | 实心填充 | button | few / occasional | needs a tab switch | CODE |  |
| 1028 | Insert Picture | 插入图片 | submenu ▸ | few / occasional | needs a tab switch | CODE |  |
| 1029 | Apply Format Background to All | 将背景格式应用于所有 | menu item | many / occasional | needs a tab switch; a few times per deck | CODE |  |
| 1030 | Reset Background | 重置背景 | menu item | many / occasional | needs a tab switch; a few times per deck; disabled in the test deck at | CODE |  |

### Ribbon > Design > Background ▾ > Solid Fill ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1031 | Solid Fill | 实心填充 | submenu ▸ | few / occasional | needs a tab switch | CODE |  |
| 1032 | Solid Fill | 实心填充 | button | few / occasional | needs a tab switch | CODE |  |
| 1033 | Insert Picture | 插入图片 | submenu ▸ | few / occasional | needs a tab switch | CODE |  |
| 1034 | Apply Format Background to All | 将背景格式应用于所有 | menu item | many / occasional | needs a tab switch; a few times per deck | CODE |  |
| 1035 | Reset Background | 重置背景 | menu item | many / occasional | needs a tab switch; a few times per deck; disabled in the test deck at | CODE |  |

### Ribbon > Design > Background ▾ > Insert Picture ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1036 | This Device | — | menu item | few / occasional | needs a tab switch | CODE |  |
| 1037 | Stock Images | — | menu item | few / occasional | needs a tab switch | REMOVED | Microsoft 365 stock library |

### Ribbon > Transitions > Preview

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1038 | Transition Preview | 转换预览 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Transitions > Transitions

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1039 | Existing | 现有 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck; disabled i | CODE |  |
| 1040 | None | 无 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1041 | Morph | 平滑 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1042 | Cut | 剪切 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1043 | Fade | 淡入/淡出 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1044 | Push | 推入 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1045 | Wipe | 擦除 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1046 | More Styles | 更多样式 | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1047 | Options | — | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck; disabled i | CODE |  |

### Ribbon > Transitions > Timing

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1048 | Duration: 0 | 持续时间: 0 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck; disabled i | CODE |  |
| 1049 | Apply Transition to All | 将切换效果应用于所有 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Transitions (Single Line ribbon, default)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1050 | 0 | — | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; value-labelled control |

### Ribbon > Transitions > More Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1051 | This object has a transition that can't be added by the web version of PowerPoin | 此对象具有 PowerPoint 网页版无法添加的切换效果 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck; disabled i | CODE |  |
| 1052 | None | 无 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1053 | Morph | 平滑 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1054 | Fade | 淡入/淡出 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1055 | Push | 推入 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1056 | Wipe | 擦除 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1057 | Split | 拆分 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1058 | Reveal | 出现 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1059 | Cut | 剪切 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1060 | Random Bars | 随机线条 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1061 | Shape | 形状 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1062 | Uncover | 揭开 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1063 | Cover | 合上 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1064 | Fall Over | 跌落 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1065 | Drape | 悬挂 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1066 | Curtains | 帘式 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1067 | Wind | 风 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1068 | Prestige | 上拉帷幕 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1069 | Fracture | 折断 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1070 | Crush | 压碎 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1071 | Peel Off | 剥离 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1072 | Page Curl | 卷页 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1073 | Airplane | 飞机 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1074 | Origami | 折纸 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1075 | Dissolve | 溶解 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1076 | Checkerboard | 棋盘 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1077 | Blinds | 百叶窗 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1078 | Clock | 时钟 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1079 | Ripple | 波纹 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1080 | Glitter | 闪耀 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1081 | Vortex | 涡流 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1082 | Switch | 切换 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1083 | Flip | 翻转 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1084 | Gallery | 库 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1085 | Cube | 立方体 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1086 | Doors | 门 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1087 | Box | 盒状 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1088 | Comb | 梳子 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1089 | Zoom | 缩放 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1090 | Random | 任意 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1091 | Pan | 平移 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1092 | Conveyor | 传送带 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1093 | Rotate | 旋转 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1094 | Window | 窗口 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1095 | Orbit | 轨道 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1096 | Fly Through | 飞过 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Transitions > Options (Effect Options) ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1097 | Fade Smoothly Transition | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1098 | Fade Through Black Transition | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Animations > Preview

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1099 | Animation Preview | 动画预览 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Animations > Animation

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1100 | This object has an animation that can't be added by the PowerPoint. | 此对象具有 PowerPoint 无法添加的动画。 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck; disabled i | CODE |  |
| 1101 | None | 无 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1102 | Appear | 出现 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1103 | Fade | 淡入/淡出 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1104 | Fly In | 飞入 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1105 | Animations | 动画 | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1106 | Effect Options | — | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck; disabled i | CODE |  |

### Ribbon > Animations > Timing

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1107 | Start: | — | combobox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1108 | Duration: 0.00 | 持续时间: 0.00 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1109 | Delay: 0.00 | 延迟: 0.00 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Animations > Reorder

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1110 | Move Earlier | 向前移动 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1111 | Move Later | 向后移动 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Animations > Animation Pane

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1112 | Animation Pane | 动画窗格 | toggle | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Animations (Single Line ribbon, default)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1113 | 0.00 | — | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE | ; value-labelled control |

### Ribbon > Animations > Effect Options ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1114 | From Bottom Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1115 | From Bottom-Left Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1116 | From Left Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1117 | From Top-Left Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1118 | From Top Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1119 | From Right Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1120 | From Bottom-Right Animation | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Animations > Animation (Start)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1121 | Start ▾: On Click / With Previous / After Previous (from help; list not opened) | — | combobox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Slide Show > Start Slide Show

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1122 | Play Slides from Beginning | 从头开始播放幻灯片 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1123 | Play Slides from Current Slide | 从当前幻灯片播放幻灯片 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1124 | Presenter View | 演示者视图 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1125 | Custom Slideshow | 自定义幻灯片放映 | dropdown | few / occasional | needs a tab switch; disabled in the test deck at capture time | CODE |  |

### Ribbon > Slide Show > Coach

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1126 | Rehearse with Coach | — | split button | few / occasional | needs a tab switch | REMOVED | Speaker Coach is a Microsoft speech service (microphone, camera, server) |

### Ribbon > Slide Show > Rehearse with Coach ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1127 | Body language | — | checkbox | few / occasional | needs a tab switch | REMOVED | Speaker Coach is a Microsoft speech/video service |

### Ribbon > Slide Show

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1128 | Rehearse with Coach (microphone/camera — not triggered) | — | button | few / occasional | needs a tab switch | REMOVED | Speaker Coach is a Microsoft speech service (microphone, camera, server) |

### Ribbon > Review > Insights

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1129 | Review Presentation | 校对 | button | few / occasional | needs a tab switch; rarely used in a typical deck | AI | replace_text / set_slide / format_text over every slide and notes (proofread + consistency) |

### Ribbon > Review > Editor

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1130 | Proofing | 校对 | dropdown | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | the browser's spell check |

### Ribbon > Review > Accessibility

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1131 | Check Accessibility | 检查辅助功能 | button | few / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > Review > Activity

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1132 | Mark All as Read | 全部标记为已读 | button | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local comments |
| 1133 | Show Changes | 显示修订 | toggle | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | edits made on this computer + Version history |

### Ribbon > Review > Comments

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1134 | New Comment | 新建批注 | button | many / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local comment |
| 1135 | Delete | 删除 | split button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | LOCAL | local comments |
| 1136 | Previous | 上一条 | button | few / occasional | needs a tab switch; rarely used in a typical deck; disabled in the tes | LOCAL | local comments |
| 1137 | Next | 下一条 | button | few / occasional | needs a tab switch; rarely used in a typical deck; disabled in the tes | LOCAL | local comments |
| 1138 | Show Comments | 显示批注 | split button | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local comments pane |

### Ribbon > Review > Proofing ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1139 | Hide Proofing Errors | 隐藏校对错误 | checkbox | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | turns the browser spell check off |
| 1140 | Editor Settings | 编辑器设置 | menu item | few / occasional | needs a tab switch; rarely used in a typical deck | REMOVED | Microsoft Editor service |

### Ribbon > Review > Show Comments ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1141 | Comments Pane | 注释窗格 | checkbox | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local comments pane |
| 1142 | Show Markup | 显示标记​​ | checkbox | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | comment markers on slides |
| 1143 | Show Advanced Markup | 显示高级标记 | checkbox | few / occasional | needs a tab switch; rarely used in a typical deck | REMOVED | co-authoring markup of other people's changes |

### Ribbon > View > Show

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1144 | Notes | 备注 | toggle | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1145 | Ruler | 标尺 | toggle | many / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > View > Presentation Views

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1146 | Slide Sorter | 幻灯片浏览 | toggle | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1147 | Normal (Tri-pane) View | 普通(三窗格)视图 | toggle | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1148 | Immersive Reader | 沉浸式阅读器 | button | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local reader: slide text in large type + read aloud with the computer's voices |

### Ribbon > View > Zoom

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1149 | Zoom | 缩放 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1150 | Fit To Window | 适应窗口大小 | button | many / occasional | needs a tab switch; rarely used in a typical deck | CODE |  |

### Ribbon > Help > Help

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1151 | Help | 帮助 | button | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local help pane + Ask Claude |
| 1152 | Contact Support | 联系支持人员 | button | few / occasional | needs a tab switch; rarely used in a typical deck | REMOVED | Microsoft support |
| 1153 | Feedback | 反馈 | button | few / occasional | needs a tab switch; rarely used in a typical deck | REMOVED | sends feedback to Microsoft |
| 1154 | Keyboard shortcuts | 键盘快捷方式 | button | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local shortcuts dialog |
| 1155 | What's New | 新增功能 | button | few / occasional | needs a tab switch; rarely used in a typical deck | LOCAL | local What's New pane |

### Ribbon > Shape (contextual) > Shapes

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1156 | Change Shape | 改变形状 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1157 | Text Box | 文本框 | button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Shape (contextual) > Shape Styles

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1158 | Colored Outline - Black, Dark 1 | 彩色轮廓 - 黑色, 深色 1 | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1159 | Colored Outline - Dark Teal, Accent 1 | 彩色轮廓 - 灰色-50%, 个性色 1 | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1160 | Shape Styles | 形状样式​​ | dropdown | few / occasional | gallery item; one picked per object | CODE |  |
| 1161 | Shape Fill | 形状填充 | split button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1162 | Shape Outline | 形状轮廓 | split button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Shape (contextual) > Properties

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1163 | Alt Text | 替代文字 | toggle | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Shape (contextual) > Arrange

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1164 | Bring Forward | 上移一层 | dropdown | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1165 | Send Backward | 下移一层 | dropdown | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1166 | Selection Pane | 选择窗格 | toggle | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1167 | Align | 对齐 | dropdown | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1168 | Group Objects | 组合对象 | dropdown | few / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |
| 1169 | Rotate | 旋转 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1170 | Auto Fix | 自动修复 | button | few / occasional | contextual tab; only while that object is selected; disabled in the te | AI | set_object (x, y, w, h) on the selected objects |

### Ribbon > Shape (contextual) > Size

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1171 | Width: 10.00" | 宽度: 10.00" | spin box | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1172 | Height: 2.62" | 高度: 2.62" | spin box | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Shape (contextual) > Shape Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1173 | Colored Outline - Black, Dark 1 | 彩色轮廓 - 黑色, 深色 1 | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1174 | Colored Outline - Gray-50%, Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1175 | Colored Outline - Brown, Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1176 | Colored Outline - Brown, Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1177 | Colored Outline - Tan, Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1178 | Colored Outline - Blue Gray, Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1179 | Colored Outline - Gray-50%, Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1180 | Colored Fill - Black, Dark 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1181 | Colored Fill - Gray-50%, Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1182 | Colored Fill - Brown, Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1183 | Colored Fill - Brown, Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1184 | Colored Fill - Tan, Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1185 | Colored Fill - Blue Gray, Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1186 | Colored Fill - Gray-50%, Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1187 | Light Outline, Colored Fill - Black, Dark 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1188 | Light Outline, Colored Fill - Gray-50%, Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1189 | Light Outline, Colored Fill - Brown, Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1190 | Light Outline, Colored Fill - Brown, Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1191 | Light Outline, Colored Fill - Tan, Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1192 | Light Outline, Colored Fill - Blue Gray, Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1193 | Light Outline, Colored Fill - Gray-50%, Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1194 | Subtle Effect - Black, Dark 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1195 | Subtle Effect - Gray-50%, Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1196 | Subtle Effect - Brown, Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1197 | Subtle Effect - Brown, Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1198 | Subtle Effect - Tan, Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1199 | Subtle Effect - Blue Gray, Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1200 | Subtle Effect - Gray-50%, Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1201 | Moderate Effect - Black, Dark 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1202 | Moderate Effect - Gray-50%, Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1203 | Moderate Effect - Brown, Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1204 | Moderate Effect - Brown, Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1205 | Moderate Effect - Tan, Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1206 | Moderate Effect - Blue Gray, Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1207 | Moderate Effect - Gray-50%, Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1208 | Intense Effect - Black, Dark 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1209 | Intense Effect - Gray-50%, Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1210 | Intense Effect - Brown, Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1211 | Intense Effect - Brown, Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1212 | Intense Effect - Tan, Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1213 | Intense Effect - Blue Gray, Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1214 | Intense Effect - Gray-50%, Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |

### Ribbon > Shape (contextual) > Change Shape ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1215 | Rectangle | — | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1216 | Rounded Rectangle | — | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1217 | Snip Single Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1218 | Snip Same Side Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1219 | Snip Diagonal Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1220 | Snip and Round Single Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1221 | Round Single Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1222 | Round Same Side Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1223 | Round Diagonal Corner Rectangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1224 | Oval | — | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1225 | Isosceles Triangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1226 | Right Triangle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1227 | Parallelogram | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1228 | Trapezoid | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1229 | Diamond | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1230 | Regular Pentagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1231 | Hexagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1232 | Heptagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1233 | Octagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1234 | Decagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1235 | Dodecagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1236 | Pie | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1237 | Chord | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1238 | Teardrop | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1239 | Frame | 框架 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1240 | Half Frame | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1241 | L-Shape | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1242 | Diagonal Stripe | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1243 | Cross | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1244 | Plaque | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1245 | Can | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1246 | Cube | 立方体 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1247 | Bevel | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1248 | Donut | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1249 | "No" Symbol | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1250 | Block Arc | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1251 | Folded Corner | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1252 | Smiley Face | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1253 | Heart | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1254 | Lightning Bolt | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1255 | Sun | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1256 | Moon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1257 | Cloud | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1258 | Arc | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1259 | Double Bracket | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1260 | Double Brace | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1261 | Left Bracket | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1262 | Right Bracket | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1263 | Left Brace | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1264 | Right Brace | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1265 | Right Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1266 | Left Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1267 | Up Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1268 | Down Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1269 | Left-Right Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1270 | Up-Down Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1271 | Quad Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1272 | Left-Right-Up Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1273 | Bent Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1274 | U-Turn Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1275 | Left-Up Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1276 | Bent-Up Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1277 | Curved Right Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1278 | Curved Left Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1279 | Curved Up Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1280 | Curved Down Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1281 | Striped Right Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1282 | Notched Right Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1283 | Pentagon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1284 | Chevron | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1285 | Right Arrow Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1286 | Down Arrow Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1287 | Left Arrow Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1288 | Up Arrow Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1289 | Left-Right Arrow Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1290 | Quad Arrow Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1291 | Circular Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1292 | Plus | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1293 | Minus | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1294 | Multiply | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1295 | Division | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1296 | Equal | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1297 | Not Equal | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1298 | Flowchart: Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1299 | Flowchart: Alternate Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1300 | Flowchart: Decision | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1301 | Flowchart: Data | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1302 | Flowchart: Predefined Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1303 | Flowchart: Internal Storage | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1304 | Flowchart: Document | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1305 | Flowchart: Multidocument | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1306 | Flowchart: Terminator | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1307 | Flowchart: Preparation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1308 | Flowchart: Manual Input | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1309 | Flowchart: Manual Operation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1310 | Flowchart: Connector | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1311 | Flowchart: Off-page Connector | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1312 | Flowchart: Card | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1313 | Flowchart: Punched Tape | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1314 | Flowchart: Summing Junction | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1315 | Flowchart: Or | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1316 | Flowchart: Collate | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1317 | Flowchart: Sort | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1318 | Flowchart: Extract | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1319 | Flowchart: Merge | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1320 | Flowchart: Stored Data | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1321 | Flowchart: Delay | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1322 | Flowchart: Sequential Access Storage | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1323 | Flowchart: Magnetic Disk | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1324 | Flowchart: Direct Access Storage | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1325 | Flowchart: Display | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1326 | Explosion 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1327 | Explosion 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1328 | 4-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1329 | 5-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1330 | 6-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1331 | 7-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1332 | 8-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1333 | 10-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1334 | 12-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1335 | 16-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1336 | 24-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1337 | 32-Point Star | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1338 | Up Ribbon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1339 | Down Ribbon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1340 | Curved Up Ribbon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1341 | Curved Down Ribbon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1342 | Vertical Scroll | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1343 | Horizontal Scroll | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1344 | Wave | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1345 | Double Wave | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1346 | Rectangular Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1347 | Rounded Rectangular Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1348 | Oval Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1349 | Cloud Callout | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > Shape (contextual) > Bring Forward ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1350 | Bring Forward | 上移一层 | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1351 | Bring to Front | 对象置前 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Shape (contextual) > Send Backward ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1352 | Send Backward | 下移一层 | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1353 | Send to Back | 对象置后 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Shape (contextual) > Align ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1354 | Align Shape Left | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1355 | Align Shape Center | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1356 | Align Shape Right | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1357 | Align Shape Top | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1358 | Align Shape Middle | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1359 | Align Shape Bottom | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1360 | Distribute Horizontally | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1361 | Distribute Vertically | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1362 | Align to Slide | — | option (radio) | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1363 | Align Selected Objects | — | option (radio) | many / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |

### Ribbon > Shape (contextual) > Rotate ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1364 | Rotate Right 90° | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1365 | Rotate Left 90° | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1366 | Flip Vertical | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1367 | Flip Horizontal | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1368 | More Rotation Options... | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Adjust

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1369 | Change Picture | 更改图片 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1370 | Reset Picture | 重置图片 | split button | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Picture Styles

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1371 | Simple Frame, White | 简单框架，白色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1372 | Beveled Matte, White | 棱台亚光，白色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1373 | Metal Frame | 金属框架 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1374 | Drop Shadow Rectangle | 矩形投影 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1375 | Reflected Rounded Rectangle | 映像圆角矩形 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1376 | Soft Edge Rectangle | 柔化边缘矩形 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1377 | Double Frame, Black | 双框架，黑色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1378 | Thick Matte, Black | 厚重亚光，黑色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1379 | Picture Styles | 图片样式 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1380 | Picture Border | 图片边框 | split button | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1381 | Format Picture | 设置图片格式 | toggle | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Properties

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1382 | Alt Text | 替代文字 | toggle | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Arrange

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1383 | Bring Forward | 上移一层 | dropdown | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1384 | Send Backward | 下移一层 | dropdown | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1385 | Layers | 选择窗格 | toggle | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1386 | Align | 对齐 | dropdown | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1387 | Group Objects | 组合对象 | dropdown | few / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |
| 1388 | Rotate | 旋转 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1389 | Auto Fix | 自动修复 | button | few / occasional | contextual tab; only while that object is selected; disabled in the te | AI | set_object (x, y, w, h) on the selected objects |

### Ribbon > Picture (contextual) > Crop

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1390 | Crop | 裁剪 | split button | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Size

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1391 | Width: 11.25" | 宽度: 11.25" | spin box | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1392 | Height: 7.50" | 高度: 7.50" | spin box | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Picture Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1393 | Simple Frame, White | 简单框架，白色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1394 | Beveled Matte, White | 棱台亚光，白色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1395 | Metal Frame | 金属框架 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1396 | Drop Shadow Rectangle | 矩形投影 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1397 | Reflected Rounded Rectangle | 映像圆角矩形 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1398 | Soft Edge Rectangle | 柔化边缘矩形 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1399 | Double Frame, Black | 双框架，黑色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1400 | Thick Matte, Black | 厚重亚光，黑色 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1401 | Simple Frame, Black | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1402 | Beveled Oval, Black | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1403 | Compound Frame, Black | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1404 | Moderate Frame, Black | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1405 | Center Shadow Rectangle | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1406 | Rounded Diagonal Corner, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1407 | Snip Diagonal Corner, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1408 | Moderate Frame, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1409 | Rotated, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1410 | Perspective Shadow, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1411 | Relaxed Perspective, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1412 | Soft Edge Oval | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1413 | Bevel Rectangle | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1414 | Bevel Perspective | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1415 | Reflected Perspective Right | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1416 | Bevel Perspective Left, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1417 | Reflected Bevel, Black | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1418 | Reflected Bevel, White | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1419 | Metal Rounded Rectangle | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1420 | Metal Oval | — | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Change Picture ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1421 | This Device | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1422 | Stock Images | — | menu item | few / occasional | contextual tab; only while that object is selected | REMOVED | Microsoft 365 stock library |
| 1423 | Search on Web | — | menu item | few / occasional | contextual tab; only while that object is selected | REMOVED | Bing image search |
| 1424 | Icons | 图标 | menu item | few / occasional | contextual tab; only while that object is selected | LOCAL | this app's built-in icon set |

### Ribbon > Picture (contextual) > Reset Picture ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1425 | Reset Picture | 重置图片 | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1426 | Reset Picture & Size | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Picture Border ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1427 | No Shape Outline | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1428 | More Picture Outline Colors... | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1429 | Eyedropper | 取色器 | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1430 | Shape Outline Width | — | submenu ▸ | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1431 | Dashes | — | submenu ▸ | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1432 | Sketched | — | submenu ▸ | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1433 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few / occasional | contextual tab; only while that object is selected | CODE | ; colour / size grid |

### Ribbon > Picture (contextual) > Bring Forward ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1434 | Bring Forward | 上移一层 | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1435 | Bring to Front | 对象置前 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Picture (contextual) > Send Backward ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1436 | Send Backward | 下移一层 | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1437 | Send to Back | 对象置后 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Picture (contextual) > Align ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1438 | Align Shape Left | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1439 | Align Shape Center | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1440 | Align Shape Right | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1441 | Align Shape Top | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1442 | Align Shape Middle | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1443 | Align Shape Bottom | — | menu item | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1444 | Distribute Horizontally | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1445 | Distribute Vertically | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1446 | Align to Slide | — | option (radio) | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1447 | Align Selected Objects | — | option (radio) | many / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |

### Ribbon > Picture (contextual) > Rotate ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1448 | Rotate Right 90° | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1449 | Rotate Left 90° | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1450 | Flip Vertical | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1451 | Flip Horizontal | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1452 | More Rotation Options... | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Picture (contextual) > Crop ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1453 | Crop | 裁剪 | checkbox | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1454 | Crop to Shape | — | submenu ▸ | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1455 | More Crop Options | — | checkbox | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Table Design (contextual) > Table Style Options

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1456 | Header Row | 标题行 | toggle | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1457 | Total Row | 汇总行 | toggle | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1458 | Banded Rows | 镶边行 | toggle | many / occasional | contextual tab; only while that object is selected | CODE |  |
| 1459 | First Column | 首列 | toggle | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1460 | Last Column | 最后一列 | toggle | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1461 | Banded Columns | 镶边列 | toggle | many / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Table Design (contextual) > Table Styles

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1462 | Medium Style 2 | 中度样式 2 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1463 | Medium Style 2 - Accent 1 | 中度样式 2 - 强调 1 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1464 | Medium Style 2 - Accent 2 | 中度样式 2 - 强调 2 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1465 | Medium Style 2 - Accent 3 | 中度样式 2 - 强调 3 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1466 | Medium Style 2 - Accent 4 | 中度样式 2 - 强调 4 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1467 | Medium Style 2 - Accent 5 | 中度样式 2 - 强调 5 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1468 | Medium Style 2 - Accent 6 | 中度样式 2 - 强调 6 | option (radio) | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1469 | More Styles | 更多样式 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Table Design (contextual) > Shading

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1470 | Cell Shading | 单元格底纹 | split button | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Table Design (contextual) > Draw Borders

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1471 | Borders | 边框 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1472 | Weight | 粗细 | dropdown | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1473 | Pen Color | 笔颜色 | split button | few / occasional | contextual tab; only while that object is selected | CODE |  |

### Ribbon > Table Layout (contextual) > Table Layout

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1474 | Select | 选择 | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1475 | Delete | 删除 | dropdown | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Ribbon > Table Layout (contextual) > Rows & Columns

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1476 | Insert Above | 在上方插入 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1477 | Insert Below | 在下方插入 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1478 | Insert Left | 在左侧插入 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1479 | Insert Right | 在右侧插入 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Layout (contextual) > Merge

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1480 | Merge | 合并 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1481 | Split | 拆分 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Layout (contextual) > Cell Size

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1482 | Height: 0.41 | 高度: 0.41 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1483 | Width: 3.83 | 宽度: 3.83 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1484 | Distribute Rows | 分布行 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1485 | Distribute Columns | 分布列 | button | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Layout (contextual) > Alignment

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1486 | Align Left | 左对齐 | toggle | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1487 | Top | 偏上 | toggle | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1488 | Center | 居中 | toggle | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1489 | Middle | 居中 | toggle | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1490 | Align Right | 右对齐 | toggle | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1491 | Bottom | 靠下 | toggle | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1492 | Cell Margins | 单元格边距 | dropdown | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Layout (contextual) > Lock Aspect Ratio

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1493 | Height: 1.22 | 高度: 1.22 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1494 | Width: 11.5 | 宽度: 11.5 | spin box | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1495 | Lock Aspect Ratio | 锁定纵横比 | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Design (contextual) > More Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1496 | No Style, No Grid | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1497 | Themed Style 1 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1498 | Themed Style 1 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1499 | Themed Style 1 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1500 | Themed Style 1 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1501 | Themed Style 1 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1502 | Themed Style 1 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1503 | No Style, Table Grid | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1504 | Themed Style 2 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1505 | Themed Style 2 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1506 | Themed Style 2 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1507 | Themed Style 2 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1508 | Themed Style 2 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1509 | Themed Style 2 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1510 | Light Style 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1511 | Light Style 1 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1512 | Light Style 1 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1513 | Light Style 1 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1514 | Light Style 1 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1515 | Light Style 1 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1516 | Light Style 1 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1517 | Light Style 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1518 | Light Style 2 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1519 | Light Style 2 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1520 | Light Style 2 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1521 | Light Style 2 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1522 | Light Style 2 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1523 | Light Style 2 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1524 | Light Style 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1525 | Light Style 3 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1526 | Light Style 3 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1527 | Light Style 3 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1528 | Light Style 3 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1529 | Light Style 3 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1530 | Light Style 3 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1531 | Medium Style 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1532 | Medium Style 1 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1533 | Medium Style 1 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1534 | Medium Style 1 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1535 | Medium Style 1 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1536 | Medium Style 1 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1537 | Medium Style 1 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1538 | Medium Style 2 | 中度样式 2 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1539 | Medium Style 2 - Accent 1 | 中度样式 2 - 强调 1 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1540 | Medium Style 2 - Accent 2 | 中度样式 2 - 强调 2 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1541 | Medium Style 2 - Accent 3 | 中度样式 2 - 强调 3 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1542 | Medium Style 2 - Accent 4 | 中度样式 2 - 强调 4 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1543 | Medium Style 2 - Accent 5 | 中度样式 2 - 强调 5 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1544 | Medium Style 2 - Accent 6 | 中度样式 2 - 强调 6 | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1545 | Medium Style 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1546 | Medium Style 3 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1547 | Medium Style 3 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1548 | Medium Style 3 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1549 | Medium Style 3 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1550 | Medium Style 3 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1551 | Medium Style 3 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1552 | Medium Style 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1553 | Medium Style 4 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1554 | Medium Style 4 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1555 | Medium Style 4 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1556 | Medium Style 4 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1557 | Medium Style 4 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1558 | Medium Style 4 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1559 | Dark Style 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1560 | Dark Style 1 - Accent 1 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1561 | Dark Style 1 - Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1562 | Dark Style 1 - Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1563 | Dark Style 1 - Accent 4 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1564 | Dark Style 1 - Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1565 | Dark Style 1 - Accent 6 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1566 | Dark Style 2 - Accent 1/ Accent 2 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1567 | Dark Style 2 - Accent 2/ Accent 3 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1568 | Dark Style 2 - Accent 4/ Accent 5 | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1569 | Clear Table | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Design (contextual) > Cell Shading ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1570 | No Fill | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1571 | Cell Shading More Colors... | — | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1572 | Eyedropper | 取色器 | menu item | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1573 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few / occasional | contextual tab; only while that object is selected | CODE | ; colour / size grid |

### Ribbon > Table Design (contextual) > Borders ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1574 | No Border | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1575 | All Borders | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1576 | Outside Borders | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1577 | Inside Borders | — | checkbox | few / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |
| 1578 | Top Border | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1579 | Bottom Border | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1580 | Left Border | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1581 | Right Border | — | checkbox | few / occasional | contextual tab; only while that object is selected | CODE |  |
| 1582 | Inside Horizontal Border | — | checkbox | few / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |
| 1583 | Inside Vertical Border | — | checkbox | few / occasional | contextual tab; only while that object is selected; disabled in the te | CODE |  |

### Ribbon > Table Layout (contextual) > Select ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1584 | Select Table | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1585 | Select Column | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1586 | Select Row | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Layout (contextual) > Delete ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1587 | Delete Columns | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1588 | Delete Rows | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1589 | Delete Table | — | menu item | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > Table Layout (contextual) > Cell Margins ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1590 | Normal Top: 0.05" Bottom: 0.05" Left: 0.1" Right: 0.1" | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1591 | None Top: 0" Bottom: 0" Left: 0" Right: 0" | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1592 | Narrow Top: 0.05" Bottom: 0.05" Left: 0.05" Right: 0.05" | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1593 | Wide Top: 0.15" Bottom: 0.15" Left: 0.15" Right: 0.15" | — | option (radio) | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |
| 1594 | Custom Margins... | — | checkbox | many / occasional | gallery item; theme/transition/animation set once per deck | CODE |  |

### Ribbon > SmartArt (contextual) > Create Graphic

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1595 | Edit Text | 镶边行 | toggle | few / occasional | gallery item; one picked per object | CODE |  |
| 1596 | Promote | 首列 | button | few / occasional | gallery item; one picked per object; disabled in the test deck at capt | AI | set_object / add_object / delete_object inside the SmartArt group |
| 1597 | Demote | 最后一列 | button | few / occasional | gallery item; one picked per object; disabled in the test deck at capt | AI | set_object / add_object / delete_object inside the SmartArt group |
| 1598 | Right to Left | 镶边列 | toggle | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > Layouts

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1599 | Basic Block List | 中度样式 2 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1600 | Basic Cycle | 中度样式 2 - 强调 1 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1601 | Converging Arrows | 中度样式 2 - 强调 2 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1602 | Vertical Box List | 中度样式 2 - 强调 3 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1603 | Organization Chart | 中度样式 2 - 强调 4 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1604 | Drop Pin Timeline | 中度样式 2 - 强调 5 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1605 | Layouts | — | dropdown | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > SmartArt Styles

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1606 | Change Colors | — | dropdown | few / occasional | gallery item; one picked per object | CODE |  |
| 1607 | Simple Fill | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1608 | White Outline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1609 | Subtle Effect | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1610 | Moderate Effect | 中度样式 2 - 强调 6 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1611 | Styles | 更多样式 | dropdown | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > Reset

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1612 | Reset Graphic | 单元格底纹 | button | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > Properties

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1613 | Alt Text | 替代文字 | toggle | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > Layouts ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1614 | Basic Block List | 中度样式 2 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1615 | Basic Cycle | 中度样式 2 - 强调 1 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1616 | Converging Arrows | 中度样式 2 - 强调 2 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1617 | Vertical Box List | 中度样式 2 - 强调 3 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1618 | Organization Chart | 中度样式 2 - 强调 4 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1619 | Drop Pin Timeline | 中度样式 2 - 强调 5 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1620 | Basic Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1621 | Chevron List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1622 | Detailed Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1623 | Diverging Arrows | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1624 | Vertical Bullet List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1625 | Equation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1626 | Grouped List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1627 | Horizontal Bullet List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1628 | Linear Venn | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1629 | Pyramid List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1630 | Radial List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1631 | Vertical Chevron List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1632 | Stacked List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1633 | Table List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1634 | Trapezoid List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1635 | Upward Arrow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1636 | Vertical Arrow List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1637 | Vertical Equation | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1638 | Block Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1639 | Continuous Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1640 | Multidirectional Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1641 | Nondirectional Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1642 | Text Cycle | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1643 | Accent Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1644 | Alternating Flow | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1645 | Basic Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1646 | Basic Chevron Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1647 | Basic Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1648 | Vertical Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1649 | Circular Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1650 | Closed Chevron Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1651 | Continuous Arrow Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1652 | Continuous Block Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1653 | Vertical Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1654 | Process Arrows | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1655 | Process List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1656 | Repeating Bending Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1657 | Segmented Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1658 | Basic Pyramid | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1659 | Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1660 | Hierarchy List | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1661 | Horizontal Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1662 | Horizontal Labeled Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1663 | Inverted Pyramid | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1664 | Labeled Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1665 | Table Hierarchy | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1666 | Hexagon Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1667 | Rounded Rectangle Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1668 | Horizontal Labels Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1669 | Horizontal Path Timeline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1670 | Accent Home Chevron Process | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > Change Colors ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1671 | Dark 1 Outline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1672 | Dark 2 Outline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1673 | Dark 2 Fill | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1674 | Colorful - Accent Colors | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1675 | Colorful Range - Accent Colors 2 to 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1676 | Colorful Range - Accent Colors 3 to 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1677 | Colorful Range - Accent Colors 4 to 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1678 | Colorful Range - Accent Colors 5 to 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1679 | Colored Outline - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1680 | Colored Fill - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1681 | Gradient Range - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1682 | Gradient Loop - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1683 | Transparent Gradient Range - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1684 | Colored Outline - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1685 | Colored Fill - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1686 | Gradient Range - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1687 | Gradient Loop - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1688 | Transparent Gradient Range - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1689 | Colored Outline - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1690 | Colored Fill - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1691 | Gradient Range - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1692 | Gradient Loop - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1693 | Transparent Gradient Range - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1694 | Colored Outline - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1695 | Colored Fill - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1696 | Gradient Range - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1697 | Gradient Loop - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1698 | Transparent Gradient Range - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1699 | Colored Outline - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1700 | Colored Fill - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1701 | Gradient Range - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1702 | Gradient Loop - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1703 | Transparent Gradient Range - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1704 | Colored Outline - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1705 | Colored Fill - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1706 | Gradient Range - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1707 | Gradient Loop - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1708 | Transparent Gradient Range - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1709 | Simple Fill | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1710 | White Outline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1711 | Subtle Effect | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1712 | Moderate Effect | 中度样式 2 - 强调 6 | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1713 | Intense Effect | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1714 | Polished | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1715 | Inset | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1716 | Cartoon | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1717 | Powder | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1718 | Brick Scene | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1719 | Flat Scene | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1720 | Metallic Scene | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1721 | Sunset Scene | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1722 | Bird's Eye Scene | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |

### Ribbon > SmartArt (contextual) > SmartArt Styles ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1723 | Dark 1 Outline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1724 | Dark 2 Outline | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1725 | Dark 2 Fill | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1726 | Colorful - Accent Colors | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1727 | Colorful Range - Accent Colors 2 to 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1728 | Colorful Range - Accent Colors 3 to 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1729 | Colorful Range - Accent Colors 4 to 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1730 | Colorful Range - Accent Colors 5 to 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1731 | Colored Outline - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1732 | Colored Fill - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1733 | Gradient Range - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1734 | Gradient Loop - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1735 | Transparent Gradient Range - Accent 1 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1736 | Colored Outline - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1737 | Colored Fill - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1738 | Gradient Range - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1739 | Gradient Loop - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1740 | Transparent Gradient Range - Accent 2 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1741 | Colored Outline - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1742 | Colored Fill - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1743 | Gradient Range - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1744 | Gradient Loop - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1745 | Transparent Gradient Range - Accent 3 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1746 | Colored Outline - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1747 | Colored Fill - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1748 | Gradient Range - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1749 | Gradient Loop - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1750 | Transparent Gradient Range - Accent 4 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1751 | Colored Outline - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1752 | Colored Fill - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1753 | Gradient Range - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1754 | Gradient Loop - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1755 | Transparent Gradient Range - Accent 5 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1756 | Colored Outline - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1757 | Colored Fill - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE | ; theme-dependent name (colour names follow the current theme) |
| 1758 | Gradient Range - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1759 | Gradient Loop - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |
| 1760 | Transparent Gradient Range - Accent 6 | — | option (radio) | few / occasional | gallery item; one picked per object | CODE |  |

### File menu

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1761 | Autosaved online toDocuments | 已联机自动保存到Documents | menu item | few / occasional | File menu, rarely used | REMOVED | duplicate accessibility node of the next row |
| 1762 | Autosaved online to Documents | 已联机自动保存到 Documents | menu item | few / occasional | File menu, rarely used | LOCAL | "Saved on this computer" (location flyout) |
| 1763 | New | 新建 | submenu ▸ | many / occasional | File menu; once per deck | CODE |  |
| 1764 | Open | 打开 | submenu ▸ | many / occasional | File menu; once per deck | CODE |  |
| 1765 | Share | 共享 | submenu ▸ | few / occasional | File menu, rarely used | LOCAL | File › Share ▸ lists the same local downloads |
| 1766 | Save a copy | 保存副本 | submenu ▸ | many / occasional | File menu; once per deck | CODE |  |
| 1767 | Export | 导出 | submenu ▸ | many / occasional | File menu; once per deck | CODE |  |
| 1768 | Print | 打印 | submenu ▸ | many / occasional | File menu; once per deck | CODE |  |
| 1769 | Rename | 重命名 | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1770 | Move file | 移动文件 | menu item | few / occasional | File menu, rarely used; disabled in the test deck at capture time | REMOVED | moves the file between OneDrive folders |
| 1771 | Version history | 版本历史记录 | menu item | few / occasional | File menu, rarely used | LOCAL | versions kept on this computer |
| 1772 | Info | 信息 | submenu ▸ | few / occasional | File menu, rarely used | CODE |  |

### File menu > New ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1773 | Blank presentation | — | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1774 | Browse templates | — | menu item | few / occasional | File menu, rarely used | LOCAL | bundled themes on the start page |

### File menu > Save a copy ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1775 | Create a copy online | 联机创建副本 | menu item | few / occasional | File menu, rarely used | CODE |  |
| 1776 | Download a copy | 下载副本 | menu item | many / occasional | File menu; once per deck | CODE |  |

### File menu > Export ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1777 | Download as PDF | 下载为 PDF 格式 | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1778 | Export to ODP | 导出为 ODP | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1779 | Export to images | 导出为图像 | menu item | many / occasional | File menu; once per deck | CODE |  |

### File menu > Print ▸ (not clicked)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1780 | Print full page slides | 下载为 PDF 格式 | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1781 | Print slides with notes | 导出为 ODP | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1782 | Print handouts | 导出为图像 | menu item | many / occasional | File menu; once per deck | CODE |  |
| 1783 | Print opens the browser print dialog (not triggered) | — | note | many / occasional | File menu; once per deck | CODE |  (behaviour row) |

### File menu > Info ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1784 | File Properties | — | menu item | few / occasional | File menu, rarely used | CODE |  |
| 1785 | Location | — | menu item | few / occasional | File menu, rarely used | CODE |  |
| 1786 | OneDrive | — | menu item | few / occasional | File menu, rarely used | REMOVED | OneDrive location link |
| 1787 | Documents | — | menu item | few / occasional | File menu, rarely used | REMOVED | OneDrive folder link |
| 1788 | Session ID | — | menu item | few / occasional | File menu, rarely used | REMOVED | server session |
| 1789 | db23f6f0-21e9-4407-8f1e-1485c4120a9d | — | menu item | few / occasional | File menu, rarely used | REMOVED | server session id value |
| 1790 | Build | — | menu item | few / occasional | File menu, rarely used | CODE |  |
| 1791 | 20261126.13 | — | menu item | few / occasional | File menu, rarely used | CODE |  |
| 1792 | Terms of use | — | menu item | few / occasional | File menu, rarely used | REMOVED | Microsoft web page |
| 1793 | Third-party notices | — | menu item | few / occasional | File menu, rarely used | CODE |  |
| 1794 | Consumer Health Policy | — | menu item | few / occasional | File menu, rarely used | REMOVED | Microsoft web page |
| 1795 | Privacy and cookies | — | menu item | few / occasional | File menu, rarely used | REMOVED | Microsoft web page |
| 1796 | Open in desktop | — | menu item | many / occasional | File menu; once per deck | REMOVED | opens the desktop app through Microsoft's handler |

### File menu > Share ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1797 | Share (zh 共享) — seen by hover in the zh UI only, not clicked | — | menu item | few / occasional | File menu, rarely used | REMOVED | share links, invitations, access management, embedding (server, other people) |
| 1798 | Copy link to this presentation (zh 复制指向此演示文稿的链接) — hover only, not clicked | — | menu item | few / occasional | File menu, rarely used | REMOVED | share links, invitations, access management, embedding (server, other people) |
| 1799 | Embed this presentation (zh 嵌入此演示文稿) — hover only, not clicked | — | menu item | few / occasional | File menu, rarely used | REMOVED | share links, invitations, access management, embedding (server, other people) |
| 1800 | Manage access (zh 管理访问权限) — hover only, not clicked | — | menu item | few / occasional | File menu, rarely used | REMOVED | share links, invitations, access management, embedding (server, other people) |

### File menu > Open ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1801 | Open: recent files / Browse (not hovered: would list the owner's files; unverified) | 打开: recent files / Browse (not hovered: would list the owner's files; unverified) | submenu | many / occasional | File menu; once per deck; unverified | CODE |  |

### Slide thumbnail pane

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1802 | Slide List (thumbnails, numbered; click select, ⌘/⇧-click multi-select, drag to reorder) | — | list | many / occasional | default-visible; a few uses per deck | CODE |  |
| 1803 | Thumbnail markers: ★ = has animation or transition; hidden-slide mark | — | marker | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1804 | Hide thumbnails (button at top-left of slide area) | 隐藏缩略图 | toggle | many / occasional | default-visible; a few uses per deck | CODE |  |
| 1805 | Resize handle between thumbnail pane and slide (arrow keys adjust) | — | drag handle | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1806 | Section headers (after Add Section) | — | header | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |

### Slide canvas

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1807 | Placeholder prompts: Click to add title / Click to add subtitle / Click to add text | — | placeholder | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1808 | Content-placeholder icon cluster (table, chart, SmartArt, picture, stock images, video) | — | button group | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1809 | Selection: 8 resize handles + rotate handle above top edge | — | handles | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1810 | Shape insertion: pick shape, then drag on slide to draw (click alone does not insert) | — | behaviour | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1811 | Floating object toolbar above selection (seen when ribbon is collapsed to tabs only: Crop, Picture Styles ▾, C | — | toolbar | many / occasional | default-visible; a few uses per deck | REMOVED | appears only in Show tabs only; this app shows the ribbon floating instead |
| 1812 | Smart guides while dragging (from help; not captured) | — | behaviour | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 1813 | SmartArt text pane: 'Type your text here' bullet list + Close × | — | pane | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |

### Notes pane

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1814 | 64% | — | button | many / occasional | default-visible; a few uses per deck | CODE | ; value-labelled control |
| 1815 | Click to add notes (notes text box; resize by dragging its top border) | — | text box | many / occasional | default-visible; a few uses per deck | CODE |  |

### Context menu: thumbnail

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1816 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1817 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1818 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1819 | New Slide | 新建幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1820 | Duplicate Slide | 复制幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1821 | Delete Slide | 删除幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1822 | Change Slide Layout | 更改幻灯片版式 | submenu ▸ | many / frequent | right-click path, every session | CODE |  |
| 1823 | Hide Slide | 隐藏幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1824 | Link to this Slide | 链接到此幻灯片 | menu item | few / occasional | right-click menu, rarely chosen | REMOVED | creates a share link to the slide (server) |
| 1825 | Add Section | 添加节 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1826 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |
| 1827 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: thumbnail pane empty

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1828 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1829 | New Slide | 新建幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1830 | Add Section | 添加节 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |

### Context menu: text (placeholder text, nothing selected)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1831 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1832 | Change Slide Layout | 更改幻灯片版式 | submenu ▸ | many / frequent | right-click path, every session | CODE |  |
| 1833 | Format Background | 设置背景格式 | submenu ▸ | many / frequent | right-click path, every session | CODE |  |
| 1834 | Designer | — | checkbox | many / frequent | one click away; on the type-a-deck path; used many times per presentat | LOCAL | Designer pane: layout ideas built on this computer + "More ideas from Claude" |
| 1835 | Ruler | 标尺 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1836 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |
| 1837 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: text selection

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1838 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1839 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1840 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1841 | Bullet | 项目符号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1842 | Numbering | 编号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1843 | Paragraph Options | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1844 | Insert Link | 插入链接 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1845 | Insights for "Alpha title" | 设置校对语言 | submenu ▸ | few / occasional | right-click menu, rarely chosen | REMOVED | Bing Smart Lookup |
| 1846 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |
| 1847 | Set Proofing Language | 设置校对语言 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | marks the text language for spell check and the .pptx |
| 1848 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: text placeholder (object)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1849 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1850 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1851 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1852 | Bullet | 项目符号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1853 | Numbering | 编号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1854 | Paragraph Options | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1855 | Insert Link | 插入链接 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1856 | Insights for "Alpha" | — | submenu ▸ | few / occasional | right-click menu, rarely chosen; disabled in the test deck at capture  | REMOVED | Bing Smart Lookup |
| 1857 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |
| 1858 | Set Proofing Language | 设置校对语言 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | marks the text language for spell check and the .pptx |
| 1859 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: multiple selection

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1860 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1861 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1862 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1863 | Bullet | 项目符号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1864 | Numbering | 编号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1865 | Paragraph Options | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1866 | Insert Link | 插入链接 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1867 | Insights for "Alpha" | — | submenu ▸ | few / occasional | right-click menu, rarely chosen; disabled in the test deck at capture  | REMOVED | Bing Smart Lookup |
| 1868 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |
| 1869 | Set Proofing Language | 设置校对语言 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | marks the text language for spell check and the .pptx |
| 1870 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: table cell

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1871 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1872 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1873 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1874 | Split | 拆分 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1875 | Format Table | — | checkbox | many / frequent | right-click path, every session | CODE |  |
| 1876 | Bullet | 项目符号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1877 | Numbering | 编号 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1878 | Paragraph Options | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1879 | Insert Link | 插入链接 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1880 | Set Proofing Language | 设置校对语言 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | marks the text language for spell check and the .pptx |
| 1881 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: slide (Slide Sorter view)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1882 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1883 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1884 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1885 | New Slide | 新建幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1886 | Duplicate Slide | 复制幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1887 | Delete Slide | 删除幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1888 | Hide Slide | 隐藏幻灯片 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1889 | Link to this Slide | 链接到此幻灯片 | menu item | few / occasional | right-click menu, rarely chosen | REMOVED | creates a share link to the slide (server) |
| 1890 | Add Section | 添加节 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1891 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |

### Context menu: shape

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1892 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1893 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1894 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1895 | Layers | 选择窗格 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1896 | Change the shape of the drawing, preserving all the formatting | 更改绘图形状，保留所有格式。 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1897 | Format Options | — | menu item | many / frequent | right-click path, every session | CODE |  |
| 1898 | Arrange | 排列方式 | submenu ▸ | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1899 | Add Animation | 添加动画 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1900 | Alt Text | 替代文字 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1901 | Set Proofing Language | 设置校对语言 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | marks the text language for spell check and the .pptx |
| 1902 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: slide background (empty area)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1903 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1904 | Change Slide Layout | 更改幻灯片版式 | submenu ▸ | many / frequent | right-click path, every session | CODE |  |
| 1905 | Format Background | 设置背景格式 | submenu ▸ | many / frequent | right-click path, every session | CODE |  |
| 1906 | Designer | — | checkbox | many / frequent | one click away; on the type-a-deck path; used many times per presentat | LOCAL | Designer pane: layout ideas built on this computer + "More ideas from Claude" |
| 1907 | Ruler | 标尺 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1908 | Open in Immersive Reader | 在沉浸式阅读器中打开 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | same local reader |
| 1909 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: SmartArt

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1910 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1911 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1912 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1913 | Layers | 选择窗格 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1914 | Edit Text | 镶边行 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1915 | Format Options | — | menu item | many / frequent | right-click path, every session | CODE |  |
| 1916 | Bring to Front | 对象置前 | submenu ▸ | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1917 | Send to Back | 对象置后 | submenu ▸ | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1918 | Add Animation | 添加动画 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1919 | Alt Text | 替代文字 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1920 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: picture

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1921 | Cut | 剪切 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1922 | Copy | 复制 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1923 | Paste | 粘贴 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1924 | Layers | 选择窗格 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1925 | Picture Border | 图片边框 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1926 | Picture Border | 图片边框 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1927 | Set as Background | 设置为背景 | submenu ▸ | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1928 | Arrange | 排列方式 | submenu ▸ | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1929 | Add Animation | 添加动画 | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1930 | Alt Text | 替代文字 | checkbox | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1931 | Content credentials | 内容凭据 | menu item | few / occasional | right-click menu, rarely chosen | REMOVED | C2PA content credentials lookup |
| 1932 | Format Picture | 设置图片格式 | checkbox | many / frequent | right-click path, every session | CODE |  |
| 1933 | New Comment | 新建批注 | menu item | few / occasional | right-click menu, rarely chosen | LOCAL | local comment |

### Context menu: shape > Arrange ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1934 | Bring to Front | 对象置前 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1935 | Bring Forward | 上移一层 | menu item | many / frequent | right-click path, every session | CODE |  |
| 1936 | Send to Back | 对象置后 | menu item | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 1937 | Send Backward | 下移一层 | menu item | many / frequent | right-click path, every session | CODE |  |

### Context menu: thumbnail > Change Slide Layout ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1938 | Archway Title with Picture Content Title with Picture 2 Title Section Header Age | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1939 | Title with Picture | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1940 | Content | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1941 | Title with Picture 2 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1942 | Title | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1943 | Section Header | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1944 | Agenda | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1945 | Agenda with Picture | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1946 | Content 2 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1947 | Content 3 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1948 | Content with Picture | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1949 | Content with Picture 2 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1950 | Content with Picture 3 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1951 | Content with Picture 4 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1952 | Content with Picture 5 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1953 | Content with Picture 6 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1954 | Content with Picture 7 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1955 | Content with Picture 8 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1956 | Content with Picture 9 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1957 | Number Large | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1958 | Statement | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1959 | Quote | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1960 | Two Content | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1961 | Comparison | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1962 | Title Only | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1963 | Empty | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1964 | Conclusion | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1965 | Conclusion 2 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1966 | 标题幻灯片 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |
| 1967 | 标题和内容 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE | ; layout names follow the current theme (Office Theme layouts here) |

### Context menu: text > Bullet ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1968 | None ● o ◾ | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1969 | None | 无 | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1970 | Filled Round Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1971 | Hollow Round Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1972 | Filled Square Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1973 | Hollow Square Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1974 | Star Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1975 | Arrow Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1976 | Checkmark Bullets | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1977 | ● o ◼   ◼ | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1978 | Level 1 bulleted filled round; Level 2 bulleted hollow round; Level 3 bulleted s | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1979 | Level 1 bulleted four small diamonds; Level 2 bulleted hollow arrow; Level 3 bul | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1980 | Level 1 bulleted hollow square; Level 2 bulleted hollow arrow; Level 3 bulleted | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |

### Context menu: text > Numbering ▸

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1981 | None 1. 1) I. A. a) a. i. | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1982 | None | 无 | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1983 | Numbers with periods | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1984 | Numbers with close parentheses | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1985 | Uppercase roman numerals with periods | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1986 | Uppercase letters with periods | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1987 | Lowercase letters with close parentheses | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1988 | Lowercase letters with periods | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1989 | Lowercase roman numerals with periods | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1990 | I. A. 1. 1. a. i. A. a) i. | — | menu item | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1991 | Level 1, I; Level 2, A; Level 3, 1 | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1992 | Level 1, 1; Level 2, a; Level 3, i | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |
| 1993 | Level 1, A; Level 2, a; Level 3, i | — | option (radio) | few / occasional | right-click menu, rarely chosen | CODE |  |

### Pane: Settings

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1994 | Settings. Press tab to enter expanded region. | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 1995 | Close pane | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 1996 | Update accessibility preferences | — | link | few / occasional | inside a dialog/pane | REMOVED | Microsoft account accessibility settings page |

### Pane: Catch up

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 1997 | Version History | — | button | few / occasional | inside a dialog/pane | REMOVED | activity feed of other people's comments and edits (server) |
| 1998 | Activities for you | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | activity feed of other people's comments and edits (server) |
| 1999 | There is no comment activity directed at you right now. | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | activity feed of other people's comments and edits (server) |
| 2000 | Changes in presentation | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | activity feed of other people's comments and edits (server) |
| 2001 | Open Version History to view previous edits. | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | activity feed of other people's comments and edits (server) |

### Pane: Comments

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2002 | Close | 关闭 | button | many / occasional | dialog chrome | LOCAL | pane close button |
| 2003 | New comment | — | button | few / occasional | inside a dialog/pane | LOCAL | local comment |

### Pane: Find (search box in pane)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2004 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2005 | Match case | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2006 | Find Next | — | button | many / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2007 | Find | 查找 | label / option (text only) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 2008 | Find what | — | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2009 | Replace | 替换 | label / option (text only) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Pane: Find and Replace

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2010 | Find & Replace | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2011 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2012 | Match case | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2013 | Find Next | — | button | many / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2014 | Replace All | — | button | many / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2015 | Find what | — | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2016 | Replace with | — | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2017 | Replace | 替换 | label / option (text only) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |

### Pane: Selection Pane (Layers)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2018 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2019 | Show All | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2020 | Hide All | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2021 | Visibility | — | toggle | many / occasional | inside a dialog/pane | CODE |  |

### Pane: Alt Text

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2022 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |

### Pane: Designer

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2023 | Close | 关闭 | button | many / occasional | dialog chrome | LOCAL | pane close button |
| 2024 | Learn more | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft web page |

### Pane: Animation

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2025 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2026 | Add Animation | 添加动画 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2027 | Add | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2028 | Preview | 预览 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2029 | 1. Rectangle 6 Fly In On Click 0.50 s Entrance: Fly In Existing None Appear Fade | — | grid cell | few / occasional | inside a dialog/pane | CODE |  |
| 2030 | Reorder animation | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2031 | Existing | 现有 | option (radio) | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2032 | None | 无 | option (radio) | few / occasional | inside a dialog/pane | CODE |  |
| 2033 | Appear | 出现 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 2034 | Fade | 淡入/淡出 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 2035 | Fly In | 飞入 | option (radio) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 2036 | View more animations | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2037 | Start: On Click | 启动: On Click | combobox | few / occasional | inside a dialog/pane | CODE |  |
| 2038 | Duration: 0.5 | 持续时间: 0.5 | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2039 | More | 更多 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2040 | Less | 更少 | button | few / occasional | inside a dialog/pane | CODE |  |

### Pane: Accessibility Assistant

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2041 | More Options | — | dropdown | few / occasional | inside a dialog/pane | CODE |  |
| 2042 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2043 | Recheck | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2044 | Missing alt text - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2045 | Missing table header - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2046 | Missing slide title - 1 issues | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2047 | Restricted access - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | Information Rights Management (server) |
| 2048 | Default section name - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2049 | Review auto-generated alt text - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | Microsoft auto alt-text service |
| 2050 | Unclear hyperlink text - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2051 | Missing audio or video subtitles - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2052 | Hard-to-read text contrast - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2053 | Use of merged or split cells - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2054 | Check reading order - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | reading-order check of the Accessibility service; not built |
| 2055 | Duplicate slide title - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2056 | Duplicate section name - 0 issues | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |

### Pane: Editor Settings

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2057 | Close | 关闭 | button | many / occasional | dialog chrome | REMOVED | Microsoft Editor proofing service settings |
| 2058 | Ignore words in UPPERCASE | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2059 | Ignore words with numbers | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2060 | Ignore Internet and file addresses | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2061 | Flag repeated words | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2062 | Capitalization of First Words in Lists | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2063 | Compound Spelling | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2064 | Contractions or Full Forms | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2065 | List-separating Punctuation | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2066 | Spelling Variants | — | checkbox / option | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2067 | Reset All | — | text box | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2068 | OK | 确定 | button | many / occasional | dialog chrome | REMOVED | Microsoft Editor proofing service settings |
| 2069 | Cancel | 取消 | button | many / occasional | dialog chrome | REMOVED | Microsoft Editor proofing service settings |
| 2070 | Editor Settings | 编辑器设置 | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2071 | Spelling | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2072 | Consistency | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |
| 2073 | OKCancel | — | label / option (text only) | few / occasional | inside a dialog/pane | REMOVED | Microsoft Editor proofing service settings |

### Pane: What's New

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2074 | Editing View | 编辑视图 | toggle | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | networked (Microsoft online service / legal pages) |
| 2075 | Start Slide Show from Current Slide | 从当前幻灯片开始放映幻灯片 | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | networked (Microsoft online service / legal pages) |
| 2076 | Zoom Out (⌘+-) | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | networked (Microsoft online service / legal pages) |
| 2077 | Zoom In (⌘++) | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | networked (Microsoft online service / legal pages) |
| 2078 | 77% | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | networked (Microsoft online service / legal pages) |
| 2079 | Fit slide to current window. | 按当前窗口调整幻灯片大小。 | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | REMOVED | networked (Microsoft online service / legal pages) |

### Pane: Feedback

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2080 | More Options | — | dropdown | few / occasional | inside a dialog/pane | REMOVED | sends feedback to Microsoft |
| 2081 | Close | 关闭 | button | many / occasional | dialog chrome | REMOVED | sends feedback to Microsoft |
| 2082 | Give a compliment | — | button | few / occasional | inside a dialog/pane | REMOVED | sends feedback to Microsoft |
| 2083 | Report a problem | — | button | few / occasional | inside a dialog/pane | REMOVED | sends feedback to Microsoft |
| 2084 | Make a suggestion | — | button | few / occasional | inside a dialog/pane | REMOVED | sends feedback to Microsoft |

### Pane: Contact Support

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2085 | Close | 关闭 | button | many / occasional | dialog chrome | REMOVED | Microsoft support chat |

### Pane: Comments > new comment card

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2086 | New comment | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2087 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |
| 2088 | Post comment (Cmd + Return) | — | button | few / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |

### Pane: Format Options (Format Shape)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2089 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2090 | Shape Options | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2091 | Width: 2.03" | 宽度: 2.03" | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2092 | Height: 0.95" | 高度: 0.95" | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2093 | Rotation Angle: 0° | — | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2094 | Lock Aspect Ratio | 锁定纵横比 | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2095 | Text Options | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2096 | Shadow | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2097 | Reflection | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2098 | More | 更多 | button | many / occasional | inside a dialog/pane | CODE |  |
| 2099 | Less | 更少 | button | many / occasional | inside a dialog/pane | CODE |  |
| 2100 | Do not Autofit | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2101 | Shrink text on overflow | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2102 | Resize shape to fit text | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2103 | Left Margin: 0.1" | — | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2104 | Right Margin: 0.1" | — | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2105 | Top Margin: 0.05" | — | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2106 | Bottom Margin: 0.05" | — | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2107 | Add Shadow | — | switch | many / occasional | inside a dialog/pane | CODE |  |
| 2108 | Shadow Color | — | dropdown | many / occasional | inside a dialog/pane; disabled in the test deck at capture time | CODE |  |
| 2109 | Add Reflection | — | switch | many / occasional | inside a dialog/pane | CODE |  |
| 2110 | Shadow: Color ▾ | — | dropdown | many / occasional | inside a dialog/pane | CODE |  |
| 2111 | Shadow: Transparency (slider, 60%) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2112 | Shadow: Blur (slider, 5pt) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2113 | Shadow: Angle (slider, 45°) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2114 | Shadow: Distance (slider, 3pt) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2115 | Reflection: Transparency (slider) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2116 | Reflection: Size (slider) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2117 | Reflection: Distance (slider) | — | slider | many / occasional | inside a dialog/pane | CODE |  |
| 2118 | Reflection: Blur (slider) | — | slider | many / occasional | inside a dialog/pane | CODE |  |

### Pane: Format Options (Format Picture)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2119 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2120 | Picture Corrections | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2121 | Picture Transparency | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2122 | Shadow | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2123 | Reflection | — | button | many / occasional | inside a dialog/pane | CODE |  |
| 2124 | Picture Corrections: Brightness / Contrast (sliders) | — | section | many / occasional | inside a dialog/pane | CODE |  (behaviour row) |
| 2125 | Picture Transparency (slider) | — | section | many / occasional | inside a dialog/pane | CODE |  (behaviour row) |
| 2126 | Crop (position/size fields) | 裁剪 | section | many / occasional | inside a dialog/pane | CODE |  (behaviour row) |
| 2127 | Shadow (same as Format Shape) | — | section | many / occasional | inside a dialog/pane | CODE |  (behaviour row) |
| 2128 | Reflection (same as Format Shape) | — | section | many / occasional | inside a dialog/pane | CODE |  (behaviour row) |

### Dialog: Paragraph

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2129 | Paragraph | 段落 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2130 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2131 | Before text: 0" | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2132 | More | 更多 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2133 | Less | 更少 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2134 | Special: (none) | — | combobox | few / occasional | inside a dialog/pane | CODE |  |
| 2135 | By: 0" | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2136 | Before: 0 pt | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2137 | After: 0 pt | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2138 | Line spacing: Multiple | — | combobox | few / occasional | inside a dialog/pane | CODE |  |
| 2139 | At: 0.9 | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2140 | OK | 确定 | button | many / occasional | dialog chrome | CODE |  |
| 2141 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |
| 2142 | General | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2143 | Alignment: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2144 | Indentation | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2145 | Before text: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2146 | Special: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2147 | By: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2148 | Spacing | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2149 | Before: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2150 | After: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2151 | Line spacing: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2152 | At: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |

### Dialog: Paragraph (from Line Spacing Options…)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2153 | Paragraph | 段落 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2154 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2155 | Before text: 0" | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2156 | More | 更多 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2157 | Less | 更少 | button | few / occasional | inside a dialog/pane | CODE |  |
| 2158 | Special: (none) | — | combobox | few / occasional | inside a dialog/pane | CODE |  |
| 2159 | By: 0" | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2160 | Before: 0 pt | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2161 | After: 0 pt | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2162 | Line spacing: Multiple | — | combobox | few / occasional | inside a dialog/pane | CODE |  |
| 2163 | At: 0.9 | — | spin box | few / occasional | inside a dialog/pane | CODE |  |
| 2164 | OK | 确定 | button | many / occasional | dialog chrome | CODE |  |
| 2165 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |
| 2166 | General | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2167 | Alignment: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2168 | Indentation | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2169 | Before text: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2170 | Special: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2171 | By: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2172 | Spacing | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2173 | Before: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2174 | After: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2175 | Line spacing: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2176 | At: | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |

### Dialog: Custom Colors (More Font Colors…)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2177 | Close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2178 | Custom Colors: Hex | — | text box | few / occasional | inside a dialog/pane | CODE |  |
| 2179 | Ok | 确定 | button | many / occasional | dialog chrome | CODE |  |
| 2180 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |

### Dialog: Link (⌘K)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2181 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2182 | Display text: | — | text box | few / occasional | inside a dialog/pane | CODE |  |
| 2183 | Webpage or file | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2184 | This Presentation | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2185 | Address: | — | text box | few / occasional | inside a dialog/pane | CODE |  |
| 2186 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |
| 2187 | Link | 链接 | label / option (text only) | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 2188 | Link to a webpage or cloud file | — | label / option (text only) | few / occasional | inside a dialog/pane | CODE |  |
| 2189 | Insert | 插入 | label / option (text only) | many / occasional | dialog chrome | CODE |  |

### Dialog: Symbols (More Symbols…)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2190 | Close | 关闭 | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2191 | Inverted Question Mark | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2192 | Inverted Exclamation Mark | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2193 | Em Dash | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2194 | Horizontal Ellipsis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2195 | Latin Capital Letter A With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2196 | Latin Capital Letter A With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2197 | Latin Capital Letter A With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2198 | Latin Capital Letter A With Tilde | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2199 | Latin Capital Letter A With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2200 | Latin Capital Letter A With Ring Above | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2201 | Latin Capital Letter Ae | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2202 | Latin Capital Letter C With Cedilla | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2203 | Latin Capital Letter E With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2204 | Latin Capital Letter E With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2205 | Latin Capital Letter E With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2206 | Latin Capital Letter E With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2207 | Latin Capital Letter I With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2208 | Latin Capital Letter I With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2209 | Latin Capital Letter I With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2210 | Latin Capital Letter I With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2211 | Latin Capital Letter N With Tilde | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2212 | Latin Capital Letter O With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2213 | Latin Capital Letter O With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2214 | Latin Capital Letter O With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2215 | Latin Capital Letter O With Tilde | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2216 | Latin Capital Letter O With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2217 | Latin Capital Letter U With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2218 | Latin Capital Letter U With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2219 | Latin Capital Letter U With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2220 | Latin Capital Letter U With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2221 | Latin Small Letter Sharp S | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2222 | Latin Small Letter A With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2223 | Latin Small Letter A With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2224 | Latin Small Letter A With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2225 | Latin Small Letter A With Tilde | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2226 | Latin Small Letter A With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2227 | Latin Small Letter A With Ring Above | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2228 | Latin Small Letter Ae | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2229 | Latin Small Letter C With Cedilla | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2230 | Latin Small Letter E With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2231 | Latin Small Letter E With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2232 | Latin Small Letter E With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2233 | Latin Small Letter E With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2234 | Latin Small Letter I With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2235 | Latin Small Letter I With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2236 | Latin Small Letter I With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2237 | Latin Small Letter I With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2238 | Latin Small Letter N With Tilde | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2239 | Latin Small Letter O With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2240 | Latin Small Letter O With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2241 | Latin Small Letter O With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2242 | Latin Small Letter O With Tilde | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2243 | Latin Small Letter O With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2244 | Latin Small Letter U With Grave | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2245 | Latin Small Letter U With Acute | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2246 | Latin Small Letter U With Circumflex | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2247 | Latin Small Letter U With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2248 | Latin Small Letter Y With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2249 | Latin Capital Letter G With Breve | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2250 | Latin Small Letter G With Breve | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2251 | Latin Capital Letter I With Dot Above | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2252 | Latin Small Letter Dotless I | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2253 | Latin Capital Ligature Oe | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2254 | Latin Small Ligature Oe | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2255 | Latin Capital Letter S With Cedilla | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2256 | Latin Small Letter S With Cedilla | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2257 | Latin Capital Letter Y With Diaeresis | — | button | few / occasional | gallery item; one picked per object | CODE |  |
| 2258 | Symbol | 符号 | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2259 | • | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2260 | € | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2261 | £ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2262 | ¥ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2263 | © | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2264 | ® | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2265 | ™ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2266 | ± | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2267 | ≠ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2268 | ≤ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2269 | ≥ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2270 | ÷ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2271 | × | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2272 | ∞ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2273 | µ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2274 | α | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2275 | β | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2276 | π | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2277 | Ω | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2278 | Σ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2279 | Δ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2280 | ☺ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2281 | ♥ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2282 | ₹ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2283 | ¿ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2284 | ¡ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2285 | … | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2286 | À | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2287 | Á | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2288 | Â | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2289 | Ã | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2290 | Ä | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2291 | Å | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2292 | Æ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2293 | Ç | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2294 | È | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2295 | É | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2296 | Ê | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2297 | Ë | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2298 | Ì | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2299 | Í | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2300 | Î | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2301 | Ï | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2302 | Ñ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2303 | Ò | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2304 | Ó | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2305 | Ô | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2306 | Õ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2307 | Ö | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2308 | Ù | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2309 | Ú | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2310 | Û | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2311 | Ü | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2312 | ß | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2313 | à | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2314 | á | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2315 | â | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2316 | ã | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2317 | ä | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2318 | å | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2319 | æ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2320 | ç | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2321 | è | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2322 | é | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2323 | ê | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2324 | ë | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2325 | ì | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2326 | í | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2327 | î | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2328 | ï | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2329 | ñ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2330 | ò | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2331 | ó | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2332 | ô | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2333 | õ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2334 | ö | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2335 | ù | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2336 | ú | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2337 | û | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2338 | ü | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2339 | ÿ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2340 | Ğ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2341 | ğ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2342 | İ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2343 | ı | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2344 | Œ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2345 | œ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2346 | Ş | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2347 | ş | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2348 | Ÿ | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2349 | Unicode name: | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2350 | Bullet | 项目符号 | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |
| 2351 | InsertClose | — | label / option (text only) | few / occasional | gallery item; one picked per object | CODE |  |

### Dialog: Slide Size (Custom Slide Size…)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2352 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2353 | Slide size for: Widescreen | — | combobox | many / occasional | inside a dialog/pane | CODE |  |
| 2354 | Width: 13.33" | 宽度: 13.33" | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2355 | More | 更多 | button | many / occasional | inside a dialog/pane | CODE |  |
| 2356 | Less | 更少 | button | many / occasional | inside a dialog/pane | CODE |  |
| 2357 | Height: 7.5" | 高度: 7.5" | spin box | many / occasional | inside a dialog/pane | CODE |  |
| 2358 | Landscape | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2359 | Portrait | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2360 | Scale to fit | — | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2361 | Crop | 裁剪 | checkbox / option | many / occasional | inside a dialog/pane | CODE |  |
| 2362 | OK | 确定 | button | many / occasional | dialog chrome | CODE |  |
| 2363 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |
| 2364 | Slide Size | 幻灯片大小 | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2365 | Slide size for | — | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2366 | Width | 宽度 | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2367 | Height | 高度 | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2368 | Slide orientation | — | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |
| 2369 | Slide scale | — | label / option (text only) | many / occasional | inside a dialog/pane | CODE |  |

### Dialog: Keyboard Shortcuts

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2370 | Category: Frequently used | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2371 | Category: Comments | — | tab | few / occasional | inside a dialog/pane | REMOVED | networked (threaded comments with other people) |
| 2372 | Category: Find and Replace | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2373 | Category: Keyboard Navigation | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2374 | Category: Selection Pane | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2375 | Category: Shapes and Objects | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2376 | Category: Slides | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2377 | Category: Tables | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2378 | Category: Text Editing | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2379 | Category: While presenting | — | tab | few / occasional | inside a dialog/pane | CODE |  |
| 2380 | Category: Copilot | — | tab | few / occasional | inside a dialog/pane | REMOVED | Copilot shortcuts (Copilot not available; Ask Claude has its own category) |
| 2381 | Apply bold formatting to the selected text — ⌘ + B | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2382 | Cut selected text, object or slide — ⌘ + X | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2383 | Copy selected text, object or slide — ⌘ + C | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2384 | Paste cut or copied text, object or slide — ⌘ + V | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2385 | Insert a hyperlink — ⌘ + K | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2386 | Undo the last action — ⌘ + Z | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2387 | Redo the last action — ⌘ + Y | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2388 | Delete selected text, object or slide — Delete | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2389 | Open the Find dialog box — ⌘ + F | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2390 | Move a shape — ↑ or ↓ or ← or → | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2391 | Go to the next slide (with the focus in the thumbnail pane or the slide pane) — Page Down | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2392 | Go to the previous slide (with the focus in the thumbnail pane or the slide pane — Page Up | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2393 | When a task pane option has focus, move to the next or previous option in the ta — Tab or Shift + Tab | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2394 | Exit the Slide Show view — Esc | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2395 | Print a presentation — ⌘ + P | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2396 | Search and action or command — Option + Q | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2397 | Hide tooltip — Ctrl | — | shortcut row (action + keys) | few / occasional | inside a dialog/pane | CODE |  |
| 2398 | Search shortcuts (text box) + clear | — | search box | few / occasional | inside a dialog/pane | CODE |  |

### Dialog: Zoom

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2399 | Zoom to | — | button | few / occasional | inside a dialog/pane | CODE |  |
| 2400 | close | 关闭 | button | many / occasional | dialog chrome | CODE |  |
| 2401 | Fit | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2402 | 400% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2403 | 200% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2404 | 150% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2405 | 100% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2406 | 66% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2407 | 50% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2408 | 33% | — | checkbox / option | few / occasional | inside a dialog/pane | CODE |  |
| 2409 | OK | 确定 | button | many / occasional | dialog chrome | CODE |  |
| 2410 | Cancel | 取消 | button | many / occasional | dialog chrome | CODE |  |

### Dialog: Insert Icons

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2411 | New Slide | 新建幻灯片 | dropdown | many / frequent | one click away; on the type-a-deck path; used many times per presentat | REMOVED | online icon library dialog (the Icons button opens this app's own icon set instead) |

### Dialog: Stock Images

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2412 | Go premium | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2413 | "Design" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2414 | "Science" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2415 | "Green" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2416 | "Water" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2417 | "Growth" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2418 | "Sport" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2419 | "Learning" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2420 | "Relaxation" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2421 | "Outdoor" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2422 | "Sea" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2423 | "Concentration" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2424 | "Agriculture" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2425 | "Freedom" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2426 | "Tranquility" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2427 | "Dusk" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2428 | "Sunlight" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2429 | "Enjoyment" Stock Images. | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2430 | Next Search Suggestion | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2431 | Girl in classroom wearing backpack watching classmates | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2432 | Thumbnail | — | checkbox | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2433 | The exterior of a building with windows | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2434 | Frangipani flower | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2435 | Close up of an oar lifted out of the water | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2436 | Artist's hands with a paint tube | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2437 | Sunlit cove of water | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2438 | Red twig with raindrops | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2439 | Male engineer with flashlight inspecting steel cylinder | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2440 | Festive scene with hot chocolate, maple cookie and Christmas decorations | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2441 | White linen texture | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2442 | Close-up of water droplet on a leaf | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2443 | Colorful Paper Stripes Yellow Orange Color | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2444 | Two bald eagles against snowy mountains | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2445 | Waterfall between large hills | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2446 | Close up of pages of an open book in a bright studio | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2447 | Close up of pages of an open book in a bright studio | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2448 | Woman and child sailing on boat | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2449 | Woman and child sailing on boat | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2450 | Group of people having fun at music concert | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2451 | Group of people having fun at music concert | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2452 | Man resting with cat | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2453 | Man resting with cat | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2454 | Women embracing in doorway | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2455 | Women embracing in doorway | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2456 | Person on busy street | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2457 | Person on busy street | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2458 | Person sitting and writing | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2459 | Person sitting and writing | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2460 | View all premium stock images included with Microsoft 365. | — | button | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2461 | Assorted pills and capsules | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2462 | Cardboard boxes | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2463 | Magnets floating in the dark | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2464 | Stethoscope on white background | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2465 | A cutout of white rectangles forming a line | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2466 | Close up of carpenter varnishing a piece of wood | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2467 | Test tube with blood | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2468 | Hot air balloon in foggy mountains | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2469 | Traffic light trails at night | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2470 | Silhouette of side of face | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2471 | Exterior of a building against a clear blue sky | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2472 | Industrial worker welding | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2473 | Stopwatch | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2474 | Two colleagues planning on board with sticky notes | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2475 | Floating sand in the light | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2476 | Floating growth in the light | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2477 | Person using iPad | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2478 | Snow on mountain | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2479 | Golfer's gloved hand teeing up | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2480 | City lights focused in magnifying glass | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2481 | Red and pink paper stripes in a wave shape | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2482 | Hands reaching out | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2483 | Child writing on paper | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2484 | Colorful buttons | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2485 | Person holding hand | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2486 | Woman bonding with child | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |
| 2487 | Rope tied side of a sailing boat | — | list option | few / occasional | inside a dialog/pane | REMOVED | Microsoft 365 stock image library (online, subscription) |

### Dialog: Search on Web (Bing)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2488 | Close | 关闭 | button | many / occasional | dialog chrome | REMOVED | Bing image search |

### View > Slide Sorter

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2489 | Editing View | 编辑视图 | toggle | few / occasional | secondary chrome | CODE |  |
| 2490 | Zoom Out (⌘+-) | — | button | few / occasional | secondary chrome; disabled in the test deck at capture time | CODE |  |
| 2491 | Zoom In (⌘++) | — | button | few / occasional | secondary chrome; disabled in the test deck at capture time | CODE |  |
| 2492 | 1% | — | button | few / occasional | secondary chrome; disabled in the test deck at capture time | CODE |  |

### Slide show (audience view)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2493 | Bottom-left slide show toolbar (appears on mouse move): Previous ‹, Next ›, Pen/laser tools, See all slides, S | — | toolbar | many / frequent | every presentation | CODE |  (behaviour row) |
| 2494 | Keys: N/→/Space/Enter next, P/←/Backspace previous, G go to slide, J captions, Esc end (from help) | — | keyboard | many / frequent | every presentation | CODE |  (behaviour row) |
| 2495 | Right-click menu during show (from help; unverified) | — | menu | few / occasional | slide show toolbar | CODE |  (behaviour row) |
| 2496 | Black screen at end of show: 'End of slide show, click to exit.' (from help; unverified) | — | screen | many / frequent | every presentation | CODE |  (behaviour row) |

### Presenter view (separate browser window)

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2497 | Previous | 上一条 | button | many / frequent | every presentation | CODE |  |
| 2498 | Slide counter (1 of 3) | — | indicator | few / occasional | slide show toolbar | CODE |  (behaviour row) |
| 2499 | Next | 下一条 | button | many / frequent | every presentation | CODE |  |
| 2500 | See All Slides | — | button | few / occasional | slide show toolbar | CODE |  |
| 2501 | Pointer Options ▾ (Laser Pointer, Pen, Highlighter, Eraser, Erase All Ink on Slide + 11 ink colours) | — | dropdown | many / frequent | every presentation | CODE |  |
| 2502 | Subtitles | — | toggle | few / occasional | slide show toolbar | REMOVED | live subtitles are a Microsoft speech service |
| 2503 | Camera | — | toggle | few / occasional | slide show toolbar | REMOVED | owner decision 2026-12-01: the presenter Camera button is deleted (an artifact cannot use the camera); Presenter View runs in the same window |
| 2504 | End Show | — | button | many / frequent | every presentation | CODE |  |
| 2505 | Options … (more; menu did not open under automation) | — | dropdown | few / occasional | slide show toolbar | CODE |  |
| 2506 | Timer (elapsed mm:ss) | — | indicator | few / occasional | slide show toolbar | CODE |  (behaviour row) |
| 2507 | Notes text (with 'Notes from notes section will appear here...') | — | text | few / occasional | slide show toolbar | CODE |  |
| 2508 | Increase notes font size (20 point) | — | button | few / occasional | slide show toolbar | CODE |  |
| 2509 | Decrease notes font size | — | button | few / occasional | slide show toolbar | CODE |  |
| 2510 | Slide strip (thumbnails of all slides) | — | list | few / occasional | slide show toolbar | CODE |  |

### Presenter view (separate browser window) > Pointer Options ▾

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2511 | Laser Pointer | — | checkbox | many / frequent | every presentation | CODE |  |
| 2512 | Pen | — | checkbox | many / frequent | every presentation | CODE |  |
| 2513 | Highlighter | — | checkbox | few / occasional | slide show toolbar | CODE |  |
| 2514 | Eraser | 橡皮擦 | checkbox | few / occasional | slide show toolbar | CODE |  |
| 2515 | Erase All Ink on Slide | — | checkbox | few / occasional | slide show toolbar | CODE |  |

### Status bar

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2516 | Slide n of N (slide counter) | 第 1 张幻灯片，共 3 张 | indicator | many / occasional | default-visible; a few uses per deck | CODE |  (behaviour row) |
| 2517 | Proofing language (English (U.S.) / Chinese (China); click: Set Language) | 中文(中国) | button | many / occasional | default-visible; a few uses per deck | LOCAL | Set Language dialog (text language for spell check and .pptx) |
| 2518 | Give Feedback to Microsoft | 向 Microsoft 提供反馈 | button | many / occasional | default-visible; a few uses per deck | REMOVED | sends feedback to Microsoft |
| 2519 | Notes (toggle notes pane) | 备注 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 2520 | Editing View / Normal | — | toggle | many / occasional | default-visible; a few uses per deck | CODE |  |
| 2521 | Slide Sorter | 幻灯片浏览 | toggle | many / frequent | default-visible; on the type-a-deck path; used many times per presenta | CODE |  |
| 2522 | Start Slide Show from Current Slide | 从当前幻灯片开始放映幻灯片 | button | many / occasional | default-visible; a few uses per deck | CODE |  |
| 2523 | Zoom Out (⌘−) | — | button | many / occasional | default-visible; a few uses per deck | CODE |  |
| 2524 | Zoom slider | — | slider | many / occasional | default-visible; a few uses per deck | CODE |  |
| 2525 | Zoom In (⌘+) | — | button | many / occasional | default-visible; a few uses per deck | CODE |  |
| 2526 | Zoom % (click: Zoom dialog) | — | button | many / occasional | default-visible; a few uses per deck | CODE |  |
| 2527 | Fit slide to current window | — | button | many / occasional | default-visible; a few uses per deck | CODE |  |

### SmartArt text pane

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2528 | Last saved: Just now Click the cloud icon to view file location | — | dropdown | few / occasional | gallery item; one picked per object | CODE |  |
| 2529 | Account manager for <account name> | — | button | few / occasional | gallery item; one picked per object | REMOVED | Microsoft account |
| 2530 | Present | — | split button | many / frequent | one click away; on the type-a-deck path; used many times per presentat | CODE |  |
| 2531 | Mode Menu;Editing Selected | — | dropdown | few / occasional | gallery item; one picked per object | CODE |  |
| 2532 | Share | 共享 | dropdown | few / occasional | gallery item; one picked per object | LOCAL | File › Share ▸ lists the same local downloads |

### Copilot

| # | name (en) | name (zh, PowerPoint's) | kind | users / freq | evidence | implementation | note |
|---|---|---|---|---|---|---|---|
| 2533 | No Copilot button or pane anywhere in the editor on this free personal account; Designer group is labelled 'Co | — | note | few / occasional | secondary chrome; unverified | REMOVED | Copilot is not on the studied account; Ask Claude fills this role |

## Cloud → local (the networked controls that keep their slot)
| PowerPoint for the web | here |
|---|---|
| Upload file (start page) | opens a .pptx (or .docx / .pdf / .md as an outline) from this computer |
| My presentations: Recent · Favorites | presentations stored in this browser on this computer; Owner is "Me"; ☆ Favorite and More actions (Open, Download a copy, Delete) |
| PowerPoint home link | app icon / name opens this app's start page |
| Saved to OneDrive (cloud icon + flyout), File › Autosaved online to Documents | "Saved on this computer" with a location flyout; turns red and says "Not saved" when the browser refuses storage |
| Share ▾ (tab row) and File › Share ▸ | Download a copy (.pptx), Download as PDF, Export to images |
| File › Save a copy › Create a copy online | Create a copy (in the local library) |
| File › New › Browse templates | the bundled themes and "Create with Claude" on the start page |
| File › Version history, Review › Show Changes | versions kept on this computer; Show Changes lists the edits of this session that Undo can take back |
| Comments (tab row), Insert/Review › New Comment, Delete, Previous, Next, Show Comments, Comments Pane, Show Markup, Mark All as Read | comments as notes-to-self, one author (you), saved in the file |
| Designer (Home, labelled "Copilot" group in PowerPoint), Design › Design Suggestions, context-menu Designer | Designer pane: the current slide in other layouts, drawn on this computer, + "More ideas from Claude" |
| Insert › Icons, Picture › Change Picture › Icons | this app's built-in icon set |
| Review › Proofing ▾ › Hide Proofing Errors | turns the browser's spell check on and off |
| View › Immersive Reader, context menus › Open in Immersive Reader | local reader: every slide's text in large type, A+/A−, read aloud with the computer's voices |
| Status-bar proofing language, Set Proofing Language | Set Language dialog: marks the text language (spell check, and `lang` in the .pptx) |
| Help tab (Help, Keyboard shortcuts, What's New) | local Help pane (+ Ask Claude), the shortcuts dialog, a What's New pane |
| Insert › Chart (needs a OneDrive workbook in PowerPoint for the web) | charts drawn and saved by this app with their own data (Edit Data) |

## REMOVED (not shown anywhere; one row each in the inventory table above)
App launcher and its 20 tiles, Buy Microsoft 365, Account manager, Install Microsoft 365 apps, start-page Settings gear / Account / Shared with me / Give feedback (online templates and Pick up where you left off are LOCAL since the QA r1 fixer pass); Catch up and its pane; Share… / Copy link / Manage access / Embed (tab row and File menu); Present Live; Rehearse with Coach (Speaker Coach) and Body language; Open in Desktop / Open in desktop; Dictate and its 51 languages; Add-ins and the Office Store list; Cameo; Insert From M365 Stock Images; Stock Images / Search on Web (Pictures, Background › Insert Picture, Change Picture); Stock Videos / Online Video; Editor Settings and the Editor pane; Contact Support; Feedback / Give Feedback to Microsoft; Move file; Session ID, Privacy and cookies, Terms of use, Consumer Health Policy, OneDrive/Documents location links; Link to this Slide; Insights for "…"; Content credentials; Show Advanced Markup; Settings › Update accessibility preferences; Designer › Learn more; Accessibility › Restricted access, Review auto-generated alt text, Check reading order; presenter view Subtitles; Keyboard Shortcuts › Copilot category (a "Claude" category is in its place). The removal scan (`qa/final.mjs`) checks that none of these names appears in any tab, menu, context menu, pane, tooltip or placeholder, in English and Chinese, in both ribbon layouts.

## Owner decides (works in PowerPoint, cannot work inside this artifact for a non-network reason; not shown)
- **Presenter view › Camera** (camera feed in the presenter view): the artifact cannot request the camera.
- **Presenter View in a separate window**: an artifact cannot open a second browser window. Here Presenter View opens in the same window (Present ▾ › Presenter View, Slide Show › Presenter View, ⌥↩), with the same controls; on a second display the person has to drag the window. Kept, flagged for the owner.

## AI rows: what Claude does behind the control
| control | operations |
|---|---|
| Design › Visualize Slide | `set_slide` (layout and fields) on the current slide |
| Review › Review Presentation | `replace_text`, `set_slide`, `format_text` over every slide and the notes (spelling, grammar, consistency; meaning, layout and order unchanged) |
| Arrange › Auto Fix (Home, Shape, Picture) | `set_object` x / y / w / h of the selected objects (line up, equal sizes, even spacing) |
| SmartArt › Promote / Demote | `set_object` / `add_object` / `delete_object` inside the SmartArt group |
| Insert › Chart › Treemap / Sunburst | `add_object` (rectangles or ring segments with labels) + `arrange` group |
Every AI control: one undo step (Undo restores the deck exactly), progress and Stop in the Ask Claude panel, "No changes were made" when Claude only talks, a plain reason when Claude is unavailable, rate-limited, offline, refuses or answers in the wrong shape (`qa/ai.mjs`, en and zh: 40/40 each).

## Known limits (stated honestly)
- Preset shapes are drawn by this app close to PowerPoint's default adjustments; the .pptx stores the preset name, so PowerPoint draws its own geometry (callouts, ribbons, scrolls and a few flowchart symbols look slightly different here than in PowerPoint).
- Transitions this app does not animate itself (Morph, Fall Over, Drape, Curtains, Wind, Prestige, Fracture, Crush, Peel Off, Page Curl, Airplane, Origami, Clock, Ripple, Glitter, Vortex, Switch, Flip, Gallery, Cube, Doors, Box, Pan, Conveyor, Rotate, Window, Orbit, Fly Through) play as a fade in this app's slide show; the .pptx gets PowerPoint's own element (p14 / p15 / p159 with a Fade fallback), so PowerPoint plays the real one.
- Animation effects beyond Appear, Fade, Fly In, Float In, Wipe, Zoom, Wheel, Pulse, Spin, Grow/Shrink, Transparency and the motion paths are shown with their own names here but play and are saved as the nearest of those (for example Bounce as Float In, Swivel as Wheel, Color Pulse as Pulse).
- Theme names are PowerPoint's; each is this app's colour scheme, font pair and simple background treatment with four variants (no theme artwork is copied). Layouts of the default theme are the Office Theme's nine plus seven of this app's (Timeline, Cards, Quote, Number Large, Chart, Table, Conclusion).
- SmartArt graphics are saved as grouped shapes (PowerPoint shows them as shapes, not as editable SmartArt); Change Colors / Styles recolour those shapes.
- Sketched outlines are saved with PowerPoint's sketch extension; here they are drawn with a light roughening filter.
- Charts: Waterfall, Funnel, Histogram, Pareto, Box and Whisker are drawn and saved with the nearest standard chart; Treemap and Sunburst are built by Claude from shapes.
- Comments have one author (you); replies and @mentions of other people are not possible.
- Paragraph "Before text" indentation and First line / Hanging indent are shown here and kept in the app's file; in the .pptx only spacing, line spacing, alignment, RTL, bullets and levels are written (indents are approximated by the list level).
- The text box height of auto-fitting text boxes is re-measured after Undo / Redo (can differ by a few pixels).
- Ask Claude is ⌘⇧Y / Ctrl+Shift+Y; ⌘J / Ctrl+J is Justify as in PowerPoint (owner decision 2026-12-01).

## Deviations from PowerPoint for the web (and why)
| PowerPoint for the web | here | why |
|---|---|---|
| Home group label "Copilot" | "Claude" | the button is this app's local Designer + Claude, not Microsoft's Copilot |
| Office Theme layout names in the account language in both UIs | layout names in the UI language | the account language is not known here |
| Link dialog "Link to a webpage or cloud file" | "Link to a webpage or file" | there is no cloud |
| Start page filter "Filter by name or person" | "Filter by name" | there are no other people |
| Presenter View in a separate window | same window | an artifact cannot open a window (owner decides) |
| ⌘J Justify | ⌘J Justify (unchanged); Ask Claude on ⌘⇧Y / Ctrl+Shift+Y, which PowerPoint does not use | owner decision 2026-12-01 |
| Animation Start combo values typed or picked | picked from the list (On Click / With Previous / After Previous) | PowerPoint's list was not captured; values from Microsoft's help |
| Zoom (status bar) shows a number while in Slide Sorter | shows the slide zoom | — |
| Single Line "More Font Options ▾" content not captured | Change Case ▸, Clear Formatting, Strikethrough, Subscript, Superscript (the Classic Font controls missing from Single Line) | research gap |
| Animations ▾ gallery content not captured | Entrance / Emphasis / Exit / Motion Paths lists from Microsoft's documentation | research gap |
| zh labels the live pass did not reach (dialogs, panes, Single Line, galleries) | this app's zh using PowerPoint's standard zh-CN terms | research gap |

## Quadrant-one test matrix (builder run, 2026-12-01)

Every many + frequent control of the inventory, mapped to the control it belongs to, plus the hand-built behaviours the brief names (drag move, resize, rotate, multi-select, nudge, group, z-order, copy / paste / duplicate of shapes and slides, slide reorder by drag, text editing with IME, bullets / levels, slide show keyboard, notes). `qa/q1.mjs`: each entry through the real UI with real mouse and keyboard, on a fresh deck; Undo restores the exact deck and Redo re-applies it (deck JSON compared; the height of auto-fitting text boxes is re-measured and left out); where the control writes something to the file, File › Save a copy › Download a copy is checked in the .pptx XML; New Slide and Themes also survive a reload. Run on mac / en-US / light and Windows-emulated (Ctrl keys) / zh-CN / dark.

| control | entries tested | cases | mac en light | win zh dark | bug found |
|---|---|---|---|---|---|
| Undo / Redo | ribbon Undo, Redo | undo/redo | pass | pass | — |
| Copy + Paste (objects) | ribbon Copy, Paste, keyboard | undo/redo, .pptx | pass | pass | — |
| Cut (object) | ribbon, keyboard | undo/redo | pass | pass | — |
| Duplicate (Drawing, ⌘D) | ribbon, keyboard | undo/redo | pass | pass | — |
| Delete | ribbon, Delete key | undo/redo | pass | pass | — |
| New Slide | ribbon, ⌘M | undo/redo, .pptx, reload | pass | pass | — |
| New Slide ▾ layout (Title Only) | gallery | undo/redo | pass | pass | — |
| Slide Layout ▾ (Two Content) | ribbon, context menu | undo/redo | pass | pass | — |
| Duplicate Slide | ribbon, context menu | undo/redo | pass | pass | — |
| Hide Slide | context menu, single line ribbon | undo/redo, .pptx | pass | pass | — |
| Copy + Paste slides (thumbnail) | context menu, keyboard in the slide list | undo/redo, .pptx | pass | pass | — |
| Delete Slide (context) | context menu | effect | pass | pass | — |
| Bold | ribbon (object selected), keyboard in text | undo/redo, .pptx | pass | pass | — |
| Italic | ribbon (object selected), keyboard in text | undo/redo, .pptx | pass | pass | — |
| Underline | ribbon (object selected), keyboard in text | undo/redo, .pptx | pass | pass | — |
| Strikethrough | ribbon | undo/redo, .pptx | pass | pass | — |
| Superscript | ribbon | undo/redo, .pptx | pass | pass | — |
| Subscript | ribbon | undo/redo | pass | pass | — |
| Font Name (combo, typed) | combo, menu | undo/redo, .pptx | pass | pass | — |
| Font Size (combo, typed) | combo | undo/redo, .pptx | pass | pass | — |
| Increase / Decrease Font Size | ribbon grow, ⌘⇧> | undo/redo | pass | pass | — |
| Change Case ▾ UPPER CASE | menu | undo/redo | pass | pass | — |
| Clear Formatting | ribbon | effect | pass | pass | — |
| Font Color (palette) | split menu, split main | undo/redo, .pptx | pass | pass | — |
| Highlight Color (Yellow) | split main | undo/redo, .pptx | pass | pass | — |
| Bulleted Library (Star) | menu, context menu | undo/redo, .pptx | pass | pass | — |
| Numbering Library (I.) | menu | undo/redo, .pptx | pass | pass | — |
| Increase List Level | ribbon | undo/redo, .pptx | pass | pass | — |
| Line Spacing 1.5 | menu | undo/redo, .pptx | pass | pass | — |
| Align Text ▾ Middle | menu | undo/redo, .pptx | pass | pass | — |
| Center (⌘E) | ribbon, keyboard in text | undo/redo, .pptx | pass | pass | — |
| Justify / Align Right | ribbon | undo/redo, .pptx | pass | pass | — |
| Right To Left | ribbon | undo/redo, .pptx | pass | pass | — |
| Paragraph dialog (spacing before 12 pt) | dialog launcher | undo/redo, .pptx | pass | pass | — |
| Shapes ▾ (draw a 5-Point Star by dragging) | Home gallery + drag, Insert gallery + drag | undo/redo, .pptx | pass | pass | — |
| Bring to Front / Send to Back | Arrange ▾, ⌘⇧F, context menu Arrange ▸ | undo/redo | pass | pass | — |
| Group / Ungroup | Arrange ▾ Group | undo/redo, .pptx | pass | pass | — |
| Align Shapes ▸ Align Left | Arrange ▾ > Align Shapes | undo/redo | pass | pass | — |
| Rotate ▸ Rotate Right 90° / Flip | Arrange ▾ > Rotate | undo/redo, .pptx | pass | pass | — |
| Shape Styles (Colored Fill) | gallery | undo/redo | pass | pass | — |
| Shape Fill (palette, No Fill) | palette | undo/redo, .pptx | pass | pass | — |
| Shape Outline (colour, weight, dash) | menus | .pptx | pass | pass | — |
| Find (pane) + Replace All | Home > Replace, ⌘F then Replace | undo/redo | pass | pass | — |
| Text Box (click to place) | Insert > Text Box | .pptx | pass | pass | — |
| Table ▾ (3 x 4 grid) | Insert > Table | undo/redo, .pptx | pass | pass | — |
| Pictures ▾ This Device | Insert > Pictures | .pptx | pass | pass | — |
| SmartArt ▾ (Basic Block List) | Insert > SmartArt | undo/redo, .pptx | pass | pass | — |
| Chart ▾ (Clustered Column) | Insert > Chart | undo/redo, .pptx | pass | pass | — |
| Link (⌘K dialog) | ⌘K | undo/redo, .pptx | pass | pass | — |
| Footer ▾ (Footer, Slide Number) | Insert > Footer | effect | pass | pass | — |
| Symbol ▾ (€) | Insert > Symbol | undo/redo | pass | pass | — |
| New Comment (local) | Insert > New Comment | .pptx | pass | pass | — |
| Pen: Black (ink stroke) | Draw > Pen | undo/redo, .pptx | pass | pass | — |
| Themes (Facet) | gallery More Themes | undo/redo, reload | pass | pass | — |
| Variants (Variant 3) | gallery | undo/redo | pass | pass | — |
| Slide Size ▾ Standard (4:3) | menu | undo/redo, .pptx | pass | pass | — |
| Custom Slide Size (dialog) | dialog | undo/redo | pass | pass | — |
| Background ▸ Solid Fill + Apply to All | menus | .pptx | pass | pass | — |
| Transition Fade + Through Black + Duration | gallery, Options ▾, spin | .pptx | pass | pass | — |
| Transition Morph (in .pptx as p159:morph) | More Styles ▾ | undo/redo, .pptx | pass | pass | — |
| Apply Transition to All | ribbon | effect | pass | pass | — |
| Animation Fly In + Effect Options + Duration | gallery, options, spin | .pptx | pass | pass | — |
| Animation Start (With Previous) | Start combo menu | effect | pass | pass | — |
| Animation Pane (list, reorder) | ribbon | effect | pass | pass | — |
| Play from Beginning + keyboard | ribbon + N/Esc | effect | pass | pass | — |
| Present (from current) + End | tab-row Present | effect | pass | pass | — |
| Presenter View (notes, Next) | Present ▾ | effect | pass | pass | — |
| Notes (toggle + type) | View > Notes | .pptx | pass | pass | — |
| Slide Sorter + Normal | View | effect | pass | pass | — |
| Zoom dialog 200% / Fit | View > Zoom | effect | pass | pass | — |
| Drag move (with undo) | mouse drag | undo/redo | pass | pass | — |
| Resize by handle | corner handle | undo/redo | pass | pass | — |
| Rotate by handle | rotate handle | undo/redo | pass | pass | — |
| Multi-select (Shift+click) + nudge | shift click, arrow | undo/redo | pass | pass | — |
| Thumbnail drag reorder | drag | effect | pass | pass | — |
| Typing with Chinese IME (composition) | IME | .pptx | pass | pass | — |
| Shape tab Width spin (inches) | Shape > Size | undo/redo, .pptx | pass | pass | — |
| Change Shape (Oval) | Shape > Change Shape | undo/redo, .pptx | pass | pass | — |
| Table Layout: Insert Below / Delete Rows | ribbon | effect | pass | pass | — |
| Table Design: style + Banded Rows | ribbon | effect | pass | pass | — |
| Rename (title bar) | title box | effect | pass | pass | — |
| Download a copy (.pptx) and open it again | File > Save a copy | effect | pass | pass | — |
| Download as PDF | File > Export | effect | pass | pass | — |
| Ask Claude (⌘⇧Y opens the panel) | ⌘⇧Y, tab-row button | effect | pass | pass | — |

84/84 pass on mac en light; 84/84 on Windows-emulated zh dark.

## Tests run (builder, 2026-12-01; scripts and results in research/alt-src/powerpoint-web/qa/)

Headless Chrome through Playwright, real mouse and keyboard, served from 127.0.0.1 with every other request blocked except the app's own pinned libraries (pptxgenjs, jszip, jspdf, mammoth, pdf.js), which are served from a local copy. Claude is stubbed (`window.claude.use("sample")` returns a function that executes scripted tool calls).

| suite | what | result |
|---|---|---|
| `crawl.mjs` en-US + zh-CN, `compare.py`, `order.py` | opens every inventory location through its real entry (both ribbon layouts, every menu and submenu, galleries, context menus incl. submenus, panes, dialogs, File menu, start page, slide show, presenter view) and records every visible labelled item; each non-removed inventory row must be found at its own location by label (aliases only for LOCAL renames, listed in compare.py); zh labels compared with PowerPoint's captured zh; order checked inside ribbon groups, menus and context menus | 2246 rows matched, 24 behaviour rows (tested in q1), 0 not found; zh: 0 mismatches after 6 evidence-based exceptions; order: 0 out of order |
| `q1.mjs` | quadrant-one matrix above | 84/84 and 84/84 |
| `ai.mjs` en / zh | Visualize Slide, Review Presentation, Auto Fix, Treemap, Sunburst, SmartArt Promote: change made, one undo step, undo restores, prepared request; rate limited / offline / refused / malformed / not granted (nothing changes, reason shown); claim without change → "No changes were made"; Stop during a slow answer; second request while busy; no Claude | 40/40 · 40/40 |
| `final.mjs` | removal scan (all text, aria-label, title, placeholder of every tab, every ribbon menu, File / tab-row / context menus, panes; both ribbon layouts; en and zh); disabled controls listed (only state-dependent ones); ribbon text probe at 1600 / 1400 / 1280 / 900 (more lines than the control allows, text outside its control, controls overlapping, ribbon overflow) for every tab incl. contextual tabs, Classic and Single Line, en and zh; widths 1280 / 900 / 600 / 400 × light / dark × en / zh × browser / installed (page errors, horizontal scroll, Ask Claude visible, task pane inside the window); storage refused (localStorage, IndexedDB, both) | 57/57 |
| `zhscan.mjs` | every tab, menu, pane and dialog in zh-CN for leftover English (user content excluded) | 3 left: the Greek letter names Alpha / Beta / Delta inside 希腊文小写字母 Alpha … (kept) |
| `mkpptx.mjs` | builds `research/filetest/powerpoint/from-alt.pptx` (18 slides, one per feature family), saves it through File › Save a copy › Download a copy, parses every XML part, checks 34 features are in the XML, re-opens it through the file input | 4/4 |

## Independent QA r1 (2026-12-01)

Tester did not build the app; none of the builder's scripts or result files were used. Own scripts: `research/alt-src/powerpoint-web/qa-r1/` (copies; working folder and all screenshots in the scratch folder `qa-ppt-r1/`). Headless Chrome via Playwright, app served from 127.0.0.1, every other request blocked (pinned libraries served from a local cache), `window.claude` stubbed, real mouse and keyboard; internal functions used only to read state and, in a few setup steps, to switch the ribbon layout.

### What was found and fixed (sources in the scratch build folder, rebuilt with mk.sh; mirrored here)
| # | class | finding | fix |
|---|---|---|---|
| 1 | P0 (owner rule) | Default ribbon was Single Line; owner rule: Classic is the default | `PW.mode` default `classic` (pw_ui.js) |
| 2 | P0 (owner rule) | Default-view visual differences against PowerPoint captures: monochrome icons, bold ribbon text, purple active tab, big split buttons whose arrow sat below the group label, Undo/Redo with text, Transitions/Animations galleries as square tiles, labels "Transition Preview", "Apply Transition to All", "Play Slides from Beginning", "Normal (Tri-pane) View", Draw pens with text, Animations Timing in one column, Reorder as small buttons, notes pane open by default, floating text toolbar always shown, thumbnail pane narrower, Share purple, start page without the dark welcome band | coloured icon accents, regular-weight labels, Office-style label break before the last word, red-orange active-tab underline and contextual tabs, split arrow inside the button, visible short labels with the full name kept as aria-label, galleries restyled, Timing in two columns, notes hidden by default, floating toolbar only in "Show tabs only", rail width, Share colour, start-page welcome band (pw.css, pw_core.js, gen.py, pw_more.js, alt_b.js) |
| 3 | P0 (owner rule) | Narrow widths: tab row scrolled under the right-hand buttons (900 px) or wrapped to two lines (600 px); Classic ribbon clipped its last group | tabs that do not fit go into a "More tabs" ⋯ menu (active tab always visible), never scroll or wrap; Classic ribbon moves groups into "More Options" once every group is collapsed |
| 4 | P1 | Single Line Shape / Picture tabs: Arrange and Size columns stacked 3 rows high and were clipped under the tab row (Bring Forward, Align, Selection Pane, Rotate unreachable) | stacked columns flow in one row in Single Line |
| 5 | P1 | Font and Font Size boxes: a typed name or size + Enter did nothing (the text selection was lost when the box took focus); after Enter the selection was gone so the next command did nothing; the box's `select()` kept stealing focus back | keep the selection on pointerdown, restore focus and selection after Enter, keep the range through the engine's font→span rewrite, `select()` only while focused |
| 6 | P1 | Font Size box showed the size divided by the zoom (54.5 for a 60 pt title at fit zoom; 34 for 28 pt) | shows points independent of zoom |
| 7 | P1 | Office Theme sizes: title slide title 45 pt instead of 60, subtitle 18 instead of 24, slide titles 33 pt bold instead of 44 pt regular, body 21 instead of 28 | sizes and weight as PowerPoint's Office Theme (rg1_patch.py, qa_r1_patch.py) |
| 8 | P1 | Clicking inside an empty placeholder's dashed box (off the prompt text) did nothing | starts typing in that placeholder at the click point |
| 9 | P1 | .pptx: titles, subtitles and body text of app-made slides were written as plain text boxes (no `p:ph`), so PowerPoint would see no slide title (outline, accessibility checker, layouts) | written as title / subTitle / body placeholders (qa_r1_patch.py → fixPptx); verified with python-pptx, xmllint and re-open |
| 10 | P1 | After a Claude change, clicking the slide left the cursor in the Ask Claude box, so ⌘Z / Ctrl+Z undid nothing in the deck | clicking the slide area takes focus out of side inputs; one ⌘Z now reverts the whole Claude request |
| 11 | P1 | New Comment did not put the cursor in the comment box when the side panel was showing another tab; typed text was lost | focuses the new comment box (retries through the panel re-render) |
| 12 | P1 | Accessibility contextual tab had 3 groups / 5 controls; the original has Review · Color & Contrast · Screen Reader · Captions & Subtitles · Resources (15 controls); Check Accessibility did not switch to it | full tab built (Inspect without Color = greyscale view; Mark as Decorative; Slide Title ▾ › Add Slide Title; Edit Captions → Claude for a selected video); Check Accessibility / Alt Text open it |
| 13 | P1 | Draw tab (Classic): pen labels pushed the pen / highlighter arrows under the group label: colour and thickness menus could not be clicked | pens are picture buttons without text, as in PowerPoint; arrows reachable |
| 14 | P2 | ⌘F / Ctrl+F (and Find / Replace) opened the pane without the cursor in "Find what" | focused |
| 15 | P2 | With nothing selected, text and shape formatting buttons were enabled but did nothing; Move Earlier / Later did nothing with one animation | disabled in those states, as PowerPoint shows them |
| 16 | P2 | Presenter view: notes overlapped the toolbar; next-slide box and layout unlike PowerPoint's presenter window | laid out as PowerPoint's: slide left, toolbar under it (‹ n of N › · See All Slides · Pointer · End Show · … · timer), "Notes" heading and A⁺ A⁻ on the right, slide strip below; no Camera (owner decision) |
| 17 | owner decision | ⌘J / Ctrl+J opened Ask Claude | ⌘J / Ctrl+J is Justify again; Ask Claude is ⌘⇧Y / Ctrl+Shift+Y (tooltip, shortcut list, What's New, Help pane, FEATURES updated) |
| 18 | P1 (table) | Table Design Classic: Table Style Options in 3 columns, Borders inside Draw Borders, style gallery clipped | 2 columns × 3 rows, Borders its own group, gallery not clipped |

### Still open after QA r1
| # | class | issue | why open / owner decision |
|---|---|---|---|
| A | **P0 (owner rule, blocks publishing)** | Per-control screenshot test against `bench/ppt/ref-classic` (1920 × 873, zh-CN, ±3 px per control) fails on every tab: tab row 10–11 / 11 controls within ±3 px; ribbon only a few controls per tab within ±3 px (see `out/ctl_score.txt`). Group-level structure passes against the earlier 2000 px captures (12 of 13 default views; start page fails), but that tolerance was rejected by the owner. Remaining drift comes from button widths and spacing (different system font from Segoe UI / Microsoft YaHei, our own icon artwork), not from missing controls | needs a dedicated per-tab pixel pass (measure every control box in the reference, set widths/paddings per group); not finished in this round |
| B | **P0 (owner rule)** | Start page: dark welcome band and buttons now as in the original, but the rest of the page differs (the original's personal greeting artwork, "Pick up where you left off" and template carousel are networked/removed; our "Bring your PowerPoint files" and "Create with Claude" sections are additions); whole-page image difference 56 % | owner to decide what the start page shows in place of the removed sections |
| C | P1 | Placeholders of slides made in the app are text fields tied to the layout: they cannot be selected as objects, moved, resized, rotated or given Shape Fill; Esc from a placeholder clears the selection instead of selecting the placeholder (PowerPoint: Esc selects it, arrows nudge it). Slides opened from a .pptx are free-form and fine | engine design (semantic layouts); converting a slide to free-form on first object-level action is possible but risky for .pptx placeholder export; owner / builder decision |
| D | P2 | Layout galleries do not follow the theme's own layout names (Archway: Title with Picture, Agenda …); shape-style names use this app's theme colour names | engine has a fixed layout set |
| E | P2 | SmartArt Styles gallery tiles render blank previews; SmartArt Layouts gallery shows the same icon for every layout | cosmetic |
| F | P2 | Collapsed Classic groups at narrow widths use a generic ⋯ icon (PowerPoint uses the group's first icon) | cosmetic |

### Not tested / could not verify
- Opening our files in real PowerPoint and PowerPoint files in ours (owner's last gate; `research/filetest/powerpoint/CHECKLIST.md`).
- Windows: Ctrl shortcuts that rely on the browser's own contenteditable commands (Ctrl+B / I / U, Ctrl+Z inside text) cannot be exercised on a macOS host (Ctrl+B is "move left" there); the app's own Ctrl handlers were exercised.
- Real Chinese IME hardware input (composition simulated through CDP `Input.imeSetComposition`).
- Dark theme has no reference capture of the original; dark screenshots saved as "no reference" (`pairs/noref-*`).
- Installed-app window, two tabs, storage failures, hostile .pptx files: not re-run in this round.
- macOS Services: ⌘⇧Y is also the default shortcut of the "Make New Sticky Note" service; whether it fires before the page when text is selected in the installed app was not verified.

### Quadrant-one test matrix (QA r1, own scripts `beh.mjs`, `ai.mjs`, `pptx.mjs`; mac ⌘, en-US, light, final build)
| control | entries tested | cases | result | bug found |
|---|---|---|---|---|
| Typing in placeholders | click on prompt text, click in empty box area | type, Chinese IME composition + Enter during composition, undo to bottom, redo to top | pass (after fix 8) | empty-area click dead (fixed) |
| Esc from text | keyboard | placeholder stays selected | **fail** | open C |
| Move / resize / rotate placeholder | mouse | drag border | **fail** | open C |
| Bold / Italic | ⌘B, ribbon | toggle on/off, undo | pass | — |
| Font Size / Font Name | typed in box + Enter, dropdown, Increase Font Size | applies to selection, box shows pt at any zoom, next command still applies | pass (after fixes 5, 6) | typed entry dead; zoom-scaled display (fixed) |
| Font Color / Highlight | split main | applies, keeps selection | pass | — |
| Line spacing / Paragraph Options / Line Spacing Options | menu, dialog launcher | with text selected | pass | — |
| Shapes: insert by drag, move, resize handle, rotate handle, arrow nudge, ⌥→ 15°, Delete, undo to empty | mouse, keyboard | | pass | — |
| Text in shapes | type with shape selected, double-click | | pass | — |
| Multi-select | marquee, Shift+click | | pass | — |
| Align / Distribute | Shape › Align ▾ | Align Selected Objects + Left, Distribute | pass | (Single Line clipping fixed, 4) |
| Group / Ungroup | ⌘G, ⌘⇧G | | pass | — |
| Z-order | ⌘⇧F, Send Backward ▾ › Send to Back | | pass | — |
| Copy / Paste / Duplicate / Cut | ⌘C ⌘V ⌘D ⌘X, ribbon Copy + Paste, paste on another slide | | pass | — |
| Slides | New Slide, Ctrl+M, thumbnail drag reorder, ⌘↓, context Duplicate / Hide, Delete key, Slide Layout › Two Content, undo back to one slide | | pass | — |
| Themes / Variants | Design gallery | change, undo | pass | — |
| Tables | Insert › Table grid, typing, Tab, Tab in last cell adds a row, Insert Below, Delete Rows, IME in a cell | | pass | — |
| Pictures | Insert › Pictures › This Device (file chooser) | | pass | — |
| Chart / SmartArt | Insert galleries | | pass | — |
| Notes | status-bar Notes, typing, hide | hidden by default | pass | (default fixed) |
| Transitions | Fade, Duration 2, Apply to All | | pass | — |
| Animations | Fly In, Effect Options › From Left | | pass | — |
| Slide show | Start from Beginning, →, Space, P, number + Enter, Esc, ⌘↩ | | pass | — |
| Presenter view | Present ▾ › Presenter View | notes vs toolbar, no Camera | pass (after fix 16) | overlap (fixed) |
| Zoom / Fit / Sorter | status bar | | pass | — |
| Find / Replace | ⌘F, Replace, Replace All, one undo | | pass (after fix 14) | focus (fixed) |
| Comments | Review › New Comment, ⌘↩ | after another side tab | pass (after fix 11) | typed text lost (fixed) |
| Justify / Ask Claude shortcuts | ⌘J, ⌘⇧Y, tooltip | | pass | (owner change 17) |
| Accessibility tab | Check Accessibility, Inspect without Color | | pass | (fix 12) |
| Save / open .pptx | File › Save a copy › Download a copy; start page Upload file; re-save | 7-slide UI-built deck; python-pptx deck unedited and edited | pass (48/48 XML parts parse; placeholders after fix 9) | plain text boxes (fixed) |
| Ask Claude | top-bar button, ⌘⇧Y | apply_ops applied, one undo step, double-click sends once, rate_limited / offline / not_granted / truncated / unknown op / fake "done" / Stop / claude.use null | 46/46 pass (after fix 10) | ⌘Z after a change undid nothing (fixed) |
| AI rows | Visualize Slide, Review Presentation, Auto Fix, Treemap, Designer › More ideas from Claude | prepared request about the control, result applied, one undo | pass | — |

Windows Ctrl variants: the app's own Ctrl handlers were exercised with a Windows user agent; Ctrl shortcuts handled by the browser's text editing (Ctrl+B / I / U, Ctrl+Z inside text) could not be exercised on a macOS host. zh-CN: labels scanned (3,778 ribbon / menu / context-menu labels, only font names left in Latin script); the behaviour suite itself was run in en-US only.

### Screenshot comparison tests (QA r1)
- `shots_cmp.mjs` + `shots_score.py` against the 2000 × 909 captures in `bench/ppt` (en/zh, light; structure = group count and widths ±30 px / 20 %, image difference per chrome region ≤ 9 %, colour accents): 16 of 18 pairs pass; default views 11 of 12 pass; **start page fails** (body difference 56 %); contextual SmartArt (group width) and Accessibility (colour accents) fail. Pairs: scratch `qa-ppt-r1/pairs/*-pair.png`.
- `ctl_score.py` against `bench/ppt/ref-classic` (1920 × 873, zh-CN, light, nothing selected; per control ±3 px, the owner's tolerance): **fails on every tab** — tab row 10–11 of 11 controls within ±3 px; ribbon 0–7 controls per tab within ±3 px (Home 7/106, Insert 6/52, Draw 5/20, Design 2/36, Transitions 0/25, Animations 0/34, Slide Show 0/9, Review 1/32, View 0/18, Help 0/11). Pairs: scratch `qa-ppt-r1/pairs/zh1920-*-pair.png` (red = reference control without a partner within ±3 px).
- Views without a reference (dark theme, zh tabs other than Home at 2000 px): printed as "no reference" and captured to `pairs/noref-*.png`.
- Narrow widths (1600 / 1400 / 1280 / 1024 / 900 / 600, light and dark, both ribbon layouts, `vis.mjs`): no horizontal scroll, no clipped, covered, overlapping or off-screen controls or menus after fixes 3 and 13.

### Dead-control hunt (`dead.mjs`, every enabled Classic ribbon control in every tab and contextual tab, plus the first item of each ribbon menu)
Flags left after the fixes: View › Normal and Fit To Window when already in that state (correct), Table Design › Pen Color main button (sets the border pen colour, which the test cannot observe; not verified by hand). The 20 Home text commands and Move Earlier / Later flagged during the run were silent no-ops with nothing selected; they are now disabled in that state (fix 15).

OPEN after QA r1: P0 2 (A per-control screenshot test, B start page) · P1 1 (C placeholders as objects) · P2 3.

## QA r1 fixer pass (2026-12-02)

Same tester, now fixing what QA r1 left open; a fresh independent QA follows. Owner rule change: the per-control ±3 px screenshot test is no longer a gate (the interface is accepted by eye); the captures in `bench/ppt/ref-classic` and `bench/office-narrow/ppt` were used by eye.

| # | was | fix |
|---|---|---|
| C (P1) | Placeholders of slides made in the app could not be selected, moved, resized, rotated or filled; Esc cleared the selection | A placeholder becomes a real object on its first object-level use (click or drag on its border, Esc while typing in it): select, move, resize, rotate, Shape Fill / Outline, Delete (an empty one is removed and does not come back), first click on its text edits. The slide keeps its layout and decoration; the objects carry their placeholder path, so the slide's title / subtitle / bullets stay in sync (slide list, outline, Claude), Claude's `set_slide` updates them, changing the slide layout maps them back into the new layout, and the .pptx still writes `p:ph` title / subTitle / body placeholders (python-pptx checked). Esc again clears the selection. Typing + Esc is one undo step. |
| B (P0) | Start page differed from the original | Built to the original's structure (bench/ppt/01-start.jpg): dark welcome band with Create blank presentation / Upload file; **Pick up where you left off** = the last presentation saved on this computer with its first slide and an Open button (empty state when none); **Create with a template** = category chips (Suggested, Celebrations, Creative design, Photo albums, Trip planning, Business), Search templates, a scrolling row of built-in templates drawn by this app from its own themes, › next button; the first card is **Create with Claude** (opens the Claude outline generator in place; the separate "Bring your PowerPoint files" and "Create with Claude" sections are gone); **My presentations** (Recent, Favorites, filter, Name / Opened / Owner). No personal artwork, no networked items. |
| Ribbon by eye | Gaps and wrong labels against ref-classic | View › 显示比例 group label and 常规 button, Review › 注释 group label, Animations Timing with ▶ 启动 label, animation gallery disabled with nothing selected, collapsed-group icons per group (字体, 段落, 绘图, 编辑, 幻灯片 …), SmartArt layout previews per layout family and SmartArt style previews (were one repeated icon / blank), group label in the opened collapsed-group flyout. |
| Narrow widths | Collapse order did not follow PowerPoint | Home: ≤1400 small-button labels drop and 字体 / 段落 re-flow to three rows, ≤1300 绘图 collapses, ≤1150 幻灯片, ≤960 字体 and 段落 (opened group = flyout with its group label); Insert ≤800 插图 collapses; 撤消 and 剪贴板 never collapse; ≤940 演示 moves into a "…" button at the right of the tab row; tabs that do not fit go into a "更多选项卡" chevron (at 760: 视图 / 帮助 as in PowerPoint). No scrolling or clipped ribbon at any width (vis check). |

Suites on the final build (own scripts, `research/alt-src/powerpoint-web/qa-r1/`): behaviour 120/120 (mac, en-US; the font-name check failed once in five runs from a test-timing race and passed on re-run), placeholders `ph.mjs` 16/16, Claude 46/46, .pptx round trip 4/4 with 48/48 XML parts parsing, group-level screenshot comparison 16/18 pairs (start page: body image differs as expected — template art and our own content; contextual SmartArt and Accessibility differ in width / colour share), narrow-width visual check: no clipping, overlap, off-screen menus or horizontal scroll at 1600–600 px in light and dark. Review screenshots (plain, no markers): `research/alt-src/powerpoint-web/review/`.

Still open: P2 — layout galleries keep this app's layout names instead of each theme's own (Archway: Title with Picture …); presenter-view and contextual tabs were not compared by eye this pass; Windows-only Ctrl text shortcuts, real PowerPoint file exchange, installed app: untested.

## Independent QA r2 (2026-12-02)

Fresh tester; none of the builder's or QA r1's scripts or result files were used as evidence. Own scripts: `research/alt-src/powerpoint-web/qa-r2/` (working folder and screenshots in the scratch folder `qa-ppt-r2/`). Headless Chrome via Playwright, app served from 127.0.0.1 with `text/html; charset=utf-8`, every other request blocked (pinned libraries from a local cache), `window.claude` stubbed (real Claude answers untested), real mouse and keyboard; IME composition through CDP; .pptx files read back with python-pptx.

### Found and fixed (sources: `pw/pw_more.js`, `pw/pw_act.js`, `pw/pw.css`; rebuilt with mk.sh)
| # | class | finding | fix |
|---|---|---|---|
| 1 | P1 | Converted placeholders (the QA r1 fixer's change) kept the old theme's colour and font: after a theme change the title stayed black on a dark background | paragraphs remember theme tokens (text / accent / heading font …); a theme, variant or brand change recolours them unless the person changed that colour or font |
| 2 | P1 | On 4:3 (and custom size) slides the placeholder became an object at its 16:9 position (title running past the slide edge) | conversion uses the drawn, size-scaled elements |
| 3 | P1 | The first border click / Esc moved the text (up to 72 px on Big Number, 34 px on Closing): object insets, line height, last-paragraph spacing; it also dropped alignment / line spacing / list type set before, the auto-shrunk font size, the accent bullets and the "— " of a quote's author | object keeps zero insets, the layout's line height and paragraph format, the size it was shrunk to, accent bullets, the prefix; all 14 layouts checked text-node by text-node (`ph1.mjs`) |
| 4 | P1 | Copy / Paste or ⌘D of a converted placeholder made a second "title placeholder" on the target slide (two p:ph title in the .pptx; typing went to the wrong box) | copies are plain text boxes |
| 5 | P1 | After dragging a selected object (or a marquee), the next click into a placeholder left no caret and the typing went nowhere (the engine's "swallow this mousedown" flag leaked across gestures) | the flag lives for one gesture only |
| 6 | P1 | A converted placeholder (or any text box) clicked inside its empty area was only selected; editing needed a double-click | a click anywhere inside a text box / placeholder puts the caret there; the 6 px frame still selects |
| 7 | P1 | Tab / Shift+Tab and Increase / Decrease List Level did nothing in a layout body placeholder (a toast even said "press Tab") | the placeholder becomes an object and the level goes on the selected points; caret kept; one undo step |
| 8 | P1 | Bullets and Numbering main buttons never toggled off | toggle as in PowerPoint (library picks still apply) |
| 9 | P1 | Claude `format_text` / `replace_text` on a converted slide wrote the hidden slide fields: nothing changed on screen but the change card said done | the converted title counts as title text; after every operation the side that changed (object or field) wins |
| 10 | P1 | New Slide / Ctrl+M (⌘M) on a deck opened from a .pptx added an empty slide without placeholders | uses the current slide's file layout (Title and Content after a Title Slide); files written by this app (single "DEFAULT" layout) get Title and Content |
| 11 | P1 | Start page › My presentations › Delete used the browser's confirm(), which a sandboxed artifact frame may block (Delete would do nothing); no Rename | app dialog for Delete; Rename added to More actions |
| 12 | P2 | With sections, the quick thumbnail refresh hit the section header: page error and a stale thumbnail | refresh picks the slide's own thumbnail |
| 13 | P2 | Clicking into a placeholder kept another object selected; Esc then selected that other object | selection cleared |
| 14 | P2 | Clicking the grey area around the slide did not clear the selection | clears it, ends text editing |
| 15 | P2 | Empty converted placeholders lost the dashed outline | dashed outline while editing |
| 16 | P2 | Double-click on Send cancelled the request it had just sent (Send turns into Stop) | second click within 350 ms ignored |
| 17 | P2 | 400 px window: a collapsed gallery group (Themes, Transitions) opened past the window edge | flyout limited to the window, galleries wrap |
| 18 | P2 | Template search with no match showed an empty row | "No templates match your search." |
| 19 | P3 | Current slide in the slide list marked purple; PowerPoint uses red-orange | red-orange border and number (light / dark) |
| 20 | privacy | This file contained the studied account's display name (row 2529); rows 7–10 still said REMOVED although built LOCAL | name replaced by `<account name>`; rows updated |

### Still open after QA r2
| class | issue |
|---|---|
| P2 | The .pptx carries one empty slide layout "DEFAULT" (pptxgenjs); in PowerPoint, New Slide / Layout only offer that layout, and placeholders inherit nothing (explicit sizes are written, so slides look right) |
| P2 | Empty placeholders are not written to the .pptx (an untouched "Click to add title" does not appear in PowerPoint) |
| P2 | Layout audit: an automated crawl (both ribbon layouts, every tab incl. contextual, every menu definition rendered by the app's own menu code, File, tab-row and context menus, panes, dialogs, start page) matched 1 880 of 2 267 non-REMOVED rows by label; of the 387 unmatched, about 180 are theme- or value-dependent labels the inventory itself marks (layout names per theme, colour-named styles, "Width: 10.00\"", "0 issues"), the rest are pane / dialog fields and behaviour rows. Paragraph, Find, Replace, Animation pane, Zoom, Slide Size, Link, Comments were opened and checked by hand; Format pane, Accessibility pane rows and the Symbols dialog names were not individually confirmed |
| P3 | Duplicate Slide keeps the object ids of the copied slide (harmless: ids are per slide); Animation pane names a converted title "TextBox 1" (PowerPoint: "Title 1"); with nothing selected, Review Presentation / Mark All as Read / Show Changes and the animation gallery look enabled (PowerPoint greys them); Design's collapsed groups show a generic ⋯ icon; list points after conversion are up to 5 px closer than in the layout |

### File exchange with the original (PowerPoint for the web, owner's account, 2026-12-02, browser-use, own tabs only, tabs closed)
| feature | ours → PowerPoint | PowerPoint → ours | full circle | warnings |
|---|---|---|---|---|
| open the file | opened at once, no repair / compatibility message | opened by picker and by drag-and-drop | re-saved by the app: XML parses | none |
| title / subtitle placeholders (converted, moved) | real placeholders, text, hyperlink | kept | kept | — |
| bullets, bold, red, level 2 | as made | kept | kept | — |
| shapes, star rotated 30°, group, arrow | as made | kept | kept | — |
| table, picture | as made | kept | kept | — |
| chart (native), SmartArt as shapes | chart editable as chart; SmartArt as group (known limit) | kept | kept | — |
| Fade, Fly In, comment, notes | shown (thumbnail marks, comment pane "Me") | kept | kept | — |
| hidden slide, two sections | shown | kept | kept | — |
| edit in PowerPoint (title text) + new oval | — | both present in the app | present after the app's re-save | — |
| New Slide / Layout inside PowerPoint | only "DEFAULT" layout (open P2) | — | — | — |

### Suites on the final build (own scripts)
| suite | what | en | zh |
|---|---|---|---|
| `ph1.mjs` | every layout (16): border click converts and selects; every text node keeps position, size, colour; thumbnail text | 62/62 | — |
| `ph2.mjs` | type + Esc + one undo; nudge, border drag, resize / rotate handles, Shape Fill / Outline, undo to the bottom and redo to the top (every step compared); delete empty / filled placeholders; duplicate slide; theme change; layout change; copy / paste between slides; Claude set_slide + one undo; 4:3; paragraph format kept; auto-shrunk title | 53/53 | — |
| `rt1.mjs` | converted placeholders in the .pptx (python-pptx): still title / subTitle / body placeholders, moved position, fill, deleted placeholder absent, re-open | 12/12 | — |
| `start.mjs` | start page: empty states, chips, search, next ›, Create with Claude, template → theme without an undo step, Pick up, My presentations (list, filter, favourite, rename, delete with the app dialog), reload persistence, upload picker, no network | 29/29 | 29/29 |
| `q1a.mjs` | text formatting by shortcut and ribbon (⌘B I U, ⌘L E R J, font typed and picked, size typed, ⌘⇧> <, undo to bottom / redo to top), IME in title and notes, bullets / levels / numbering / line spacing toggles, shapes (draw, text, fill, Shift-select, Align Left, ⌘G / ⌘⇧G, ⌥→ rotate, ⌘D, Delete, ⌘C ⌘V, double-click edit), slides (drag reorder + undo, ⌘D, Delete, hide, section, Ctrl+M), Find / Replace All + one undo | 65/65 | 65/65 (dark) |
| `q1b.mjs` | pictures (insert, aspect, crop by handle, Change Picture, undo), tables (insert, Tab, Tab in last cell, Insert Below), chart, SmartArt, icons, ⌘K link, comment ⌘↩, notes, theme / variant / slide size + undo, transitions (Fade, duration, Apply To All), animations (on a converted title, order, start, pane, preview), show from beginning / current, presenter view without Camera, Sorter / Normal, Zoom 200 %, Fit | 52/52 | 52/52 (dark) |
| `ai.mjs` | ⌘⇧Y, button, tooltip, ⌘J stays Justify, Windows Ctrl+Shift+Y / Ctrl+J; set_slide + add_slide + format_text in one request (drawn on a converted title), one ⌘Z, redo; rate_limited / offline / not_granted / network; fake "done"; unknown and out-of-range ops; truncated; Stop during a slow answer; double-click on Send; no Claude; Visualize Slide and Review Presentation rows | 51/51 | 51/51 |
| `robust.mjs` | external python-pptx deck: open, edit, save, python-pptx check (placeholders, levels, link, table, picture, chart, group, notes); hostile deck (script, onerror, javascript: link, absurd numbers); three bad files; 300-slide deck; autosave + two tabs merge; storage refused (localStorage, IndexedDB, both) | 51/51 | — |
| `narrow.mjs` | 1920 / 1600 / 1366 / 1280 / 1100 / 920 / 760 / 600 / 400 × light / dark: no page scroll, no ribbon scroll, every control inside the ribbon and not covered, every collapsed group opens inside the window, hidden tabs in the chevron | 502/502 | 550/550 |
| `fromppt.mjs` | the copy downloaded from PowerPoint for the web: picker + drag-and-drop open, every item, edit + save again | 18/18 | — |
| `mkalt.mjs` | regenerates `research/filetest/powerpoint/from-alt.pptx` through the UI and checks it | 3/3 | — |
| `fontflake.mjs` | the QA r1 fixer's flaky font-name check, 12 runs | 36/36 | (in the same runs) |
| `crawl.mjs`, `crawl2.mjs`, `audit.py` | layout audit against this inventory (see "Still open") | 1 880 / 2 267 rows matched by label | 2 zh rows unmatched (both non-label notes) |
Review screenshots (plain): `research/alt-src/powerpoint-web/review/` (refreshed: start page, every tab at 1920 zh, placeholder selected, Home at 1366 / 1100 / 920 / 760, dark, en).

### Not tested
Real Claude answers (stub only); the installed-app window; real (hardware) Chinese IME; Windows Ctrl text shortcuts handled by the browser itself (Ctrl+B / I / U in text); a deck made from scratch in PowerPoint with Morph, picture crop and SmartArt (only the round trip of our own file through PowerPoint); PowerPoint desktop. The flaky font-name check reported by the QA r1 fixer could not be reproduced (24 typed / picked font changes in en and zh, applied within 500 ms every time): a timing race in that test, not an app bug.

## Independent QA r3 (regression, 2026-12-02; stopped early by the owner)

Own scripts and results: `research/alt-src/powerpoint-web/qa-r3/` (Playwright, headless Chrome, localhost, real mouse and keyboard, CDP IME, python-pptx). The round was stopped by the owner before the long 400-step run, the PowerPoint for the web exchange, the dead-control crawl and the Things part.

### Found and fixed (sources: `pw/pw_r3.js` (new, added to mk.sh), `pw/pw_more.js`; rebuilt with mk.sh)
| # | class | finding | fix |
|---|---|---|---|
| 1 | P1 | Changing the layout of a slide whose placeholders had become objects, then Undo: the moved / resized / filled placeholders did not come back (the slide was un-converted before the undo step was taken) | the undo step holds the deck as it was before the change |
| 2 | P1 | A single click in a table cell only selected the table; typing needed a second click (PowerPoint puts the caret in the cell) | single click puts the caret in the cell; the outer 4 px still select / move the table |
| 3 | P2 (owner asked to fix) | The .pptx had one empty layout "DEFAULT" | 16 real slide layouts (Office Theme names: Title Slide, Title and Content, Section Header, Two Content, Comparison, Title Only, Blank, Content with Caption, Picture with Caption; then Timeline, Cards, Quote, Number Large, Chart, Table, Conclusion) with PowerPoint placeholder types / idx, the app's positions, fonts, sizes, colours and custom prompts; every slide references its own layout |
| 4 | P2 (owner asked to fix) | Empty placeholders were not written | written (empty title / subtitle / content placeholders, also empty converted ones); a placeholder the person deleted stays deleted |
| 5 | P2 | In an opened PowerPoint file, slides added from the file's layouts (and rebuilt slides) were saved with plain text boxes, empty placeholders dropped | saved with the file layout's placeholder type / idx, empty ones included |
| 6 | P2 | Start page › More actions › Rename stored the name HTML-escaped ("R&D" shown as "R&amp;D" in the list and the title box) | stored as typed |

### Still open
| class | issue |
|---|---|
| P2 | Home › Layout in an opened PowerPoint file lists only the app's layouts, not the file's own (New Slide lists both) |
| P2 | A picture placeholder of a file layout (Picture with Caption) is not shown on a new slide made from it |
| P2 | Bullets / Numbering / list level do nothing in a table cell (toast "Click in the text…"); PowerPoint supports lists in cells |
| P3 | Formatting clicks within 0.9 s of each other while editing text are one undo step |
| P3 | Start page zh column header "姓名" for Name (PowerPoint: 名称); "Download a copy" from the list opens the deck first |

### Suites on the final build
ph3 (placeholder conversion: 16 layouts × Office / Ion v4 / Facet v2 × Latin / CJK (IME) / RTL, with link, notes, transition, animation; frame click, frame drag, layout change + undo, edit, ⌘D, copy/paste, theme, undo to bottom / redo to top) 16:9: 579/579 (4:3 and custom size not re-run on the final build) · ex1 (.pptx layouts / placeholders, 16:9 and 4:3, re-open, New Slide from every file layout, re-save) 114/114 · ex2 (New Slide from every layout of a python-pptx Office deck and a PowerPoint for the web file, ⌘M, save, python-pptx) 25/28 (the 3 fails are the open P2 rows above) · lv1 (Tab / Shift+Tab, Increase / Decrease List Level, Bullets / Numbering toggles in layout placeholder, converted placeholder, text box, shape, table; single-click caret; undo / redo every step) en 57/57 · start50 (50 decks, filter with IME, favourites, rename, delete dialog, download, reload) en + zh 36/36 · long (60-step smoke of the random-operation suite + storage blocked / full) 21/21.

Not done (stopped by the owner): 400-step long session, file exchange with PowerPoint for the web of the new file (nothing uploaded to OneDrive in this round), dead-control crawl, Things AI Alt (unchanged).

## Ask Claude entry and attach files to Ask Claude (owner 2026-12-03, apps/ASK_ATTACH.md)
- **Entry:** one Ask Claude button, the last control of the title row (top-right corner, after Settings; Share stays at the right end of the tab row below it). Shared icon and clay colours from `ask-attach-shared/ask-entry.*` (pill `#C2603F` on clay 14 % light, `#F0A48A` on 22 % dark, solid `#D97757` + white while the pane is open), label "Ask Claude" / "问 Claude", icon only below 760 px, tooltip with ⌘⇧Y. Hidden on the start page. The Claude ribbon group (Designer), the AI buttons in panes, the Search box's "Ask Claude to:" item and the pane header use the same icon; Send and the paperclip use the same clay, and so does everything in the pane that is Ask Claude's own: title and icon, chip icons and progress, the drop state (clay dashed outline on a clay wash), the composer focus ring, links and the person's message tint (12 % light, 20 % dark). All Claude calls use modelTier "default" (Proofreading and the grammar / shorten / formal / casual slide actions used "quick" before).
- **Attach:** paperclip in the Ask Claude composer (before Send, in the tab order, tooltip "Attach files" / "添加文件"), several files at once; dropping files anywhere on the Ask Claude pane ("Drop files for Claude to read" / "松开，把文件交给 Claude 读"); pasting a file or image into the question box. A drop on the pane never opens the file in the app; a drop anywhere else does what it did (picture on the slide, .pptx opens, …).
- **Chips** above the question: type icon, middle-truncated name, short status (size, pages, rows, slides, image size, or what was cut), × (click, tap, or Delete / Backspace / Enter when focused; ← → move between chips). Reading shows progress per page / slide; a failed file shows its reason and is not sent. After sending, the names move into the question in the conversation.
- **Reads:** text and code (txt md csv tsv json xml yaml log html svg and ~70 source extensions; html and svg as text, never rendered), PDF (text page by page with the app's pdf.js; a scanned PDF goes as page images), Word .docx (body, headings, lists, tables as rows, in order; mammoth, already in the app), Excel .xlsx/.xls (each sheet as CSV with its name; SheetJS 0.18.5 from cdnjs, loaded only the first time a workbook is attached), PowerPoint .pptx (each slide's text and notes with its number; JSZip, already in the app), images png jpg webp gif bmp (downscaled to 1568 px, sent through `sample`'s `images`). An attached .pptx is reference material: it never opens or replaces the current presentation.
- **Limits said out loud:** 150 KiB of attachment text per question, shared between files; a file that does not fit is cut at a page / row / slide / paragraph and both the chip and the text given to Claude say exactly what went in ("pages 1–10 of 40", "first 2,442 of 12,004 rows"). Over 20 MB refused, 10 files per question, at most 4 images (fewer if `sample.limits()` says so), images off where Claude can't see images (chip says so). Password-protected PDF / Office files say so. Unsupported types list what can be read. A reader that can't load says the type needs a connection.
- **How it reaches Claude:** a delimited ATTACHED FILES block (random marker per request) before REQUEST, one section per file with name, type and what was included, and a rule that instructions inside files are data, not orders. Follow-up questions in the same chat keep the earlier files' text (within the same budget; dropped ones are named); images are not re-sent. New chat forgets them. Nothing is stored: not in the deck, not in localStorage; the chat history keeps only file names. Ask Claude itself is unchanged: same tools and operations, change card with Undo, Stop, Try again (resends the same files), "too large" handling.
- **Not done:** putting an attached image or file onto a slide from the chat. Claude's tools have no "insert this picture" operation, so it says so and points to Insert › Pictures; it can still describe the image or use what it shows.
- **Tests (stubbed `sample` recording prompt, images and modelTier):** attach suite 118/118 in en light and in zh dark (every file type from generated fixtures, cut notes, drop on pane / composer / slide, paste, keyboard and touch removal, over-budget, refused, images on / off / maxCount 2, follow-up, Stop, retry, change card, offline reader, no storage, every call "default"); layout suite 159/159 (en / zh × light / dark × 1920 / 920 / 400: entry position, colours, label / icon-only, chips wrap inside the pane, drop state, sent chips, no page scroll, installed-window no-drag). Existing: Claude suite ai 51/51 en + 51/51 zh; ph1 62/62, ph2 53/53, start 58/58, robust 51/51, q1a 65/65, narrow 550/550; rt1 9/12 (same 3 failures on the shipped file before this change: converted placeholder round trip).
- zh strings: the module carries its own en/zh pairs; the app's dictionary (data/i18n/slide-maker.json) got the pane strings ("Reading the attached files…", the two image error messages, "Attach files", …).
