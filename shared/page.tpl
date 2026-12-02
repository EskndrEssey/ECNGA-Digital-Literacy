<!doctype html>
<html lang="{{LANG}}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{TITLE}} | ECNGA Digital Literacy</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=Cinzel:wght@700;900&family=Great+Vibes&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../shared/style.css">
<link rel="stylesheet" href="../shared/ecnga.css">
</head>
<body>
<header>
  <a href="../index.html" title="All ECNGA courses"><img class="brand" src="../shared/ecnga-logo.png" alt="ECNGA logo"></a>
  <button id="menuBtn" class="tbtn" aria-label="Show all slides">☰ <span>All slides</span></button>
  <div id="chap"></div>
  <div class="tools">
    <button id="pres" class="tbtn" aria-label="Teacher mode: present on a big screen">🎬 <span>Teacher mode</span></button>
    <button id="say" class="tbtn" aria-label="Read this slide out loud">🔊 <span>Read to me</span></button>
    <button id="smaller" class="tbtn" aria-label="Make words smaller">A−</button>
    <button id="bigger" class="tbtn" aria-label="Make words bigger">A+</button>
  </div>
</header>
<main id="stage"></main>
<footer>
  <button id="prev" class="nav">◀ Back</button>
  <div id="prog"><div id="track"><div id="bar"></div></div><div id="count"></div></div>
  <button id="next" class="nav go">Next ▶</button>
</footer>
<div id="menu" hidden><div class="panel" id="mpanel"></div></div>
{{PRESCRIPT}}
<script>const COURSE = {{CONFIG}}; if (typeof UI_OVERRIDE !== 'undefined') COURSE.ui = UI_OVERRIDE;</script>
<script src="../shared/engine.js"></script>
<script src="../shared/draw.js"></script>
<script src="../shared/widgets.js"></script>
<script src="course.js"></script>
<script>start();</script>
</body>
</html>
