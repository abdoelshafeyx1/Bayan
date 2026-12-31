/* Bayan's blog: everything that moves. Blogger holds a small theme that reads this file and bayan.css. */
(() => {
// ---------- What you may want to change ----------
const SETTINGS = {
  store: '',    // The address of Bayan in the store, once it is there. The last button then leads to it.
  email: ''     // A support address, shown at the foot of every page.
};
// -------------------------------------------------
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
function lecture() {
  const TERMS = {
    'setTimeout': 'دالة تطلب تشغيل كود بعد مدة تحددها.',
    'queue': 'الطابور: مكان ينتظر فيه الكود دوره.',
    'event loop': 'حلقة تراقب الطابور، وتنقل منه حين يفرغ المكدس.',
    'stack': 'المكدس: ما يعمل عليه البرنامج في هذه اللحظة.',
    'printed': 'يُطبع، أي يظهر على الشاشة أو في الـ console.'
  };
  const LINES = [
    { s: 3.4, en: 'JavaScript does one thing at a time.', eg: 'JavaScript بتعمل حاجة واحدة بس في المرة.', ms: 'تنفّذ JavaScript شيئًا واحدًا في كل مرة.', why: 'مثل بائع واحد يخدم زبونًا واحدًا، ثم الذي بعده.', on: [0], out: ['first'], q: [] },
    { s: 4.4, en: 'So setTimeout waits for its turn in the queue.', eg: 'عشان كده setTimeout بيستنى دوره في الطابور.', ms: 'لذلك ينتظر setTimeout دوره في الطابور.', why: 'لا يقاطع setTimeout ما يعمل الآن. يقف في الصف حتى يناديه أحد.', on: [2, 3, 4], out: ['first'], q: ['later'] },
    { s: 4.6, en: 'Even with zero, it runs after the code around it.', eg: 'حتى لو كتبت صفر، هيشتغل بعد الكود اللي حواليه.', ms: 'حتى لو كتبت صفرًا، يعمل بعد الكود المحيط به.', why: 'الصفر لا يعني «فورًا». يعني: أول ما ينتهي الكود الذي يعمل.', on: [4, 6], out: ['first', 'second'], q: ['later'] },
    { s: 4.6, en: 'The event loop moves it when the stack is empty.', eg: 'الـ event loop بينقله أول ما الـ stack يفضى.', ms: 'تنقله الـ event loop حين يفرغ الـ stack.', why: 'هناك من يراقب الصف. حين لا يبقى عمل، يدخل التالي.', on: [3], out: ['first', 'second'], q: ['later'] },
    { s: 4.4, en: 'That is why the word later is printed last.', eg: 'وده سبب إن كلمة later بتتطبع في الآخر.', ms: 'ولهذا تُطبع كلمة later في النهاية.', why: 'كُتبت في الوسط، لكنها وقفت في الصف، فخرجت آخر واحدة.', on: [3], out: ['first', 'second', 'later'], q: [] }
  ];
  const PLAY = 'M7 4.5v15l12.5-7.5z', PAUSE = 'M7 4.5h3.6v15H7zM13.4 4.5H17v15h-3.6z', AGAIN = 'M12 5V1.8L6.8 6.2 12 10.6V7.4a5.6 5.6 0 1 1-5.6 5.6H4a8 8 0 1 0 8-8z';
  const cap = $('cap'), code = document.querySelectorAll('.slide pre span'), rx = new RegExp('(' + Object.keys(TERMS).sort((a, b) => b.length - a.length).join('|') + ')');
  let at = 2, t = 2.4, going = false, last = 0, dialect = 'eg', words = [], done = false;
  let kept = ['setTimeout', 'queue', 'stack'];

  const list = (box, names) => { const have = [...box.children].map(x => x.textContent); if (have.join() === names.join()) return; [...box.children].forEach(x => names.includes(x.textContent) || x.remove()); names.forEach(n => have.includes(n) || box.append(make('li', n === 'later' ? 'late' : '', n))); };
  const say = (text, from) => { $('note').textContent = text; $('why').setAttribute('aria-pressed', String(from === 'why')); $('en').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === from))); };
  const icon = () => { $('icon').setAttribute('d', going ? PAUSE : done ? AGAIN : PLAY); $('play').setAttribute('aria-label', going ? 'أوقف' : done ? 'من البداية' : 'شغّل'); };
  const light = () => {
    const p = Math.min(1, t / LINES[at].s), n = p * words.length;
    cap.style.setProperty('--p', p.toFixed(3));
    words.forEach((w, i) => { const c = i < Math.floor(n) || p === 1 ? 'said' : i < n && p > 0 ? 'now' : ''; if (w.className !== c) w.className = c; });
  };
  const draw = () => {
    const l = LINES[at];
    words = l[dialect].split(' ').map(w => make('span', '', w));
    $('ar').replaceChildren(...words.flatMap((w, i) => i ? [' ', w] : [w]));
    $('en').replaceChildren(...l.en.split(rx).map(part => {
      if (!Object.hasOwn(TERMS, part)) return part;
      const b = make('button', '', part); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { const open = b.getAttribute('aria-pressed') !== 'true'; stop(); say(open ? TERMS[part] : '', open ? b : null); if (open) keep(part); });
      return b;
    }));
    code.forEach((c, i) => c.classList.toggle('on', l.on.includes(i)));
    list($('printed'), l.out); list($('queue'), l.q);
    $('prev').disabled = at === 0; $('next').disabled = at === LINES.length - 1;
    say(''); light();
  };
  const go = (n, from = 0) => { at = Math.max(0, Math.min(LINES.length - 1, n)); t = from; done = false; draw(); icon(); };
  const stop = () => { going = false; icon(); };
  const run = now => {
    if (!going) return;
    t += Math.min(.1, (now - last) / 1000); last = now;
    if (t >= LINES[at].s + .35) { if (at === LINES.length - 1) { done = true; t = LINES[at].s; light(); return stop(); } go(at + 1); }
    light(); requestAnimationFrame(run);
  };
  const start = () => { if (done) go(0); say(''); going = true; last = performance.now(); icon(); requestAnimationFrame(run); };
  $('play').addEventListener('click', () => going ? stop() : start());
  $('prev').addEventListener('click', () => go(at - 1)); $('next').addEventListener('click', () => go(at + 1));
  $('again').addEventListener('click', () => { go(at); if (!going) start(); });
  $('why').addEventListener('click', () => { const open = $('why').getAttribute('aria-pressed') !== 'true'; stop(); say(open ? LINES[at].why : '', open ? 'why' : null); });

  $('tune').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const box = b.closest('[data-set]'), set = box.dataset.set;
    box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (set === 'look') cap.dataset.look = b.value;
    if (set === 'show') { cap.dataset.show = b.value === 'ar' ? 'ar' : 'both'; cap.toggleAttribute('data-guess', b.value === 'guess'); }
    if (set === 'dialect') { dialect = b.value; const note = $('note').textContent; draw(); if (note === LINES[at].why) say(note, 'why'); }
  });
  $('size').addEventListener('input', e => { $('cap').querySelector('.words').style.setProperty('--size', e.target.value / 100); });

  // ---- The words that were asked about
  const shown = new Set();
  const cards = () => $('kept').replaceChildren(...kept.map(k => {
    const li = make('li'), b = make('button'), w = make('bdi', '', k), m = make('span', '', shown.has(k) ? TERMS[k] : 'ما معناها؟');
    b.type = 'button'; w.dir = 'ltr'; b.setAttribute('aria-expanded', String(shown.has(k))); b.append(w, m); li.append(b);
    b.addEventListener('click', () => { const open = !shown.has(k); shown[open ? 'add' : 'delete'](k); b.setAttribute('aria-expanded', String(open)); m.textContent = open ? TERMS[k] : 'ما معناها؟'; });
    return li;
  }));
  const keep = k => { kept = [k, ...kept.filter(x => x !== k)]; shown.delete(k); cards(); };

  // ---- What is sent
  const ANY = ['الخدمة التي ربطتها', 'Google Gemini، أو خدمة أخرى تختارها.'];
  const ACTS = [
    ['أترجم محاضرة', ['نص الكلام في المحاضرة وعنوانها', 'السطور القريبة منه، ومصطلحات قاموسك'], ...ANY],
    ['أدبلجها', ['الجمل العربية، جملة بعد جملة', 'الصوت الذي اخترته'], 'Google Gemini', 'لا يُرسل صوت الفيديو.'],
    ['أضغط كلمة', ['الكلمة والجملة التي فيها'], ...ANY],
    ['أسأل المساعد', ['نص المحاضرة وسؤالك', 'آخر ثلاثة أسئلة وأجوبتها، إن وُجدت'], ...ANY],
    ['أطلب شرح الشاشة', ['صورة واحدة ثابتة من الفيديو', 'آخر ما قيل قبلها'], 'Google Gemini', 'لا تُلتقط الصورة إلا بضغطتك، ولا تُحفظ.'],
    ['أختار الدبلجة المباشرة', ['كل صوت التبويب، حتى توقفها'], 'Google Gemini', 'بعد أن توافق في كل مرة. ولا يُحفظ الصوت.'],
    ['أقفل الترجمة', [], 'لا أحد', 'لا يُطلب نص الفيديو ولا يُرسل.']
  ];
  const tell = i => {
    const [, what, who, how] = ACTS[i], goes = $('goes'), [left, , right] = goes.children;
    $('acts').querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    goes.toggleAttribute('data-none', !what.length);
    const ul = make('ul'); ul.append(...(what.length ? what : ['لا شيء']).map(x => make('li', '', x)));
    left.replaceChildren(make('h3', '', 'يُرسل'), ul); right.replaceChildren(make('h3', '', 'إلى'), make('strong', '', who), make('p', '', how));
  };
  $('acts').append(...ACTS.map(([name], i) => { const b = make('button', '', name); b.type = 'button'; b.addEventListener('click', () => tell(i)); return b; }));

  if (SETTINGS.store) { $('soon').textContent = 'بيان على متجر Microsoft Edge الآن.'; const a = document.querySelector('.last .go'); a.href = SETTINGS.store; a.textContent = 'ركّب بيان'; }
  go(at, t); cards(); tell(0);
  // Nothing plays where nobody looks
  new IntersectionObserver(([x]) => { if (!x.isIntersecting && going) stop(); }).observe($('player'));
}

