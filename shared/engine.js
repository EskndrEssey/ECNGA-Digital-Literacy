/* ECNGA Digital Literacy - presentation engine (config-driven; each course defines COURSE and slides) */
const CH = COURSE.chapters;
/* UI text. English by default; a course can override any of it with COURSE.ui (for example Tigrinya). */
const UI = Object.assign({
  session: n => `Session ${n}`, sessionStart: 'Session start', next: 'Next ▶', again: 'Start again ↺', back: '◀ Back',
  count: (a, b) => `Slide ${a} of ${b}`, allSlides: 'All slides', close: '✕ Close', readToMe: 'Read to me',
  yes: '🎉 Yes! ', notQuiteTry: 'Not quite. Try another one.', notQuite: 'Not quite. ',
  qOf: (a, b) => `Question ${a} of ${b}`, nextQ: 'Next question ▶', seeScore: 'See my score ▶', tryAgain: '↺ Try again',
  score: (a, b) => `🏆 You got <b>${a} out of ${b}</b>!`, perfect: 'Perfect score. Well done!', goodWork: 'Good work. Try the ones you missed again.',
  itemOf: (a, b) => `Item ${a} of ${b}`, sorted: (a, b) => `🏆 All sorted!<br><span>${a} right the first time out of ${b}.</span>`, right: 'Right!', thinkAgain: 'Not quite. Think again and try another box.',
  tTrue: '✔ True', tFalse: '✘ False', scoreShort: (a, b) => `🏆 You got <b>${a} of ${b}</b>!`, stOf: (a, b) => `Statement ${a} of ${b}`, next2: 'Next ▶',
  matchOk: '✅ A match!', allMatched: '🏆 All matched. Great job!', noMatch: 'Not a match. Try again.',
  allDone: '🏆 All done. Well done!', nOf: (a, b) => `${a} of ${b} done`, showStep: n => `Show step ${n} ▶`, allSteps: '✅ That is all the steps!',
  mouseMaster: '🏆 You did it! Mouse master!',
  orgName: 'Eritrean Community New Generation Association (ECNGA)', program: 'Digital Literacy Program', handoutOf: n => `Handout ${n} of 3`,
  hName: 'Name', hDate: 'Date', hWords: '🔑 Key words', hRemember: '✅ Remember', hQuestions: '✏️ Questions', hQuiz: '🧠 Quick quiz', hHome: '🏠 Take-home practice',
  hCheck: '✔ Check my quiz answers', hPrint: '🖨️ Print this handout', hHint: 'Fill it in on the screen, or print it and write by hand. It prints on 2 pages or less.',
  hScore: (a, b) => `Quiz score: <b>${a} of ${b}</b>`, hPerfect: '🏆 Perfect!', hRetry: 'Look at the red ones and try again.',
  hFoot: 'Presented by the Eritrean Community New Generation Association (ECNGA). Thank you for learning with us.',
  cert: 'Certificate', certOf: 'of Completion', certTo: 'This certificate is proudly presented to', yourName: 'Your Name',
  certFor: n => `for successfully completing the <b>${n}</b> course,`, certBy: 'Presented by the <b>Eritrean Community New Generation Association (ECNGA)</b>',
  certDate: 'Date', certSig: 'ECNGA', certWell: 'Well done!', typeName: 'Type your name here', print: '🖨️ Print', congrats: 'Congratulations!',
  congratsText: n => `You finished the <b>${n}</b> course. Type your name on the certificate, then print it if you like.<br><br><b>Well done!</b> 🎉`
}, COURSE.ui || {});

const S = [];
function add(o){ S.push(o); }
function chap(ch, text, items){ S.push({ch, lay:'chap', title:CH[ch].n, text, items}); }

const $ = s => document.querySelector(s);
let cur = 0, timers = [], alive = 0;
const KEY = COURSE.key;

