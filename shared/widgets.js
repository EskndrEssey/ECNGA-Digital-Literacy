/* ECNGA Digital Literacy - interactive widgets, printable handouts, certificate */
const W = {};
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const pastel = ['#ffd6e0', '#d6f5ff', '#fff0c2', '#dff7df', '#efe3ff', '#ffe3c2'];

/* decorative picture: one big emoji in the middle, small ones floating around it */
function scene(center, around = [], big = 118){
  const pos = [[120, 95], [680, 95], [90, 255], [710, 260], [190, 420], [610, 420], [400, 55], [400, 450]];
  return SVG(
    P(400, 250, 1, 'pop', .1, A('pulse', 0, `<circle r="${big + 26}" fill="${pastel[0]}" opacity=".55"/><circle r="${big + 4}" fill="#fff" stroke="${pastel[1]}" stroke-width="6"/><text dominant-baseline="central" text-anchor="middle" font-size="${big}" y="6">${center}</text>`)) +
    around.map((e, i) => bub(pos[i][0], pos[i][1], e, pastel[(i + 1) % 6], .4 + i * .25, 44)).join('')
  );
}

/* ---------- helpers ---------- */
function shuffle(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const wrap = (inner, cls = '') => `<div class="wg ${cls}">${inner}</div>`;

/* ---------- quiz set: several multiple-choice questions, one at a time ---------- */
W.quizset = function(title, qs){
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="qarea"></div><div class="wgn"></div>`),
    init(el){
      let i = 0, score = 0;
      const qa = el.querySelector('.qarea'), nn = el.querySelector('.wgn');
      const show = () => {
        if (i >= qs.length){
          qa.innerHTML = `<div class="wgdone">🏆 You got <b>${score} out of ${qs.length}</b>!<br><span>${score === qs.length ? 'Perfect score. Well done!' : 'Good work. Try the ones you missed again.'}</span></div><button class="bigbtn alt again">↺ Try again</button>`;
          nn.textContent = ''; if (score === qs.length) confetti(el);
          qa.querySelector('.again').onclick = () => { i = 0; score = 0; show(); };
          return;
        }
        const q = qs[i]; let done = false, miss = false;
        nn.textContent = `Question ${i + 1} of ${qs.length}`;
        qa.innerHTML = `<div class="qq">${q.q}</div><div class="opts">${q.o.map((o, k) => `<button class="opt" data-i="${k}">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div><button class="bigbtn nq" hidden>Next question ▶</button>`;
        const fb = qa.querySelector('.fb'), nb = qa.querySelector('.nq');
        qa.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (done) return;
          if (+b.dataset.i === q.a){
            done = true; if (!miss) score++;
            b.classList.add('right'); fb.className = 'fb good'; fb.innerHTML = '🎉 Yes! ' + (q.why || ''); nb.hidden = false;
            nb.textContent = i === qs.length - 1 ? 'See my score ▶' : 'Next question ▶';
          } else { miss = true; b.classList.add('wrong'); fb.className = 'fb bad'; fb.innerHTML = 'Not quite. Try another one.'; }
        });
        nb.onclick = () => { i++; show(); };
      };
      show();
    }
  };
};