// ==================== The hall ====================
// English words fall. Where one touches the letter, or a word already in it, it turns into Arabic and stays.
const PAIRS = [['listen', 'اسمع'], ['lecture', 'محاضرة'], ['idea', 'فكرة'], ['memory', 'ذاكرة'], ['queue', 'طابور'], ['energy', 'طاقة'], ['design', 'تصميم'], ['brain', 'دماغ'], ['light', 'ضوء'], ['question', 'سؤال'], ['language', 'لغة'], ['network', 'شبكة'], ['story', 'قصة'], ['market', 'سوق'], ['gravity', 'جاذبية'], ['cell', 'خلية'], ['answer', 'إجابة'], ['data', 'بيانات'], ['history', 'تاريخ'], ['function', 'دالة'], ['motion', 'حركة'], ['heart', 'قلب'], ['practice', 'تدريب'], ['price', 'سعر']];
function hall() {
  const box = $('hall'), cv = $('pool'), c = cv.getContext('2d'), said = $('pair'); let W = 0, H = 0, S = 1, words = [], turn = 0, raf = 0, calmFor = 0, seen = true, held = null, age = 0, hue = {};
  const bowl = () => ({ cx: W / 2, half: Math.min(W / 2 - 14, 640), top: H * .43, deep: H * .57 - 132 });
  const floor = x => { const b = bowl(), u = Math.min(1, Math.abs((x - b.cx) / b.half)); return b.top + b.deep * (1 - u ** 5) ** (1 / 5); };
  const size = () => W < 640 ? 17 : 21;
  const ink = () => { const s = getComputedStyle(document.documentElement); for (const k of ['lit', 'ground', 'soft', 'rest', 'lift', 'dot', 'unlit']) hue[k] = s.getPropertyValue('--' + k).trim(); };
  const wide = (w, text, lang) => { c.font = `${lang === 'ar' ? 700 : 600} ${size()}px ${lang === 'ar' ? '"IBM Plex Sans Arabic"' : 'Inter'},system-ui,sans-serif`; return c.measureText(text).width + size() * 1.7; };
  const add = (delay, x) => {
    const [en, ar] = PAIRS[turn++ % PAIRS.length], b = bowl(), w = { en, ar, done: false, pop: 0, back: 0, h: size() * 2.1, tone: turn % 3, wait: delay };
    w.we = wide(w, en, 'en'); w.wa = wide(w, ar, 'ar'); w.w = w.we;
    w.x = w.px = x ?? b.cx + (Math.random() - .5) * b.half * 1.7; w.y = w.py = -30 - Math.random() * 50; words.push(w);
  };
  const fit = () => {
    const was = W; W = box.clientWidth; H = box.clientHeight; S = Math.min(2, devicePixelRatio || 1); cv.width = W * S; cv.height = H * S; ink();
    if (was && was !== W) for (const w of words) { w.x = w.px = W / 2 + (w.x - was / 2) * (W / was); w.y = w.py = Math.min(w.y, floor(w.x) - w.h / 2 - 2); w.h = size() * 2.1; w.we = wide(w, w.en, 'en'); w.wa = wide(w, w.ar, 'ar'); w.w = w.done ? w.wa : w.we; }
    wake();
  };
  const land = w => { if (w.done) return; w.done = true; w.pop = 1; w.w = w.wa; };
  const step = () => {
    let most = 0;
    for (const w of words) {
      if (w.wait > 0) { w.wait--; most = 9; continue; }
      let vx = (w.x - w.px) * .985, vy = (w.y - w.py) * .985 + .42; const v = Math.hypot(vx, vy); if (v > 24) { vx *= 24 / v; vy *= 24 / v; }
      w.px = w.x; w.py = w.y;
      if (w === held) { w.x += (w.tx - w.x) * .4; w.y += (w.ty - w.y) * .4; } else { w.x += vx; w.y += vy; }
      w.pop *= .93; if (w.back) w.back--;
    }
    for (let k = 0; k < 6; k++) {
      for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++) {
        const a = words[i], b = words[j]; if (a.wait > 0 || b.wait > 0) continue;
        // Each word is a lying capsule, so they roll off each other and make a heap instead of a tower
        const dx = b.x - a.x, dy = b.y - a.y, ra = a.h / 2 + 1.5, rb = b.h / 2 + 1.5, long = (a.w - a.h + b.w - b.h) / 2, gap = Math.max(0, Math.abs(dx) - long);
        if (gap >= ra + rb || Math.abs(dy) >= ra + rb) continue;
        let nx = gap * Math.sign(dx || 1), ny = dy || (i % 2 ? 1 : -1); const d = Math.hypot(nx, ny), deep = ra + rb - d; if (deep <= 0) continue;
        if (a.done) land(b); else if (b.done) land(a);
        nx /= d; ny /= d; if (!gap) nx = dx / long * .3;
        const ha = a === held ? 0 : b === held ? 1 : .5, hb = 1 - ha, rub = ((a.x - a.px) - (b.x - b.px)) * .05;
        a.x -= nx * deep * ha + rub * ha; a.y -= ny * deep * ha; b.x += nx * deep * hb + rub * hb; b.y += ny * deep * hb;
      }
      for (const w of words) {
        if (w.wait > 0) continue; const b = bowl(), hw = w.w / 2, hh = w.h / 2, side = b.half - 9 - hw;
        if (Math.abs(w.x - b.cx) > side && w.y > b.top - 60) w.x = b.cx + Math.sign(w.x - b.cx) * side;
        const at = Math.min(floor(w.x - hw * .82), floor(w.x + hw * .82)) - 9;
        if (w.y + hh > at) { if (w !== held || w.y + hh > at + 40) w.y = at - hh; const l = floor(w.x - hw * .82), r = floor(w.x + hw * .82); w.x += Math.max(-2, Math.min(2, (r - l) * .03)); w.x -= (w.x - w.px) * .16; land(w); }
      }
    }
    for (const w of words) if (w.done && w !== held && Math.hypot(w.x - w.px, w.y - w.py) < .5) { w.px += (w.x - w.px) * .8; w.py += (w.y - w.py) * .8; }
    // What only trembles is at rest
    for (const w of words) if (w.wait <= 0) { w.x0 = (w.x0 ?? w.x) * .9 + w.x * .1; w.y0 = (w.y0 ?? w.y) * .9 + w.y * .1; most = Math.max(most, Math.abs(w.x - w.x0) + Math.abs(w.y - w.y0) > 1.6 ? 1 : 0, w.pop > .02 ? 1 : 0, w.back ? 1 : 0, w.gone ? 1 : 0); if (w.gone) w.gone -= .06; }
    words = words.filter(w => w.gone === undefined || w.gone > 0); age++;
    calmFor = !held && (!most || age > 480) ? calmFor + 1 : 0;
  };
  const curve = part => { const b = bowl(), n = 160; c.beginPath(); for (let i = 0; i <= n * part; i++) { const a = Math.PI * i / n, x = b.cx + b.half * Math.cos(a); const cs = Math.cos(a), sn = Math.sin(a), q = 2 / 5; const X = b.cx + b.half * Math.sign(cs) * Math.abs(cs) ** q, Y = b.top + b.deep * Math.abs(sn) ** q; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); };
  const paint = () => {
    c.setTransform(S, 0, 0, S, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round'; c.lineWidth = W < 640 ? 7 : 11;
    c.strokeStyle = hue.rest; curve(1); const n = words.length ? words.filter(w => w.done).length / words.length : 0; paint.p = (paint.p ?? 0) + (n - (paint.p ?? 0)) * .06; if (Math.abs(n - paint.p) < .03) paint.p = n; if (paint.p > .004) { c.strokeStyle = hue.lit; curve(paint.p); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const w of words) {
      if (w.wait > 0) continue; const ar = w.done && !w.back, tilt = Math.max(-.16, Math.min(.16, (w.x - w.px) * .02)), z = (1 + w.pop * .16) * (w.gone ?? 1);
      c.save(); c.translate(w.x, w.y); c.rotate(tilt); c.scale(z, z); c.beginPath(); c.roundRect(-w.w / 2, -w.h / 2, w.w, w.h, w.h / 2);
      if (w.done) { c.fillStyle = w.tone === 0 ? hue.lit : w.tone === 1 ? hue.lift : hue.ground; c.fill(); if (w.tone === 2) { c.lineWidth = 2; c.strokeStyle = hue.unlit; c.stroke(); } if (w.pop > .05) { c.lineWidth = 3 * w.pop; c.strokeStyle = hue.dot; c.stroke(); } c.fillStyle = w.tone === 0 ? hue.ground : hue.lit; }
      else { c.lineWidth = 1.5; c.strokeStyle = hue.rest; c.stroke(); c.fillStyle = hue.unlit; }
      c.font = `${ar ? 700 : 600} ${ar || w.we <= w.w ? size() : size() * w.w / w.we}px ${ar ? '"IBM Plex Sans Arabic"' : 'Inter'},system-ui,sans-serif`; c.direction = ar ? 'rtl' : 'ltr'; c.fillText(ar ? w.ar : w.en, 0, 1); c.restore();
    }
  };
  // Sixty steps a second on any screen, slow or fast
  let last = 0; const loop = now => { raf = 0; if (!seen || document.hidden) return; let due = Math.min(4, Math.round((now - (last || now - 17)) / 16.7)); if (due) last = now; while (due-- > 0) step(); paint(); if (calmFor < 40) raf = requestAnimationFrame(loop); else last = 0; };
  const wake = () => { calmFor = age = 0; if (calm) { for (let i = 0; i < 700; i++) step(); paint.p = 1; words.forEach(w => (w.pop = 0)); paint(); } else if (!raf) raf = requestAnimationFrame(loop); };
  const pour = n => { const most = W < 640 ? 13 : 30; for (let i = 0; i < n; i++) add(i * 9); words.slice(0, Math.max(0, words.length - most)).forEach(w => (w.gone ??= 1)); wake(); };
  const find = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return [words.findLast?.(w => w.wait <= 0 && Math.abs(w.x - x) < w.w / 2 + 4 && Math.abs(w.y - y) < w.h / 2 + 4), x, y]; };
  let from = null;
  cv.addEventListener('pointerdown', e => { const [w, x, y] = find(e); if (!w) return; from = { w, x, y, moved: false }; if (e.pointerType !== 'touch') { cv.setPointerCapture(e.pointerId); held = w; w.tx = x; w.ty = y; } wake(); });
  cv.addEventListener('pointermove', e => { const [w, x, y] = find(e); if (held) { held.tx = x; held.ty = y; if (Math.hypot(x - from.x, y - from.y) > 6) from.moved = true; wake(); } cv.style.cursor = held ? 'grabbing' : w ? 'grab' : ''; });
  const drop = () => { if (from && !from.moved) { const w = from.w; land(w); w.back = 90; w.pop = .7; said.replaceChildren(make('b', '', w.ar), ' ', make('bdi', '', w.en)); } held = from = null; wake(); };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', () => { held = from = null; });
  $('pour').addEventListener('click', () => pour(W < 640 ? 4 : 7));
  new ResizeObserver(fit).observe(box); new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) wake(); }).observe(box);
  document.addEventListener('visibilitychange', () => document.hidden || wake()); addEventListener('bayan-theme', () => { ink(); wake(); });
  document.fonts?.ready.then(() => { for (const w of words) { w.we = wide(w, w.en, 'en'); w.wa = wide(w, w.ar, 'ar'); w.w = w.done ? w.wa : w.we; } wake(); });
  if (matchMedia('(pointer: coarse)').matches) said.textContent = 'اضغط أي كلمة لترى أصلها';
  fit(); pour(W < 640 ? 9 : 20); hall.words = () => words;
}

