// Project chapter, Apple-style. A card opens into a full-screen film with a
// small label and a two-line headline. Scrolling settles the film into a
// rounded card, then the short facts, the stats, and the case study in
// two-part headings follow. A slim local nav sticks to the top.
(function () {
  const CASE = { 'queue-blocks': 'queue-blocks/case-study.html', 'iso-redesign': 'iso-redesign', pathways: 'harvard-pathways', 'the-dot': 'the-dot', studdy: 'studdy', prepio: 'prep-io', iso: 'iso', onapsis: 'onapsis-gtm', f1: 'f1-undercut', media: 'media-analytics' }
  // films scored with royalty-free tracks, each credited at the foot of the page
  const MOTIVATE = ['Motivate Me by Mixaund', 'https://mixaund.bandcamp.com', 'mixaund.bandcamp.com']
  const MUSIC = { 'event-countdowns': MOTIVATE, 'order-dial': MOTIVATE, 'core-zone': ['Journey Ahead (Loop) by Corporate Music Zone', 'https://corporate-music-zone.bandcamp.com', 'corporate-music-zone.bandcamp.com'] }
  const FILM = { pickup: 'm/pickup.mp4', 'core-zone': 'm/core-zone.mp4', 'order-dial': 'm/order-dial.mp4', 'event-countdowns': 'm/event-countdowns.mp4', 'queue-blocks': 'm/queue-blocks.mp4', 'iso-redesign': 'm/iso-features.mp4', pathways: 'm/pathways.mp4', tracker: 'm/tracker.mp4', iso: 'm/iso-v1.mp4', media: 'm/media.mp4' }
  // a game that is a whole page of its own: the embed is drawn at the size the game needs ([width, height] for desktop and for phones)
  // and scaled to the column, so nothing is cropped and nothing scrolls inside it; a button under it opens the real page
  const FIT = { pokefinder: { d: [1280, 1060], m: [390, 1480], label: 'Play PokéFinder on its own page' } }
  const css = `
  #ch { position:fixed; inset:0; z-index:50; pointer-events:none; }
  #ch.on { pointer-events:auto; }
  #ch .bg { position:absolute; inset:0; background:#fff; opacity:0; transition:opacity .45s ease; }
  #ch.on .bg { opacity:1; }
  #ch .scroller { position:absolute; left:0; top:0; width:100%; will-change:transform; }
  /* every chapter: the project's tint, the headline at the top, the work presented below it */
  #ch .hero { position:fixed; overflow:hidden; background:var(--tint); z-index:3; will-change:left,top,width,height; }
  #ch .hero .pane { position:absolute; left:0; right:0; top:33%; bottom:7%; display:flex; align-items:center; justify-content:center; }
  #ch .hero .pane img, #ch .hero .pane video { max-height:100%; max-width:78%; border-radius:18px; box-shadow:0 40px 80px -40px rgba(0,0,0,.4); display:block; background:#fff; }
  #ch .hero .pane img.phone { border-radius:9%/4.2%; background:none; }
  #ch .hero .pane img.logo { max-width:22%; box-shadow:none; background:none; }
  #ch .shade { display:none; }
  #ch .over { position:absolute; left:0; right:0; top:9%; text-align:center; color:#1d1d1f; pointer-events:none; }
  #ch .over small { display:block; font:600 15px/1 Inter, sans-serif; margin-bottom:16px; color:var(--acc); }
  #ch .over h1 { margin:0 auto; max-width:1200px; font:700 clamp(34px, 4vw, 64px)/1.06 Inter, sans-serif; letter-spacing:-.035em; }
  #ch .over h1 span { color:#86868b; }
  #ch .ctrl { position:absolute; left:50%; bottom:2.2%; transform:translateX(-50%); display:flex; gap:8px; align-items:center; padding:6px; border-radius:99px; background:rgba(255,255,255,.6); -webkit-backdrop-filter:blur(20px) saturate(180%); backdrop-filter:blur(20px) saturate(180%); border:1px solid rgba(255,255,255,.7); box-shadow:0 10px 26px -14px rgba(0,0,0,.25); z-index:4; }
  #ch .ctrl button { all:unset; cursor:pointer; color:#1d1d1f; font:600 12px Inter, sans-serif; padding:7px 12px; border-radius:99px; background:rgba(0,0,0,.06); }
  #ch .ctrl .bar { width:120px; height:3px; border-radius:3px; background:rgba(0,0,0,.12); overflow:hidden; margin:0 6px; }
  #ch .ctrl .bar i { display:block; height:100%; width:0; background:var(--acc); }
  /* sticky local nav, Apple's */
  #ch .local { position:fixed; left:0; right:0; top:0; height:52px; z-index:6; display:flex; align-items:center; justify-content:space-between; padding:0 76px 0 3vw; background:rgba(255,255,255,.78); -webkit-backdrop-filter:blur(20px) saturate(180%); backdrop-filter:blur(20px) saturate(180%); border-bottom:1px solid rgba(0,0,0,.06); transform:translateY(-100%); transition:transform .45s cubic-bezier(.2,.8,.2,1); }
  #ch .local.show { transform:none; }
  #ch .local { display:none; }   /* no bar follows you down the page; the close button stays */
  #ch .local b { font:600 19px Inter, sans-serif; letter-spacing:-.02em; }
  #ch .local nav { display:flex; align-items:center; gap:22px; font:500 12.5px Inter, sans-serif; color:#333; }
  #ch .local nav span { cursor:pointer; }
  #ch .local nav a { color:#fff; background:var(--acc); padding:7px 14px; border-radius:99px; text-decoration:none; font-weight:600; }
  #ch .close { position:fixed; right:22px; top:16px; z-index:7; width:34px; height:34px; border-radius:50%; display:grid; place-items:center; cursor:pointer; color:#fff; background:rgba(0,0,0,.35); -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); font:500 18px/1 Inter; transition:background .3s, color .3s; }
  #ch .close.light { background:rgba(0,0,0,.06); color:#111; }
  #ch:not(.on) .close { display:none; }
  /* a screenshot hero: the headline sits above the work in dark type, not on top of it */
  #ch .hero.still .over { top:10%; color:#1d1d1f; }
  #ch .hero.still .over h1 { text-shadow:none; }
  #ch .hero.still .over small { color:var(--acc); }
  #ch .hero.still .pane { top:36%; align-items:flex-start; }
  #ch .hero.still .pane img { max-height:92%; }
  #ch .hero.still .shade { display:none; }
  /* the page under the film */
  #ch .body { position:absolute; left:0; right:0; padding:0 6vw 16vh; }
  #ch .facts { display:grid; grid-template-columns:1.6fr 1fr 1fr .5fr; gap:24px; font:500 13px/1.4 Inter, sans-serif; color:#86868b; }
  #ch .facts b { color:#1d1d1f; font-weight:600; }
  #ch .facts span:last-child { text-align:right; }
  #ch .lead { margin:7vh 0 0; max-width:980px; font:600 clamp(26px, 2.6vw, 40px)/1.18 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .lead em { font-style:normal; color:var(--acc); }
  #ch .stats { display:grid; grid-template-columns:repeat(3, 1fr); gap:3vw; margin:12vh 0 0; }
  #ch .stats div { font:500 15px/1.45 Inter, sans-serif; color:#1d1d1f; }
  #ch .stats div b { display:block; font:700 clamp(54px, 6vw, 92px)/1 Inter, sans-serif; letter-spacing:-.05em; color:var(--acc); margin-bottom:12px; }
  #ch .meta2 { display:grid; grid-template-columns:repeat(3, 1fr); gap:3vw; margin-top:10vh; padding-top:18px; border-top:1px solid #e8e8ed; font:500 14px/1.55 Inter, sans-serif; color:#424245; }
  #ch .meta2 b { display:block; font:600 12px Inter, sans-serif; color:#86868b; margin-bottom:8px; }
  #ch .meta2 a { display:block; width:max-content; color:var(--acc); text-decoration:none; font-weight:600; margin-bottom:6px; }
  #ch .sec { margin-top:18vh; }
  #ch .sec h2 { margin:0; max-width:1100px; font:700 clamp(36px, 4.6vw, 72px)/1.04 Inter, sans-serif; letter-spacing:-.04em; color:#1d1d1f; }
  #ch .sec h2 em { font-style:normal; color:var(--acc); }
  #ch .sec .tx { margin-top:5vh; columns:2; column-gap:4vw; max-width:1100px; }
  #ch .sec .tx p { margin:0 0 1em; font:500 17px/1.55 Inter, sans-serif; color:#424245; break-inside:avoid; }
  #ch .panel { margin-top:7vh; background:var(--tint); border-radius:28px; display:flex; align-items:center; justify-content:center; gap:3vw; padding:8vh 5vw; overflow:hidden; }
  #ch .panel img { max-width:100%; max-height:74vh; border-radius:14px; display:block; box-shadow:0 30px 60px -40px rgba(0,0,0,.35); }
  #ch .panel.phones img { max-height:72vh; border-radius:28px; }
  #ch .panel + figcaption { font:500 13px/1.45 Inter, sans-serif; color:#86868b; margin-top:14px; max-width:620px; }
  /* the brief: about a minute of reading, one idea per line, then a choice */
  #ch .brief { max-width:880px; margin-top:6vh; }
  #ch .brief p { margin:0 0 1.1em; font:500 clamp(19px, 1.55vw, 24px)/1.5 Inter, sans-serif; letter-spacing:-.012em; color:#424245; }
  #ch .fork { display:grid; grid-template-columns:1fr 1fr; gap:2vw; margin-top:12vh; }
  #ch .fork .go { cursor:pointer; padding:5vh 3vw; border-radius:24px; background:#f5f5f7; transition:background .35s, transform .5s cubic-bezier(.2,.8,.2,1); }
  #ch .fork .go:hover { background:var(--tint); transform:translateY(-4px); }
  #ch .fork .go h3 { margin:0; font:700 clamp(28px, 3vw, 48px)/1.02 Inter, sans-serif; letter-spacing:-.04em; color:#1d1d1f; }
  #ch .fork .go h3 em { font-style:normal; color:#86868b; display:block; }
  #ch .fork .go:only-child { grid-column:1 / -1; }
  #ch .credit { margin:9vh 0 0; font:500 14px/1.7 Inter, sans-serif; color:#86868b; }
  #ch .credit a { color:inherit; text-decoration:underline; text-underline-offset:3px; }

  /* story: the logo big, then beats of two full-size sentences beside the Figma screens they describe */
  #ch .st-logo { margin-top:12vh; display:flex; align-items:center; justify-content:center; gap:4vw; padding:10vh 5vw; border-radius:28px; background:var(--tint); }
  #ch .st-logo img { width:min(34vw, 340px); height:auto; display:block; filter:drop-shadow(0 30px 50px rgba(43,75,255,.35)); }
  #ch .st-logo b { font:700 clamp(56px, 7vw, 120px)/1 Inter, sans-serif; letter-spacing:-.045em; color:#1d1d1f; }
  #ch .st-beat { margin-top:16vh; }
  #ch .st-beat p { max-width:900px; margin:0 0 .7em; font:600 clamp(26px, 2.4vw, 38px)/1.2 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .st-beat p + p { font-weight:500; color:#1d1d1f; }
  #ch .st-shots { margin-top:6vh; display:flex; justify-content:center; gap:3vw; padding:7vh 4vw; border-radius:28px; background:var(--tint); }
  #ch .st-shots img { width:min(26vw, 270px); height:auto; display:block; border-radius:34px; box-shadow:0 0 0 1px rgba(0,0,0,.05), 0 30px 60px -30px rgba(20,30,90,.35); background:#fff; }
  #ch .st-wide { margin-top:6vh; display:grid; gap:4vh; }
  #ch .st-wide img { width:100%; height:auto; display:block; border-radius:24px; box-shadow:0 0 0 1px rgba(0,0,0,.05); }
  #ch .st-cap { margin:16vh 0 0; font:600 clamp(26px, 2.4vw, 38px)/1.2 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .st-cap + .moments { margin-top:6vh; }
  @media (max-width:820px) {
    #ch .st-logo { flex-direction:column; gap:3vh; padding:7vh 6vw; }
    #ch .st-logo img { width:46vw; }
    #ch .st-shots { overflow-x:auto; justify-content:flex-start; gap:16px; padding:5vh 6vw; scroll-snap-type:x mandatory; }
    #ch .st-shots img { width:62vw; flex:none; scroll-snap-align:center; border-radius:28px; }
  }
  #ch .moments { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:9vh 3vw; margin-top:12vh; }
  #ch .moments figure { margin:0; display:grid; justify-items:center; gap:22px; }
  #ch .moments .mph { width:min(100%, 300px); aspect-ratio:422 / 876; box-sizing:border-box; padding:4.8%; border-radius:16.5% / 8%; background:#050505; box-shadow:0 0 0 1px #2a2a2c, 0 0 0 2px #77777c, 0 0 0 3px #2c2c2e, 0 40px 70px -40px rgba(0,0,0,.45); }
  #ch .moments .scr { position:relative; width:100%; height:100%; border-radius:13.5% / 6.3%; overflow:hidden; background:#2B4BFF; }
  #ch .moments video { display:block; width:100%; height:100%; object-fit:cover; }
  #ch .moments .isl { position:absolute; top:1.7%; left:50%; width:33%; height:3.6%; transform:translateX(-50%); border-radius:99px; background:#000; }
  #ch .moments figcaption { font:600 clamp(17px, 1.3vw, 21px)/1.3 Inter, sans-serif; letter-spacing:-.015em; color:#1d1d1f; text-align:center; }
  @media (max-width:820px) {
    #ch .moments { grid-template-columns:repeat(2, minmax(0, 1fr)); }
    #ch .demo { height:78vh; margin-left:-2vw; margin-right:-2vw; border-radius:22px; }
    #ch .demo.ph { height:auto; margin-left:0; margin-right:0; border-radius:0; }
    #ch .body { padding-left:5vw; padding-right:5vw; }
  }
  /* the case study: one template for every flagship (data in cases.js), read inside the project page */
  #ch .cs-meta { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:3vw; margin-top:10vh; padding-top:20px; border-top:1px solid #e8e8ed; }
  #ch .cs-meta b { display:block; font:600 12px/1 Inter, sans-serif; letter-spacing:.04em; text-transform:uppercase; color:#86868b; margin-bottom:10px; }
  #ch .cs-meta span { font:500 16px/1.45 Inter, sans-serif; color:#1d1d1f; }
  #ch .cs-text { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1.15fr); gap:5vw; margin-top:16vh; align-items:start; }
  #ch .cs-text h3 { margin:0; font:600 clamp(28px, 2.6vw, 42px)/1.12 Inter, sans-serif; letter-spacing:-.03em; color:#1d1d1f; }
  #ch .cs-text p, #ch .cs-wide p { margin:0 0 1em; font:500 clamp(17px, 1.3vw, 20px)/1.55 Inter, sans-serif; color:#424245; }
  #ch .cs-quote { margin-top:16vh; padding:12vh 8vw; border-radius:28px; background:var(--tint); text-align:center; }
  #ch .cs-quote p { margin:0 auto; max-width:900px; font:600 clamp(26px, 2.5vw, 40px)/1.25 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .cs-quote small { display:block; margin-top:4vh; font:500 15px/1.4 Inter, sans-serif; color:#86868b; }
  /* an iPhone 16 Pro drawn in CSS (the same one Prep uses): metal band, side buttons, black bezel, Dynamic Island.
     Every size is a share of the frame's width (cqw), so it stays crisp and in proportion at any size */
  #ch .cs-phone { width:min(100%, 330px); container-type:inline-size; justify-self:center; margin:0 auto; }
  #ch .cs-phone .dv { position:relative; width:100cqw; aspect-ratio:418 / 872; box-sizing:border-box; padding:calc(100cqw * 4 / 418); border-radius:calc(100cqw * 68 / 418);
    background:linear-gradient(150deg, #6b6b70 0%, #2b2b2e 12%, #3d3d41 30%, #1f1f22 48%, #3a3a3e 70%, #1b1b1d 86%, #5a5a5f 100%);
    box-shadow:0 0 0 .5px rgba(0,0,0,.7), inset 0 0 0 .5px rgba(255,255,255,.28), inset 0 1px 1px rgba(255,255,255,.3), 0 50px 90px -46px rgba(17,17,18,.5), 0 24px 40px -28px rgba(17,17,18,.3); }
  #ch .cs-phone .bz { position:relative; height:100%; box-sizing:border-box; padding:calc(100cqw * 10 / 418); border-radius:calc(100cqw * 64 / 418); background:#040405; box-shadow:inset 0 0 0 1px #1a1a1c; }
  #ch .cs-phone .scr { height:100%; border-radius:calc(100cqw * 54 / 418); overflow:hidden; background:#fff; }
  #ch .cs-phone .scr img, #ch .cs-phone .scr video { display:block; width:100%; height:100%; object-fit:cover; object-position:top; }
  #ch .cs-phone .isl { position:absolute; left:50%; top:calc(100cqw * 21 / 418); width:calc(100cqw * 120 / 418); height:calc(100cqw * 35 / 418); transform:translateX(-50%); border-radius:99px; background:#000; }
  #ch .cs-phone .hw { position:absolute; width:max(1.5px, calc(100cqw * 3 / 418)); border-radius:2px 0 0 2px; background:linear-gradient(90deg, #2a2a2d, #66666b 45%, #2a2a2d); }
  #ch .cs-phone .hw.a { left:calc(100cqw * -3 / 418); top:14.7%; height:3.9%; } #ch .cs-phone .hw.b { left:calc(100cqw * -3 / 418); top:21.8%; height:7.1%; }
  #ch .cs-phone .hw.c { left:calc(100cqw * -3 / 418); top:30.5%; height:7.1%; } #ch .cs-phone .hw.d { right:calc(100cqw * -3 / 418); top:24.5%; height:11.5%; border-radius:0 2px 2px 0; }
  #ch .cs-pair { display:grid; grid-template-columns:1fr 1fr; gap:2vw; margin-top:16vh; }
  #ch .cs-pair figure, #ch .cs-row figure { margin:0; }
  #ch .cs-stage { display:grid; place-items:center; padding:8vh 3vw; border-radius:28px; background:var(--tint); }
  #ch .cs-pair figcaption { margin-top:22px; max-width:520px; font:500 clamp(17px, 1.3vw, 20px)/1.5 Inter, sans-serif; color:#424245; }
  #ch .cs-tabs { margin-top:16vh; }
  #ch .cs-tabs nav { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:4vh; }
  #ch .cs-tabs nav button { padding:10px 18px; border:1px solid #d2d2d7; border-radius:99px; background:#fff; font:500 15px/1 Inter, sans-serif; color:#1d1d1f; cursor:pointer; transition:background .25s, color .25s, border-color .25s; }
  #ch .cs-tabs nav button.on { background:#1d1d1f; border-color:#1d1d1f; color:#fff; }
  #ch .cs-tabs .pane2 { display:grid; grid-template-columns:minmax(0, 1.15fr) minmax(0, 1fr); gap:5vw; align-items:center; }
  #ch .cs-tabs .pane2 p { margin:0; font:600 clamp(24px, 2.2vw, 36px)/1.25 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .cs-tabs .cs-phone img { transition:opacity .3s ease; }
  #ch .cs-rows { margin-top:16vh; display:grid; gap:12vh; }
  #ch .cs-row { display:grid; grid-template-columns:minmax(0, 1.15fr) minmax(0, 1fr); gap:5vw; align-items:center; }
  #ch .cs-row.flip figure { order:2; }
  #ch .cs-row p { margin:0; font:600 clamp(24px, 2.2vw, 36px)/1.25 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .cs-wide { margin-top:16vh; }
  #ch .cs-wide .tx { max-width:880px; }
  #ch .cs-wide img { display:block; width:100%; height:auto; margin-top:5vh; border-radius:20px; box-shadow:0 0 0 1px rgba(0,0,0,.05); }
  #ch .cs-wide > div:not(.strip):not(.tx) img { width:auto; max-width:100%; max-height:120vh; margin-left:auto; margin-right:auto; }   /* a tall image stays a picture, not a wall */
  #ch .cs-h { margin:16vh 0 0; max-width:900px; font:600 clamp(28px, 2.6vw, 42px)/1.12 Inter, sans-serif; letter-spacing:-.03em; color:#1d1d1f; }
  #ch .cs-h + div, #ch .cs-h + .tx { margin-top:5vh; }
  #ch .cs-h + .tx + div { margin-top:5vh; }
  #ch .cs-b > .tx { max-width:880px; }
  #ch .cs-b > .tx p { margin:0 0 1em; font:500 clamp(17px, 1.3vw, 20px)/1.55 Inter, sans-serif; color:#424245; }
  #ch .cs-bare { display:grid; place-items:center; }
  #ch .cs-bare img, #ch .cs-bare video { display:block; max-width:100%; max-height:64vh; width:auto; height:auto; }
  #ch .cs-shot { width:100%; border-radius:14px; overflow:hidden; box-shadow:0 0 0 1px rgba(0,0,0,.06), 0 30px 60px -36px rgba(20,20,40,.4); }
  #ch .cs-shot img, #ch .cs-shot video { display:block; width:100%; height:auto; }
  #ch .cs-stage.k-shot { padding:4vw; }
  #ch .cs-stage.k-clip { padding:0; overflow:hidden; }
  #ch .cs-stage.k-ui { padding:6vh 3vw; }
  #ch .cs-ui { display:grid; place-items:center; width:100%; }
  #ch .cs-ui video, #ch .cs-ui img { display:block; max-width:100%; max-height:74vh; width:auto; height:auto; border-radius:22px; background:#fff; box-shadow:0 0 0 1px rgba(0,0,0,.05), 0 40px 70px -44px rgba(20,20,40,.4); }
  #ch .cs-clip { width:100%; }
  #ch .cs-clip video, #ch .cs-clip img { display:block; width:100%; height:auto; }
  #ch .cs-stage.k-bare { padding:5vh 2vw; }
  #ch .cs-stage.two { grid-template-columns:1fr 1fr; gap:2vw; align-items:start; }
  #ch .cs-stage.two > div { display:grid; justify-items:center; gap:14px; min-width:0; width:100%; }
  #ch .cs-stage.two span { font:500 14px/1 Inter, sans-serif; color:#6e6e73; }
  #ch .cs-stage.two .cs-phone { width:min(100%, 240px); }
  #ch .cs-pair.n3 { grid-template-columns:repeat(3, 1fr); }
  #ch .cs-pair.n4 { grid-template-columns:repeat(4, 1fr); }
  #ch .cs-pair.n3 .cs-stage, #ch .cs-pair.n4 .cs-stage { padding:5vh 1.6vw; }
  #ch .cs-pair.n4 figcaption, #ch .cs-pair.n3 figcaption { font-size:16px; }
  #ch .cs-pair.cs-first { margin:7vh 0 9vh; }
  #ch .cs-row .tx h4 { margin:0 0 14px; font:600 clamp(22px, 1.9vw, 30px)/1.2 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .cs-row .tx p, #ch .cs-tabs .tx p { margin:0 0 .8em; font:500 clamp(17px, 1.3vw, 20px)/1.55 Inter, sans-serif; letter-spacing:0; color:#424245; }
  #ch .cs-tabs .tx h4 { margin:0 0 14px; font:600 clamp(24px, 2.2vw, 36px)/1.25 Inter, sans-serif; letter-spacing:-.025em; color:#1d1d1f; }
  #ch .cs-rows:has(.long) { gap:9vh; }
  #ch .cs-tabs .pane2 > * { transition:opacity .17s ease; }
  #ch .cs-tabs .pane2.swap > * { opacity:0; }
  #ch .cs-b > .cs-cards:first-child, #ch .cs-b > .cs-table:first-child, #ch .cs-b > .cs-tabs:first-child { margin-top:16vh; }
  #ch .cs-b.b-wide > .cs-wide { margin-top:10vh; }
  #ch .cs-h + .cs-wide { margin-top:5vh; }
  #ch .cs-pts { margin:.2em 0 0; padding-left:1.15em; }
  #ch .cs-pts li { margin:0 0 .55em; font:500 clamp(17px, 1.3vw, 20px)/1.5 Inter, sans-serif; letter-spacing:0; color:#424245; }
  #ch .brief .cs-pts li { font:500 clamp(18px, 1.4vw, 22px)/1.5 Inter, sans-serif; letter-spacing:-.01em; }
  #ch .cs-tabs .tx p, #ch .cs-row .tx p { color:#1d1d1f; }
  #ch .cs-cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; }
  #ch .cs-card { display:grid; align-content:start; gap:8px; padding:24px; border-radius:20px; background:#f5f5f7; }
  #ch .cs-card .cs-stage { margin:-8px -8px 10px; padding:3vh 1vw; background:#fff; border-radius:14px; }
  #ch .cs-cards.pics .cs-card { padding:16px 16px 24px; }
  #ch .cs-card .cs-phone { width:min(100%, 170px); }
  #ch .cs-card .cs-bare img { max-height:40vh; }
  #ch .cs-card b { font:600 19px/1.3 Inter, sans-serif; letter-spacing:-.01em; color:#1d1d1f; }
  #ch .cs-card span { font:500 16px/1.5 Inter, sans-serif; color:#6e6e73; }
  #ch .cs-card.on { background:var(--tint); box-shadow:inset 0 0 0 2px #1d1d1f; }
  #ch .cs-table { border-top:1px solid #d2d2d7; }
  #ch .cs-table .tr { display:grid; grid-template-columns:1fr 1fr; gap:4vw; padding:18px 0; border-bottom:1px solid #e8e8ed; font:500 clamp(16px, 1.2vw, 18px)/1.5 Inter, sans-serif; color:#424245; }
  #ch .cs-table .tr span:last-child { color:#1d1d1f; }
  #ch .cs-table .th { font:600 12px/1 Inter, sans-serif; letter-spacing:.04em; text-transform:uppercase; color:#86868b; padding:14px 0; }
  #ch .cs-table .th span:last-child { color:#86868b; }
  #ch .cs-try { margin-top:16vh; }
  #ch .cs-try h3 { margin:0; font:600 clamp(28px, 2.6vw, 42px)/1.12 Inter, sans-serif; letter-spacing:-.03em; color:#1d1d1f; }
  #ch .cs-try .demo { margin-top:5vh; }
  /* a prototype that renders bare (?bare) gets a real phone: the same bezel as the moments phones, on the white page, as tall as the window allows */
  #ch .demo.ph { height:auto; margin:5vh 0 0; padding:0; border-radius:0; overflow:visible; background:none; box-shadow:none; display:grid; justify-items:center; }
  #ch .demo.ph .mph { width:min(100%, 470px, calc(94vh * 422 / 876)); aspect-ratio:422 / 876; box-sizing:border-box; padding:calc(min(100%, 470px, 94vh * 422 / 876) * .048); border-radius:16.5% / 8%; background:#050505; box-shadow:0 0 0 1px #2a2a2c, 0 0 0 2px #77777c, 0 0 0 3px #2c2c2e, 0 50px 90px -50px rgba(0,0,0,.5); }
  #ch .demo.ph .scr { position:relative; width:100%; height:100%; border-radius:13.5% / 6.3%; overflow:hidden; background:#fff; }
  #ch .demo.ph .isl { position:absolute; top:1.7%; left:50%; width:33%; height:3.6%; transform:translateX(-50%); border-radius:99px; background:#000; pointer-events:none; }
  #ch .demo.ph::before { display:none; }
  /* merchandise and marketing work: photographs in a grid, a proof beside its finished product, proofs as sheets, long emails in windows */
  #ch .cs-photos { display:grid; grid-template-columns:repeat(var(--n, 4), minmax(0, 1fr)); gap:1.1vw; }
  #ch .cs-photos figure { margin:0; aspect-ratio:3/4; border-radius:18px; overflow:hidden; background:var(--tint); }
  #ch .cs-photos figure.w2 { grid-column:span 2; aspect-ratio:auto; }
  #ch .cs-photos img { display:block; width:100%; height:100%; object-fit:cover; }
  #ch .cs-photos.art figure { background:#fff; box-shadow:inset 0 0 0 1px rgba(0,0,0,.07); }
  #ch .cs-photos.art img { object-fit:contain; padding:9%; box-sizing:border-box; }
  #ch .cs-photos.art figure.flush img { padding:0; object-fit:cover; }
  #ch .cs-match { display:grid; grid-template-columns:1fr 1fr; gap:1.4vw; }
  #ch .cs-match figure { margin:0; padding:1.4vw 1.4vw 0; border-radius:28px; background:var(--tint); }
  #ch .cs-match .duo { display:grid; grid-template-columns:1fr 1fr; gap:1.1vw; }
  #ch .cs-match .duo img { display:block; width:100%; aspect-ratio:3/4; border-radius:14px; object-fit:cover; }
  #ch .cs-match .duo img:first-child { object-fit:contain; background:#fff; box-shadow:0 0 0 1px rgba(0,0,0,.05); }
  #ch .cs-match figcaption { display:flex; justify-content:space-between; gap:16px; padding:18px 4px 22px; font:600 clamp(16px, 1.25vw, 19px)/1.3 Inter, sans-serif; letter-spacing:-.01em; color:#1d1d1f; }
  #ch .cs-match figcaption span { font-weight:500; color:#6e6e73; text-align:right; }
  #ch .cs-sheets { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:1.1vw; padding:1.4vw; border-radius:28px; background:#f5f5f7; }
  #ch .cs-photos.sq figure { aspect-ratio:1; border-radius:14px; }
  #ch .cs-photos.sq.art img { padding:7%; }
  #ch .cs-masonry { columns:4; column-gap:1.1vw; }
  #ch .cs-masonry img { display:block; width:100%; margin:0 0 1.1vw; border-radius:16px; break-inside:avoid; background:var(--tint); }
  #ch .cs-logos { overflow:hidden; padding:1vw 0; -webkit-mask-image:linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image:linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); }
  #ch .cs-logos .run { display:flex; align-items:center; width:max-content; animation:csLogos 46s linear infinite; }
  #ch .cs-logos:hover .run { animation-play-state:paused; }
  #ch .cs-logos .run > * { flex:none; margin-right:clamp(44px, 5.4vw, 92px); }
  #ch .cs-logos img { display:block; height:calc(clamp(22px, 2.2vw, 32px) * var(--k, 1)); width:auto; opacity:.86; }
  #ch .cs-logos img[src$='.svg'] { filter:brightness(0); }
  #ch .cs-logos span { font:800 clamp(16px, 1.6vw, 23px)/1 'Inter Tight', Inter, sans-serif; letter-spacing:.06em; text-transform:uppercase; color:#1d1d1f; opacity:.86; white-space:nowrap; }
  @keyframes csLogos { to { transform:translateX(-50%); } }
  @media (prefers-reduced-motion:reduce) { #ch .cs-logos .run { animation:none; } }
  #ch .cs-b > .cs-logos:first-child { margin-top:4vh; }
  #ch .cs-h + .cs-masonry, #ch .cs-h + .cs-logos { margin-top:5vh; }
  #ch .cs-link { margin:18px 0 0; font:500 15px/1.4 Inter, sans-serif; } #ch .cs-link a { color:#1d1d1f; text-underline-offset:3px; }
  @media (max-width:820px) { #ch .cs-masonry { columns:2; column-gap:2.4vw; } #ch .cs-masonry img { margin-bottom:2.4vw; border-radius:12px; } #ch .cs-photos.sq { grid-template-columns:repeat(3, 1fr); } }
  #ch .cs-link { margin-bottom:5vh; }
  #ch .cs-stats { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:1.1vw; }
  #ch .cs-stats div { padding:2.2vw 2vw 2vw; border-radius:24px; background:#f5f5f7; }
  #ch .cs-stats b { display:block; font:600 clamp(40px, 5.2vw, 84px)/1 'Inter Tight', Inter, sans-serif; letter-spacing:-.035em; color:#1d1d1f; }
  #ch .cs-stats span { display:block; margin-top:14px; font:500 15px/1.4 Inter, sans-serif; color:#6e6e73; }
  #ch .cs-products { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:1.1vw; }
  #ch .cs-products figure { margin:0; border-radius:24px; overflow:hidden; background:#f5f5f7; }
  #ch .cs-products img { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; object-position:50% 20%; }
  #ch .cs-products figcaption { padding:1.6vw 1.6vw 1.4vw; }
  #ch .cs-products h4 { margin:0; font:600 clamp(17px, 1.4vw, 21px)/1.25 Inter, sans-serif; color:#1d1d1f; }
  #ch .cs-products h4 + span { display:block; margin-top:4px; font:500 15px/1.4 Inter, sans-serif; color:#6e6e73; }
  #ch .cs-products b { display:block; margin:1.6vw 0 4px; font:600 clamp(34px, 3.6vw, 58px)/1 'Inter Tight', Inter, sans-serif; letter-spacing:-.03em; color:#1d1d1f; }
  #ch .cs-products b + small { font:500 14px/1.3 Inter, sans-serif; color:#6e6e73; }
  #ch .cs-products dl { margin:1.4vw 0 0; }
  #ch .cs-products dl div { display:flex; justify-content:space-between; gap:12px; padding:10px 0; border-top:1px solid #dcdce0; font:500 15px/1.35 Inter, sans-serif; }
  #ch .cs-products dt { color:#6e6e73; } #ch .cs-products dd { margin:0; color:#1d1d1f; text-align:right; }
  #ch .cs-say { margin-top:16vh; max-width:1040px; }
  @media (min-width:761px) { #ch .cs-cards.n3 { grid-template-columns:repeat(3, minmax(0, 1fr)); } }
  #ch .cs-say h3 { margin:0 0 4vh; font:600 clamp(28px, 2.6vw, 42px)/1.12 Inter, sans-serif; letter-spacing:-.03em; color:#1d1d1f; }
  #ch .cs-say p { margin:0 0 .9em; max-width:38em; font:500 clamp(17px, 1.3vw, 20px)/1.55 Inter, sans-serif; color:#424245; }
  #ch .cs-say.lg p { max-width:none; margin-bottom:.7em; font:500 clamp(22px, 2vw, 32px)/1.32 Inter, sans-serif; letter-spacing:-.02em; color:#1d1d1f; }
  #ch .num { display:inline-block; font-weight:600; color:#1d1d1f; font-variant-numeric:tabular-nums; transition:color .6s ease; }
  #ch .num.done { color:#1c9a50; animation:csPop .55s cubic-bezier(.3, 1.5, .5, 1); }
  #ch .cs-say p:first-of-type { max-width:none; font:500 clamp(22px, 2vw, 32px)/1.32 Inter, sans-serif; letter-spacing:-.02em; color:#1d1d1f; }
  #ch .b-text + .b-photos > .cs-photos:first-child, #ch .b-text + .b-cards > .cs-h { margin-top:7vh; }
  #ch .cs-products b, #ch .cs-products dd, #ch .cs-rank em { font-variant-numeric:tabular-nums; }
  #ch .cs-products b { transform-origin:0 70%; transition:color .6s ease; }
  #ch .cs-products b.done { color:#1c9a50; animation:csPop .55s cubic-bezier(.3, 1.5, .5, 1); }
  @keyframes csPop { 0% { transform:scale(1); } 45% { transform:scale(1.07); } 100% { transform:scale(1); } }
  #ch .cs-rank.anim u { transform-origin:0 50%; transform:scaleX(0); transition:transform 1s cubic-bezier(.2, .7, .2, 1) calc(var(--i) * 45ms); }
  #ch .cs-rank.anim.in u { transform:none; }
  #ch .cs-wall.anim img { opacity:0; transform:translateY(16px) scale(.97); transition:opacity .7s ease, transform .9s cubic-bezier(.2, .7, .2, 1); }
  #ch .cs-wall.anim img.in { opacity:1; transform:none; }
  #ch .rv { opacity:0; transform:translateY(22px); transition:opacity .8s ease, transform 1s cubic-bezier(.2, .7, .2, 1); }
  #ch .rv.in { opacity:1; transform:none; }
  #ch .cs-rank { border-top:1px solid #d2d2d7; }
  #ch .cs-rank div { display:grid; grid-template-columns:2.2em minmax(0, 22em) minmax(0, 1fr) 6.5em; align-items:center; gap:1.2vw; padding:11px 0; border-bottom:1px solid #e8e8ed; font:500 clamp(14px, 1.1vw, 17px)/1.3 Inter, sans-serif; color:#424245; }
  #ch .cs-rank div > i:first-child { font-style:normal; color:#86868b; font-variant-numeric:tabular-nums; }
  #ch .cs-rank div > u { display:block; height:10px; width:calc(var(--v) * 100%); border-radius:5px; background:#c7c7cc; text-decoration:none; }
  #ch .cs-rank div.on { color:#1d1d1f; font-weight:600; } #ch .cs-rank div.on > u { background:#A51C30; }
  #ch .cs-rank div > em { font-style:normal; text-align:right; color:#1d1d1f; font-variant-numeric:tabular-nums; }
  #ch .cs-wall { display:grid; }
  #ch .cs-wall img { display:block; width:100%; }
  #ch .cs-wall.flat { grid-template-columns:repeat(10, minmax(0, 1fr)); gap:3.4vw 2.9vw; }   /* small tiles with air between them, so more of the line shows at once */
  #ch .cs-wall.flat img { aspect-ratio:1; object-fit:contain; background:#fff; }
  #ch .cs-wall.model { grid-template-columns:repeat(12, minmax(0, 1fr)); gap:1vw; }
  #ch .cs-wall.model img { aspect-ratio:3/4; object-fit:cover; background:var(--tint); }
  #ch .cs-h + .cs-stats, #ch .cs-h + .cs-products, #ch .cs-h + .cs-rank, #ch .cs-h + .cs-wall, #ch .cs-b > .tx + .cs-products, #ch .cs-b > .tx + .cs-rank, #ch .cs-b > .tx + .cs-wall { margin-top:5vh; }
  #ch .cs-b > .cs-stats:first-child { margin-top:10vh; }
  @media (max-width:820px) { #ch .cs-stats { grid-template-columns:1fr 1fr; gap:2.4vw; } #ch .cs-stats div { padding:18px 16px; border-radius:18px; } #ch .cs-stats span { font-size:13px; margin-top:8px; }
    #ch .cs-products { grid-template-columns:1fr; gap:14px; } #ch .cs-products figcaption { padding:18px; } #ch .cs-products b { margin-top:16px; } #ch .cs-products dl { margin-top:14px; }
    #ch .cs-rank div { grid-template-columns:1.6em minmax(0, 1fr) 5.5em; } #ch .cs-rank div > u { display:none; }
    #ch .cs-wall.flat { grid-template-columns:repeat(5, minmax(0, 1fr)); gap:4.6vw 4vw; } #ch .cs-wall.model { grid-template-columns:repeat(6, minmax(0, 1fr)); gap:1.6vw; } }
  #ch .cs-sheets.n3 { grid-template-columns:repeat(3, minmax(0, 1fr)); }
  #ch .cs-sheets figure { margin:0; }
  #ch .cs-bars { padding:2.2vw 2.2vw 1.6vw; border-radius:28px; background:#f5f5f7; }
  #ch .cs-bars .plot { display:flex; align-items:flex-end; gap:.45vw; height:clamp(160px, 22vw, 300px); }
  #ch .cs-bars .plot i { flex:1; min-width:0; height:calc(var(--v) * 100%); border-radius:5px 5px 0 0; background:#1d1d1f; }
  #ch .cs-bars .plot i.top { background:#A51C30; }
  #ch .cs-bars .ax { display:flex; justify-content:space-between; margin-top:12px; padding-top:12px; border-top:1px solid #d2d2d7; font:500 14px/1.3 Inter, sans-serif; color:#6e6e73; }
  #ch .cs-h + .cs-bars, #ch .cs-b > .tx + .cs-bars { margin-top:5vh; }
  #ch .cs-sheets img { display:block; width:100%; aspect-ratio:3/4; object-fit:contain; background:#fff; border-radius:12px; box-shadow:0 0 0 1px rgba(0,0,0,.05); }
  #ch .cs-sheets figcaption { padding:12px 2px 10px; font:500 15px/1.35 Inter, sans-serif; color:#1d1d1f; }
  #ch .cs-sheets figcaption span { display:block; color:#6e6e73; }
  #ch .cs-mail { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:5vh 1.4vw; }
  #ch .cs-mail figure { margin:0; }
  #ch .cs-mail .win { aspect-ratio:10/17; border-radius:16px; overflow:hidden; background:#fff; box-shadow:0 0 0 1px rgba(0,0,0,.08), 0 18px 36px -18px rgba(20,16,10,.22); container-type:size; cursor:ns-resize; }
  #ch .cs-mail .win img { display:block; width:100%; height:auto; transition:transform 1.1s cubic-bezier(.3,.7,.2,1); will-change:transform; }
  #ch .cs-mail figure.go .win img { transform:translateY(calc(-100% + 100cqh)); transition:transform var(--d, 9s) cubic-bezier(.45,.05,.55,.95); }
  #ch .cs-mail figcaption { padding:14px 2px 0; font:500 clamp(15px, 1.15vw, 17px)/1.35 Inter, sans-serif; color:#1d1d1f; }
  #ch .cs-note { margin:22px 0 0; font:500 15px/1.4 Inter, sans-serif; color:#86868b; }
  #ch .cs-h + .cs-photos, #ch .cs-h + .cs-match, #ch .cs-h + .cs-sheets, #ch .cs-h + .cs-mail { margin-top:5vh; }
  #ch .cs-b > .tx + .cs-photos, #ch .cs-b > .tx + .cs-match, #ch .cs-b > .tx + .cs-sheets, #ch .cs-b > .tx + .cs-mail { margin-top:5vh; }
  #ch .cs-b > .cs-photos:first-child, #ch .cs-b > .cs-match:first-child, #ch .cs-b > .cs-sheets:first-child { margin-top:10vh; }
  #ch .cs-b > .cs-photos + .cs-photos { margin-top:1.1vw; }
  @media (max-width:820px) {
    #ch .cs-photos { grid-template-columns:1fr 1fr; gap:2.4vw; }
    #ch .cs-photos figure { border-radius:12px; }
    #ch .cs-match { grid-template-columns:1fr; gap:3vh; }
    #ch .cs-match figure { padding:3vw 3vw 0; border-radius:20px; }
    #ch .cs-match .duo { gap:2.4vw; }
    #ch .cs-sheets { grid-template-columns:1fr 1fr; gap:2.4vw; padding:3vw; border-radius:20px; }
    #ch .cs-mail { grid-template-columns:1fr 1fr; gap:4vh 3vw; }
    #ch .cs-meta { grid-template-columns:1fr 1fr; gap:4vh 6vw; }
    #ch .cs-text, #ch .cs-tabs .pane2, #ch .cs-row { grid-template-columns:1fr; gap:4vh; }
    #ch .cs-row.flip figure { order:0; }
    #ch .cs-pair { grid-template-columns:1fr; gap:6vh; }
    #ch .cs-phone { width:min(72vw, 300px); }
    #ch .cs-tabs nav { flex-wrap:nowrap; overflow-x:auto; margin-right:-5vw; padding-right:5vw; }
    #ch .cs-tabs nav button { flex:none; }
    #ch .cs-wide .strip { overflow-x:auto; margin:0 -5vw; padding:0 5vw; }
    #ch .cs-wide .strip img { width:auto; height:46vh; max-width:none; }
    #ch .cs-pair.n3 { grid-template-columns:repeat(3, 1fr); gap:2vw; }
    #ch .cs-pair.n4 { grid-template-columns:1fr 1fr; gap:4vh 3vw; }
    #ch .cs-pair.n3 .cs-phone, #ch .cs-pair.n4 .cs-phone { width:100%; }
    #ch .cs-stage.k-shot { padding:3vw; }
    #ch .cs-cards { grid-template-columns:1fr; }
    #ch .cs-cards.pics { grid-template-columns:1fr 1fr; gap:10px; }
    #ch .cs-cards.pics .cs-card { padding:10px 10px 16px; }
    #ch .cs-cards.pics .cs-card b { font-size:16px; } #ch .cs-cards.pics .cs-card span { font-size:14px; }
    #ch .cs-table .tr { grid-template-columns:1fr; gap:6px; }
    #ch .cs-table .th { display:none; }
    #ch .cs-table .tr span:first-child { color:#86868b; }
  }
  #ch .demo { position:relative; height:86vh; margin-top:10vh; border-radius:28px; overflow:hidden; background:var(--tint); box-shadow:0 30px 70px -45px rgba(0,0,0,.4); }
  #ch .demo iframe { position:absolute; inset:0; width:100%; height:100%; border:0; display:block; }
  #ch .demo.fit { height:auto; background:#fff; }
  #ch .demo.fit iframe { inset:auto; left:0; top:0; transform-origin:0 0; }
  #ch .open-live { margin:28px 0 0; text-align:center; }
  #ch .open-live a { display:inline-block; padding:15px 26px; border-radius:99px; background:var(--acc); color:#fff; font:600 16px/1 Inter, sans-serif; letter-spacing:-.005em; text-decoration:none; transition:transform .25s cubic-bezier(.2,.8,.2,1), filter .25s; }
  #ch .open-live a:hover { transform:translateY(-2px); filter:brightness(1.06); }
  #ch .demo iframe, #ch .full iframe { opacity:0; transition:opacity .7s ease; }
  #ch .demo iframe.ready, #ch .full iframe.ready { opacity:1; }
  /* a slow, soft shimmer stands in for a frame that is still booting */
  #ch .demo:has(iframe:not(.ready))::before, #ch .full:has(iframe:not(.ready))::before { content:''; position:absolute; inset:0; background:linear-gradient(100deg, rgba(0,0,0,0) 30%, rgba(0,0,0,.035) 50%, rgba(0,0,0,0) 70%); background-size:220% 100%; animation:ch-shimmer 2.6s ease-in-out infinite; pointer-events:none; }
  @keyframes ch-shimmer { from { background-position:120% 0; } to { background-position:-120% 0; } }
  /* until a frame's own touch and wheel handling is attached, touches go to the page, so nothing scrolls inside it unseen */
  #ch .demo iframe:not(.wired), #ch .full iframe:not(.wired) { pointer-events:none; }
  #ch .full { position:relative; height:100vh; margin:14vh -6vw 0; border-top:1px solid #e8e8ed; background:#fff; }
  #ch .full iframe { position:absolute; inset:0; width:100%; height:100%; border:0; display:block; background:#fff; }
  #ch .body.framed { padding-bottom:0; }
  /* a copy of the card face, scaled with the hero, so opening grows out of the card and closing lands on it */
  #ch .ch-ghost { position:absolute !important; left:0; top:0; margin:0 !important; transform-origin:0 0; pointer-events:none; z-index:5; opacity:0; }
  /* tile projects: the hero IS the tile (same light, same device), so opening is the tile growing */
  #ch .hero.tile { background:#eee; }
  #ch .hero .hero-tile { position:absolute !important; inset:0; margin:0 !important; container-type:size; }
  #ch .hero .hero-tile .slot { display:none; }
  #ch .hero .hero-tile .pgrid { animation:pgOut .42s ease .04s forwards; } @keyframes pgOut { to { opacity:0; visibility:hidden; } }
  #ch .hero .hero-tile video.full { position:absolute; inset:0; width:100%; height:100%; margin:0; border:0; object-fit:cover; }   /* not the case study's .full frame */
  #ch .hero .hero-tile .dev.lifted { transform:translateX(-50%) translateY(-10px); }
  #ch .hero .hero-tile .dev.icon.lifted, #ch .hero .hero-tile .dev.pic.lifted { transform:translate(-50%, -50%) translateY(-8px); }
  #ch .hero.tile .over { left:4vw; right:auto; top:9%; text-align:left; max-width:26vw; z-index:2; }
  #ch .hero.tile .over small { color:#1d1d1f; opacity:.55; }
  #ch .hero.tile .over h1 { font-size:clamp(26px, 2.5vw, 40px); }
  #ch .hero.tile:has(.p-prepio) .over, #ch .hero.tile:has(.p-prepio) .over h1 span { color:#fff; }   /* Prep's hero is a photo, so its title is white */
  #ch .hero.tile:has(.p-prepio) .over small { color:#fff; opacity:.8; }
  #ch .hero.tile .over h1 span { color:#fff; text-shadow:0 1px 20px rgba(60,30,10,.14); }
  #ch .hero.tile:has(.p-harvard-shop) .over h1 span { color:#6e6e73; text-shadow:none; }   /* a pale studio backdrop, so the second line is grey, not white */
  /* where the headline would land on the work, it gets a band of its own: the work sits in a stage below it and,
     being sized to the stage, shrinks to fit. The stage slides down as the page opens, so the tile still grows into the hero. */
  #ch .hero .hero-tile .stage { position:absolute; left:0; right:0; top:0; bottom:0; container-type:size; transition:top .9s cubic-bezier(.2,.8,.2,1); }
  #ch .hero.roomy .hero-tile .stage { top:calc(var(--tt, 0px) * var(--band, 1)); }   /* --band closes the band as the hero shrinks on scroll */
  #ch .hero.settled .hero-tile .stage, #ch .hero.settled .hero-tile .stage .dev { transition:none; }   /* once open, it follows the scroll exactly */
  #ch .hero.roomy-t .over { max-width:none; width:min(52vw, 760px); }
  /* under the band, a window or panel sits near the top and fits whole (on the tile they rise from the bottom edge) */
  #ch .hero .hero-tile .stage .dev { transition:transform .9s cubic-bezier(.2,.8,.2,1), top .9s cubic-bezier(.2,.8,.2,1), width .9s cubic-bezier(.2,.8,.2,1), height .9s cubic-bezier(.2,.8,.2,1); }
  /* --band blends from this layout (1, open) back to the tile's own (0, shrunk on scroll) */
  #ch .hero.roomy .hero-tile .stage .dev.win { top:calc(21cqh - 18cqh * var(--band, 1)); width:min(calc(84cqw + 6cqw * var(--band, 1)), calc(128cqh + 20cqh * var(--band, 1))); }
  #ch .hero.roomy .hero-tile .stage .dev.panel { top:calc(9cqh - 6cqh * var(--band, 1)); height:calc(84cqh + 6cqh * var(--band, 1)); }
  #ch .hero .hero-tile .dev.panel { margin:0; padding:0; background:none; border-radius:0; display:block; overflow:visible; }   /* not the gallery's .panel box */
  @media (max-width:820px) { #ch .hero.tile .over { max-width:none; width:92vw; } }
  /* on a phone the photo has no empty side for the title, so the title gets a band of the backdrop's own grey and the photo fades in below it */
  @media (max-width:820px) {
    #ch .hero.tile:has(.p-harvard-shop) { background:#cbc6c2; }
    #ch .hero.tile:has(.p-harvard-shop) .hero-tile video.full { top:24%; height:76%; -webkit-mask-image:linear-gradient(transparent, #000 16%); mask-image:linear-gradient(transparent, #000 16%); }
    #ch .hero.tile:has(.p-harvard-shop) .over h1 span { color:#55514e; }
  }
  #ch .filmp { margin-top:10vh; border-radius:20px; overflow:hidden; background:#111; }
  #ch .filmp video { display:block; width:100%; height:auto; }
  #ch .next { margin-top:22vh; cursor:pointer; }
  #ch .next h2 { margin:0; font:700 clamp(48px, 7vw, 110px)/.95 Inter, sans-serif; letter-spacing:-.05em; color:#1d1d1f; }
  #ch .next h2 em { font-style:normal; color:#86868b; }
`
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)
  const root = document.createElement('div'); root.id = 'ch'
  root.innerHTML = '<div class="bg"></div><div class="scroller"></div><div class="hero"></div><div class="local"></div><div class="close">✕</div>'
  document.body.appendChild(root)
  const scroller = root.querySelector('.scroller'), hero = root.querySelector('.hero'), local = root.querySelector('.local'), closeB = root.querySelector('.close')
  let cur = null, hooks = null, film = null, y = 0, ty = 0, pull = 0, busy = false, maxY = 0, phase = 'idle', from = null
  // while the card is flying back (and for the inertia that follows), wheel and touch go nowhere: the page under it must not move
  let swallowUntil = 0
  const esc = s => String(s || '').replace(/</g, '&lt;')
  const lerp = (a, b, k) => a + (b - a) * k
  const ease = k => 1 - Math.pow(1 - k, 3)
  // where the film settles: a rounded card near the top of the page
  const card = () => ({ left: innerWidth * 0.06, top: innerHeight * 0.1, width: innerWidth * 0.88, height: innerHeight * 0.62 })
  const full = () => ({ left: 0, top: 0, width: innerWidth, height: innerHeight })
  const SHRINK = () => innerHeight * 0.9          // scroll it takes to settle the film
  const place = (r, rad) => { hero.style.left = r.left + 'px'; hero.style.top = r.top + 'px'; hero.style.width = r.width + 'px'; hero.style.height = r.height + 'px'; hero.style.borderRadius = rad + 'px' }

  function heroInner(it) {
    if (FILM[it.id]) return `<div class="pane"><video class="film" src="${FILM[it.id]}" playsinline poster="${it.cover}"></video></div>`
    if (it.tile && it.tile.endsWith('.mp4')) return `<div class="pane"><video src="${it.tile}" muted loop autoplay playsinline></video></div>`
    return `<div class="pane"><img class="${it.kind === 'phone' ? 'phone' : it.kind === 'logo' ? 'logo' : ''}" src="${it.tile || it.cover}" alt=""></div>`
  }
  // "The premise." in colour, then the first line of the story: Apple's two-part heading
  function twoPart(head, first) { return `<em>${esc(head.replace(/\.$/, ''))}.</em> ${esc(first)}` }
  function bodyHTML(it) {
    const tpl = !!(window.CASES && CASES[it.id])
    const slug = tpl ? null : CASE[it.id], c = slug && window.CS && CS.caseStudies[slug], beats = slug && CS.caseBeats[slug]
    const nxt = hooks.nextItem ? hooks.nextItem() : null
    const cs0 = tpl ? CASES[it.id] : null
    let h = `<div class="facts"><span><b>${esc(it.title)}</b></span><span>${esc(it.area)}</span><span>${esc(it.disc)}</span><span>${esc(it.year)}</span></div>
      <p class="lead"><em>${esc(it.title)}.</em> ${esc((cs0 && cs0.lead) || it.head)}</p>${cs0 && cs0.first ? '<!--cs-first-->' : ''}`
    h += `<div class="brief">${((cs0 && cs0.overview) || it.brief || [it.body]).map(t => `<p>${esc(t)}</p>`).join('')}${cs0 && cs0.points ? `<ul class="cs-pts">${cs0.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>`
    if (hooks.heroArt && FILM[it.id]) h += `<div class="filmp"><video class="film2" src="${FILM[it.id]}" playsinline controls preload="metadata"></video></div>`
    // the case study, in the same template for every flagship (cases.js); it takes the place of the separate full case study
    const cs = window.CASES && CASES[it.id]
    if (cs) {
      // one picture of the product: a screen in a phone frame (default), a picture that already has its device (bare),
      // or a desktop screenshot (shot); an .mp4 plays as a silent loop. Screens drawn without a Dynamic Island get one from the frame (island)
      const media = (x, k = x.kind || cs.frame || 'phone') => {
        const el = /\.mp4$/.test(x.src) ? `<video src="${x.src}"${x.poster ? ` poster="${x.poster}"` : ''} muted loop autoplay playsinline preload="metadata"></video>` : `<img src="${x.src}" alt="${esc(x.alt || '')}" loading="lazy">`
        if (k === 'phone') return `<div class="cs-phone"><div class="dv"><i class="hw a"></i><i class="hw b"></i><i class="hw c"></i><i class="hw d"></i><div class="bz"><div class="scr">${el}</div>${(x.island ?? cs.island) ? '<i class="isl"></i>' : ''}</div></div></div>`
        return `<div class="cs-${k}">${el}</div>`
      }
      const kindOf = x => x.kind || cs.frame || 'phone'
      const stage = (x, extra = '') => x.src2
        ? `<div class="cs-stage two k-${kindOf(x)}"><div>${media(x)}${x.l1 ? `<span>${esc(x.l1)}</span>` : ''}</div><div>${media({ ...x, src: x.src2 })}${x.l2 ? `<span>${esc(x.l2)}</span>` : ''}</div></div>`
        : `<div class="cs-stage k-${kindOf(x)}${extra}">${media(x)}</div>`
      // the words beside a picture: one large sentence, or (with a heading, several paragraphs or points) a short paragraph and a few points
      const pts = xs => xs && xs.length ? `<ul class="cs-pts">${xs.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''
      const say = x => x.h || x.pts || Array.isArray(x.p) ? `<div class="tx">${x.h ? `<h4>${esc(x.h)}</h4>` : ''}${[].concat(x.p).map(t => `<p>${esc(t)}</p>`).join('')}${pts(x.pts)}</div>` : `<p>${esc(x.p)}</p>`
      // [[$8,623,280]] in a paragraph marks a figure that counts up when it is reached
      const nm = t => esc(t).replace(/\[\[(.+?)\]\]/g, '<b class="num">$1</b>')
      const head = b => b.h && b.type !== 'text' ? `<h3 class="cs-h">${esc(b.h)}</h3>` : ''
      // first: a few screens straight under the lead, so the product is seen before the overview
      if (cs.first) h = h.replace('<!--cs-first-->', `<div class="cs-pair cs-first n${cs.first.length}">${cs.first.map(x => `<figure>${stage(x)}</figure>`).join('')}</div>`)
      if (cs.facts) h += `<div class="cs-meta">${cs.facts.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>`
      cs.blocks.forEach(b => {
        h += `<section class="cs-b b-${b.type}">` + head(b)
        if (b.type === 'text' && b.stack) h += `<div class="cs-say${b.big ? ' lg' : ''}"><h3>${esc(b.h)}</h3>${b.p.map(t => `<p>${nm(t)}</p>`).join('')}</div>`
        else if (b.type === 'text') h += `<div class="cs-text"><h3>${esc(b.h)}</h3><div>${b.p.map(t => `<p>${esc(t)}</p>`).join('')}${pts(b.pts)}</div></div>`
        if (b.type === 'html') h += `${b.p ? `<div class="tx">${b.p.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}${b.html}`
        if (b.type === 'quote') h += `<div class="cs-quote"><p>${esc(b.q)}</p>${b.by ? `<small>${esc(b.by)}</small>` : ''}</div>`
        if (b.type === 'pair') h += `<div class="cs-pair n${b.items.length}">${b.items.map(x => `<figure>${stage(x)}${x.cap ? `<figcaption>${esc(x.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`
        if (b.type === 'tabs') h += `<div class="cs-tabs"><nav>${b.items.map((x, i) => `<button data-i="${i}" class="${i ? '' : 'on'}">${esc(x.tab)}</button>`).join('')}</nav>`
          + `<div class="pane2">${stage(b.items[0])}${say(b.items[0])}</div>`
          + `<script type="application/json">${JSON.stringify(b.items.map(x => [stage(x), say(x)])).replace(/</g, '\\u003c')}</script></div>`
        if (b.type === 'rows') h += `<div class="cs-rows">${b.items.map((x, i) => `<div class="cs-row${i % 2 ? ' flip' : ''}${x.h ? ' long' : ''}"><figure>${stage(x)}</figure>${say(x)}</div>`).join('')}</div>`
        if (b.type === 'cards') h += `${b.p ? `<div class="tx">${b.p.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}<div class="cs-cards${b.items.some(x => x.src) ? ' pics' : ''}${b.n ? ' n' + b.n : ''}">${b.items.map(x => `<div class="cs-card${x.on ? ' on' : ''}">${x.src ? stage(x) : ''}<b>${esc(x.t)}</b>${x.d ? `<span>${esc(x.d)}</span>` : ''}</div>`).join('')}</div>`
        if (b.type === 'table') h += `${b.p ? `<div class="tx">${b.p.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}<div class="cs-table"><div class="tr th">${b.cols.map(c => `<span>${esc(c)}</span>`).join('')}</div>${b.rows.map(r => `<div class="tr">${r.map(c => `<span>${esc(c)}</span>`).join('')}</div>`).join('')}</div>`
        if (b.type === 'wide') h += `<div class="cs-wide">${b.p ? `<div class="tx">${b.p.map(t => `<p>${esc(t)}</p>`).join('')}${pts(b.pts)}</div>` : ''}${b.imgs.map(x => `<div class="${x.strip ? 'strip' : ''}"><img src="${x.src}" alt="${esc(x.alt || '')}" loading="lazy"></div>`).join('')}</div>`
        // photos: a grid of photographs (w: 2 for a landscape; art: artwork shown whole on a mat); b.tx puts the paragraph first
        const tx = b => b.p && ['photos', 'match', 'sheets', 'mail', 'products', 'rank', 'wall'].includes(b.type) ? `<div class="tx">${b.p.map(t => `<p>${nm(t)}</p>`).join('')}${pts(b.pts)}</div>` : ''
        h += tx(b)
        if (b.link) h += `<p class="cs-link"><a href="${b.link[1]}" target="_blank" rel="noopener">${esc(b.link[0])} ↗</a></p>`
        if (b.type === 'stats') h += `<div class="cs-stats">${b.items.map(x => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`
        if (b.type === 'products') h += `<div class="cs-products">${b.items.map(x => `<figure><img src="${x.src}" alt="${esc(x.t)}" loading="lazy"><figcaption><h4>${esc(x.t)}</h4><span>${esc(x.d)}</span><b>${esc(x.big)}</b><small>Net sales</small><dl>${x.stats.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></figcaption></figure>`).join('')}</div>`
        if (b.type === 'rank') { const mx = Math.max(...b.items.map(x => x[1])); h += `<div class="cs-rank">${b.items.map((x, i) => `<div class="${x[2] ? 'on' : ''}"><i>${i + 1}</i><span>${esc(x[0])}</span><u style="--v:${(x[1] / mx).toFixed(3)};--i:${i}"></u><em>$${x[1].toLocaleString('en-US')}</em></div>`).join('')}</div>` }
        if (b.type === 'wall') h += `<div class="cs-wall ${b.kind}">${b.ids.map(id => `<img src="m/shop/w/${id}.webp" alt="" loading="lazy">`).join('')}</div>`
        if (b.type === 'masonry') h += `<div class="cs-masonry">${b.items.map(x => `<img src="${x.src}" alt="${esc(x.alt || '')}" loading="lazy">`).join('')}</div>`
        if (b.type === 'logos') { const row = b.items.map(x => x.src ? `<img src="${x.src}" alt="${esc(x.alt)}" style="--k:${x.k || 1}">` : `<span>${esc(x.t)}</span>`).join(''); h += `<div class="cs-logos"><div class="run">${row}${row.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"')}</div></div>` }
        if (b.type === 'photos') h += `<div class="cs-photos${b.art ? ' art' : ''}${b.sq ? ' sq' : ''}" style="--n:${b.n || 4}">${b.items.map(x => `<figure class="${x.w === 2 ? 'w2' : ''}${x.flush ? ' flush' : ''}"><img src="${x.src}" alt="${esc(x.alt || '')}" loading="lazy"></figure>`).join('')}</div>`
        if (b.type === 'match') h += `<div class="cs-match">${b.items.map(x => `<figure><div class="duo"><img src="${x.proof}" alt="${esc(x.t)}, the vendor’s art proof" loading="lazy"><img src="${x.src}" alt="${esc(x.t)}, the finished product" loading="lazy"></div><figcaption>${esc(x.t)}<span>${esc(x.d || '')}</span></figcaption></figure>`).join('')}</div>`
        if (b.type === 'bars') { const mx = Math.max(...b.items.map(x => x[1])); h += `${b.p ? `<div class="tx">${b.p.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}<div class="cs-bars" role="img" aria-label="${esc(b.alt || '')}"><div class="plot">${b.items.map(x => `<i class="${x[1] === mx ? 'top' : ''}" style="--v:${(x[1] / mx).toFixed(3)}" title="${esc(x[0])}: ${x[1]}"></i>`).join('')}</div><div class="ax"><span>${esc(b.items[0][0])}</span><span>${esc(b.items[b.items.length - 1][0])}</span></div></div>${b.note ? `<p class="cs-note">${esc(b.note)}</p>` : ''}` }
        if (b.type === 'sheets') h += `<div class="cs-sheets${b.n === 3 ? ' n3' : ''}">${b.items.map(x => `<figure><img src="${x.src}" alt="${esc(x.t)}, art proof" loading="lazy"><figcaption>${esc(x.t)}<span>${esc(x.d || '')}</span></figcaption></figure>`).join('')}</div>`
        if (b.type === 'mail') h += `<div class="cs-mail">${b.items.map(x => `<figure style="--d:${x.d || 9}s"><div class="win"><img src="${x.src}" alt="${esc(x.t)} email" loading="lazy"></div><figcaption>${esc(x.t)}</figcaption></figure>`).join('')}</div>${b.note ? `<p class="cs-note">${esc(b.note)}</p>` : ''}`
        if (b.credit) h += `<p class="cs-note">${esc(b.credit)}</p>`
        h += `</section>`
      })
      if (it.live) h += `<div class="cs-try"><h3>Try it</h3>${it.bare
        ? `<div class="demo ph"><div class="mph"><div class="scr"><iframe title="${esc(it.title)} prototype" data-src="${it.live}" allow="autoplay; clipboard-write"></iframe><i class="isl"></i></div></div></div>`
        : `<div class="demo"><iframe title="${esc(it.title)} prototype" data-src="${it.live}" allow="autoplay; clipboard-write"></iframe></div>`}</div>`
      if (cs.credit) h += `<p class="credit">${cs.credit}</p>`
    }
    // the working prototype, already loaded, before the long read (Queue Blocks and the ISO redesign carry theirs inside the case study)
    // moments: one phone per moment of the product, each a short loop of the real prototype, in place of the embedded prototype
    const beat = b => `<div class="st-beat">${b.say.map(t => `<p>${esc(t)}</p>`).join('')}</div>` +
      (b.shots && b.shots.length ? `<div class="st-shots">${b.shots.map(s => `<img src="${s}" alt="" >`).join('')}</div>` : '') +
      (b.wide ? `<div class="st-wide">${b.wide.map(s => `<img src="${s}" alt="" >`).join('')}</div>` : '')
    const st = tpl ? null : it.story
    if (st) h += `<div class="st-logo"><img src="${st.logo}" alt="${esc(it.title)} app icon"><b>${esc(it.title)}</b></div>` + st.before.map(beat).join('') + (st.moments && it.moments ? `<p class="st-cap">${esc(st.moments)}</p>` : '')
    if (it.moments && !tpl) h += `<div class="moments">${it.moments.map(([label, src]) => `<figure><div class="mph"><div class="scr"><video src="${src}.mp4" poster="${src}.webp" muted loop autoplay playsinline preload="metadata"></video><i class="isl"></i></div></div><figcaption>${esc(label)}</figcaption></figure>`).join('')}</div>`
    if (st && st.after) h += st.after.map(beat).join('')
    const demo = !tpl && it.live && !it.moments && !['queue-blocks', 'iso-redesign'].includes(it.id) ? it.live : null
    const fit = demo && FIT[it.id]
    if (demo) h += `<div class="demo${fit ? ' fit' : ''}"${fit ? ` data-fit='${JSON.stringify([fit.d, fit.m])}'` : ''}><iframe title="${esc(it.title)} prototype" data-src="${demo}" allow="autoplay; clipboard-write"></iframe></div>`
      + (fit ? `<p class="open-live"><a href="${demo}" target="_blank" rel="noopener">${esc(fit.label)} <span aria-hidden="true">↗</span></a></p>` : '')
    if (c && c.stats.length) h += `<div class="stats">${c.stats.map((s, i) => `<div><b>${esc(s.value)}</b>${esc(beats && beats.stats && beats.stats[i] || s.label)}</div>`).join('')}</div>`
    if (!slug && !tpl) h += `<div class="media"></div>`
    // after a minute: move on to the next card, or keep going into the whole story
    const opts = (nxt ? `<div class="go" data-act="next"><h3><em>Next</em>${esc(nxt.title)} →</h3></div>` : '') + (slug ? `<div class="go" data-act="deep"><h3><em>Keep scrolling</em>The full case study ↓</h3></div>` : '')
    if (opts) h += `<div class="fork">${opts}</div>`
    if (MUSIC[it.id]) { const [song, url, host] = MUSIC[it.id]; h += `<p class="credit">Music: ${song} | <a href="${url}" target="_blank" rel="noopener">${host}</a><br>Royalty Free Music by <a href="https://www.free-stock-music.com" target="_blank" rel="noopener">free-stock-music.com</a></p>` }
    if (slug) h += `<div class="full"><iframe title="${esc(it.title)} case study" data-src="${slug.includes('/') ? slug : 'classic/work/' + slug}" ></iframe></div>`
    return h
  }
  async function fillMedia(it) {
    const box = scroller.querySelector('.media'); if (!box) return measure()
    const imgs = await Promise.all(it.m.map(src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src })))
    const tall = imgs.filter(i => i && i.naturalHeight / i.naturalWidth > 1.5).map(i => i.src), wide = imgs.filter(i => i && i.naturalHeight / i.naturalWidth <= 1.5).map(i => i.src)
    box.innerHTML = (tall.length ? `<div class="panel phones">${tall.map(s => `<img src="${s}">`).join('')}</div>` : '') + wide.map(s => `<div class="panel"><img src="${s}"></div>`).join('')
    box.querySelectorAll('img').forEach(i => i.onload = measure); measure()
  }
  function measure() { maxY = Math.max(0, scroller.scrollHeight - innerHeight) }
  // the prototype and the case study are whole apps; they boot during the first seconds of reading, one after the other,
  // so the boot never lands in the middle of a scroll
  function preloadFrames(it) {
    const start = f => { if (f && !f.src && cur === it) f.src = f.dataset.src }
    setTimeout(() => start(scroller.querySelector('.demo iframe')), 1700)   // after the opening has settled, so the app's boot never shares frames with it
    setTimeout(() => start(scroller.querySelector('.full iframe')), 3400)
  }
  // the case study scrolls itself once it fills the screen; until then (and when you scroll
  // back up past its top) the wheel moves this page instead
  // the last time this page took a wheel event: a gesture that docks the case study never spills into it
  let lastHere = 0
  function wheelHere(dy) {
    lastHere = performance.now()
    ty += dy
    if (ty < 0) { pull += -ty; ty = 0; if (pull > 200) close() } else pull = Math.max(0, pull - Math.abs(dy))
    ty = Math.min(ty, maxY)
  }
  // touch: the page follows the finger 1:1, then coasts. A drag that starts sideways is left to the
  // element under it (the swipeable screen rows). Pulling down past the top closes, like the wheel.
  let touchMode = false, coastRaf = 0
  function stopCoast() { cancelAnimationFrame(coastRaf); coastRaf = 0 }
  function coast(v) {
    stopCoast()
    const step = () => {
      v *= 0.95
      if (Math.abs(v) < 0.4 || !cur) { touchMode = false; return }
      ty = Math.max(0, Math.min(maxY, ty + v))
      if (ty <= 0 || ty >= maxY) { touchMode = false; return }
      coastRaf = requestAnimationFrame(step)
    }
    coastRaf = requestAnimationFrame(step)
  }
  // canTake(target, dy): true when something under the finger should scroll natively instead of the page
  function touchDriver(win, canTake) {
    let lastY = null, lastX = 0, axis = null, v = 0, lastT = 0, native = false
    win.addEventListener('touchstart', e => {
      if (!cur || busy) return
      stopCoast(); touchMode = true
      lastY = e.touches[0].clientY; lastX = e.touches[0].clientX; axis = null; v = 0; lastT = performance.now(); native = false
    }, { passive: true, capture: true })
    win.addEventListener('touchmove', e => {
      if ((cur && busy) || (!cur && performance.now() < swallowUntil)) { e.preventDefault(); return }
      if (!cur || busy || lastY == null) return
      const yy = e.touches[0].clientY, xx = e.touches[0].clientX, dy = lastY - yy
      // decide on the very first move: if that move isn't claimed, the browser starts scrolling whatever is under the finger
      if (!axis) axis = Math.abs(xx - lastX) > Math.abs(yy - lastY) ? 'x' : 'y'
      if (axis === 'x') return
      native = canTake ? canTake(e.target, dy) : false
      lastY = yy
      if (native) return
      e.preventDefault(); e.stopImmediatePropagation()
      const now = performance.now(), dt = Math.max(1, now - lastT); lastT = now
      v = v * 0.4 + (dy / dt) * 16 * 0.6
      wheelHere(dy)
    }, { passive: false, capture: true })
    win.addEventListener('touchend', () => {
      if (lastY == null) return
      lastY = null
      if (!native && axis === 'y' && performance.now() - lastT < 90 && Math.abs(v) > 1) coast(v)
      else touchMode = false
    }, { passive: true, capture: true })
  }

  function wireFrame(frame) {
    frame.addEventListener('load', () => {
      let w; try { w = frame.contentWindow; w.document } catch (e) { return }
      w.addEventListener('wheel', e => {
        if (!cur) return
        const deck = w.isoDeck, docked = ty >= maxY - 2 && y >= maxY - 6, atTop = w.scrollY <= 0 && (!deck || deck.index() === 0)
        if (!docked || (atTop && e.deltaY < 0) || performance.now() - lastHere < 260) { e.preventDefault(); e.stopImmediatePropagation(); wheelHere(e.deltaY) }
      }, { passive: false, capture: true })
      w.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close() })
      frame.classList.add('wired')
      touchDriver(w, (t, dy) => {
        const deck = w.isoDeck, docked = ty >= maxY - 2 && y >= maxY - 6, atTop = w.scrollY <= 0 && (!deck || deck.index() === 0)
        return docked && !(atTop && dy < 0)
      })
    })
  }

  // over the prototype, the wheel still moves this page, unless it is scrolling something inside the prototype:
  // a list, or (once the frame is fully in view) the prototype's own page, until it reaches its top or bottom
  function wireDemo(frame) {
    frame.addEventListener('load', () => {
      let w; try { w = frame.contentWindow; w.document } catch (e) { return }
      const inView = () => { const r = frame.getBoundingClientRect(); return r.top >= -4 && r.bottom <= innerHeight + 4 }
      const canScroll = (el, dy) => {
        if (!inView()) return false   // until the whole prototype is on screen, a swipe or wheel over it moves the page
        for (; el && el !== w.document.documentElement; el = el.parentElement) { const cs = w.getComputedStyle(el); if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) { if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true } }
        const se = w.document.scrollingElement
        if (inView() && se && se.scrollHeight > w.innerHeight + 1) return dy > 0 ? w.scrollY + w.innerHeight < se.scrollHeight - 1 : w.scrollY > 0
        return false
      }
      w.addEventListener('wheel', e => { if (!cur) return; if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || canScroll(e.target, e.deltaY)) return; e.preventDefault(); e.stopImmediatePropagation(); wheelHere(e.deltaY) }, { passive: false, capture: true })
      touchDriver(w, (t, dy) => canScroll(t, dy))
      frame.classList.add('wired')
      w.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close() })
      measure()
    })
  }
  const CARD_SHADOW = '0 1px 2px rgba(0,0,0,.11), 0 7px 16px rgba(0,0,0,.11), 0 22px 46px rgba(0,0,0,.10)', NO_SHADOW = '0 1px 2px rgba(0,0,0,0), 0 7px 16px rgba(0,0,0,0), 0 22px 46px rgba(0,0,0,0)'
  let ghost = null, ghostSize = null, ghostRaf = 0
  function makeGhost(r) {
    dropGhost()
    const face = hooks.cardFace && hooks.cardFace(); if (!face) return null
    const g = document.createElement('div'); g.className = 'card ch-ghost'
    const f = face.cloneNode(true); f.querySelectorAll('video').forEach(v => v.remove())
    g.appendChild(f); g.style.width = r.width + 'px'; g.style.height = r.height + 'px'
    hero.appendChild(g); ghost = g; ghostSize = { w: r.width, h: r.height }
    // scaled evenly (never stretched) to cover the hero, centred; at the card's own size this is exactly the card
    const sync = () => { if (!ghost) return; const W = hero.offsetWidth, H = hero.offsetHeight, k = Math.max(W / ghostSize.w, H / ghostSize.h); ghost.style.transform = `translate(${(W - ghostSize.w * k) / 2}px, ${(H - ghostSize.h * k) / 2}px) scale(${k})`; ghostRaf = requestAnimationFrame(sync) }
    sync(); return g
  }
  function dropGhost() { cancelAnimationFrame(ghostRaf); if (ghost) ghost.remove(); ghost = null }
  function open(it, fromEl, h) {
    if (busy || cur) return
    build(it, fromEl, h, 'morph')
  }
  // mode 'morph': the card grows into the page. mode 'swap': the page is already open and the next
  // project fades up in place, so moving between projects never closes and reopens a window.
  function build(it, fromEl, h, mode) {
    busy = true; cur = it; hooks = h || {}; y = ty = 0; pull = 0; from = fromEl
    loopKey = ''
    scroller.style.transform = 'translateY(0px)'
    root.style.setProperty('--acc', it.acc); root.style.setProperty('--tint', it.tint)
    const art = hooks.heroArt && hooks.heroArt()
    hero.classList.remove('roomy', 'roomy-t', 'settled')
    hero.classList.toggle('tile', !!art)
    hero.classList.toggle('still', !art && !FILM[it.id] && !(it.tile && it.tile.endsWith('.mp4')))
    if (art) {
      hero.innerHTML = `<div class="card hero-tile p-${it.id}"></div><div class="over"><small>${esc(it.area)} · ${esc(it.year)}</small><h1>${esc(it.title)}.<br><span>${esc(it.short || it.head)}</span></h1></div>`
      const cl = art.cloneNode(true); hero.firstChild.appendChild(cl)
      const stage = document.createElement('div'); stage.className = 'stage'; stage.append(...cl.childNodes); cl.appendChild(stage)
      // Pick Up's screen grid starts where the tile left it, then flies out and fades, so the open hero is the icon alone
      if (cl.querySelector('.pgrid')) { const ht = hero.firstChild; ht.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => ht.classList.remove('on'))) }
      // the headline needs its own band wherever it would sit on the work: always on a phone, and on a wide screen
      // for the screenshots that span the page (a phone or an icon stands clear of it there)
      const dev = stage.querySelector('.dev'), kind = dev && ['win', 'winv', 'panel', 'pic', 'phone', 'phonev', 'icon', 'logo'].find(c => dev.classList.contains(c))
      const wide = innerWidth > 820 && innerWidth > innerHeight
      if (kind && (!wide || ['win', 'winv', 'panel', 'pic'].includes(kind))) {
        hero.classList.add('roomy-t')
        const ovEl = hero.querySelector('.over')
        hero.style.setProperty('--tt', Math.round(innerHeight * 0.09 + ovEl.offsetHeight + Math.max(24, innerHeight * 0.035)) + 'px')
        hero.style.setProperty('--band', 1)
        stage.addEventListener('transitionend', e => { if (e.target === stage && hero.classList.contains('roomy')) hero.classList.add('settled') })
        if (mode === 'swap') hero.classList.add('roomy', 'settled'); else requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('roomy')))
      }
      cl.querySelectorAll('video').forEach((v, k) => { const o = art.querySelectorAll('video')[k]; v.muted = true; if (o) v.currentTime = o.currentTime; v.play().catch(() => {}) })
      if (hooks.wasLifted && hooks.wasLifted()) { const d = cl.querySelector('.dev'); if (d) { d.classList.add('lifted'); requestAnimationFrame(() => requestAnimationFrame(() => d.classList.remove('lifted'))) } }
    } else hero.innerHTML = heroInner(it) + `<div class="shade"></div><div class="over"><small>${esc(it.area)} · ${esc(it.year)}</small><h1>${esc(it.title)}.<br><span>${esc(it.short || it.head)}</span></h1></div>` + (FILM[it.id] ? `<div class="ctrl"><button class="pp">Pause</button><div class="bar"><i></i></div><button class="snd">Sound on</button></div>` : '')
    film = hero.querySelector('video.film')
    setTimeout(() => { const f2 = scroller.querySelector('video.film2'); if (!f2) return
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { f2.volume = 0.3; f2.play().catch(() => { f2.muted = true; f2.play().catch(() => {}) }) } else f2.pause() }), { threshold: 0.5 }); io.observe(f2); f2._io = io }, 0)
    if (film) {
      film.volume = 0.3; film.muted = false; film.play().catch(() => { film.muted = true; film.play().catch(() => {}) })
      const pp = hero.querySelector('.pp'), snd = hero.querySelector('.snd'), bar = hero.querySelector('.bar i')
      pp.onclick = e => { e.stopPropagation(); film.paused ? film.play() : film.pause(); pp.textContent = film.paused ? 'Play' : 'Pause' }
      const lab = () => snd.textContent = film.muted ? 'Sound off' : 'Sound on'
      snd.onclick = e => { e.stopPropagation(); film.muted = !film.muted; lab() }; film.addEventListener('volumechange', lab); lab()
      film.ontimeupdate = () => bar.style.width = (film.currentTime / (film.duration || 1) * 100) + '%'
    }
    const C = card()
    scroller.innerHTML = `<div class="body" style="top:${SHRINK() + C.top + C.height + 56}px">${bodyHTML(it)}</div>`
    const nxt = hooks.nextItem ? hooks.nextItem() : null
    const body = scroller.querySelector('.body'), frame = scroller.querySelector('.full iframe')
    if (frame) body.classList.add('framed')
    scroller.querySelectorAll('.fork .go').forEach(g => g.onclick = () => {
      if (g.dataset.act === 'next' && nxt) { if (hooks.next) hooks.next(nxt); else { const hk = hooks; close(() => hk.next && hk.next(nxt)) } }
      else ty = maxY   // glide down until the case study fills the screen
    })
    if (frame) wireFrame(frame)
    const demoF = scroller.querySelector('.demo iframe'); if (demoF) wireDemo(demoF)
    // a fitted embed: keep the frame at the game's own size and scale it to the box, on load and whenever the column changes width
    scroller.querySelectorAll('.demo.fit').forEach(box => {
      const [dsk, mob] = JSON.parse(box.dataset.fit), fr = box.querySelector('iframe')
      const fitNow = () => { const [w, h] = matchMedia('(max-width: 760px)').matches ? mob : dsk, s = box.clientWidth / w
        if (!s) return
        box.style.height = Math.round(h * s) + 'px'; fr.style.width = w + 'px'; fr.style.height = h + 'px'; fr.style.transform = `scale(${s})`; measure() }
      fitNow(); if (window.ResizeObserver) new ResizeObserver(fitNow).observe(box)
    })
    scroller.querySelectorAll('iframe').forEach(f => f.addEventListener('load', () => f.classList.add('ready')))
    // story images arrive after the page is measured; re-measure as each one lands so the page can scroll to its end
    scroller.querySelectorAll('.body img').forEach(i => { if (!i.complete) i.addEventListener('load', measure) })
    scroller.querySelectorAll('.body video').forEach(v => v.addEventListener('loadedmetadata', measure))
    // a long email scrolls through its window while the pointer is on it (a tap starts and stops it on a phone)
    // the Harvard Shop page: figures count up and settle green, rank bars grow, wall frames and sections rise in as they are reached
    // drawn sections (Prep): each plays its motion once, the first time it is reached; the before/after switch flips all three phones
    if (scroller.querySelector('.pp')) {
      const pps = scroller.querySelectorAll('.pp-room, .pp-flow, .pp-ba, .pp-brand, .pp-road')
      const flip = (ba, on) => { ba.classList.add('moving'); ba.classList.toggle('after', on); clearTimeout(ba._t); ba._t = setTimeout(() => ba.classList.remove('moving'), 1500) }
      if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in'); if (e.target.classList.contains('pp-ba')) setTimeout(() => flip(e.target, true), 900) }), { threshold: .3 }); pps.forEach(p => io.observe(p)) }
      else pps.forEach(p => p.classList.add('in', 'after'))
      scroller.querySelectorAll('.pp-ba .sw button').forEach(b => b.addEventListener('click', () => flip(b.closest('.pp-ba'), b.dataset.v === '1')))
      scroller.querySelectorAll('.pp-brand .fo').forEach(b => b.addEventListener('click', () => b.classList.toggle('on')))
    }
    if (scroller.querySelector('.cs-wall') && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const count = (el, ms, done) => { const m = el.textContent.match(/^(\D*)([\d,]+(?:\.\d+)?)([\s\S]*)$/); if (!m) return
        const end = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, t0 = performance.now()
        const step = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3)
          el.textContent = m[1] + (end * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3]
          if (k < 1) requestAnimationFrame(step); else if (done) el.classList.add('done') }
        requestAnimationFrame(step) }
      const once = (els, fn, opt) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target) } }), opt); els.forEach(el => io.observe(el)) }
      once(scroller.querySelectorAll('.cs-products figcaption'), f => { count(f.querySelector('b'), 1600, true); f.querySelectorAll('dd').forEach(d => count(d, 1200)) }, { threshold: .5 })
      once(scroller.querySelectorAll('.num'), n => count(n, 1500, true), { threshold: 1, rootMargin: '0px 0px -8% 0px' })
      scroller.querySelectorAll('.cs-rank').forEach(r => r.classList.add('anim'))
      once(scroller.querySelectorAll('.cs-rank'), r => { r.classList.add('in'); r.querySelectorAll('em').forEach((e, i) => setTimeout(() => count(e, 900), i * 45)) }, { threshold: .12 })
      scroller.querySelectorAll('.cs-wall').forEach(w => w.classList.add('anim'))
      once(scroller.querySelectorAll('.cs-wall img'), im => { im.style.transitionDelay = Math.round(im.offsetLeft / Math.max(1, im.parentNode.offsetWidth) * 360) + 'ms'; im.classList.add('in') }, { rootMargin: '0px 0px -4% 0px' })
      const rv = scroller.querySelectorAll('.cs-h, .cs-say, .cs-text, .cs-products figure, .cs-card, .cs-sheets figure, .cs-match > *, .cs-mail figure, .cs-photos > *, .cs-masonry > *')
      rv.forEach(el => el.classList.add('rv'))
      once(rv, el => { el.style.transitionDelay = Math.round(el.offsetLeft / Math.max(1, scroller.clientWidth) * 280) + 'ms'; el.classList.add('in'); setTimeout(() => { el.classList.remove('rv', 'in'); el.style.transitionDelay = '' }, 1700) }, { rootMargin: '0px 0px -6% 0px' })
    }
    scroller.querySelectorAll('.cs-mail figure').forEach(f => {
      const on = () => { const im = f.querySelector('img'), w = f.querySelector('.win'); f.style.setProperty('--d', Math.max(3, (im.offsetHeight - w.offsetHeight) / 240).toFixed(1) + 's'); f.classList.add('go') }
      f.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on() })
      f.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') f.classList.remove('go') })
      f.addEventListener('click', () => f.classList.contains('go') ? f.classList.remove('go') : on())
    })
    scroller.querySelectorAll('.cs-tabs').forEach(t => { const items = JSON.parse(t.querySelector('script').textContent), pane = t.querySelector('.pane2')
      t.querySelectorAll('nav button').forEach(btn => btn.onclick = () => {
        if (btn.classList.contains('on')) return
        t.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === btn))
        const [st, tx] = items[+btn.dataset.i]; pane.classList.add('swap')
        setTimeout(() => { pane.innerHTML = st + tx; requestAnimationFrame(() => pane.classList.remove('swap')); measure() }, 170)
      }) })
    local.innerHTML = `<b>${esc(it.title)}</b><nav><span data-go="0">Overview</span>${CASE[it.id] && !(window.CASES && CASES[it.id]) ? '<span data-go="1">Full case study</span>' : ''}${it.live ? `<a href="${it.live}" target="_blank">Try it</a>` : ''}${it.site ? `<a href="${it.site[1]}" target="_blank" rel="noopener">${esc(it.site[0])}</a>` : ''}</nav>`
    local.querySelectorAll('[data-go]').forEach(n => n.onclick = () => { ty = n.dataset.go === '0' ? 0 : maxY })
    fillMedia(it)
    const F = full(), ov = hero.querySelector('.over')
    fromEl.style.visibility = 'hidden'
    root.classList.add('on'); hooks.onOpen && hooks.onOpen()
    // the headline rises while the picture is still settling, so the two arrive as one move
    const headline = delay => ov.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 760, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
    const done = () => { place(F, 0); hero.getAnimations().forEach(x => x.cancel()); phase = 'open'; busy = false; measure(); preloadFrames(it) }
    if (mode === 'swap') {
      place(F, 0); phase = 'open'
      hero.animate([{ opacity: 0, transform: 'scale(1.035)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = done
      scroller.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 300, easing: 'ease-out', fill: 'backwards' })
      headline(260)
      return
    }
    // the card opens to the full screen
    document.body.classList.add('ch-busy')
    const r = hooks.fromRect ? hooks.fromRect() : fromEl.getBoundingClientRect()
    const rad = hooks.targetRadius ? hooks.targetRadius() : '28px', rz = hooks.cardRotate ? hooks.cardRotate() : '0deg'
    place(r, 0)
    const g = hooks.heroArt ? null : makeGhost(r)
    hero.animate([{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: rad, transform: `rotate(${rz})`, boxShadow: (hooks.flat ? NO_SHADOW : CARD_SHADOW) }, { left: '0px', top: '0px', width: F.width + 'px', height: F.height + 'px', borderRadius: '0px', transform: 'rotate(0deg)', boxShadow: NO_SHADOW }], { duration: 820, easing: 'cubic-bezier(.22,.9,.22,1)', fill: 'forwards' }).onfinish = () => { dropGhost(); done() }
    if (g) g.animate([{ opacity: 1 }, { opacity: 1, offset: 0.12 }, { opacity: 0, offset: 0.45 }, { opacity: 0 }], { duration: 820, easing: 'linear', fill: 'forwards' })
    headline(420)
  }
  // to the next project without leaving the page: this one dissolves, the next one fades up in its place
  function swap(it, fromEl, h) {
    if (busy || !cur) return
    busy = true; phase = 'swapping'
    if (film) { film.pause(); film.muted = true }
    local.classList.remove('show')
    const old = hooks, oldFrom = from
    const out = { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    scroller.animate([{ opacity: 1 }, { opacity: 0 }], out)
    hero.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(10px)' }], out).onfinish = () => {
      hero.getAnimations().forEach(x => x.cancel()); scroller.getAnimations().forEach(x => x.cancel())
      old && old.onClose && old.onClose(); if (oldFrom) oldFrom.style.visibility = ''
      build(it, fromEl, h, 'swap')
    }
  }
  function close(after) {
    if (busy || !cur) return
    busy = true; phase = 'closing'
    if (film) { film.pause(); film.muted = true }
    const r0 = hero.getBoundingClientRect(), t = hooks.targetRect ? hooks.targetRect() : r0
    local.classList.remove('show'); root.classList.remove('on'); hooks.onClose && hooks.onClose()
    hero.classList.remove('settled', 'roomy')   // the work slides back to its place on the tile as the hero shrinks onto it
    // stop the headline mid-entrance and let it go quickly, so nothing is still arriving while the card shrinks away
    hero.querySelectorAll('.over,.ctrl,.shade').forEach(n => { const o = getComputedStyle(n).opacity; n.getAnimations().forEach(x => x.cancel()); n.style.opacity = 0; n.animate([{ opacity: o }, { opacity: 0 }], { duration: 160, easing: 'ease-out' }) })
    scroller.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' })
    const finish = () => {
      dropGhost(); hero.getAnimations().forEach(x => x.cancel()); scroller.getAnimations().forEach(x => x.cancel()); hero.innerHTML = ''; hero.style.width = '0px'; scroller.innerHTML = ''
      requestAnimationFrame(() => document.body.classList.remove('ch-busy'))
      cur = null; busy = false; phase = 'idle'; film = null; const hk = hooks; hooks = null; swallowUntil = performance.now() + 800
      hk && hk.onClosed && hk.onClosed(); after && after()
    }
    if (r0.bottom < innerHeight * 0.3) {
      hero.style.opacity = 0
      if (from) { from.style.visibility = ''; from.animate([{ opacity: 0, transform: 'translateY(26px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 140, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }) }
      setTimeout(() => { hero.style.opacity = ''; finish() }, 780)
      return
    }
    const rad = hooks.targetRadius ? hooks.targetRadius() : '28px', rz = hooks.cardRotate ? hooks.cardRotate() : '0deg'
    const g = hooks.heroArt ? null : makeGhost(t)
    const a = hero.animate([{ left: r0.left + 'px', top: r0.top + 'px', width: r0.width + 'px', height: r0.height + 'px', borderRadius: getComputedStyle(hero).borderRadius, transform: 'rotate(0deg)', boxShadow: NO_SHADOW }, { left: t.left + 'px', top: t.top + 'px', width: t.width + 'px', height: t.height + 'px', borderRadius: rad, transform: `rotate(${rz})`, boxShadow: (hooks.flat ? NO_SHADOW : CARD_SHADOW) }], { duration: 720, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
    if (g) g.animate([{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1, offset: 0.78 }, { opacity: 1 }], { duration: 720, easing: 'linear', fill: 'forwards' })
    else if (!hooks.heroArt) hero.animate([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: 720, easing: 'ease-in', fill: 'forwards' })
    // the page is the card by the end, so the real one appears under it in the same place and nothing jumps
    a.onfinish = () => { if (from) from.style.visibility = ''; finish() }
  }
  addEventListener('wheel', e => {
    if (!cur && performance.now() > swallowUntil) return
    e.preventDefault()
    if (!cur || busy) return
    wheelHere(e.deltaY)
  }, { passive: false })
  touchDriver(window, (t) => !!(t.closest && t.closest('.ctrl, .local, .close')))
  addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close() })
  closeB.onclick = () => close()
  addEventListener('resize', measure)
  let loopKey = ''
  ;(function loop() {
    if (cur && phase === 'open') {
      if (Math.abs(ty - y) < 0.05) y = ty
      const key = y + '|' + ty + '|' + maxY + '|' + innerWidth + '|' + innerHeight
      if (key === loopKey) return requestAnimationFrame(loop)   // at rest: nothing to place
      loopKey = y === ty ? key : ''
      y += (ty - y) * (touchMode ? 0.55 : 0.18)
      scroller.style.transform = `translateY(${-y}px)`
      // the film settles from the full screen into its card as you scroll, then rides up with the page
      const k = ease(Math.min(1, y / SHRINK())), F = full(), C = card()
      const r = { left: lerp(F.left, C.left, k), top: lerp(F.top, C.top, k), width: lerp(F.width, C.width, k), height: lerp(F.height, C.height, k) }
      if (y > SHRINK()) r.top = C.top - (y - SHRINK())
      place(r, 28 * k)
      const over = hero.querySelector('.over'); if (over) over.style.opacity = 1 - Math.min(1, y / (SHRINK() * 0.3))
      hero.style.setProperty('--band', (1 - k).toFixed(4))
      const ctrl = hero.querySelector('.ctrl'); if (ctrl) ctrl.style.opacity = 1 - Math.min(1, y / (SHRINK() * 0.5))
      const shade = hero.querySelector('.shade'); if (shade) shade.style.opacity = 1 - k
      const fr = scroller.querySelector('.full iframe')
      if (fr && !fr.src && y > SHRINK() * 0.4) fr.src = fr.dataset.src
      const dm = scroller.querySelector('.demo iframe')
      if (dm && !dm.src && y > SHRINK() * 0.2) dm.src = dm.dataset.src
      const inFrame = fr && y > maxY - innerHeight * 0.5
      local.classList.toggle('show', y > SHRINK() * 0.85 && !inFrame)
      closeB.classList.toggle('light', y > SHRINK() * 0.6)
      closeB.style.top = y > SHRINK() * 0.85 ? '9px' : '16px'
    }
    requestAnimationFrame(loop)
  })()
  window.Chapter = { open, close, swap, isOpen: () => !!cur }
})()
