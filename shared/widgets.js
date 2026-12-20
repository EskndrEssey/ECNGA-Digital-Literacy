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
          qa.innerHTML = `<div class="wgdone">${UI.score(score, qs.length)}<br><span>${score === qs.length ? UI.perfect : UI.goodWork}</span></div><button class="bigbtn alt again">${UI.tryAgain}</button>`;
          nn.textContent = ''; if (score === qs.length) confetti(el);
          qa.querySelector('.again').onclick = () => { i = 0; score = 0; show(); };
          return;
        }
        const q = qs[i]; let done = false, miss = false;
        nn.textContent = UI.qOf(i + 1, qs.length);
        qa.innerHTML = `<div class="qq">${q.q}</div><div class="opts">${q.o.map((o, k) => `<button class="opt" data-i="${k}">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div><button class="bigbtn nq" hidden>${UI.nextQ}</button>`;
        const fb = qa.querySelector('.fb'), nb = qa.querySelector('.nq');
        qa.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          if (done) return;
          if (+b.dataset.i === q.a){
            done = true; if (!miss) score++;
            b.classList.add('right'); fb.className = 'fb good'; fb.innerHTML = UI.yes + (q.why || ''); nb.hidden = false;
            nb.textContent = i === qs.length - 1 ? UI.seeScore : UI.nextQ;
          } else { miss = true; b.classList.add('wrong'); fb.className = 'fb bad'; fb.innerHTML = UI.notQuiteTry; }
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
          it.innerHTML = `<div class="wgdone">${UI.sorted(ok, list.length)}</div>`;
          el.querySelector('.sbk').style.display = 'none'; fb.textContent = ''; nn.textContent = ''; confetti(el); return;
        }
        it.innerHTML = `<div class="scard">${list[i].t}</div>`; nn.textContent = UI.itemOf(i + 1, list.length); fb.textContent = '';
      };
      el.querySelectorAll('.sb').forEach(b => b.onclick = () => {
        if (i >= list.length) return;
        if (+b.dataset.i === list[i].b){
          if (!slips) ok++; slips = 0; fb.className = 'fb good'; fb.innerHTML = '✅ ' + (list[i].why || UI.right); i++; setTimeout(show, list[i - 1].why ? 1300 : 600);
        } else { slips++; fb.className = 'fb bad'; fb.textContent = UI.thinkAgain; it.firstChild.classList.add('shake'); setTimeout(() => it.firstChild && it.firstChild.classList.remove('shake'), 500); }
      });
      show();
    }
  };
};

/* ---------- true or false ---------- */
W.tf = function(title, statements){
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="qq tfq"></div><div class="tfb"><button class="opt t">${UI.tTrue}</button><button class="opt f">${UI.tFalse}</button></div><div class="fb"></div><button class="bigbtn nq" hidden>${UI.next2}</button><div class="wgn"></div>`),
    init(el){
      let i = 0, score = 0, answered = false;
      const q = el.querySelector('.tfq'), fb = el.querySelector('.fb'), nb = el.querySelector('.nq'), nn = el.querySelector('.wgn'), bt = el.querySelector('.tfb');
      const show = () => {
        if (i >= statements.length){ q.innerHTML = UI.scoreShort(score, statements.length); bt.style.display = 'none'; nb.hidden = true; fb.textContent = ''; nn.textContent = ''; if (score === statements.length) confetti(el); return; }
        answered = false; q.textContent = statements[i].t; fb.textContent = ''; nb.hidden = true; nn.textContent = UI.stOf(i + 1, statements.length);
        bt.querySelectorAll('.opt').forEach(b => b.className = 'opt ' + b.className.split(' ').filter(c => c === 't' || c === 'f').join(' '));
      };
      const pick = v => {
        if (answered) return; answered = true; const s = statements[i], right = v === s.a;
        if (right) score++;
        fb.className = 'fb ' + (right ? 'good' : 'bad'); fb.innerHTML = (right ? UI.yes : UI.notQuite) + (s.why || ''); nb.hidden = false;
        nb.textContent = i === statements.length - 1 ? UI.seeScore : UI.next2;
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
        if (sel.i === b.dataset.i){ b.classList.add('ok'); sel.b.classList.add('ok'); b.classList.remove('sel'); sel.b.classList.remove('sel'); sel = null; fb.className = 'fb good'; fb.textContent = UI.matchOk; if (++done === pairs.length){ fb.textContent = UI.allMatched; confetti(el); } }
        else { b.classList.add('shake'); fb.className = 'fb bad'; fb.textContent = UI.noMatch; const o = sel.b; o.classList.remove('sel'); sel = null; setTimeout(() => b.classList.remove('shake'), 500); }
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
        fb.className = 'fb good'; fb.textContent = n === items.length ? UI.allDone : UI.nOf(n, items.length);
        if (n === items.length) confetti(el);
      });
    }
  };
};