// ==================== Three questions ====================
const ASK = [
  ['ما آخر كلمة تُطبع؟', ['first', 'later', 'second'], 1, 'later كُتبت في الوسط، لكنها وقفت في الطابور فخرجت آخر واحدة.'],
  ['لماذا ينتظر setTimeout ومدته صفر؟', ['لأن المتصفح بطيء', 'لأن الصفر رقم خطأ', 'لأنه يقف في الطابور حتى ينتهي الكود الذي يعمل'], 2, 'الصفر لا يعني «فورًا». يعني: أول ما ينتهي الكود الذي يعمل.'],
  ['متى تنقله الـ event loop؟', ['حين يفرغ الـ stack', 'بعد ثانية بالضبط', 'قبل السطر الأول'], 0, 'تنتظر حتى لا يبقى عمل، ثم تُدخل التالي.']
];
function quiz(box) {
  let at = 0, score = 0;
  const show = () => {
    const [q, options, right, told] = ASK[at], list = make('ol'), note = make('p', 'told'), next = make('button', 'go is-calm', at === ASK.length - 1 ? 'النتيجة' : 'السؤال التالي'); next.type = 'button'; next.hidden = true; note.setAttribute('role', 'status');
    options.forEach((o, i) => { const li = make('li'), b = make('button', '', o); b.type = 'button'; b.dir = 'auto'; li.append(b); list.append(li); b.addEventListener('click', e => { list.querySelectorAll('button').forEach((x, k) => { x.disabled = true; if (k === right) x.className = 'right'; }); if (i === right) score++; else b.className = 'wrong'; note.textContent = (i === right ? 'صحيح. ' : 'ليست هذه. ') + told; next.hidden = false; if (!e.detail) next.focus({ preventScroll: true }); }); });
    next.addEventListener('click', () => { at++; at < ASK.length ? show() : end(); });
    box.replaceChildren(make('p', 'told', `سؤال ${at + 1} من ${ASK.length}`), make('h3', '', q), list, note, next);
  };
  const end = () => {
    const s = make('div', 'score'), d = 'M426 20V84Q426 146 340 146H90Q4 146 4 84V20', again = make('button', 'go is-calm', 'أعد الأسئلة'); again.type = 'button';
    s.innerHTML = `<svg viewBox="0 0 430 150" fill="none" stroke-width="8" stroke-linecap="round" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" stroke="var(--rest)"/><path d="${d}" stroke="var(--lit)" pathLength="100" stroke-dasharray="${score / ASK.length * 100} 200"${score ? '' : ' visibility="hidden"'}/></svg>`; s.append(make('span', '', `${score} من ${ASK.length}`));
    again.addEventListener('click', () => { at = score = 0; show(); });
    box.replaceChildren(s, make('p', 'told', score === ASK.length ? 'فهمتها كلها. في بيان يسألك المساعد هكذا بعد أي محاضرة.' : 'أعد المحاضرة التي فوق، واضغط «اشرحها» عند الجملة التي فاتتك.'), again);
  };
  show();
}

