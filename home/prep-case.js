// Prep's case study: five drawn sections (the room, the flow at low fidelity, before and after, the brand, the roadmap).
// Each is an html block in cases.js. A section gets .in the first time it is reached (detail2.js), which plays its motion once.
;(() => {
const ICON = `<svg class="pp-ic" viewBox="0 0 120 120" role="img" aria-label="Prep" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ppi0" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="120"><stop stop-color="#5cc08c"></stop><stop offset=".44" stop-color="#1b7d4f"></stop><stop offset="1" stop-color="#0b5133"></stop></linearGradient><radialGradient id="ppi1" gradientUnits="userSpaceOnUse" cx="66" cy="130" r="74"><stop stop-color="#a6f2c8" stop-opacity=".75"></stop><stop offset="1" stop-color="#a6f2c8" stop-opacity="0"></stop></radialGradient><radialGradient id="ppi2" gradientUnits="userSpaceOnUse" cx="34" cy="-6" r="102"><stop stop-color="#fff" stop-opacity=".5"></stop><stop offset=".6" stop-color="#fff" stop-opacity="0"></stop></radialGradient><linearGradient id="ppi3" gradientUnits="userSpaceOnUse" x1="0" y1="26" x2="0" y2="92"><stop stop-color="#ffffff"></stop><stop offset="1" stop-color="#e6f6ed"></stop></linearGradient><clipPath id="ppi4"><rect width="120" height="120" rx="27.6"></rect></clipPath><filter id="ppi5" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.9"></feGaussianBlur></filter><filter id="ppi6" x="-40%" y="-60%" width="180%" height="220%"><feComponentTransfer in="SourceAlpha"><feFuncA type="table" tableValues="1 0"></feFuncA></feComponentTransfer><feGaussianBlur stdDeviation=".75"></feGaussianBlur><feOffset dy="1.2" result="sh"></feOffset><feFlood flood-color="#053a22" flood-opacity=".4"></feFlood><feComposite in2="sh" operator="in"></feComposite><feComposite in2="SourceAlpha" operator="in" result="inner"></feComposite><feMerge><feMergeNode in="SourceGraphic"></feMergeNode><feMergeNode in="inner"></feMergeNode></feMerge></filter><filter id="ppi7" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2.4" stdDeviation="2.4" flood-color="#053a22" flood-opacity=".42"></feDropShadow></filter></defs><g class="i-tile" clip-path="url(#ppi4)"><rect width="120" height="120" fill="url(#ppi0)"></rect><rect width="120" height="120" fill="url(#ppi1)"></rect><rect width="120" height="120" fill="url(#ppi2)"></rect><rect x="2.2" y="2.2" width="115.6" height="115.6" rx="25.8" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4.1" filter="url(#ppi5)"></rect></g><g transform="translate(0 2.5)"><g class="i-mug"><g filter="url(#ppi7)"><path d="M39.5 48h34a5 5 0 0 1 5 5v22a15 15 0 0 1-15 15h-14a15 15 0 0 1-15-15V53a5 5 0 0 1 5-5Z" fill="url(#ppi3)"></path><path d="M77 58a8 10 0 0 1 0 20" fill="none" stroke="url(#ppi3)" stroke-width="6.5"></path><path class="i-st" pathLength="1" d="M49.5 41.5C43.6 38.7 55.4 35.3 49.5 32.5" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="5.8" stroke-linecap="round" stroke-linejoin="round"></path><path class="i-st b" pathLength="1" d="M63.5 41.5C57.6 38.7 69.4 35.3 63.5 32.5" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="5.8" stroke-linecap="round" stroke-linejoin="round"></path></g><g class="i-sm" fill="none" stroke-width="3.6" stroke-linecap="round" filter="url(#ppi6)"><path d="M48.5 57.5q8 7.2 16 0" stroke="url(#ppi0)"></path><path d="M48.5 57.5q8 7.2 16 0" stroke="url(#ppi1)"></path><path d="M48.5 57.5q8 7.2 16 0" stroke="url(#ppi2)"></path></g></g></g></svg>`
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

/* 2 the flow, low fidelity */
#ch .pp-flowwrap { overflow-x:auto; padding:clamp(64px, 10vh, 92px) clamp(18px, 3vw, 44px) clamp(48px, 8vh, 72px); }
#ch .pp-flow { --w:clamp(70px, 7.4vw, 112px); --h:calc(var(--w) * 2.08); --gap:calc(var(--w) * .34); --lab:44px; --rg:36px; --half:calc(var(--h) / 2 + var(--lab) / 2 + var(--rg) / 2 + 5px); display:flex; gap:var(--gap); width:max-content; margin:0 auto; font-family:Inter, sans-serif; }
#ch .pp-flow .start { display:flex; gap:var(--gap); padding-top:var(--half); }
#ch .pp-flow .rows { display:flex; flex-direction:column; gap:var(--rg); }
#ch .pp-flow .row { display:flex; gap:var(--gap); position:relative; }
#ch .pp-flow .wf { position:relative; width:var(--w); opacity:0; transform:translateY(14px); transition:opacity .6s ease calc(var(--i) * 70ms), transform .8s var(--pop) calc(var(--i) * 70ms); }
#ch .pp-flow.in .wf { opacity:1; transform:none; }
#ch .pp-flow .fr { height:var(--h); box-sizing:border-box; padding:calc(var(--w) * .16) calc(var(--w) * .1) calc(var(--w) * .1); border-radius:calc(var(--w) * .17); border:1.5px solid #c4c4cb; background:#fff; display:flex; flex-direction:column; gap:calc(var(--w) * .06); overflow:hidden; }
#ch .pp-flow .fr > i { flex:none; display:block; border-radius:calc(var(--w) * .035); background:#e4e4e9; }
#ch .pp-flow .fr.dk { background:#cfcfd6; border-color:#b4b4bc; } #ch .pp-flow .fr.dk > i { background:rgba(255,255,255,.9); }
#ch .pp-flow .fr > .T { height:calc(var(--w) * .1); width:62%; background:#b9b9c1; } #ch .pp-flow .fr > .L { height:calc(var(--w) * .05); width:88%; } #ch .pp-flow .fr > .S { height:calc(var(--w) * .05); width:54%; }
#ch .pp-flow .fr > .I { height:calc(var(--w) * .58); border-radius:calc(var(--w) * .08); } #ch .pp-flow .fr > .I2 { height:calc(var(--w) * .34); border-radius:calc(var(--w) * .08); }
#ch .pp-flow .fr > .B { height:calc(var(--w) * .17); border-radius:99px; background:#8a8a93; margin-top:auto; } #ch .pp-flow .fr > .B + .B { margin-top:0; background:#e4e4e9; } #ch .pp-flow .fr.dk > .B { background:#fff; }
#ch .pp-flow .fr > .R { height:calc(var(--w) * .17); border-radius:calc(var(--w) * .05); background:linear-gradient(90deg, #c4c4cb 0 20%, #fff 20% 27%, #e4e4e9 27%); } #ch .pp-flow .fr.dk > .R { background:linear-gradient(90deg, #fff 0 20%, transparent 20% 27%, rgba(255,255,255,.9) 27%); }
#ch .pp-flow .fr > .C { height:calc(var(--w) * .12); width:80%; border-radius:99px; background:linear-gradient(90deg, #b9b9c1 0 46%, #fff 46% 54%, #e4e4e9 54%); } #ch .pp-flow .fr.dk > .C { background:linear-gradient(90deg, #fff 0 46%, transparent 46% 54%, rgba(255,255,255,.6) 54%); }
#ch .pp-flow .fr > .O { width:calc(var(--w) * .34); height:calc(var(--w) * .34); border-radius:calc(var(--w) * .09); align-self:center; background:#b9b9c1; margin-bottom:calc(var(--w) * .05); }
#ch .pp-flow .fr > .D { height:calc(var(--w) * .16); width:76%; align-self:center; background:repeating-linear-gradient(90deg, #c4c4cb 0 20%, transparent 20% 26.6%); border-radius:0; margin-top:calc(var(--w) * .08); }
#ch .pp-flow .fr > .P { height:calc(var(--w) * .62); width:48%; align-self:center; background:#fff !important; border-radius:calc(var(--w) * .04); box-shadow:0 0 0 1.5px #b4b4bc; }
#ch .pp-flow .fr > .G { flex:1 1 auto; background:none !important; }
#ch .pp-flow .wf p { height:var(--lab); margin:10px -8px 0; text-align:center; font:500 clamp(11px, .9vw, 13px)/1.3 Inter, sans-serif; color:#424245; }
#ch .pp-flow .wf + .wf::before, #ch .pp-flow .start .wf:last-child::after { content:''; position:absolute; top:calc(var(--h) / 2); height:1.5px; background:#b4b4bc; transform:scaleX(0); transform-origin:left; transition:transform .5s ease calc(var(--i) * 70ms + 80ms); }
#ch .pp-flow .wf + .wf::before { right:100%; width:var(--gap); } #ch .pp-flow .start .wf:last-child::after { left:100%; width:calc(var(--gap) / 2); transition-delay:.2s; }
#ch .pp-flow.in .wf + .wf::before, #ch .pp-flow.in .start .wf:last-child::after { transform:none; }
#ch .pp-flow .row::before { content:''; position:absolute; right:100%; width:calc(var(--gap) / 2); height:var(--half); border:1.5px solid #b4b4bc; border-right:0; box-sizing:border-box; opacity:0; transition:opacity .6s ease .32s; }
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

/* 4 the brand */
#ch .pp-brand { display:grid; grid-template-columns:repeat(12, minmax(0,1fr)); gap:16px; }
#ch .pp-brand > div { border-radius:28px; background:#f5f5f7; position:relative; overflow:hidden; box-sizing:border-box; }
#ch .pp-brand .mark { grid-column:span 5; grid-row:span 2; min-height:min(68vh, 620px); display:grid; place-items:center; background:radial-gradient(120% 60% at 50% 112%, rgba(166,242,200,.5), transparent 60%), linear-gradient(180deg, #187a50 0%, #0f5c3b 52%, #0b4a2f 100%); }
#ch .pp-brand .mark .pp-ic { width:46%; height:auto; overflow:visible; filter:drop-shadow(0 34px 38px rgba(3,40,24,.5)) drop-shadow(0 4px 8px rgba(3,40,24,.3)); }
#ch .pp-brand .mark h5 { position:absolute; left:32px; bottom:26px; margin:0; font:650 clamp(30px, 3vw, 46px)/1 Figtree, sans-serif; letter-spacing:-.03em; color:#fff; }
#ch .pp-ic .i-tile { transform-box:fill-box; transform-origin:center; transform:scale(.82); opacity:0; transition:transform 1s var(--pop), opacity .5s ease; }
#ch .pp-ic .i-mug { transform:translateY(9px); opacity:0; transition:transform .9s var(--pop) .3s, opacity .5s ease .3s; }
#ch .pp-ic .i-st { stroke-dasharray:1; stroke-dashoffset:1; transition:stroke-dashoffset .6s ease .8s; } #ch .pp-ic .i-st.b { transition-delay:.92s; }
#ch .pp-ic .i-sm { opacity:0; transition:opacity .5s ease 1.2s; }
#ch .pp-brand.in .pp-ic .i-tile, #ch .pp-brand.in .pp-ic .i-mug { transform:none; opacity:1; } #ch .pp-brand.in .pp-ic .i-st { stroke-dashoffset:0; } #ch .pp-brand.in .pp-ic .i-sm { opacity:1; }
#ch .pp-brand .cols { grid-column:span 7; display:grid; grid-template-columns:1.7fr 1fr 1fr .8fr; gap:10px; padding:16px; min-height:250px; }
#ch .pp-brand .cols div { border-radius:16px; padding:16px; display:flex; flex-direction:column; justify-content:flex-end; transform:translateY(16px); opacity:0; transition:transform .8s var(--pop) calc(var(--i) * 80ms + .2s), opacity .6s ease calc(var(--i) * 80ms + .2s); }
#ch .pp-brand.in .cols div { transform:none; opacity:1; }
#ch .pp-brand .cols b { font:650 17px/1.2 Figtree, sans-serif; } #ch .pp-brand .cols span { margin-top:4px; font:500 13.5px/1.35 Figtree, sans-serif; opacity:.82; }
#ch .pp-brand .type { grid-column:span 7; padding:30px 32px; display:grid; grid-template-columns:auto 1fr; gap:4vw; align-items:end; }
#ch .pp-brand .type .aa { font:650 clamp(90px, 11vw, 168px)/.82 Figtree, sans-serif; letter-spacing:-.05em; }
#ch .pp-brand .type p { margin:0; font:650 clamp(22px, 2.2vw, 34px)/1.12 Figtree, sans-serif; letter-spacing:-.02em; } #ch .pp-brand .type small { display:block; margin-bottom:12px; font:500 15px Figtree, sans-serif; color:var(--ink2); letter-spacing:0; }
#ch .pp-brand .logos { grid-column:span 7; padding:30px 32px; } #ch .pp-brand .logos .rw { display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:clamp(8px, 1vw, 14px); container-type:inline-size; }
#ch .pp-brand .logos .lg { --s:calc((100cqw - 7 * clamp(8px, 1vw, 14px)) / 8); width:100%; aspect-ratio:1; border-radius:26%; background:var(--bg); padding:calc(var(--s) * var(--pad)); box-sizing:border-box; overflow:hidden; transform:scale(.6); opacity:0; transition:transform .7s var(--pop) calc(var(--i) * 55ms), opacity .4s ease calc(var(--i) * 55ms); }
#ch .pp-brand .logos .lg.w { box-shadow:inset 0 0 0 1px rgba(17,17,18,.08); } #ch .pp-brand .logos .lg img { display:block; width:100%; height:100%; object-fit:contain; }
#ch .pp-brand.in .logos .lg { transform:none; opacity:1; }
#ch .pp-brand .logos p { margin:20px 0 0; max-width:30em; font:500 16px/1.45 Figtree, sans-serif; color:var(--ink2); }
#ch .pp-brand .ui { grid-column:span 5; padding:30px 32px; display:flex; flex-wrap:wrap; gap:16px 14px; align-items:center; align-content:center; justify-content:center; }
#ch .pp-brand .ui .lv { display:inline-flex; align-items:center; gap:6px; padding:7px 12px; border-radius:99px; background:#e5484d; color:#fff; font:700 13px/1 Figtree, sans-serif; letter-spacing:.04em; } #ch .pp-brand .ui .lv i { width:7px; height:7px; border-radius:50%; background:#fff; animation:ppBreathe 2.4s ease-in-out infinite; }
#ch .pp-brand .ui .btn { border:0; cursor:pointer; padding:15px 26px; border-radius:99px; color:#fff; font:650 16px/1 Figtree, sans-serif; background:linear-gradient(180deg, #187a50, #0d5536); box-shadow:inset 0 1px 0 rgba(255,255,255,.22), 0 10px 22px -14px rgba(15,92,59,.85); transition:transform .18s ease; } #ch .pp-brand .ui .btn:active, #ch .pp-brand .ui .fo:active { transform:scale(.96); }
#ch .pp-brand .ui .fo { border:0; cursor:pointer; height:40px; padding:0 18px; border-radius:99px; background:#111112; color:#fff; font:650 15px/1 Figtree, sans-serif; overflow:hidden; transition:transform .18s ease, background .3s, color .3s; } #ch .pp-brand .ui .fo span { display:block; height:40px; line-height:40px; transition:transform .45s var(--pop); }
#ch .pp-brand .ui .fo.on { background:#e7f1eb; color:var(--g); } #ch .pp-brand .ui .fo.on span { transform:translateY(-40px); }
#ch .pp-brand .ui .nm { display:inline-flex; align-items:center; gap:6px; font:650 17px/1 Figtree, sans-serif; }
#ch .pp-brand .ui .upc { display:inline-block; width:48px; padding:7px 0 6px; border-radius:13px; background:var(--g); color:#fff; text-align:center; font:700 15px/1.2 Figtree, sans-serif; } #ch .pp-brand .ui .upc svg { display:block; width:12px; height:12px; margin:0 auto 2px; }
@media (max-width:900px) { #ch .pp-brand > div { grid-column:1 / -1 !important; } #ch .pp-brand .mark { min-height:52vh; } #ch .pp-brand .cols { grid-template-columns:1fr 1fr; } #ch .pp-brand .logos .rw { grid-template-columns:repeat(4, minmax(0,1fr)); } #ch .pp-brand .logos .lg { --s:calc((100cqw - 3 * clamp(8px, 1vw, 14px)) / 4); } #ch .pp-brand .cols div { min-height:110px; } #ch .pp-brand .type { grid-template-columns:1fr; } }

/* 5 the roadmap */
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

// 2 the flow at low fidelity. Each screen is a few grey blocks: T title, L line, S short line, I picture, I2 small picture,
//   R list row, C chips, B button, O icon, D code boxes, P page, G gap. A dark frame is a screen the camera fills.
const wf = (label, spec, i, dk) => `<div class="wf" style="--i:${i}"><div class="fr${dk ? ' dk' : ''}">${spec.split(' ').map(k => `<i class="${k}"></i>`).join('')}</div><p>${label}</p></div>`
const seeker = [['What you’re looking for', 'T S C C C B'], ['Companies to follow', 'T S R R R R B'], ['Live now', 'T C I R R'], ['The live room', 'S C G L L B', 1], ['Ask, with your resume', 'T R R S B'], ['Your resume, reviewed', 'S G P L B', 1]]
const pro = [['Where you work', 'T S R L L B'], ['A code to your work email', 'T S D G B'], ['Camera and a title', 'T L G C B', 1], ['Questions, ranked', 'S C G R R R', 1], ['How the session went', 'T I2 L S B'], ['Your channel', 'O T S I2 R']]
const flow = `<div class="pp pp-tile pp-flowwrap"><div class="pp pp-flow">
  <div class="start">${wf('Welcome', 'G O T S B B', 0)}${wf('How will you use Prep?', 'T S I2 I2 B', 1)}</div>
  <div class="rows"><div class="row s"><h5>Looking for a job</h5>${seeker.map((x, i) => wf(x[0], x[1], i + 3, x[2])).join('')}</div>
  <div class="row p"><h5>Professional</h5>${pro.map((x, i) => wf(x[0], x[1], i + 3, x[2])).join('')}</div></div>
</div></div>`

// 3 before and after: the October website and the December phone app, one switch for all three
const pair = (k, i, h, p) => `<figure><div class="stage">${phone(`<img src="m/cs/prep/ba/${k}-before.webp" alt="${h}, before" loading="lazy"><img class="af" src="m/cs/prep/ba/${k}-after.webp" alt="${h}, after" loading="lazy" style="--i:${i}"><s style="--i:${i}"></s>`)}</div><figcaption><h4>${h}</h4><p>${p}</p></figcaption></figure>`
const ba = `<div class="pp pp-ba"><div class="sw"><i></i><button type="button" data-v="0">Website, October</button><button type="button" data-v="1">Phone app, December</button></div><div class="three">
  ${pair('home', 0, 'Real people in place of illustrations', 'Every host was the same faceless figure in a pastel room. Hosts are now real footage, so each live room looks like someone is there.')}
  ${pair('room', 1, 'The video fills the screen', 'The room was a video card with a list under it, like a webinar. The host now fills the screen, chat drifts over the bottom and questions open in a sheet.')}
  ${pair('golive', 2, 'The camera is the screen', 'Going live was a form. Now you see yourself first, type the title on top of the picture and press one button.')}
</div></div>`

// 4 the brand
const LOGOS = [['Stripe', 'stripe.svg', '#635bff', .25], ['Jane Street', 'janestreet.svg', '#fff', .17], ['Figma', 'figma.svg', '#fff', .22], ['McKinsey', 'mckinsey-white.svg', '#051c2c', .09], ['Ramp', 'ramp.png', '#e4f222', 0], ['Goldman Sachs', 'goldman.png', '#fff', 0], ['Notion', 'notion.svg', '#fff', .2], ['Airbnb', 'airbnb.svg', '#ff385c', .22]]
const COLS = [['#0f5c3b', '#fff', 'Forest', 'Actions, selection and the verified badge'], ['#111112', '#fff', 'Ink', 'Text'], ['#fff', '#111112', 'Card', 'White cards on a grey page'], ['#e5484d', '#fff', 'Red', 'Only for LIVE']]
const brand = `<div class="pp pp-brand">
  <div class="mark">${ICON}<h5>Prep</h5></div>
  <div class="cols">${COLS.map((c, i) => `<div style="--i:${i}; background:${c[0]}; color:${c[1]}"><b>${c[2]}</b><span>${c[3]}</span></div>`).join('')}</div>
  <div class="type"><div class="aa">Aa</div><p><small>Figtree</small>What we actually screen for in a new-grad resume</p></div>
  <div class="logos"><div class="rw">${LOGOS.map((l, i) => `<div class="lg${l[2] === '#fff' ? ' w' : ''}" style="--i:${i}; --bg:${l[2]}; --pad:${l[3]}"><img src="m/cs/prep/logos/${l[1]}" alt="${l[0]}" loading="lazy"></div>`).join('')}</div><p>Each company’s real mark sits on a tile shaped like its own app icon.</p></div>
  <div class="ui"><span class="lv"><i></i>LIVE</span><span class="nm">Hannah Novak ${VER}</span><button class="fo" type="button"><span>Follow</span><span>Following</span></button><span class="upc">${UP}14</span><button class="btn" type="button">Join the room</button></div>
</div>`

// 5 the roadmap
const road = `<div class="pp pp-road">
  <div class="cur" style="--i:0"><h4>Now</h4><p>A coded prototype of both sides of the room, with a tour that plays itself.</p><p>Every count, question and vote comes from one simulation.</p></div>
  <div style="--i:1"><h4>Next</h4><p>One evening with a campus career centre: one recruiter and real students.</p><p>See whether people stay for questions that aren’t their own.</p></div>
  <div style="--i:2"><h4>Later</h4><p>Real video and real work-email checks in place of the simulation.</p><p>A first company hosting on its own schedule.</p></div>
</div>`

window.PREP_X = { room, flow, ba, brand, road }
})()