/* ---------- steps: reveal one at a time ---------- */
W.steps = function(title, steps){
  return {
    art: wrap(`<div class="wgt">${title}</div><ol class="stl">${steps.map((t, i) => `<li class="st" style="display:none"><span class="sn">${i + 1}</span><span>${t}</span></li>`).join('')}</ol><button class="bigbtn sn2">${UI.showStep(1)}</button>`),
    init(el){
      let n = 0; const li = el.querySelectorAll('.st'), b = el.querySelector('.sn2');
      window.STEPPER = { next: () => { if (n >= li.length) return false; b.click(); return true; } };
      b.onclick = () => {
        if (n < li.length){ li[n].style.display = 'flex'; n++; }
        b.textContent = n < li.length ? UI.showStep(n + 1) : UI.allSteps;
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
        k++; sc.textContent = k >= n ? UI.mouseMaster : `${k} of ${n}`; if (k >= n){ confetti(el); st.disabled = true; st.style.opacity = .4; } else mv();
      };
      if (dbl) st.ondblclick = hit; else st.onclick = hit;
      sc.textContent = `0 of ${n}`; mv();
    }
  };
};



/* ---------- binary lamps: tap the bits, see the number ---------- */
W.bits = function(title, goals, nb){
  nb = nb || 4; const vals = Array.from({length: nb}, (_, i) => 2 ** (nb - 1 - i));
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="bgoal"></div><div class="bits">${vals.map(v => `<button class="bit" data-v="${v}" aria-label="bit worth ${v}"><span class="bl">0</span><span class="bv">${v}</span></button>`).join('')}</div><div class="bsum">0</div><button class="bigbtn alt bnext">Next challenge ▶</button><div class="fb bfb"></div>`),
    init(el){
      const bs = el.querySelectorAll('.bit'), sum = el.querySelector('.bsum'), g = el.querySelector('.bgoal'), fb = el.querySelector('.bfb'), nx = el.querySelector('.bnext');
      let gi = 0;
      const val = () => [...bs].reduce((a, b) => a + (b.classList.contains('on') ? +b.dataset.v : 0), 0);
      const show = () => { g.innerHTML = gi < goals.length ? `🎯 Challenge ${gi + 1} of ${goals.length}: make the number <b>${goals[gi]}</b>` : '🏆 You can write numbers like a computer!'; };
      bs.forEach(b => b.onclick = () => {
        b.classList.toggle('on'); b.querySelector('.bl').textContent = b.classList.contains('on') ? '1' : '0';
        const v = val(); sum.textContent = v;
        if (gi < goals.length && v === goals[gi]){ fb.className = 'fb good bfb'; fb.textContent = `Yes! ${[...bs].map(x => x.classList.contains('on') ? 1 : 0).join('')} is ${v} in binary.`; confetti(el); }
        else fb.textContent = '';
      });
      nx.onclick = () => { if (gi < goals.length){ gi++; bs.forEach(b => { b.classList.remove('on'); b.querySelector('.bl').textContent = '0'; }); sum.textContent = 0; fb.textContent = ''; show(); } };
      show();
    }
  };
};


/* ---------- animated flow: a packet travels between parts; the teacher steps through ---------- */
W.flow = function(title, o){
  const nodes = o.nodes, steps = o.steps, N = steps.length;
  const edges = [...new Set(steps.filter(s => s.from && s.to).map(s => s.from + '>' + s.to))].map(k => { const [a, b] = k.split('>'); const A = nodes.find(n => n.id === a), B = nodes.find(n => n.id === b); return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"/>`; }).join('');
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="fl"><svg class="flsvg" viewBox="0 0 100 100" preserveAspectRatio="none">${edges}</svg>${nodes.map(n => `<div class="fln" data-id="${n.id}" style="left:${n.x}%;top:${n.y}%"><span class="fi">${n.icon}</span><span class="fl2">${n.label}</span></div>`).join('')}<div class="flpk" style="opacity:0"></div></div><div class="flcap">Press <b>Next step</b> to begin.</div><div class="flctl"><button class="bigbtn flnext">Next step ▶</button><button class="bigbtn alt flplay">▶ Play all</button><button class="bigbtn alt flre">↺ Restart</button></div>`),
    init(el){
      const pk = el.querySelector('.flpk'), cap = el.querySelector('.flcap'), nb = el.querySelector('.flnext');
      let i = 0, timer = null;
      const nd = id => el.querySelector(`.fln[data-id="${id}"]`);
      const at = (id, tr) => { const n = nodes.find(x => x.id === id); pk.style.transition = tr ? '' : 'none'; pk.style.left = n.x + '%'; pk.style.top = n.y + '%'; };
      const show = k => {
        const s = steps[k];
        el.querySelectorAll('.fln').forEach(x => x.classList.remove('hl'));
        (s.hl || [s.to || s.from]).forEach(id => id && nd(id) && nd(id).classList.add('hl'));
        cap.innerHTML = `<b>Step ${k + 1} of ${N}.</b> ${s.cap}`;
        if (s.pk !== undefined && s.pk !== null){
          pk.textContent = s.pk; pk.style.opacity = 1;
          if (s.from){ at(s.from, false); pk.offsetWidth; }
          if (s.to) at(s.to, true);
        } else pk.style.opacity = 0;
      };
      const next = () => { if (i >= N) return false; show(i++); nb.textContent = i >= N ? '✅ Done' : 'Next step ▶'; return true; };
      const reset = () => { clearTimeout(timer); i = 0; pk.style.opacity = 0; el.querySelectorAll('.fln').forEach(x => x.classList.remove('hl')); cap.innerHTML = 'Press <b>Next step</b> to begin.'; nb.textContent = 'Next step ▶'; };
      nb.onclick = () => { clearTimeout(timer); if (!next()) reset(); };
      el.querySelector('.flre').onclick = reset;
      el.querySelector('.flplay').onclick = () => { reset(); const tick = () => { if (!el.isConnected) return; if (next()) timer = setTimeout(tick, 2800); }; tick(); };
      window.STEPPER = { next: () => (i < N ? next() : false) };
    }
  };
};

/* ---------- type a word, see its bits ---------- */
W.ascii = function(title, start){
  return {
    art: wrap(`<div class="wgt">${title}</div><input class="typebox asc" maxlength="6" value="${start || 'Hi'}" aria-label="Type a short word"><div class="ascout"></div><div class="fb good">Every letter is stored as 8 bits (one byte).</div>`),
    init(el){
      const inp = el.querySelector('.asc'), out = el.querySelector('.ascout');
      const draw = () => { out.innerHTML = [...inp.value].map(ch => { const c = ch.charCodeAt(0); if (c > 127) return ''; const b = c.toString(2).padStart(8, '0'); return `<div class="ach"><div class="al">${ch === ' ' ? '␣' : esc(ch)}</div><div class="ab">${[...b].map(x => `<span class="${x === '1' ? 'on' : ''}">${x}</span>`).join('')}</div><div class="an">${c}</div></div>`; }).join(''); };
      inp.oninput = draw; draw();
    }
  };
};

/* ---------- pixel picture: click squares, see the 0s and 1s ---------- */
W.pixels = function(title){
  const smile = ['00111100','01000010','10100101','10000001','10100101','10011001','01000010','00111100'];
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="pxw"><div class="pxg">${Array.from({length: 64}, (_, i) => `<button class="px" data-i="${i}" aria-label="pixel ${i + 1}"></button>`).join('')}</div><div class="pxb"></div></div><div class="flctl"><button class="bigbtn alt pxs">😀 Show a smile</button><button class="bigbtn alt pxc">🗑 Clear</button></div><div class="fb good">A picture is a grid of tiny squares called pixels. Black = 1, white = 0.</div>`),
    init(el){
      const px = [...el.querySelectorAll('.px')], out = el.querySelector('.pxb');
      const draw = () => { out.innerHTML = [0,1,2,3,4,5,6,7].map(r => `<div>${px.slice(r * 8, r * 8 + 8).map(p => p.classList.contains('on') ? '1' : '0').join('')}</div>`).join(''); };
      px.forEach(p => p.onclick = () => { p.classList.toggle('on'); draw(); });
      el.querySelector('.pxc').onclick = () => { px.forEach(p => p.classList.remove('on')); draw(); };
      el.querySelector('.pxs').onclick = () => { smile.join('').split('').forEach((v, i) => px[i].classList.toggle('on', v === '1')); draw(); };
      draw();
    }
  };
};