const ctx = {
  every(f, ms){ const t = setInterval(f, ms); timers.push(() => clearInterval(t)); return t; },
  after(f, ms){ const t = setTimeout(f, ms); timers.push(() => clearTimeout(t)); return t; },
  on(el, ev, f, o){ el.addEventListener(ev, f, o); timers.push(() => el.removeEventListener(ev, f, o)); },
  raf(f){ const id = alive; const loop = t => { if (id !== alive) return; if (f(t) !== false) requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  alive(){ return alive; }
};

function confetti(el, n = 60){
  const cols = ['#7c4dff','#2f80ed','#00a3a3','#23a455','#ff8a00','#e53965','#ffd23f'];
  for (let i = 0; i < n; i++){
    const d = document.createElement('div');
    d.className = 'confetti';
    d.style.left = Math.random()*100 + '%';
    d.style.background = cols[i % cols.length];
    d.style.animationDelay = (Math.random()*0.6) + 's';
    d.style.animationDuration = (2 + Math.random()*1.4) + 's';
    el.appendChild(d);
    setTimeout(() => d.remove(), 4200);
  }
}

/* quiz helper: returns {art, init} */
function quiz(q, opts, ok, why){
  return {
    art: `<div class="quiz"><div class="qq">${q}</div><div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`,
    init(el){
      const fb = el.querySelector('.fb');
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (+b.dataset.i === ok){
          el.querySelectorAll('.opt').forEach(x => x.classList.remove('wrong'));
          b.classList.add('right'); fb.className = 'fb good'; fb.innerHTML = '🎉 Yes! ' + why; confetti(el);
        } else {
          b.classList.add('wrong'); fb.className = 'fb bad'; fb.innerHTML = 'Not quite. Try another one, you can do it!';
        }
      });
    }
  };
}

function bubbles(){
  let h = '';
  for (let i = 0; i < 7; i++){
    const s = 40 + (i*37) % 120;
    h += `<span class="bub" style="width:${s}px;height:${s}px;left:${(i*16+5)%95}%;top:${(i*29+8)%85}%;animation-delay:-${i}s"></span>`;
  }
  return h;
}

function render(n, dir = 1){
  timers.forEach(f => f()); timers = []; alive++;
  stopSpeak();
  cur = Math.max(0, Math.min(S.length - 1, n));
  const s = S[cur], c = CH[s.ch];
  document.documentElement.style.setProperty('--c', c.c);
  $('#chap').innerHTML = `${c.icon} ${s.ch >= 1 && s.ch < CH.length - 1 ? UI.session(s.ch) + ': ' : ''}${c.n}`;
  let h;
  if (s.lay === 'chap'){
    h = `<section class="slide chap ${dir < 0 ? 'back' : ''}">${bubbles()}<div class="bigicon">${c.icon}</div><div class="cnum">${s.ch >= 1 && s.ch < CH.length - 1 ? UI.session(s.ch) : ''}</div><h1>${s.title}</h1><p>${s.text}</p>${s.items ? `<ul class="clist">${s.items.map((x,i)=>`<li style="animation-delay:${0.5 + i*0.15}s">${x}</li>`).join('')}</ul>` : ''}</section>`;
  } else if (s.lay === 'sheet'){
    h = `<section class="slide sheet ${dir < 0 ? 'back' : ''}">${s.html()}</section>`;
  } else {
    const art = typeof s.art === 'function' ? s.art() : (s.art || '');
    h = `<section class="slide ${s.lay || ''} ${dir < 0 ? 'back' : ''}"><div class="art">${art}</div><div class="txt"><span class="kick">${c.icon} ${c.n}</span><h1>${s.title}</h1><div class="body">${s.text || ''}</div>${s.tip ? `<div class="tip"><span class="tl">${s.tipT || '💡 Good to know'}</span>${s.tip}</div>` : ''}</div></section>`;
  }
  $('#stage').innerHTML = h;
  armReveal();
  window.STEPPER = null;
  if (s.init){ try { s.init($('#stage .art') || $('#stage'), ctx); } catch (e){ console.error(e); } }
  $('#prev').disabled = cur === 0;
  $('#next').textContent = cur === S.length - 1 ? UI.again : UI.next;
  $('#bar').style.width = ((cur + 1) / S.length * 100) + '%';
  $('#count').textContent = UI.count(cur + 1, S.length);
  try { localStorage.setItem(KEY, cur); } catch (e){}
  try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e){}
  window.scrollTo(0, 0);
}
function go(n){ render(n, n >= cur ? 1 : -1); }
/* Teacher mode: bullets and the tip appear one press at a time, so the teacher sets the pace */
function revealables(){ return [...document.querySelectorAll('#stage .txt .body li, #stage .txt .tip')].filter(x => x.dataset.hid === '1'); }
function armReveal(){
  if (!document.documentElement.classList.contains('present')) return;
  document.querySelectorAll('#stage .txt .body li, #stage .txt .tip').forEach(x => { x.dataset.hid = '1'; x.classList.add('hid'); });
}
function revealOne(){ const r = revealables(); if (!r.length) return false; r[0].dataset.hid = '0'; r[0].classList.remove('hid'); return true; }
function togglePresent(on){
  const h = document.documentElement; on = on === undefined ? !h.classList.contains('present') : on;
  h.classList.toggle('present', on); $('#pres').classList.toggle('on', on);
  $('#pres').innerHTML = on ? '✕ <span>Exit teacher mode</span>' : '🎬 <span>Teacher mode</span>';
  try { if (on && !document.fullscreenElement) document.documentElement.requestFullscreen(); if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e){}
  render(cur);
}
function next(){ if (revealOne()) return; if (document.documentElement.classList.contains('present') && window.STEPPER && window.STEPPER.next()) return; if (cur === S.length - 1) go(0); else go(cur + 1); }
function prev(){ if (cur > 0) go(cur - 1); }

