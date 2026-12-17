// Prep's case study: four drawn sections (the room, the flow at low fidelity, before and after, the roadmap).
// Each is an html block in cases.js. A section gets .in the first time it is reached (detail2.js), which plays its motion once.
;(() => {
const phone = inner => `<div class="cs-phone"><div class="dv"><i class="hw a"></i><i class="hw b"></i><i class="hw c"></i><i class="hw d"></i><div class="bz"><div class="scr">${inner}</div><i class="isl"></i></div></div></div>`
const VER = `<svg class="ver" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.4" fill="currentColor"/><path fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 8.3l2 2 4-4.3"/></svg>`
const UP = `<svg viewBox="0 0 12 12"><path d="M6 10V2.5M2.5 5.8 6 2.3l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`

const CSS = `<style>
#ch .cs-h + .pp, #ch .cs-b > .tx + .pp { margin-top:5vh; } #ch .cs-b > .pp:first-child { margin-top:10vh; }
#ch .pp { --g:#0f5c3b; --ink:#111112; --ink2:#52525b; --ink3:#8a8a93; --line:#ececef; --pop:cubic-bezier(.2,.8,.2,1); font-family:Figtree, Inter, sans-serif; color:var(--ink); }
#ch .pp .ver { width:1em; height:1em; color:var(--g); flex:none; }
#ch .pp-tile { border-radius:28px; background:#f5f5f7; }

/* 1 the room */
#ch .pp-room { display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr); gap:clamp(20px, 3.4vw, 56px); align-items:center; padding:clamp(36px, 8vh, 84px) clamp(20px, 4vw, 64px); background:#f6f6f7; border-radius:28px; overflow:hidden; }
#ch .pp-room .cs-phone { width:clamp(220px, 23vw, 318px); z-index:1; }
#ch .pp-room .scr { position:relative; background:#1a1a1c; color:#fff; }
#ch .pp-room .scr::after { content:''; position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,.5), transparent 24%, transparent 56%, rgba(0,0,0,.62)); }
#ch .pp-room .ov { position:absolute; inset:0; z-index:1; padding:17cqw 5cqw 7cqw; display:flex; flex-direction:column; font-size:4cqw; }
#ch .pp-room .ov .who { display:flex; align-items:center; gap:2.4cqw; font-weight:650; }
#ch .pp-room .ov .who img { width:10cqw; height:10cqw; border-radius:50%; object-fit:cover; box-shadow:0 0 0 .5cqw #fff; }
#ch .pp-room .ov .who small { display:block; font-size:3.3cqw; font-weight:500; opacity:.8; }
#ch .pp-room .ov .who .ver { color:#8fe0b5; }
#ch .pp-room .ov .who span { display:flex; align-items:center; gap:1.2cqw; }
#ch .pp-room .ov .fol { margin-left:auto; padding:2cqw 3.6cqw; border-radius:99px; background:#fff; color:#111112; font-weight:650; font-size:3.5cqw; }
#ch .pp-room .ov .st { display:flex; gap:1.6cqw; margin-top:2.6cqw; font-size:3.1cqw; }
#ch .pp-room .ov .st b { display:flex; align-items:center; gap:1.2cqw; padding:1.3cqw 2.6cqw; border-radius:99px; background:rgba(20,20,22,.5); backdrop-filter:blur(8px); font-weight:650; }
#ch .pp-room .ov .st b.lv { background:#e5484d; letter-spacing:.04em; font-weight:700; }
#ch .pp-room .ov .st b.lv i { width:1.6cqw; height:1.6cqw; border-radius:50%; background:#fff; animation:ppBreathe 2.4s ease-in-out infinite; }
#ch .pp-room .ov .cap { margin:auto 0 0; text-align:center; font-size:4.1cqw; font-weight:600; line-height:1.5; }
#ch .pp-room .ov .cap span { padding:.7cqw 2.2cqw; border-radius:1.6cqw; background:rgba(17,17,18,.72); box-decoration-break:clone; -webkit-box-decoration-break:clone; }
#ch .pp-room .ov .ask { margin-top:5cqw; padding:3.3cqw 4.4cqw; border-radius:99px; background:rgba(255,255,255,.16); backdrop-filter:blur(10px); font-size:3.7cqw; opacity:.92; }
@keyframes ppBreathe { 50% { opacity:.35; } }
#ch .pp-card { background:#fff; border-radius:24px; box-shadow:0 1px 2px rgba(17,17,18,.04), 0 18px 40px -22px rgba(17,17,18,.28); }
#ch .pp-room .side { width:100%; max-width:380px; box-sizing:border-box; opacity:0; transition:opacity .7s ease, transform 1.1s var(--pop); }
#ch .pp-room .side.l { justify-self:end; transform:translateX(34%) scale(.94); } #ch .pp-room .side.r { justify-self:start; transform:translateX(-34%) scale(.94); }
#ch .pp-room.in .side { opacity:1; transform:none; } #ch .pp-room.in .side.r { transition-delay:.12s; }
#ch .pp-qs { padding:22px 20px 14px; }
#ch .pp-qs h5 { margin:0 2px 12px; font:650 19px/1.2 Figtree, sans-serif; display:flex; align-items:baseline; gap:8px; } #ch .pp-qs h5 small { font:500 15px Figtree, sans-serif; color:var(--ink3); }
#ch .pp-qs .list { position:relative; height:268px; }
#ch .pp-qs .q { position:absolute; left:0; right:0; top:0; height:84px; box-sizing:border-box; display:flex; gap:12px; align-items:flex-start; padding:10px 8px; border-radius:16px; transform:translateY(calc(var(--r) * 92px)); transition:transform .9s var(--pop) 1.5s, background .5s ease 1.5s; }
#ch .pp-qs .q p { margin:0; font:600 15.5px/1.3 Figtree, sans-serif; } #ch .pp-qs .q small { display:flex; align-items:center; gap:6px; margin-top:4px; font:500 13px Figtree, sans-serif; color:var(--ink3); }
#ch .pp-qs .q small em { font-style:normal; padding:2px 8px; border-radius:99px; background:#e7f1eb; color:var(--g); font-weight:650; }
#ch .pp-qs .up { flex:none; width:44px; padding:6px 0 5px; border-radius:12px; background:#efeff1; color:var(--ink); text-align:center; font:700 14px/1.2 Figtree, sans-serif; transition:background .4s ease .9s, color .4s ease .9s; }
#ch .pp-qs .up svg { display:block; width:12px; height:12px; margin:0 auto 2px; }
#ch .pp-qs .up .n { display:block; height:17px; overflow:hidden; } #ch .pp-qs .up .n i { display:block; height:17px; font-style:normal; transition:transform .6s var(--pop) .9s; }
#ch .pp-room.in .q.me { --r:0 !important; background:#f3f8f5; } #ch .pp-room.in .q.a { --r:1 !important; } #ch .pp-room.in .q.b { --r:2 !important; }
#ch .pp-room.in .q.me .up { background:var(--g); color:#fff; } #ch .pp-room.in .q.me .up .n i { transform:translateY(-17px); }
#ch .pp-rv { padding:20px; }
#ch .pp-rv .rvn { display:flex; align-items:center; gap:10px; font:650 15px/1.25 Figtree, sans-serif; color:var(--g); }
#ch .pp-rv .rvn img { width:30px; height:30px; border-radius:50%; object-fit:cover; }
#ch .pp-rv .bars { display:flex; gap:2.5px; align-items:center; height:14px; margin-left:auto; } #ch .pp-rv .bars i { width:3px; border-radius:2px; background:var(--g); height:6px; animation:ppSpeak 1s ease-in-out infinite; }
#ch .pp-rv .bars i:nth-child(2) { animation-delay:.18s; } #ch .pp-rv .bars i:nth-child(3) { animation-delay:.36s; }
@keyframes ppSpeak { 50% { height:14px; } }
#ch .pp-rv .page { margin:16px 0 14px; padding:20px 20px 22px; border-radius:12px; background:#fff; box-shadow:0 0 0 1px rgba(17,17,18,.08), 0 12px 24px -16px rgba(17,17,18,.35); }
#ch .pp-rv .page b { display:block; font:700 15px Figtree, sans-serif; padding-bottom:10px; border-bottom:1px solid var(--line); margin-bottom:10px; }
#ch .pp-rv .page u { display:block; position:relative; height:6px; margin-top:7px; border-radius:3px; background:#e3e3e7; width:var(--w); text-decoration:none; } #ch .pp-rv .page u.gap { background:none; height:4px; }
#ch .pp-rv .page u.hl { background:var(--g); }
#ch .pp-rv .page u.hl::after { content:''; position:absolute; inset:-6px -8px; border-radius:6px; background:rgba(15,92,59,.12); box-shadow:inset 0 0 0 1.5px rgba(15,92,59,.45); transform:scaleX(0); transform-origin:left; transition:transform .8s var(--pop) 1.1s; }
#ch .pp-room.in .page u.hl::after { transform:none; }
#ch .pp-rv .line { margin:0; font:500 15.5px/1.45 Figtree, sans-serif; color:var(--ink2); }
@media (max-width:900px) { #ch .pp-room { grid-template-columns:1fr; justify-items:center; } #ch .pp-room .cs-phone { order:-1; width:min(70vw, 280px); } #ch .pp-room .side.l, #ch .pp-room .side.r { justify-self:center; transform:translateY(24px); } }

/* 2 the flow, low fidelity: every screen is drawn with its real words, in grey */
#ch .pp-flowwrap { overflow-x:auto; padding:clamp(64px, 10vh, 92px) clamp(18px, 3vw, 44px) clamp(40px, 7vh, 64px); }
#ch .pp-flow { --w:clamp(132px, 11.3vw, 178px); --h:calc(var(--w) * 2.1); --gap:calc(var(--w) * .2); --lab:92px; --rg:40px; --half:calc(var(--h) / 2 + var(--lab) / 2 + var(--rg) / 2 + 5px); --ln:#bdbdc5; --k:#34343a; display:flex; gap:var(--gap); width:max-content; margin:0 auto; font-family:Inter, sans-serif; }
#ch .pp-flow .start { display:flex; gap:var(--gap); padding-top:var(--half); }
#ch .pp-flow .rows { display:flex; flex-direction:column; gap:var(--rg); }
#ch .pp-flow .row { display:flex; gap:var(--gap); position:relative; }
#ch .pp-flow .wf { position:relative; width:var(--w); opacity:0; transform:translateY(14px); transition:opacity .6s ease calc(var(--i) * 70ms), transform .8s var(--pop) calc(var(--i) * 70ms); }
#ch .pp-flow.in .wf { opacity:1; transform:none; }
#ch .pp-flow .fr { position:relative; height:var(--h); box-sizing:border-box; font-size:calc(var(--w) * .058); line-height:1.25; color:var(--k); padding:2.3em 1.15em 1.1em; border-radius:calc(var(--w) * .15); border:1.5px solid var(--ln); background:#fff; display:flex; flex-direction:column; gap:.75em; overflow:hidden; text-align:left; }
#ch .pp-flow .fr * { box-sizing:border-box; margin:0; font-style:normal; }
#ch .pp-flow .x, #ch .pp-flow .fr.v { background:linear-gradient(to top right, transparent calc(50% - .6px), #cdcdd4 calc(50% - .6px), #cdcdd4 calc(50% + .6px), transparent calc(50% + .6px)), linear-gradient(to bottom right, transparent calc(50% - .6px), #cdcdd4 calc(50% - .6px), #cdcdd4 calc(50% + .6px), transparent calc(50% + .6px)), #f0f0f3; }
#ch .pp-flow .x { border:1.2px solid var(--ln); border-radius:.9em; flex:none; }
#ch .pp-flow .t { font-weight:700; font-size:1.32em; line-height:1.15; letter-spacing:-.015em; }
#ch .pp-flow .s { color:#85858e; font-size:.86em; }
#ch .pp-flow .h { font-weight:650; font-size:.95em; }
#ch .pp-flow .sp { flex:1 1 auto; min-height:0; }
#ch .pp-flow .b { flex:none; border-radius:99px; background:#4c4c53; color:#fff; text-align:center; padding:.8em .5em; font-weight:600; font-size:.95em; }
#ch .pp-flow .b.o { background:#fff; color:var(--k); box-shadow:inset 0 0 0 1.2px var(--ln); }
#ch .pp-flow .b + .b { margin-top:-.2em; }
#ch .pp-flow .av { flex:none; width:2.1em; height:2.1em; border-radius:50%; border:1.2px solid var(--ln); background:#f0f0f3; } #ch .pp-flow .av.sq { border-radius:.55em; }
#ch .pp-flow .r { display:flex; align-items:center; gap:.6em; } #ch .pp-flow .r > div { flex:1 1 auto; min-width:0; } #ch .pp-flow .r b { display:block; font-weight:600; font-size:.92em; } #ch .pp-flow .r small { display:block; font-size:.78em; color:#85858e; }
#ch .pp-flow .pl { flex:none; padding:.35em .7em; border-radius:99px; background:#fff; box-shadow:inset 0 0 0 1.2px var(--ln); font-weight:600; font-size:.78em; white-space:nowrap; } #ch .pp-flow .pl.f { background:#4c4c53; color:#fff; box-shadow:none; }
#ch .pp-flow .ch { display:flex; gap:.4em; flex-wrap:wrap; }
#ch .pp-flow .g2 { display:grid; grid-template-columns:1fr 1fr; gap:.55em; } #ch .pp-flow .g2 span { height:3.7em; padding:.6em; border-radius:.8em; border:1.2px solid var(--ln); display:flex; align-items:flex-end; font-weight:600; font-size:.88em; } #ch .pp-flow .g2 span.on { border-color:var(--k); box-shadow:inset 0 0 0 1px var(--k); }
#ch .pp-flow .g4 { display:grid; grid-template-columns:repeat(4, 1fr); gap:.7em .3em; text-align:center; font-size:.68em; color:#85858e; } #ch .pp-flow .g4 .av { display:block; margin:0 auto .3em; width:2.9em; height:2.9em; }
#ch .pp-flow .in { border-radius:.7em; background:#f0f0f3; padding:.7em .8em; color:#85858e; font-size:.88em; flex:none; }
#ch .pp-flow .cd { border:1.2px solid var(--ln); border-radius:.9em; padding:.8em; background:#fff; } #ch .pp-flow .cd b { display:block; font-weight:650; font-size:.98em; margin-bottom:.3em; } #ch .pp-flow .cd small { display:block; font-size:.8em; color:#85858e; line-height:1.3; }
#ch .pp-flow .cp { align-self:center; text-align:center; padding:.3em .6em; border-radius:.4em; background:#4c4c53; color:#fff; font-weight:600; font-size:.86em; line-height:1.35; }
#ch .pp-flow .ct { font-size:.8em; line-height:1.5; } #ch .pp-flow .ct b { font-weight:650; margin-right:.3em; }
#ch .pp-flow .sh { margin:0 -1.15em -1.1em; padding:1em 1.15em 1.1em; background:#fff; border-top:1.2px solid var(--ln); border-radius:1.4em 1.4em 0 0; display:flex; flex-direction:column; gap:.7em; }
#ch .pp-flow .vt { flex:none; width:2.3em; padding:.3em 0; border-radius:.55em; background:#f0f0f3; text-align:center; font-weight:700; font-size:.8em; } #ch .pp-flow .vt.f { background:#4c4c53; color:#fff; }
#ch .pp-flow .cd6 { display:grid; grid-template-columns:repeat(6, 1fr); gap:.35em; } #ch .pp-flow .cd6 i { height:2.4em; border-radius:.5em; background:#f0f0f3; }
#ch .pp-flow .sg { display:grid; grid-template-columns:.8fr 1.2fr; gap:.3em; font-size:.7em; white-space:nowrap; font-weight:600; text-align:center; } #ch .pp-flow .sg span { padding:.6em .2em; border-radius:99px; box-shadow:inset 0 0 0 1.2px var(--ln); background:#fff; } #ch .pp-flow .sg span.on { background:#4c4c53; color:#fff; box-shadow:none; }
#ch .pp-flow .tb { display:flex; align-items:center; gap:.5em; margin-top:auto; } #ch .pp-flow .tb div { flex:1; display:flex; justify-content:space-around; padding:.7em .3em; border-radius:99px; box-shadow:inset 0 0 0 1.2px var(--ln); font-size:.7em; font-weight:600; color:#85858e; } #ch .pp-flow .tb div b { color:var(--k); } #ch .pp-flow .tb > i { flex:none; width:2.9em; height:2.9em; border-radius:50%; background:#4c4c53; }
#ch .pp-flow .pg { align-self:flex-end; width:3.2em; height:4.2em; border-radius:.3em; background:repeating-linear-gradient(180deg, transparent 0 .42em, #d6d6dc .42em .58em) content-box, #fff; padding:.5em .4em; border:1.2px solid var(--ln); flex:none; }
#ch .pp-flow .nb { font-weight:700; font-size:2em; line-height:1; letter-spacing:-.03em; } 
#ch .pp-flow .wf p { height:var(--lab); margin:12px -4px 0; text-align:left; font:500 13px/1.38 Inter, sans-serif !important; letter-spacing:0 !important; color:#6e6e73; } #ch .pp-flow .wf p b { display:block; font-weight:600; color:#1d1d1f; }
#ch .pp-flow .wf + .wf::before, #ch .pp-flow .start .wf:last-child::after { content:''; position:absolute; top:calc(var(--h) / 2); height:1.5px; background:var(--ln); transform:scaleX(0); transform-origin:left; transition:transform .5s ease calc(var(--i) * 70ms + 80ms); }
#ch .pp-flow .wf + .wf::before { right:100%; width:var(--gap); } #ch .pp-flow .start .wf:last-child::after { left:100%; width:calc(var(--gap) / 2); transition-delay:.2s; }
#ch .pp-flow.in .wf + .wf::before, #ch .pp-flow.in .start .wf:last-child::after { transform:none; }
#ch .pp-flow .row::before { content:''; position:absolute; right:100%; width:calc(var(--gap) / 2); height:var(--half); border:1.5px solid var(--ln); border-right:0; box-sizing:border-box; opacity:0; transition:opacity .6s ease .32s; }
#ch .pp-flow .row.s::before { top:calc(var(--h) / 2); border-bottom:0; border-radius:12px 0 0 0; } #ch .pp-flow .row.p::before { top:calc(var(--h) / 2 - var(--half) + 1.5px); border-top:0; border-radius:0 0 0 12px; }
#ch .pp-flow.in .row::before { opacity:1; }
#ch .pp-flow .row h5 { position:absolute; left:0; margin:0; font:600 clamp(14px, 1.1vw, 17px)/1 Inter, sans-serif; letter-spacing:-.01em; color:#1d1d1f; white-space:nowrap; } #ch .pp-flow .row.s h5 { bottom:calc(100% + 14px); } #ch .pp-flow .row.p h5 { top:calc(100% + 2px); }

/* 3 before and after */
#ch .pp-ba .sw { display:inline-grid; grid-template-columns:1fr 1fr; padding:4px; border-radius:99px; background:#efeff1; position:relative; }
#ch .pp-ba .sw button { position:relative; z-index:1; border:0; background:none; padding:11px 22px; border-radius:99px; font:600 15px/1 Inter, sans-serif; color:#6e6e73; cursor:pointer; transition:color .3s; white-space:nowrap; }
#ch .pp-ba .sw i { position:absolute; top:4px; bottom:4px; left:4px; width:calc(50% - 4px); border-radius:99px; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.14); transition:transform .5s var(--pop); }
#ch .pp-ba.after .sw i { transform:translateX(100%); }
#ch .pp-ba:not(.after) .sw button:nth-of-type(1), #ch .pp-ba.after .sw button:nth-of-type(2) { color:#1d1d1f; }
#ch .pp-ba .three { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:clamp(16px, 2vw, 32px); margin-top:4vh; }
#ch .pp-ba figure { margin:0; } #ch .pp-ba .stage { padding:clamp(28px, 6vh, 56px) 0; border-radius:28px; background:#f5f5f7; }
#ch .pp-ba .cs-phone { width:min(66%, 290px); }
#ch .pp-ba .scr { position:relative; } #ch .pp-ba .scr img { position:absolute; inset:0; }
#ch .pp-ba .scr img.af { clip-path:inset(0 0 0 100%); transition:clip-path 1s cubic-bezier(.6,0,.2,1) calc(var(--i) * 130ms); }
#ch .pp-ba .scr s { position:absolute; top:0; bottom:0; left:100%; width:2px; margin-left:-1px; background:#fff; box-shadow:0 0 0 1px rgba(17,17,18,.1), 0 0 18px rgba(0,0,0,.3); transition:left 1s cubic-bezier(.6,0,.2,1) calc(var(--i) * 130ms), opacity .3s ease; opacity:0; }
#ch .pp-ba.after .scr img.af { clip-path:inset(0); } #ch .pp-ba.after .scr s { left:0; } #ch .pp-ba.moving .scr s { opacity:1; }
#ch .pp-ba figcaption { padding:22px 4px 0; } #ch .pp-ba figcaption h4 { margin:0 0 8px; font:600 clamp(19px, 1.5vw, 23px)/1.2 Inter, sans-serif; letter-spacing:-.02em; color:#1d1d1f; }
#ch .pp-ba figcaption p { margin:0; font:500 clamp(15px, 1.1vw, 17px)/1.5 Inter, sans-serif; color:#424245; }
@media (max-width:820px) { #ch .pp-ba .three { grid-template-columns:1fr; gap:7vh; }  #ch .pp-ba .sw button { padding:11px 13px; font-size:14px; } }

/* 4 the roadmap */
#ch .pp-road { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:0 4vw; position:relative; padding-top:38px; margin-top:8vh; font-family:Inter, sans-serif; }
#ch .pp-road::before { content:''; position:absolute; left:0; right:0; top:7px; height:1.5px; background:#d2d2d7; transform:scaleX(0); transform-origin:left; transition:transform 1.4s cubic-bezier(.5,0,.2,1); } #ch .pp-road.in::before { transform:none; }
#ch .pp-road > div { position:relative; opacity:0; transform:translateY(14px); transition:opacity .7s ease calc(var(--i) * .28s + .15s), transform .9s var(--pop) calc(var(--i) * .28s + .15s); } #ch .pp-road.in > div { opacity:1; transform:none; }
#ch .pp-road > div::before { content:''; position:absolute; left:0; top:-38px; width:15px; height:15px; border-radius:50%; background:#fff; box-shadow:inset 0 0 0 1.5px #a1a1a6; } #ch .pp-road > div.cur::before { background:var(--g); box-shadow:0 0 0 5px rgba(15,92,59,.14); }
#ch .pp-road h4 { margin:0 0 16px; font:600 clamp(24px, 2.2vw, 34px)/1.1 Inter, sans-serif; letter-spacing:-.03em; color:#1d1d1f; }
#ch .pp-road p { margin:0 0 .8em; font:500 clamp(16px, 1.2vw, 19px)/1.5 Inter, sans-serif; color:#424245; }
@media (max-width:760px) { #ch .pp-road { grid-template-columns:1fr; gap:6vh 0; padding-top:0; padding-left:30px; } #ch .pp-road::before { left:7px; right:auto; top:0; bottom:0; width:1.5px; height:auto; transform:scaleY(0); transform-origin:top; } #ch .pp-road > div::before { left:-30px; top:8px; } }
@media (prefers-reduced-motion:reduce) { #ch .pp *, #ch .pp *::before, #ch .pp *::after { transition:none !important; animation:none !important; } }
</style>`

// 1 the room: the live room in the phone, with the question list and the resume review lifted out beside it
const q = (cls, r, n, text, who, extra = '') => `<div class="q ${cls}" style="--r:${r}"><div class="up">${UP}<span class="n"><i>${n}</i>${cls === 'me' ? `<i>${n + 1}</i>` : ''}</span></div><div><p>${text}</p><small>${who}${extra}</small></div></div>`
const room = CSS + `<div class="pp pp-room">
  <div class="side l pp-card pp-qs"><h5>Questions <small>3</small></h5><div class="list">
    ${q('a', 0, 13, 'Should I list hackathons if I didn’t win?', 'Mia')}${q('b', 1, 12, 'Is it bad to have only one internship?', 'Kai')}${q('me', 2, 13, 'Does my resume read as ready for a new-grad role?', 'You', '<em>Resume attached</em>')}
  </div></div>
  ${phone(`<video src="m/cs/prep/host.mp4" muted loop playsinline autoplay preload="metadata"></video><div class="ov"><div class="who"><img src="m/cs/prep/host-face.jpg" alt=""><div><span>Hannah Novak ${VER}</span><small>Stripe</small></div><b class="fol">Follow</b></div><div class="st"><b class="lv"><i></i>LIVE</b><b>1,264</b><b>2 open roles</b></div><p class="cap"><span>So the first pass on a new-grad resume takes about ninety seconds.</span></p><div class="ask">Ask Hannah a question</div></div>`)}
  <div class="side r pp-card pp-rv"><div class="rvn"><img src="m/cs/prep/host-face.jpg" alt=""><span>Hannah is reviewing your resume</span><span class="bars"><i></i><i></i><i></i></span></div>
    <div class="page"><b>Alex Chen</b>${[70, 92, 84, 58, 0, 40, 88, 76, 64, 0, 36, 80, 90].map((w, i) => w ? `<u class="${i === 6 ? 'hl' : ''}" style="--w:${w}%"></u>` : '<u class="gap"></u>').join('')}</div>
    <p class="line">“Your bullets say what you worked on. Say what changed because of you.”</p></div>
</div>`

// 2 the flow at low fidelity. Each screen carries its real words in grey: x is a picture or the camera, a filled pill is the main action.
const wf = (label, note, body, i, v) => `<div class="wf" style="--i:${i}"><div class="fr${v ? ' v' : ''}">${body}</div><p><b>${label}</b>${note}</p></div>`
const rw = (a, b, c, right = '', sq) => `<div class="r"><i class="av${sq ? ' sq' : ''}"></i><div><b>${a}</b>${b ? `<small>${b}</small>` : ''}</div>${right}</div>`
const qr = (text, who, n, f) => `<div class="r"><div><b>${text}</b><small>${who}</small></div><span class="vt${f ? ' f' : ''}">${n}</span></div>`
const top = (name, co) => `${rw(name, co, 0, '<span class="pl">Follow</span>')}<div class="ch"><span class="pl f">LIVE</span><span class="pl">1,264</span><span class="pl">2 open roles</span></div>`
const seeker = [
  ['What you’re looking for', 'The fields you pick are saved to your profile.', `<div class="t">What are you looking for?</div><div class="s">Pick as many as you like.</div><div class="g2"><span class="on">Engineering</span><span>Product</span><span>Design</span><span>Data</span><span>Finance</span><span>Consulting</span></div><div class="sp"></div><div class="b">Continue</div>`],
  ['Live', 'Home is a short list that ends. It is not a feed.', `<div class="t">Live</div><div class="ch"><span class="pl f">All</span><span class="pl">Recruiters</span><span class="pl">In the job</span></div><div class="x" style="height:9.5em; padding:.6em"><span class="pl f">LIVE</span></div>${rw('What we actually screen for in a new-grad resume', 'Hannah Novak, Stripe')}<div class="h">Starting soon</div><div class="cd"><small>In 22 min</small><b style="margin:.2em 0 0">My new-grad loop at Stripe</b></div><div class="tb"><div><b>Live</b><span>Schedule</span><span>Companies</span></div><i></i></div>`],
  ['The live room', 'The host fills the screen and chat sits over the bottom.', `${top('Hannah Novak', 'Stripe')}<div class="sp"></div><div class="cp">So the first pass on a new-grad resume takes about ninety seconds.</div><div class="ct"><b>Kai</b>this is so helpful<br><b>Nora</b>is this being recorded?</div><div class="r"><div class="in" style="border-radius:99px; background:#fff">Say something</div><i class="av" style="background:#fff"></i></div>`, 1],
  ['Questions', 'Anyone can upvote. The top question is answered next.', `${rw('Hannah Novak', 'Stripe')}<div class="sp"></div><div class="sh"><div class="t">Questions</div><div class="ch"><span class="pl f">Top</span><span class="pl">New</span></div>${qr('Is the hours thing exaggerated?', 'Ananya', 4)}${qr('Can you switch from trading to research later?', 'Laura', 2)}${qr('Can you look at my resume before I apply?', 'Your question, resume attached', 1, 1)}<div class="in" style="border-radius:99px">Ask a question</div></div>`, 1],
  ['Your resume, reviewed', 'When the question comes up, the host reads the resume on screen.', `${top('Hannah Novak', 'Stripe')}<div class="cd"><div class="r" style="align-items:flex-start"><div><small>Hannah is reviewing your resume</small><b style="margin-top:.4em">Can you look at my resume before I apply?</b><small>You asked this</small></div><i class="pg"></i></div></div><div class="sp"></div><div class="ct"><b>Leo</b>okay that makes sense<br><b>Hana</b>writing that down</div><div class="r"><div class="in" style="border-radius:99px; background:#fff">Say something</div><i class="av" style="background:#fff"></i></div>`, 1],
]
const pro = [
  ['Where you work', 'Every host shows an employer and a title.', `<div class="t">Where do you work?</div><div class="s">Hosts show their employer, and we check it with your work email next.</div><div class="g4">${['Airbnb', 'Figma', 'Goldman', 'Jane Street', 'McKinsey', 'Notion', 'Ramp', 'Stripe'].map(n => `<span><i class="av sq"></i>${n}</span>`).join('')}</div><div class="h">Your title</div><div class="in">Software Engineer</div><div class="sp"></div><div class="b">Continue</div>`],
  ['Verify your work email', 'A code sent to the work address earns the green badge.', `<div class="t">Verify your work email</div><div class="s">Viewers see a badge once you’re verified.</div>${rw('Software Engineer', 'Stripe', 0, '', 1)}<div class="in">alex@stripe.com</div><div class="s">Enter the 6-digit code we sent.</div><div class="cd6"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="sp"></div><div class="b">Verify</div>`],
  ['Camera and a title', 'You see yourself first and type the title on the picture.', `${rw('Alex', 'Stripe')}<div class="t">Intern applications, open Q&amp;A</div><div class="s">29 of 80</div><div class="sp"></div><div class="h">You’re talking as</div><div class="sg"><span class="on">A recruiter</span><span>Someone in the job</span></div><div class="r in" style="background:#fff"><div>Pin open roles</div>None</div><div class="b o">Go live</div>`, 1],
  ['Live, with questions', 'Questions arrive most upvoted first. One tap answers the top one.', `<div class="ch"><span class="pl f">LIVE</span><span class="pl">312</span></div><div class="sp"></div><div class="sh"><div class="t">Questions</div>${qr('How technical is the first screen?', 'Mia', 9).replace('</div><span', '</div><span class="pl f">Answer</span><span')}${qr('Do you sponsor visas for new grads?', 'Raj', 6)}${qr('Does a referral change anything?', 'Emma', 3)}<div class="b o">End session</div></div>`, 1],
  ['Your channel', 'Followers and each past session, with its answered questions.', `${rw('Alex', 'Software Engineer at Stripe')}<div class="cd"><div class="r"><span class="nb">9</span><div><b>followers</b><small>+9 from your last session</small></div></div></div><div class="b">Go live</div><div class="h">Your sessions</div><div class="cd"><small>Today, 24 min</small><b style="margin:.2em 0 .3em">Intern applications, open Q&amp;A</b><small>312 at peak, 3 of 7 questions answered</small></div><div class="s">1&nbsp; How technical is the first screen?<br>2&nbsp; Do you sponsor visas for new grads?</div>`],
]
const flow = `<div class="pp pp-tile pp-flowwrap"><div class="pp pp-flow">
  <div class="start">${wf('How will you use Prep?', 'One question decides which screens follow.', `<div class="t">How will you use Prep?</div><div class="s">You can switch later.</div><div class="cd"><b>I’m looking for a job</b><small>Join live sessions, ask questions, and get feedback on your resume.</small></div><div class="cd"><b>I’m a professional</b><small>Host live sessions for people applying to your field, and grow your following.</small></div>`, 0)}</div>
  <div class="rows"><div class="row s"><h5>Looking for a job</h5>${seeker.map((x, i) => wf(x[0], x[1], x[2], i + 2, x[3])).join('')}</div>
  <div class="row p"><h5>Professional</h5>${pro.map((x, i) => wf(x[0], x[1], x[2], i + 2, x[3])).join('')}</div></div>
</div></div>`

// 3 before and after: the October website and the December phone app, one switch for all three
const pair = (k, i, h, p) => `<figure><div class="stage">${phone(`<img src="m/cs/prep/ba/${k}-before.webp" alt="${h}, before" loading="lazy"><img class="af" src="m/cs/prep/ba/${k}-after.webp" alt="${h}, after" loading="lazy" style="--i:${i}"><s style="--i:${i}"></s>`)}</div><figcaption><h4>${h}</h4><p>${p}</p></figcaption></figure>`
const ba = `<div class="pp pp-ba"><div class="sw"><i></i><button type="button" data-v="0">Website, October</button><button type="button" data-v="1">Phone app, December</button></div><div class="three">
  ${pair('home', 0, 'Real people in place of illustrations', 'Every host was the same faceless figure in a pastel room. Hosts are now real footage, so each live room looks like someone is there.')}
  ${pair('room', 1, 'The video fills the screen', 'The room was a video card with a list under it, like a webinar. The host now fills the screen, chat drifts over the bottom and questions open in a sheet.')}
  ${pair('golive', 2, 'The camera is the screen', 'Going live was a form. Now you see yourself first, type the title on top of the picture and press one button.')}
</div></div>`

// 4 the roadmap
const road = `<div class="pp pp-road">
  <div class="cur" style="--i:0"><h4>Now</h4><p>A coded prototype of both sides of the room, with a tour that plays itself.</p><p>Every count, question and vote comes from one simulation.</p></div>
  <div style="--i:1"><h4>Next</h4><p>One evening with a campus career centre: one recruiter and real students.</p><p>See whether people stay for questions that aren’t their own.</p></div>
  <div style="--i:2"><h4>Later</h4><p>Real video and real work-email checks in place of the simulation.</p><p>A first company hosting on its own schedule.</p></div>
</div>`

window.PREP_X = { room, flow, ba, road }
})()