/* ---------- robot game: build a program of arrows to reach the star ---------- */
W.robot = function(title, lv){
  const N = lv.size || 5, walls = (lv.walls || []).map(p => p.join(','));
  const cells = () => { let h = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++){
    const k = x + ',' + y; h += `<div class="rc${walls.includes(k) ? ' wall' : ''}" data-k="${k}">${walls.includes(k) ? '🧱' : (x === lv.goal[0] && y === lv.goal[1] ? '⭐' : '')}</div>`; } return h; };
  const pal = ['up','down','left','right'].map(d => `<button class="bigbtn rb" data-t="${d}" aria-label="${d}">${{up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️'}[d]}</button>`).join('')
    + (lv.loops ? [2, 3, 4].map(n => `<button class="bigbtn rb alt" data-t="x${n}" aria-label="repeat ${n} times">🔁 ×${n}</button>`).join('') : '');
  return {
    art: wrap(`<div class="wgt">${title}</div><div class="rgoal">${lv.goalText}</div><div class="rgrid" style="--n:${N}">${cells()}<div class="robo">🤖</div></div>
      <div class="rpal">${pal}</div><div class="rprog" aria-live="polite"></div><div class="rctl"><button class="bigbtn rrun">▶ Run</button><button class="bigbtn alt rundo">↩ Undo</button><button class="bigbtn alt rclr">🗑 Clear</button></div><div class="fb rfb"></div>`),
    init(el){
      const grid = el.querySelector('.rgrid'), robo = el.querySelector('.robo'), prog = el.querySelector('.rprog'), fb = el.querySelector('.rfb');
      let toks = [], pos = lv.start.slice(), busy = false;
      const place = () => { robo.style.left = `calc(${pos[0]} * 100% / ${N})`; robo.style.top = `calc(${pos[1]} * 100% / ${N})`; };
      const draw = () => { prog.innerHTML = toks.length ? toks.map(t => `<span class="rchip">${{up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️'}[t] || '🔁 ×' + t[1]}</span>`).join('') : '<span class="rhint">Tap the arrows to build your program.</span>';
        if (lv.limit) prog.innerHTML += `<span class="rlim">${toks.length} of ${lv.limit} blocks</span>`; };
      const add = t => { if (busy) return; if (lv.limit && toks.length >= lv.limit){ fb.className = 'fb bad rfb'; fb.textContent = `You can only use ${lv.limit} blocks. Try the 🔁 repeat blocks!`; return; } fb.textContent = ''; toks.push(t); draw(); };
      el.querySelectorAll('.rb').forEach(b => b.onclick = () => add(b.dataset.t));
      el.querySelector('.rundo').onclick = () => { if (!busy){ toks.pop(); draw(); } };
      el.querySelector('.rclr').onclick = () => { if (!busy){ toks = []; draw(); fb.textContent = ''; } };
      const exp = () => { const out = []; toks.forEach(t => { if (t[0] === 'x'){ const last = out[out.length - 1]; if (last) for (let i = 1; i < +t[1]; i++) out.push(last); } else out.push(t); }); return out; };
      const D = {up:[0,-1], down:[0,1], left:[-1,0], right:[1,0]};
      el.querySelector('.rrun').onclick = async () => {
        if (busy || !toks.length) return; busy = true; pos = lv.start.slice(); place(); fb.className = 'fb rfb'; fb.textContent = '';
        await new Promise(r => setTimeout(r, 350));
        for (const m of exp()){
          const nx = pos[0] + D[m][0], ny = pos[1] + D[m][1];
          if (nx < 0 || ny < 0 || nx >= N || ny >= N || walls.includes(nx + ',' + ny)){ robo.classList.add('bump'); await new Promise(r => setTimeout(r, 300)); robo.classList.remove('bump'); continue; }
          pos = [nx, ny]; place(); await new Promise(r => setTimeout(r, 380));
        }
        if (pos[0] === lv.goal[0] && pos[1] === lv.goal[1]){ fb.className = 'fb good rfb'; fb.textContent = '⭐ You did it! Your program works.'; confetti(el); }
        else { fb.className = 'fb bad rfb'; fb.textContent = 'Not there yet. That is okay! Find the mistake (the bug), fix it and run again.'; }
        busy = false;
      };
      place(); draw();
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
      return `<div class="handout"><div class="hhead"><img class="hlogo" src="../shared/ecnga-logo.png" alt="ECNGA logo"><div class="hhl"><b>${UI.orgName}</b><br>${UI.program}: ${COURSE.name}</div><div class="hnum">${UI.handoutOf(num)}</div></div>
        <h2>${o.title}</h2>
        <div class="hname"><label>${UI.hName} <input data-k="name" class="hin" autocomplete="off"></label><label>${UI.hDate} <input data-k="date" class="hin sm" autocomplete="off"></label></div>
        <div class="hcols"><div>
          <h3>${UI.hWords}</h3><table>${o.words.map(w => `<tr><td><b>${w[0]}</b></td><td>${w[1]}</td></tr>`).join('')}</table>
          <h3>${UI.hRemember}</h3><ul>${o.remember.map(t => `<li>${t}</li>`).join('')}</ul>
        </div><div>
          <h3>${UI.hQuestions}</h3><ol>${o.qs.map((q, i) => `<li>${q}<textarea data-k="q${i}" rows="2" class="hta" aria-label="Answer ${i + 1}"></textarea></li>`).join('')}</ol>
        </div></div>
        <h3>${UI.hQuiz}</h3>
        <div class="hquiz">${o.quiz.map((q, i) => `<div class="hq" data-a="${q.a}"><div><b>${i + 1}.</b> ${q.q}</div><div class="hopts">${q.o.map((x, k) => `<label><input type="radio" name="hq${num}_${i}" value="${k}"> ${x}</label>`).join('')}</div></div>`).join('')}</div>
        <div class="hqres"></div>
        <h3>${UI.hHome}</h3><ul class="hw">${o.hw.map((t, i) => `<li><label><input type="checkbox" data-k="hw${i}"> ${t}</label></li>`).join('')}</ul>
        <div class="hfoot">${UI.hFoot}</div>
      </div><div class="hbtns"><button class="bigbtn hchk">${UI.hCheck}</button><button class="bigbtn alt hprint">${UI.hPrint}</button><div class="hhint">${UI.hHint}</div></div>`;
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
        root.querySelector('.hqres').innerHTML = `${UI.hScore(ok, qs.length)} ${ok === qs.length ? UI.hPerfect : UI.hRetry}`;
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
    ch, lay: 'wide', title: UI.congrats,
    text: UI.congratsText(COURSE.name),
    art: () => `<div class="cert" id="ct"><div class="cpaper">${corner('tl')}${corner('tr')}${corner('bl')}${corner('br')}
      <div class="cin">
        <div class="cstars">★ ★ ★</div>
        <h2>${UI.cert}</h2>
        <div class="csub"><span></span>${UI.certOf}<span></span></div>
        <p class="cthis">${UI.certTo}</p>
        <div class="nm" id="cn">${UI.yourName}</div>
        <p class="cfor">${UI.certFor(COURSE.name)}<br>${o.line}</p>
        <p class="cby">${UI.certBy}</p>
        <div class="cicons">${o.icons.map(i => `<span>${i}</span>`).join('')}</div>
        <div class="cfoot">
          <div class="sig"><div class="line" id="cd"></div><span>${UI.certDate}</span></div>
          ${seal}
          <div class="sig"><div class="line script">${UI.certWell}</div><span>${UI.certSig}</span></div>
        </div>
      </div></div></div><div class="certctl"><input id="cin" placeholder="${UI.typeName}" autocomplete="off"><button class="bigbtn" id="cpr">${UI.print}</button><button class="bigbtn alt" id="cag">${UI.again}</button></div>`,
    init(el, ctx){
      el.querySelector('#cd').textContent = new Date().toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric'});
      const cin = el.querySelector('#cin'), cn = el.querySelector('#cn');
      try { const v = localStorage.getItem(COURSE.key + '-name'); if (v){ cin.value = v; cn.textContent = v; } } catch (e){}
      cin.addEventListener('input', () => { cn.textContent = cin.value || UI.yourName; try { localStorage.setItem(COURSE.key + '-name', cin.value); } catch (e){} });
      el.querySelector('#cpr').onclick = () => printSheet('landscape');
      el.querySelector('#cag').onclick = () => go(0);
      confetti(el, 80); ctx.after(() => confetti(el, 60), 1500);
    }
  };
}