// ==================== Posts and pages ====================
async function article() {
  const place = document.querySelector('.main'); if (!place) return;
  // If Blogger draws nothing here, the text is read from the blog's own feed
  if (!place.textContent.trim() && !document.body.classList.contains('error')) for (const kind of ['pages', 'posts']) try {
    const { feed } = await (await fetch(`/feeds/${kind}/default?alt=json&max-results=150`)).json();
    const e = (feed.entry || []).find(x => x.link.some(l => l.rel === 'alternate' && new URL(l.href).pathname === location.pathname)); if (!e) continue;
    const a = make('article', 'read wrap'), h = make('h1', '', e.title.$t), t = make('div', 'text'); h.dir = t.dir = 'auto'; t.append(...new DOMParser().parseFromString(e.content.$t, 'text/html').body.childNodes); a.append(h, t); place.append(a); break;
  } catch { /* The page stays as Blogger drew it */ }
  const read = document.querySelector('article.read'); if (!read) return; const text = read.querySelector('.text'), heads = [...text.querySelectorAll('h2')];
  if (heads.length > 2) { const d = make('details', 'toc'); d.append(make('summary', '', /[\u0621-\u064A]/.test(heads[0].textContent) ? 'في هذه الصفحة' : 'On this page')); heads.forEach((h, i) => { h.id ||= 'part-' + (i + 1); const a = make('a', '', h.textContent); a.href = '#' + h.id; d.append(a); }); d.dir = 'auto'; text.before(d); }
  const share = make('button', 'share', 'انسخ رابط الصفحة'); share.type = 'button'; share.addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href.split('#')[0]); share.textContent = 'اتنسخ'; } catch { share.textContent = location.href; } setTimeout(() => (share.textContent = 'انسخ رابط الصفحة'), 2000); }); read.append(share);
  // The letter of the brand fills up as the page is read
  const p = document.querySelector('.brand path'); if (!p) return; const lit = p.cloneNode(); p.style.stroke = 'var(--rest)'; lit.setAttribute('pathLength', 100); p.after(lit);
  const go = () => { const r = text.getBoundingClientRect(), done = Math.max(0, Math.min(1, (innerHeight * .6 - r.top) / r.height)); lit.setAttribute('stroke-dasharray', `${Math.max(1, done * 100)} 200`); }; addEventListener('scroll', go, { passive: true }); go();
}