/* read aloud */
function stopSpeak(){
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const b = $('#say'); if (b) b.classList.remove('on');
}
function speak(){
  if (!('speechSynthesis' in window)) return;
  if (speechSynthesis.speaking){ stopSpeak(); return; }
  const parts = [...document.querySelectorAll('#stage h1, #stage .body, #stage .tip, #stage .chap p, #stage .clist li, #stage .qq')].map(e => e.innerText);
  const t = parts.join('. ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '').replace(/[◀▶↵⌫⇧]/g, '');
  const u = new SpeechSynthesisUtterance(t);
  u.rate = 0.88; u.lang = 'en-US';
  u.onend = () => $('#say').classList.remove('on');
  speechSynthesis.speak(u);
  $('#say').classList.add('on');
}

/* menu */
function buildMenu(){
  let h = `<button class="bigbtn alt" id="mclose" style="float:right;margin:0">${UI.close}</button><h2>${UI.allSlides}</h2>`;
  let last = -1;
  S.forEach((s, i) => {
    if (s.ch !== last){ last = s.ch; h += `<div class="mch" style="background:${CH[s.ch].c}">${CH[s.ch].icon} ${CH[s.ch].n}</div>`; }
    h += `<button class="mi ${i === cur ? 'cur' : ''}" data-i="${i}">${i + 1}. ${s.lay === 'chap' ? UI.sessionStart : s.title}</button>`;
  });
  $('#mpanel').innerHTML = h;
  $('#mclose').onclick = closeMenu;
  $('#mpanel').querySelectorAll('.mi').forEach(b => b.onclick = () => { closeMenu(); go(+b.dataset.i); });
}
function openMenu(){ buildMenu(); $('#menu').hidden = false; const c = $('#mpanel .cur'); if (c) c.scrollIntoView({block:'center'}); }
function closeMenu(){ $('#menu').hidden = true; }

function setFs(v){
  v = Math.max(0.8, Math.min(1.6, Math.round(v * 10) / 10));
  document.documentElement.style.setProperty('--fs', v);
  try { localStorage.setItem(KEY + '-fs', v); } catch (e){}
}

function start(){
  document.documentElement.lang = COURSE.lang || 'en';
  $('#menuBtn').innerHTML = '☰ <span>' + UI.allSlides + '</span>'; $('#say').innerHTML = '🔊 <span>' + UI.readToMe + '</span>'; $('#prev').textContent = UI.back;
  $('#next').onclick = next;
  $('#prev').onclick = prev;
  $('#menuBtn').onclick = openMenu;
  $('#pres').onclick = () => togglePresent();
  $('#menu').onclick = e => { if (e.target.id === 'menu') closeMenu(); };
  if (!('speechSynthesis' in window) || COURSE.noSpeak) $('#say').style.display = 'none';
  $('#say').onclick = speak;
  let fs = COURSE.fs || 1;
  try { fs = parseFloat(localStorage.getItem(KEY + '-fs')) || COURSE.fs || 1; } catch (e){}
  setFs(fs);
  $('#bigger').onclick = () => setFs(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs')) + 0.1);
  $('#smaller').onclick = () => setFs(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs')) - 0.1);
  document.addEventListener('keydown', e => {
    const t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA') return;
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'p' || e.key === 'P') togglePresent();
    if (e.key === 'f' || e.key === 'F'){ try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (er){} }
    if (e.key === 'b' || e.key === 'B') document.body.classList.toggle('blank');
    if (document.documentElement.classList.contains('present') && (e.key === ' ' || e.key === 'Enter') && t !== 'BUTTON'){ e.preventDefault(); next(); }
    if (!$('#menu').hidden) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown'){ e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); prev(); }
  });
  let n = 0;
  const m = location.hash.match(/^#(\d+)$/);
  if (m) n = +m[1] - 1;
  else { try { n = +(localStorage.getItem(KEY) || 0); } catch (e){} }
  render(n);
  if (/[?&]present/.test(location.search)) togglePresent(true);
}