/* ---------- sorter: put each item in the right bucket ---------- */
W.sorter = function(title, buckets, items){
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="sitem"></div><div class="sbk">${buckets.map((b, i) => `<button class="sb" data-i="${i}" style="--bc:${b.c}">${b.n}</button>`).join('')}</div><div class="fb"></div><div class="wgn"></div>`),
    init(el){
      const list = shuffle(items); let i = 0, ok = 0, slips = 0;
      const it = el.querySelector('.sitem'), fb = el.querySelector('.fb'), nn = el.querySelector('.wgn');
      const show = () => {
        if (i >= list.length){
          it.innerHTML = `<div class="wgdone">🏆 All sorted!<br><span>${ok} right the first time out of ${list.length}.</span></div>`;
          el.querySelector('.sbk').style.display = 'none'; fb.textContent = ''; nn.textContent = ''; confetti(el); return;
        }
        it.innerHTML = `<div class="scard">${list[i].t}</div>`; nn.textContent = `Item ${i + 1} of ${list.length}`; fb.textContent = '';
      };
      el.querySelectorAll('.sb').forEach(b => b.onclick = () => {
        if (i >= list.length) return;
        if (+b.dataset.i === list[i].b){
          if (!slips) ok++; slips = 0; fb.className = 'fb good'; fb.innerHTML = '✅ ' + (list[i].why || 'Right!'); i++; setTimeout(show, list[i - 1].why ? 1300 : 600);
        } else { slips++; fb.className = 'fb bad'; fb.textContent = 'Not quite. Think again and try another box.'; it.firstChild.classList.add('shake'); setTimeout(() => it.firstChild && it.firstChild.classList.remove('shake'), 500); }
      });
      show();
    }
  };
};

/* ---------- true or false ---------- */
W.tf = function(title, statements){
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="qq tfq"></div><div class="tfb"><button class="opt t">✔ True</button><button class="opt f">✘ False</button></div><div class="fb"></div><button class="bigbtn nq" hidden>Next ▶</button><div class="wgn"></div>`),
    init(el){
      let i = 0, score = 0, answered = false;
      const q = el.querySelector('.tfq'), fb = el.querySelector('.fb'), nb = el.querySelector('.nq'), nn = el.querySelector('.wgn'), bt = el.querySelector('.tfb');
      const show = () => {
        if (i >= statements.length){ q.innerHTML = `🏆 You got <b>${score} of ${statements.length}</b>!`; bt.style.display = 'none'; nb.hidden = true; fb.textContent = ''; nn.textContent = ''; if (score === statements.length) confetti(el); return; }
        answered = false; q.textContent = statements[i].t; fb.textContent = ''; nb.hidden = true; nn.textContent = `Statement ${i + 1} of ${statements.length}`;
        bt.querySelectorAll('.opt').forEach(b => b.className = 'opt ' + b.className.split(' ').filter(c => c === 't' || c === 'f').join(' '));
      };
      const pick = v => {
        if (answered) return; answered = true; const s = statements[i], right = v === s.a;
        if (right) score++;
        fb.className = 'fb ' + (right ? 'good' : 'bad'); fb.innerHTML = (right ? '🎉 Yes! ' : 'Not quite. ') + (s.why || ''); nb.hidden = false;
        nb.textContent = i === statements.length - 1 ? 'See my score ▶' : 'Next ▶';
      };
      bt.querySelector('.t').onclick = () => pick(true); bt.querySelector('.f').onclick = () => pick(false);
      nb.onclick = () => { i++; show(); }; show();
    }
  };
};