// ==================== Night and day ====================
function night() {
  const nav = document.querySelector('.top nav'), root = document.documentElement; if (!nav) return; let kept = null; try { kept = localStorage.getItem('bayan-theme'); } catch { /* Not remembered */ } if (kept) root.dataset.theme = kept;
  const b = make('button', 'night'); b.type = 'button'; const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : !matchMedia('(prefers-color-scheme: light)').matches;
  const draw = () => { const d = isDark(); b.setAttribute('aria-label', d ? 'ألوان النهار' : 'ألوان الليل'); b.title = b.getAttribute('aria-label'); b.innerHTML = d ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2z"/></svg>'; };
  b.addEventListener('click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('bayan-theme', root.dataset.theme); } catch { /* Not remembered */ } draw(); dispatchEvent(new Event('bayan-theme')); }); draw(); nav.before(b);
}

const HOME = `<section class="hall" id="hall"><canvas id="pool" role="img" aria-label="كلمات إنجليزية تقع في حرف الباء فتصير عربية"></canvas>
<div class="hall-text"><h1>اسمع المحاضرة بالعربية</h1><p>بيان إضافة للمتصفح تدبلج المحاضرات الإنجليزية وتترجمها فوق الفيديو نفسه.</p><a class="go is-calm" href="#try">جرّبها بنفسك</a></div>
<div class="pour"><p id="pair" role="status">امسك كلمة وارمها، أو اضغطها لترى أصلها</p><button type="button" class="dot" id="pour" aria-label="صبّ كلمات جديدة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v13M6.5 12.5 12 18l5.5-5.5"/></svg></button></div></section>
<section class="hero wrap" id="try">
<h2>محاضرة صغيرة، شغّلها</h2>
<p>غيّر اللهجة والشكل، واضغط أي كلمة تحتها خط، واطلب شرح الجملة. هكذا يعمل بيان فوق الفيديو.</p>
<div class="stage" id="player" role="group" aria-label="مشغّل تجريبي">
<div class="slide" dir="ltr" lang="en"><h2>The Event Loop</h2>
<pre><span>console.<b>log</b>(<i>'first'</i>);</span><span> </span><span><b>setTimeout</b>(() =&gt; {</span><span>  console.<b>log</b>(<i>'later'</i>);</span><span>}, <i>0</i>);</span><span> </span><span>console.<b>log</b>(<i>'second'</i>);</span></pre>
<div class="out"><p>Printed</p><ul id="printed"><li>first</li><li>second</li></ul><p>Waiting in the queue</p><ul id="queue"><li class="late">later</li></ul></div></div>
<div class="cap" id="cap" data-look="calm" data-show="both">
<div class="letter"><i></i><b></b><b></b><div class="words"><p class="ar" id="ar">حتى لو كتبت صفر، هيشتغل بعد الكود اللي حواليه.</p><p class="en" id="en" lang="en">Even with zero, it runs after the code around it.</p><p class="note" id="note" role="status"></p></div></div>
<div class="tools"><div class="side"><button type="button" id="prev">السابقة</button><button type="button" id="again">أعدها</button></div>
<button type="button" class="dot" id="play" aria-label="شغّل"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path id="icon" d="M7 4.5v15l12.5-7.5z"></path></svg></button>
<div class="side"><button type="button" id="why" aria-pressed="false">اشرحها</button><button type="button" id="next">التالية</button></div></div></div></div>
<div class="tune" id="tune">
<fieldset><legend>اللهجة</legend><div class="pick" data-set="dialect"><button type="button" value="eg" aria-pressed="true">المصرية</button><button type="button" value="ms" aria-pressed="false">الفصحى</button></div></fieldset>
<fieldset><legend>ما يظهر</legend><div class="pick" data-set="show"><button type="button" value="both" aria-pressed="true">اللغتان</button><button type="button" value="ar" aria-pressed="false">العربية</button><button type="button" value="guess" aria-pressed="false">خمّن أولًا</button></div></fieldset>
<fieldset><legend>الشكل</legend><div class="pick" data-set="look"><button type="button" value="calm" aria-pressed="true">هادئ</button><button type="button" value="small" aria-pressed="false">مدمج</button><button type="button" value="cinema" aria-pressed="false">سينمائي</button><button type="button" value="contrast" aria-pressed="false">تباين</button><button type="button" value="poster" aria-pressed="false">أفيش</button></div></fieldset>
<div><label class="name" for="size">الحجم</label><input type="range" id="size" min="80" max="130" step="5" value="100"/></div></div>
<p class="tip">اضغط كلمة إنجليزية تحتها خط لتعرف معناها. هذا عرض مكتوب بلا صوت، وفي بيان تسمع الجملة بصوت عربي تختاره من عشرة.</p>
</section>
<section class="part wrap two" id="test"><div><h2>ماذا بقي في رأسك؟</h2><p>ثلاثة أسئلة من المحاضرة التي فوق، كما يسألك المساعد في بيان.</p></div><div class="quiz" id="quiz"></div></section>
<section class="part wrap two" id="words"><div><h2>كل كلمة تسأل عنها تبقى معك</h2><p>هذه كلمات من المحاضرة التي فوق، وأي كلمة تضغطها هناك تصعد إلى أول القائمة. خمّن المعنى، ثم اضغط لتراه.</p></div>
<ul class="kept" id="kept"><li><button type="button"><bdi dir="ltr">setTimeout</bdi><span>دالة تطلب تشغيل كود بعد مدة تحددها.</span></button></li></ul></section>
<section class="part wrap" id="sent"><h2>ماذا يخرج من متصفحك؟</h2><p>لا خادم لبيان. ما يُرسل يذهب مباشرة إلى الخدمة التي ربطتها أنت. اختر ما تفعله لترى ما يُرسل.</p>
<div class="send"><div class="pick" id="acts"></div>
<div class="goes" id="goes" aria-live="polite"><div><h3>يُرسل</h3><ul><li>نص الكلام في المحاضرة وعنوانها</li><li>السطور القريبة منه، ومصطلحات قاموسك</li></ul></div><div class="way" aria-hidden="true"></div><div><h3>إلى</h3><strong>الخدمة التي ربطتها</strong><p>Google Gemini، أو خدمة أخرى تختارها.</p></div></div>
<p class="stay">يبقى على جهازك دائمًا: مكتبتك وكلماتك وتقدّمك. ومفتاحك لا يذهب إلا إلى صاحب الخدمة نفسها. <a href="/p/privacy-policy.html">سياسة الخصوصية كاملة</a></p></div></section>
<section class="part wrap" id="start"><h2>ثلاث خطوات قبل أول محاضرة</h2>
<ol class="steps"><li><h3>ركّب بيان</h3><p>يعمل على Microsoft Edge وChrome في الكمبيوتر.</p></li><li><h3>اربط حسابك على Google</h3><p>تنسخ مفتاحًا من صفحة Google وتلصقه في بيان، مرة واحدة. فيه قدر مجاني كل يوم.</p></li><li><h3>افتح أي محاضرة</h3><p>على YouTube أو Udemy أو Coursera أو Vimeo، أو موقع آخر تفعّله عليه.</p></li></ol></section>
<section class="part wrap two" id="ask"><div><h2>قبل أن تسأل</h2></div><div>
<details open="open"><summary>هل بيان مجاني؟</summary><p>نعم. لكنه يعمل بحسابك أنت على Google، وفيه قدر مجاني يومي. إن أضفت طريقة دفع إلى حسابك هناك فقد تُحسب عليك رسوم من Google، لا من بيان.</p></details>
<details><summary>هل يحتاج الفيديو إلى ترجمة مكتوبة؟</summary><p>يحتاج إلى نص بلغته الأصلية، وأغلب فيديوهات YouTube لها نص تلقائي. إن لم يوجد، يمكنك أن تطلب من بيان كتابته من الصوت.</p></details>
<details><summary>من يرى نص محاضراتي؟</summary><p>الخدمة التي ربطتها. في الحساب المجاني قد تستعمل Google ما يُرسل لتحسين خدماتها، وقد يقرؤه مراجعون عندها. فلا تستعمله مع مادة سرية.</p></details>
<details><summary>هل له سن معينة؟</summary><p>تشترط Google أن يكون عمر من يستعمل خدمتها 18 سنة أو أكثر.</p></details></div></section>
<div class="last"><div class="wrap"><h2>المحاضرة القادمة بالعربية</h2><p id="soon">بيان في طريقه إلى متجر Microsoft Edge. سيظهر الرابط هنا أول ما يُنشر.</p>
<p lang="en" dir="ltr">Bayan Next is a browser extension that dubs and subtitles English lectures in Arabic, using the viewer's own AI account.</p>
<a class="go" href="#try">جرّب المحاضرة مرة أخرى</a></div></div>`;

night();
const app = $('app');
if (app) { app.innerHTML = HOME; hall(); lecture(); quiz($('quiz')); if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView(); } else article();
if (SETTINGS.email) { const a = make('a', '', SETTINGS.email); a.href = 'mailto:' + SETTINGS.email; a.dir = 'ltr'; document.querySelector('.foot')?.append(a); }
})();