/* ---------- Mock-ups: phone screens, browser windows, emails, chats ---------- */
const PH = {
  frame(inner, o = {}){ return `<div class="ph ${o.cls || ''}">${o.tag ? `<div class="ex ${o.ok ? 'ok' : ''}">${o.tag}</div>` : ''}<div class="scr"><div class="sb"><span>${o.time || '9:41'}</span><span>📶 🔋</span></div>${inner}</div></div>`; },
  sms(name, msgs, o = {}){ return PH.frame(`<div class="hd">${name}${o.sub ? `<small>${o.sub}</small>` : ''}</div><div class="msgs">${o.when ? `<div class="ts">${o.when}</div>` : ''}${msgs.map(m => `<div class="b ${m.me ? 'me' : ''}">${m.t}</div>`).join('')}</div>`, o); },
  chat(name, msgs, o = {}){ return PH.sms(name, msgs, Object.assign({cls: 'wa'}, o)); },
  call(name, sub, o = {}){ return PH.frame(`<div class="call"><div class="sub">${o.top || 'incoming call'}</div><div class="av">${o.icon || '👤'}</div><div class="nm">${name}</div><div class="sub">${sub}</div><div class="btns"><i class="r">📵</i><i class="g">📞</i></div></div>`, Object.assign({time: '2:07'}, o)); },
  pop(title, text, btn, o = {}){ return PH.frame(`<div class="popbg"><div class="pop"><b>${title}</b>${text}<div class="go">${btn}</div></div></div>`, o); },
  home(apps, o = {}){ return PH.frame(`<div class="home"><div class="grid">${apps.map(a => `<div><span>${a[0]}</span>${a[1]}</div>`).join('')}</div><div class="dock">${(o.dock || ['📞','💬','🌐','📷']).join('')}</div></div>`, o); },
  maps(o = {}){ return PH.frame(`<div class="map"><div class="search">🔍 Everett Public Library</div><div class="rt"></div><div class="you"></div><div class="pin">📍</div></div><div class="card">Everett Public Library<br><small style="font-weight:500;color:#666">12 min · 3.1 miles · by car</small></div>`, o); },
  phones(...list){ return `<div class="phones">${list.join('')}</div>`; },
  win(url, inner, o = {}){ return `<div class="mk"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url ${o.url || ''}">${o.lock === false ? '⚠️ ' : '🔒 '}${url}</div></div><div class="pg">${inner}</div></div>`; },
  email(from, subj, body, o = {}){ return PH.win(o.addr || 'mail.example.com', `<div class="em"><span>From</span>${from}</div><div class="em"><span>Subject</span><b>${subj}</b></div><div style="padding-top:10px">${body}</div>`, {url: o.url, lock: o.lock}); },
  ai(msgs){ return PH.win('assistant.example.com', msgs.map(m => `<div class="bub ${m.u ? 'u' : 'a'}">${m.t}</div>`).join('')); }
};