/* ---------- match pairs: tap one on the left, then its partner on the right ---------- */
W.match = function(title, pairs){
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="mt"><div class="mc l"></div><div class="mc r"></div></div><div class="fb"></div>`),
    init(el){
      const L = el.querySelector('.l'), R = el.querySelector('.r'), fb = el.querySelector('.fb');
      const rs = shuffle(pairs.map((p, i) => ({t: p[1], i})));
      L.innerHTML = pairs.map((p, i) => `<button class="mb" data-i="${i}">${p[0]}</button>`).join('');
      R.innerHTML = rs.map(p => `<button class="mb" data-i="${p.i}">${p.t}</button>`).join('');
      let sel = null, done = 0;
      el.querySelectorAll('.mb').forEach(b => b.onclick = () => {
        if (b.classList.contains('ok')) return;
        const side = b.parentNode === L ? 'l' : 'r';
        if (!sel || sel.side === side){ el.querySelectorAll('.mb.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = {b, side, i: b.dataset.i}; return; }
        if (sel.i === b.dataset.i){ b.classList.add('ok'); sel.b.classList.add('ok'); b.classList.remove('sel'); sel.b.classList.remove('sel'); sel = null; fb.className = 'fb good'; fb.textContent = '✅ A match!'; if (++done === pairs.length){ fb.textContent = '🏆 All matched. Great job!'; confetti(el); } }
        else { b.classList.add('shake'); fb.className = 'fb bad'; fb.textContent = 'Not a match. Try again.'; const o = sel.b; o.classList.remove('sel'); sel = null; setTimeout(() => b.classList.remove('shake'), 500); }
      });
    }
  };
};

/* ---------- tick-list ---------- */
W.check = function(title, items){
  return {
    art: wrap(`<div class="wgt">${title}</div><ul class="ckl">${items.map((t, i) => `<li><button class="ck" data-i="${i}"><span class="bx"></span><span>${t}</span></button></li>`).join('')}</ul><div class="fb"></div>`),
    init(el){
      const fb = el.querySelector('.fb');
      el.querySelectorAll('.ck').forEach(b => b.onclick = () => {
        b.classList.toggle('on'); const n = el.querySelectorAll('.ck.on').length;
        fb.className = 'fb good'; fb.textContent = n === items.length ? '🏆 All done. Well done!' : `${n} of ${items.length} done`;
        if (n === items.length) confetti(el);
      });
    }
  };
};

/* ---------- steps: reveal one at a time ---------- */
W.steps = function(title, steps){
  return {
    art: wrap(`<div class="wgt">${title}</div><ol class="stl">${steps.map((t, i) => `<li class="st" style="display:none"><span class="sn">${i + 1}</span><span>${t}</span></li>`).join('')}</ol><button class="bigbtn sn2">Show step 1 ▶</button>`),
    init(el){
      let n = 0; const li = el.querySelectorAll('.st'), b = el.querySelector('.sn2');
      b.onclick = () => {
        if (n < li.length){ li[n].style.display = 'flex'; n++; }
        b.textContent = n < li.length ? `Show step ${n + 1} ▶` : '✅ That is all the steps!';
        if (n >= li.length){ b.disabled = true; b.classList.add('alt'); }
      };
    }
  };
};

/* ---------- iPhone / Android tabs ---------- */
W.dual = function(title, a, b){
  const list = x => `<ol class="stl">${x.steps.map((t, i) => `<li class="st" style="display:flex"><span class="sn">${i + 1}</span><span>${t}</span></li>`).join('')}</ol>`;
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="tabs"><button class="tab on" data-k="a">${a.label}</button><button class="tab" data-k="b">${b.label}</button></div><div class="pa">${list(a)}</div><div class="pb" hidden>${list(b)}</div>`),
    init(el){
      const pa = el.querySelector('.pa'), pb = el.querySelector('.pb');
      el.querySelectorAll('.tab').forEach(t => t.onclick = () => {
        el.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
        pa.hidden = t.dataset.k !== 'a'; pb.hidden = t.dataset.k !== 'b';
      });
    }
  };
};

/* ---------- type here ---------- */
W.typer = function(title, placeholder, hint){
  return {
    art: wrap(`<div class="wgt">${title}</div><input class="typebox" placeholder="${placeholder}" autocomplete="off" aria-label="Typing practice"><div class="typeshow"></div><div class="fb good">${hint || ''}</div>`),
    init(el){ const i = el.querySelector('.typebox'), s = el.querySelector('.typeshow'); i.oninput = () => { s.textContent = i.value; }; }
  };
};