PH.settings = function(title, rows, o = {}){
  return PH.frame(`<div class="hd">${title}</div><div class="msgs" style="background:#f2f2f7;gap:0;padding:0">${rows.map(r => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 12px;border-bottom:1px solid #ddd;background:#fff"><span>${r[0]}${r[2] ? `<small style="display:block;color:#777">${r[2]}</small>` : ''}</span><b style="color:${r[3] || '#1b8cf5'};white-space:nowrap">${r[1]}</b></div>`).join('')}</div>`, o);
};
PH.post = function(name, text, meta, o = {}){
  return PH.frame(`<div class="hd">${o.app || 'Social app'}</div><div class="msgs" style="background:#f2f2f7"><div style="background:#fff;border-radius:12px;padding:10px"><div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><span style="width:2.4em;height:2.4em;border-radius:50%;background:#c9d4ff;display:grid;place-items:center">${o.icon || '🙂'}</span><b>${name}</b></div><div style="line-height:1.4">${text}</div><div style="margin-top:8px;color:#666;font-size:.9em">${meta}</div></div></div>`, o);
};
PH.results = function(query, items){
  return PH.win('www.search-example.com', `<div style="background:#f1f3f8;border-radius:999px;padding:7px 14px;margin-bottom:10px">🔍 ${query}</div>${items.map(i => `<div style="margin:9px 0"><div style="color:#1a0dab;font-weight:700">${i[0]}</div><div style="color:#2e7d32;font-size:.85em">${i[1]}</div><div style="color:#444">${i[2]}</div></div>`).join('')}`, {url:'good'});
};
PH.strength = function(rows){
  return PH.win('create-password.example', rows.map(r => `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between"><b style="font-family:monospace">${r[0]}</b><span style="color:${r[2]};font-weight:800">${r[3]}</span></div><div style="height:12px;background:#e6e8ef;border-radius:8px;overflow:hidden;margin-top:4px"><div style="width:${r[1]}%;height:100%;background:${r[2]}"></div></div></div>`).join(''), {url:'good'});
};
const fl = (i, t) => `<mark class="fl" data-i="${i}">${t}</mark>`;

/* tap the highlighted parts of a mock scam message to find the red flags */
W.spot = function(title, mock, flags, o = {}){
  return {
    lay: 'spotl',
    art: `<div class="wgt">${title}</div><div class="spotwrap spot">${mock}<div class="flags"><h4>🚩 Red flags</h4><div class="count"></div>${flags.map((f, i) => `<div class="f" data-i="${i}"><b>${f[0]}</b> ${f[1]}</div>`).join('')}<button class="all">Show all</button></div></div><div class="shot-cap">${o.cap || 'Teaching example. Tap the underlined parts.'}</div>`,
    init(el){
      const n = flags.length, cnt = el.querySelector('.count'); let found = new Set();
      const upd = () => { cnt.textContent = found.size >= n ? `🏆 Found all ${n}!` : `Found ${found.size} of ${n}. Tap the underlined parts.`; };
      const on = i => { found.add(i); el.querySelectorAll(`[data-i="${i}"]`).forEach(x => x.classList.add('on')); upd(); };
      el.querySelectorAll('.fl').forEach(m => m.onclick = () => on(+m.dataset.i));
      el.querySelector('.all').onclick = () => flags.forEach((_, i) => on(i));
      upd();
    }
  };
};

/* a picture slide: any HTML mock-up on the left, text on the right */
function vslide(ch, title, text, mock, tip, tipT, cap){
  add({ch, title, text, tip, tipT, art: () => `<div style="width:100%">${mock}</div>` + (cap ? `<div class="shot-cap">${cap}</div>` : '')});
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