/* ---------- click practice: tap the moving star n times (or double-tap) ---------- */
W.target = function(title, n, dbl){
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="arena"><button class="star" aria-label="Click me">⭐</button></div><div class="fb good score"></div>`),
    init(el, ctx){
      const ar = el.querySelector('.arena'), st = el.querySelector('.star'), sc = el.querySelector('.score'); let k = 0;
      const mv = () => { st.style.left = (5 + Math.random() * 80) + '%'; st.style.top = (5 + Math.random() * 70) + '%'; };
      const hit = () => {
        k++; sc.textContent = k >= n ? '🏆 You did it! Mouse master!' : `${k} of ${n}`; if (k >= n){ confetti(el); st.disabled = true; st.style.opacity = .4; } else mv();
      };
      if (dbl) st.ondblclick = hit; else st.onclick = hit;
      sc.textContent = `0 of ${n}`; mv();
    }
  };
};

/* ---------- big word-art for hero slides ---------- */
W.hero = (center, around) => ({art: () => scene(center, around, 130)});

/* ---------- printable handout (one per session, two pages at most) ---------- */
function handout(num, o){
  const hk = `${COURSE.key}-h${num}`;
  return {
    ch: o.ch, lay: 'sheet', title: `Handout ${num}: ${o.title}`,
    html(){
      return `<div class="handout"><div class="hhead"><img class="hlogo" src="../shared/ecnga-logo.png" alt="ECNGA logo"><div class="hhl"><b>Eritrean Community New Generation Association (ECNGA)</b><br>Digital Literacy Program: ${COURSE.name}</div><div class="hnum">Handout ${num} of 3</div></div>
        <h2>${o.title}</h2>
        <div class="hname"><label>Name <input data-k="name" class="hin" autocomplete="off"></label><label>Date <input data-k="date" class="hin sm" autocomplete="off"></label></div>
        <div class="hcols"><div>
          <h3>🔑 Key words</h3><table>${o.words.map(w => `<tr><td><b>${w[0]}</b></td><td>${w[1]}</td></tr>`).join('')}</table>
          <h3>✅ Remember</h3><ul>${o.remember.map(t => `<li>${t}</li>`).join('')}</ul>
        </div><div>
          <h3>✏️ Questions</h3><ol>${o.qs.map((q, i) => `<li>${q}<textarea data-k="q${i}" rows="2" class="hta" aria-label="Answer ${i + 1}"></textarea></li>`).join('')}</ol>
        </div></div>
        <h3>🧠 Quick quiz</h3>
        <div class="hquiz">${o.quiz.map((q, i) => `<div class="hq" data-a="${q.a}"><div><b>${i + 1}.</b> ${q.q}</div><div class="hopts">${q.o.map((x, k) => `<label><input type="radio" name="hq${num}_${i}" value="${k}"> ${x}</label>`).join('')}</div></div>`).join('')}</div>
        <div class="hqres"></div>
        <h3>🏠 Take-home practice</h3><ul class="hw">${o.hw.map((t, i) => `<li><label><input type="checkbox" data-k="hw${i}"> ${t}</label></li>`).join('')}</ul>
        <div class="hfoot">Presented by the Eritrean Community New Generation Association (ECNGA). Thank you for learning with us.</div>
      </div><div class="hbtns"><button class="bigbtn hchk">✔ Check my quiz answers</button><button class="bigbtn alt hprint">🖨️ Print this handout</button><div class="hhint">Fill it in on the screen, or print it and write by hand. It prints on 2 pages or less.</div></div>`;
    },
    init(el){
      const root = el.querySelector('.handout'); let saved = {};
      try { saved = JSON.parse(localStorage.getItem(hk) || '{}'); } catch (e){}
      let nm = ''; try { nm = localStorage.getItem(COURSE.key + '-name') || ''; } catch (e){}
      const dateStr = new Date().toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric'});
      root.querySelectorAll('[data-k]').forEach(f => {
        const k = f.dataset.k;
        if (f.type === 'checkbox') f.checked = !!saved[k];
        else if (k === 'name') f.value = saved[k] || nm;
        else if (k === 'date') f.value = saved[k] || dateStr;
        else f.value = saved[k] || '';
        f.addEventListener('input', () => { saved[k] = f.type === 'checkbox' ? f.checked : f.value; try { localStorage.setItem(hk, JSON.stringify(saved)); if (k === 'name') localStorage.setItem(COURSE.key + '-name', f.value); } catch (e){} });
      });
      root.querySelectorAll('.hq input[type=radio]').forEach(r => { if (saved[r.name] === r.value) r.checked = true; r.addEventListener('change', () => { saved[r.name] = r.value; try { localStorage.setItem(hk, JSON.stringify(saved)); } catch (e){} }); });
      el.querySelector('.hprint').onclick = () => printSheet('portrait');
      el.querySelector('.hchk').onclick = () => {
        let ok = 0; const qs = root.querySelectorAll('.hq');
        qs.forEach(q => { const a = +q.dataset.a, c = q.querySelector('input:checked'); q.classList.remove('good', 'bad'); if (c && +c.value === a){ ok++; q.classList.add('good'); } else q.classList.add('bad'); });
        root.querySelector('.hqres').innerHTML = `Quiz score: <b>${ok} of ${qs.length}</b> ${ok === qs.length ? '🏆 Perfect!' : 'Look at the red ones and try again.'}`;
        if (ok === qs.length) confetti(el);
      };
    }
  };
}

/* ---------- certificate ---------- */
function certSlide(ch, o){
  const corner = c => `<svg class="corner ${c}" viewBox="0 0 100 100"><path d="M4 96V30Q4 4 30 4H96" fill="none" stroke="#b08d3c" stroke-width="3.5"/><path d="M13 96V36Q13 13 36 13H96" fill="none" stroke="#0f4d2e" stroke-width="1.6"/><circle cx="24" cy="24" r="6.5" fill="#b08d3c"/><path d="M24 36Q32 32 36 24Q42 38 56 33Q47 44 36 37Q38 50 27 56Q32 43 24 36z" fill="#b08d3c" opacity=".85"/><circle cx="62" cy="13" r="2.5" fill="#b08d3c"/><circle cx="13" cy="62" r="2.5" fill="#b08d3c"/></svg>`;
  const seal = `<img class="sealimg" src="../shared/ecnga-logo.png" alt="ECNGA logo">`;
  return {
    ch, lay: 'wide', title: 'Congratulations!',
    text: `You finished the <b>${COURSE.name}</b> course. Type your name on the certificate, then print it if you like.<br><br><b>Well done!</b> 🎉`,
    art: () => `<div class="cert" id="ct"><div class="cpaper">${corner('tl')}${corner('tr')}${corner('bl')}${corner('br')}
      <div class="cin">
        <div class="cstars">★ ★ ★</div>
        <h2>Certificate</h2>
        <div class="csub"><span></span>of Completion<span></span></div>
        <p class="cthis">This certificate is proudly presented to</p>
        <div class="nm" id="cn">Your Name</div>
        <p class="cfor">for successfully completing the <b>${COURSE.name}</b> course,<br>${o.line}</p>
        <p class="cby">Presented by the <b>Eritrean Community New Generation Association (ECNGA)</b></p>
        <div class="cicons">${o.icons.map(i => `<span>${i}</span>`).join('')}</div>
        <div class="cfoot">
          <div class="sig"><div class="line" id="cd"></div><span>Date</span></div>
          ${seal}
          <div class="sig"><div class="line script">Well done!</div><span>ECNGA</span></div>
        </div>
      </div></div></div><div class="certctl"><input id="cin" placeholder="Type your name here" autocomplete="off"><button class="bigbtn" id="cpr">🖨️ Print</button><button class="bigbtn alt" id="cag">↺ Start again</button></div>`,
    init(el, ctx){
      el.querySelector('#cd').textContent = new Date().toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric'});
      const cin = el.querySelector('#cin'), cn = el.querySelector('#cn');
      try { const v = localStorage.getItem(COURSE.key + '-name'); if (v){ cin.value = v; cn.textContent = v; } } catch (e){}
      cin.addEventListener('input', () => { cn.textContent = cin.value || 'Your Name'; try { localStorage.setItem(COURSE.key + '-name', cin.value); } catch (e){} });
      el.querySelector('#cpr').onclick = () => printSheet('landscape');
      el.querySelector('#cag').onclick = () => go(0);
      confetti(el, 80); ctx.after(() => confetti(el, 60), 1500);
    }
  };
}

/* ---------- slide shorthands ---------- */
function slide(ch, title, text, pic, tip, tipT){
  add({ch, title, text, tip, tipT, art: () => scene(pic[0], pic.slice(1))});
}
function wslide(ch, title, text, widget, tip, tipT, lay){
  add(Object.assign({ch, title, text, tip, tipT}, lay ? {lay} : {}, widget));
}

/* print with the right paper direction: handouts upright, certificate sideways */
function printSheet(dir){
  let st = document.getElementById('pgstyle');
  if (!st){ st = document.createElement('style'); st.id = 'pgstyle'; document.head.appendChild(st); }
  st.textContent = dir === 'landscape' ? '@page{size:letter landscape;margin:0}' : '@page{size:letter portrait;margin:10mm}';
  document.documentElement.classList.add('pr-' + dir);
  const done = () => { document.documentElement.classList.remove('pr-landscape', 'pr-portrait'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  window.print();
}
