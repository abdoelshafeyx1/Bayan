/* Bayan's blog: the whole site. Blogger holds only blogger-shell.xml, which reads this file and bayan.css. Posts and pages are written in Blogger and read here from its feed. */
(() => {
// ---------- What you may want to change ----------
const SETTINGS = {
  chrome: 'https://chromewebstore.google.com/detail/kdcbbkkgcdpfagnnlhddiiggihcknfah',    // Bayan in Chrome Web Store.
  edge: 'https://microsoftedge.microsoft.com/addons/detail/amempniingbfkjgaimhpcnpecjmjddia',    // Bayan in Microsoft Edge Add-ons.
  email: ''     // A support address, shown at the foot of every page.
};
// -------------------------------------------------
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const store = { get: (k, or) => { try { return JSON.parse(localStorage.getItem(k)) ?? or; } catch { return or; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* Not remembered */ } } };
// The letter of Bayan as a gauge: it fills from the right as something is finished
const LETTER = 'M426 20V84Q426 146 340 146H90Q4 146 4 84V20';
const gauge = (done, all) => { const s = make('div', 'score'), share = all ? done / all * 100 : 0; s.innerHTML = `<svg viewBox="0 0 430 150" fill="none" stroke-width="8" stroke-linecap="round" preserveAspectRatio="none" aria-hidden="true"><path d="${LETTER}" stroke="var(--rest)"/><path d="${LETTER}" stroke="var(--lit)" pathLength="100" stroke-dasharray="${share} 200"${share ? '' : ' visibility="hidden"'}/></svg>`; s.append(make('span', '', `${done} من ${all}`)); return s; };

// ==================== The lectures ====================
// In a slide, data-from and data-to say in which sentences a part is there, and data-hot where it is pointed at.
const forget = (x0, k, x1) => { let d = ''; for (let x = x0; x <= x1; x += 5) d += `${d ? 'L' : 'M'}${x} ${(225 - 175 * Math.exp(-k * (x - x0))).toFixed(1)}`; return d; };
const GRADES = [[8, 22], [20, 41], [33, 34], [46, 57], [60, 52], [74, 78], [90, 80]];
const LECTURES = [
  {
    name: 'برمجة', title: 'The Event Loop', open: 2, lab: ['اكتب برنامجك وتوقّع', 'أضف سطورًا، وخمّن ماذا يُطبع أولًا، ثم شغّله. واضغط رقم المدة لتغيّرها.', program],
    slide: `<pre><span data-hot="0">console.<b>log</b>(<i>'first'</i>);</span><span> </span><span data-hot="1"><b>setTimeout</b>(() =&gt; {</span><span data-hot="1 3 4">  console.<b>log</b>(<i>'later'</i>);</span><span data-hot="1 2">}, <i>0</i>);</span><span> </span><span data-hot="2">console.<b>log</b>(<i>'second'</i>);</span></pre>
<div class="out"><p>Printed</p><ul><li data-from="0">first</li><li data-from="2">second</li><li class="late" data-from="4">later</li></ul><p>Waiting in the queue</p><ul><li class="late" data-from="1" data-to="3">later</li></ul></div>`,
    terms: { 'setTimeout': 'دالة تطلب تشغيل كود بعد مدة تحددها.', 'queue': 'الطابور: مكان ينتظر فيه الكود دوره.', 'event loop': 'حلقة تراقب الطابور، وتنقل منه حين يفرغ المكدس.', 'stack': 'المكدس: ما يعمل عليه البرنامج في هذه اللحظة.', 'printed': 'يُطبع، أي يظهر على الشاشة أو في الـ console.' },
    lines: [
      { s: 3.4, en: 'JavaScript does one thing at a time.', eg: 'JavaScript بتعمل حاجة واحدة بس في المرة.', ms: 'تنفّذ JavaScript شيئًا واحدًا في كل مرة.', why: 'مثل بائع واحد يخدم زبونًا واحدًا، ثم الذي بعده.' },
      { s: 4.4, en: 'So setTimeout waits for its turn in the queue.', eg: 'عشان كده setTimeout بيستنى دوره في الطابور.', ms: 'لذلك ينتظر setTimeout دوره في الطابور.', why: 'لا يقاطع setTimeout ما يعمل الآن. يقف في الصف حتى يناديه أحد.' },
      { s: 4.6, en: 'Even with zero, it runs after the code around it.', eg: 'حتى لو كتبت صفر، هيشتغل بعد الكود اللي حواليه.', ms: 'حتى لو كتبت صفرًا، يعمل بعد الكود المحيط به.', why: 'الصفر لا يعني «فورًا». يعني: أول ما ينتهي الكود الذي يعمل.' },
      { s: 4.6, en: 'The event loop moves it when the stack is empty.', eg: 'الـ event loop بينقله أول ما الـ stack يفضى.', ms: 'تنقله الـ event loop حين يفرغ الـ stack.', why: 'هناك من يراقب الصف. حين لا يبقى عمل، يدخل التالي.' },
      { s: 4.4, en: 'That is why the word later is printed last.', eg: 'وده سبب إن كلمة later بتتطبع في الآخر.', ms: 'ولهذا تُطبع كلمة later في النهاية.', why: 'كُتبت في الوسط، لكنها وقفت في الصف، فخرجت آخر واحدة.' }
    ],
    ask: [
      ['ما آخر كلمة تُطبع؟', ['first', 'later', 'second'], 1, 'later كُتبت في الوسط، لكنها وقفت في الطابور فخرجت آخر واحدة.', 4],
      ['لماذا ينتظر setTimeout ومدته صفر؟', ['لأن المتصفح بطيء', 'لأن الصفر رقم خطأ', 'لأنه يقف في الطابور حتى ينتهي الكود الذي يعمل'], 2, 'الصفر لا يعني «فورًا». يعني: أول ما ينتهي الكود الذي يعمل.', 2],
      ['متى تنقله الـ event loop؟', ['حين يفرغ الـ stack', 'بعد ثانية بالضبط', 'قبل السطر الأول'], 0, 'تنتظر حتى لا يبقى عمل، ثم تُدخل التالي.', 3]
    ],
    chat: [
      ['اشرحها لي كأني مبتدئ', 'تخيّل مطعمًا فيه طباخ واحد. ما تطلبه الآن يُطبخ الآن، وما تضعه في setTimeout يُكتب على ورقة وينتظر. حين ينتهي الطباخ مما في يده، يأخذ الورقة التالية.', 1],
      ['لماذا لا يعني الصفر فورًا؟', 'لأن الصفر أقل مدة انتظار، وليس موعدًا. بعد المدة يدخل الكود الطابور، ولا يخرج منه إلا حين يفرغ المكدس.', 2],
      ['لخّصها في سطر', 'الكود العادي يعمل أولًا، وما في الطابور يعمل بعده.', 4]
    ]
  },
  {
    name: 'اقتصاد', title: 'Supply and Demand', open: 0, lab: ['حرّك السوق بيدك', 'اسحب خط الطلب أو خط العرض، وشاهد أين يذهب السعر.', market],
    slide: `<svg class="chart" viewBox="0 0 640 270" role="img" aria-label="A chart where the supply line and the demand line cross">
<path class="axis" d="M60 14V240H620"/><text x="70" y="26">Price</text><text x="620" y="262" text-anchor="end">Quantity</text>
<path class="ghost" data-from="3" d="M110 50L470 220"/><g class="move" data-shift="3"><path class="a" data-hot="0 1 3" d="M110 50L470 220"/><text class="ta" x="480" y="226">Demand</text></g>
<path class="b" data-hot="0 2" d="M110 220L470 50"/><text class="tb" x="480" y="50">Supply</text>
<path class="guide" data-from="0" data-to="3" d="M60 135H290"/><path class="guide" data-from="4" d="M60 111.4H340"/><text class="up" data-from="4" x="70" y="102">New price</text>
<circle class="meet" data-from="0" data-shift="4" cx="290" cy="135" r="10"/></svg>`,
    terms: { 'price': 'السعر: ما يُدفع مقابل الشيء.', 'supply': 'العرض: الكمية التي يريد البائعون بيعها.', 'demand': 'الطلب: الكمية التي يريد الناس شراءها.', 'sellers': 'البائعون.' },
    lines: [
      { s: 3.6, en: 'A price is where two lines meet.', eg: 'السعر هو المكان اللي بيتقابل فيه خطين.', ms: 'السعر هو النقطة التي يلتقي فيها خطان.', why: 'خط لما يريده المشترون، وخط لما يعرضه البائعون.' },
      { s: 3.8, en: 'When the price goes up, people buy less.', eg: 'لما السعر يعلى، الناس بتشتري أقل.', ms: 'حين يرتفع السعر، يشتري الناس أقل.', why: 'جرّبها مع القهوة: لو تضاعف ثمنها، ستشرب أقل.' },
      { s: 3.6, en: 'But sellers want to supply more.', eg: 'لكن البياعين بيبقوا عايزين يعرضوا أكتر.', ms: 'لكن البائعين يريدون أن يعرضوا أكثر.', why: 'السعر الأعلى يعني ربحًا أكبر من كل قطعة.' },
      { s: 3.8, en: 'Now imagine that demand suddenly grows.', eg: 'دلوقتي تخيّل إن الطلب زاد فجأة.', ms: 'تخيّل الآن أن الطلب زاد فجأة.', why: 'مثل المراوح في أول يوم حر. الخط كله يتحرك إلى اليمين.' },
      { s: 4.4, en: 'The lines meet higher, so the price rises.', eg: 'الخطين بيتقابلوا في مكان أعلى، فالسعر بيزيد.', ms: 'يلتقي الخطان في مكان أعلى، فيرتفع السعر.', why: 'لم يقرر أحد رفع السعر وحده. الطلب الجديد هو الذي رفعه.' }
    ],
    ask: [
      ['ماذا يفعل الناس حين يرتفع السعر؟', ['يشترون أكثر', 'يشترون أقل', 'لا يتغير شيء'], 1, 'كلما ارتفع السعر قلّت الكمية المطلوبة.', 1],
      ['ماذا يحدث للسعر حين يزيد الطلب؟', ['يرتفع', 'ينخفض', 'يبقى كما هو'], 0, 'يتحرك خط الطلب، فيلتقي الخطان في مكان أعلى.', 4],
      ['أين يستقر السعر؟', ['عند أعلى سعر ممكن', 'حيث يقرر البائع', 'حيث يلتقي الخطان'], 2, 'هناك يتساوى ما يريده المشترون مع ما يعرضه البائعون.', 0]
    ],
    chat: [
      ['أعطني مثالًا من السوق', 'في أول يوم حر يزيد من يريد مروحة، والمراوح في المحلات كما هي. فيرتفع السعر حتى يتساوى من يشتري مع ما هو معروض.', 3],
      ['وماذا لو زاد العرض؟', 'يحدث العكس. يتحرك خط العرض إلى اليمين، فيلتقي الخطان في مكان أقل، وينخفض السعر.', 4],
      ['لخّصها في سطر', 'السعر يستقر حيث يتساوى ما يريده المشترون مع ما يعرضه البائعون.', 0]
    ]
  },
  {
    name: 'مذاكرة', title: 'Why We Forget', open: 0, lab: ['وزّع مراجعاتك بنفسك', 'عندك ثلاث مراجعات في أول شهر. اسحبها إلى الأيام التي تختارها، وشاهد كم يبقى.', memory],
    slide: `<svg class="chart" viewBox="0 0 640 270" role="img" aria-label="A memory curve that drops, and drops more slowly after each review">
<path class="axis" d="M60 14V240H620"/><text x="70" y="26">Memory</text><text x="620" y="262" text-anchor="end">Days</text>
<path class="a" data-hot="0 1" data-fade="2" d="${forget(60, .012, 600)}"/><text class="ta" data-from="1" data-to="1" x="230" y="186">Forgetting curve</text>
<g data-from="2"><path class="guide" d="M190 188V50"/><path class="b" data-hot="2 3" d="${forget(190, .006, 340)}"/><circle class="meet" cx="190" cy="50" r="9"/><text class="up" x="190" y="30" text-anchor="middle">Review</text></g>
<g data-from="3"><path class="guide" d="M340 154V50"/><path class="b" data-hot="3 4" d="${forget(340, .0028, 600)}"/><circle class="meet" cx="340" cy="50" r="9"/><text class="up" x="340" y="30" text-anchor="middle">Review</text></g></svg>`,
    terms: { 'forget': 'تنسى.', 'forgetting curve': 'منحنى النسيان: كم يبقى في الذاكرة مع مرور الأيام.', 'review': 'مراجعة: أن تعود إلى ما تعلمته.', 'reviews': 'مراجعات: أن تعود إلى ما تعلمته أكثر من مرة.', 'cramming': 'أن تذاكر كل شيء دفعة واحدة قبل الامتحان.' },
    lines: [
      { s: 3.8, en: 'You forget most new things within days.', eg: 'إنت بتنسى أغلب الحاجات الجديدة في أيام.', ms: 'تنسى أغلب ما هو جديد خلال أيام.', why: 'ما لا تعود إليه يضعف أثره، ولو فهمته جيدًا يوم سمعته.' },
      { s: 3.6, en: 'This drop is called the forgetting curve.', eg: 'النزول ده اسمه منحنى النسيان.', ms: 'يُسمى هذا الهبوط منحنى النسيان.', why: 'ينزل بسرعة في البداية، ثم يهدأ.' },
      { s: 3.6, en: 'One short review lifts it back up.', eg: 'مراجعة واحدة قصيرة بترفعه تاني.', ms: 'مراجعة قصيرة واحدة ترفعه من جديد.', why: 'المراجعة لا تبدأ من الصفر. هي تذكّرك بما كان موجودًا.' },
      { s: 3.8, en: 'After each review, you forget more slowly.', eg: 'بعد كل مراجعة، بتنسى أبطأ.', ms: 'بعد كل مراجعة، تنسى أبطأ.', why: 'انظر إلى الخط بعد المراجعة الثانية: نزوله أهدأ.' },
      { s: 4.2, en: 'So space your reviews instead of cramming.', eg: 'عشان كده وزّع مراجعاتك بدل ما تذاكر كله مرة واحدة.', ms: 'لذلك وزّع مراجعاتك بدل أن تذاكر كل شيء دفعة واحدة.', why: 'عدة مرات قصيرة على أيام أثبت من جلسة طويلة ليلة الامتحان.' }
    ],
    ask: [
      ['متى يكون النسيان أسرع؟', ['في البداية', 'بعد شهر', 'بعد المراجعة الثانية'], 0, 'ينزل المنحنى بسرعة في الأيام الأولى، ثم يهدأ.', 1],
      ['ماذا تغيّر كل مراجعة؟', ['لا شيء', 'تجعلك تنسى أبطأ', 'تبدأ بك من الصفر'], 1, 'كل خط بعد مراجعة ينزل أهدأ من الذي قبله.', 3],
      ['بماذا تنصحك المحاضرة؟', ['أن تذاكر ليلة الامتحان', 'أن تقرأ مرة واحدة ببطء', 'أن توزّع مراجعاتك'], 2, 'عدة مرات قصيرة على أيام أثبت من جلسة واحدة طويلة.', 4]
    ],
    chat: [
      ['متى أراجع؟', 'لا موعد واحد يناسب الجميع. ابدأ ببساطة: بعد يوم، ثم ثلاثة أيام، ثم أسبوع. إن وجدت المراجعة صعبة فقرّب المواعيد.', 3],
      ['هل تكفي إعادة القراءة؟', 'الأفضل أن تختبر نفسك. أغلق ملاحظاتك وحاول أن تتذكر، ثم افتحها وصحّح.', 2],
      ['لخّصها في سطر', 'راجع قليلًا، وعلى فترات، قبل أن تنسى.', 4]
    ]
  },
  {
    name: 'ذكاء اصطناعي', title: 'How a Model Learns', open: 0, lab: ['درّبه بيدك، ثم اتركه وحده', 'كل نقطة طالب: كم ساعة ذاكر، وكم أخذ. اسحب الخط ليمر قربها، ثم قارن نفسك بالنموذج.', model],
    slide: `<svg class="chart" viewBox="0 0 640 270" role="img" aria-label="A line that moves closer to a set of points, step by step">
<path class="axis" d="M60 14V240H620"/><text x="70" y="26">Grade</text><text x="620" y="262" text-anchor="end">Hours studied</text>
<g data-from="1" data-to="1">${GRADES.map(([x, y]) => `<path class="gap" d="M${60 + 5.4 * x} ${240 - 2.1 * y}V${240 - 2.1 * (80 - .6 * x)}"/>`).join('')}</g>
<path class="a" data-from="0" data-to="1" data-hot="0" d="M60 72L600 198"/><path class="ghost" data-from="2" d="M60 72L600 198"/><path class="a" data-from="2" data-to="2" data-hot="2" d="M60 139L600 126"/><path class="ghost" data-from="3" d="M60 139L600 126"/><path class="b" data-from="3" data-hot="3 4" d="M60 198L600 62"/>
${GRADES.map(([x, y]) => `<circle class="spot" cx="${60 + 5.4 * x}" cy="${240 - 2.1 * y}" r="7"/>`).join('')}<text class="ta" data-from="0" data-to="1" x="84" y="62">First guess</text><text class="up" data-from="3" x="560" y="52" text-anchor="end">After training</text></svg>`,
    terms: { 'model': 'النموذج: برنامج يتعلم من أمثلة.', 'guess': 'تخمين.', 'error': 'الخطأ: المسافة بين التوقع وما حدث.', 'repeats': 'يكرر.', 'Training': 'التدريب: أن يصحح النموذج نفسه مرات كثيرة.' },
    lines: [
      { s: 3.6, en: 'A model starts with a random guess.', eg: 'النموذج بيبدأ بتخمين عشوائي.', ms: 'يبدأ النموذج بتخمين عشوائي.', why: 'لا يعرف شيئًا بعد. الخط هنا مجرد بداية.' },
      { s: 3.8, en: 'Then it measures the error at every point.', eg: 'وبعدين بيقيس الخطأ عند كل نقطة.', ms: 'ثم يقيس الخطأ عند كل نقطة.', why: 'الخطأ هو المسافة بين ما توقّعه وما حدث فعلًا.' },
      { s: 4, en: 'It moves a little to make the error smaller.', eg: 'بيتحرك حتة صغيرة عشان الخطأ يقل.', ms: 'يتحرك قليلًا ليصغر الخطأ.', why: 'خطوة صغيرة في الاتجاه الذي يقلّل الخطأ، لا قفزة.' },
      { s: 3.6, en: 'It repeats this thousands of times.', eg: 'وبيكرر ده آلاف المرات.', ms: 'ويكرر ذلك آلاف المرات.', why: 'كل مرة يقيس الخطأ من جديد، ثم يتحرك.' },
      { s: 4, en: 'Training is just being wrong a little less.', eg: 'التدريب هو إنك تغلط أقل كل مرة.', ms: 'التدريب هو أن تخطئ أقل في كل مرة.', why: 'لم يكتب له أحد القاعدة. وصل إليها من أخطائه.' }
    ],
    ask: [
      ['بماذا يبدأ النموذج؟', ['بالقاعدة الصحيحة', 'بتخمين عشوائي', 'بإجابة كتبها له أحد'], 1, 'يبدأ بلا معرفة، ثم يصحح نفسه.', 0],
      ['ما معنى الخطأ هنا؟', ['المسافة بين التوقع وما حدث', 'عطل في البرنامج', 'نقطة ناقصة في الرسم'], 0, 'كلما ابتعد الخط عن النقاط زاد الخطأ.', 1],
      ['ماذا يفعل في كل خطوة؟', ['يبدأ من جديد', 'يقفز إلى الحل', 'يتحرك قليلًا ليقلّ الخطأ'], 2, 'خطوات صغيرة كثيرة، لا قفزة واحدة.', 2]
    ],
    chat: [
      ['اشرحها لي كأني مبتدئ', 'تخيّل أنك تضبط حرارة الماء. تفتح قليلًا وتلمس، فتجده باردًا، فتزيد. كل لمسة تخبرك إلى أين تتحرك. النموذج يفعل هذا بالأرقام.', 2],
      ['هل يفهم فعلًا؟', 'لا يفهم كما نفهم. هو يجد خطًا يمر قرب الأمثلة التي رآها، وقد يخطئ في مثال لا يشبهها.', 4],
      ['لخّصها في سطر', 'خمّن، قِس الخطأ، تحرّك قليلًا، ثم كرّر.', 3]
    ]
  }
];
const TERMS = Object.assign({}, ...LECTURES.map(l => l.terms));

function lecture() {
  const PLAY = 'M7 4.5v15l12.5-7.5z', PAUSE = 'M7 4.5h3.6v15H7zM13.4 4.5H17v15h-3.6z', AGAIN = 'M12 5V1.8L6.8 6.2 12 10.6V7.4a5.6 5.6 0 1 1-5.6 5.6H4a8 8 0 1 0 8-8z';
  const cap = $('cap'), stage = $('player'), slide = $('slide'), marks = $('marks');
  let L = LECTURES[0], at = L.open, t = 2.4, going = false, last = 0, dialect = 'eg', words = [], done = false, rx, rate = 1;

  // ---- The voice of the browser itself, where it has an Arabic one
  const synth = window.speechSynthesis; let voices = [], talk = false, saying = null;
  const voice = () => voices.find(v => (dialect === 'eg' ? /^ar[-_]EG/i : /^ar[-_]SA/i).test(v.lang)) || voices[0];
  const hush = () => { if (saying) { saying = null; synth.cancel(); } };
  const aloud = () => talk && cap.dataset.show !== 'en';
  const speak = () => {
    hush(); if (!aloud()) return;
    const u = new SpeechSynthesisUtterance(LINES()[at][dialect]), v = voice(); u.voice = v; u.lang = v.lang; u.rate = .95 * rate; saying = u; t = 0;
    u.onboundary = e => { if (saying === u) t = Math.max(t, e.charIndex / u.text.length * LINES()[at].s); };
    u.onend = () => { if (saying !== u) return; saying = null; t = LINES()[at].s + .35; };
    u.onerror = () => { if (saying !== u) return; saying = null; setTalk(false); $('tip').textContent = 'لم يستطع متصفحك نطق الجملة، فأكملنا بلا صوت.'; };
    synth.speak(u);
  };
  const setTalk = on => { talk = on; $('talk').setAttribute('aria-pressed', String(on)); $('talk').lastChild.textContent = on ? 'أوقف الصوت' : 'اسمعها بالعربية'; if (!on) hush(); };
  const LINES = () => L.lines;

  const say = (text, from) => { $('note').textContent = text; $('why').setAttribute('aria-pressed', String(from === 'why')); $('en').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === from))); };
  const icon = () => { $('icon').setAttribute('d', going ? PAUSE : done ? AGAIN : PLAY); $('play').setAttribute('aria-label', going ? 'أوقف' : done ? 'من البداية' : 'شغّل'); stage.toggleAttribute('data-going', going); };
  const light = () => {
    const p = Math.min(1, t / L.lines[at].s), n = p * words.length;
    cap.style.setProperty('--p', p.toFixed(3)); marks.children[at]?.style.setProperty('--p', p.toFixed(3));
    words.forEach((w, i) => { const c = i < Math.floor(n) || p === 1 ? 'said' : i < n && p > 0 ? 'now' : ''; if (w.className !== c) w.className = c; });
  };
  const scene = () => slide.querySelectorAll('[data-from],[data-hot],[data-shift],[data-fade]').forEach(e => {
    const d = e.dataset; if (d.from) e.classList.toggle('away', at < +d.from || at > +(d.to ?? 99)); if (d.hot) e.classList.toggle('on', d.hot.split(' ').includes(String(at))); if (d.shift) e.classList.toggle('moved', at >= +d.shift); if (d.fade) e.classList.toggle('faded', at >= +d.fade);
  });
  const draw = () => {
    const l = L.lines[at];
    words = l[dialect].split(' ').map(w => make('span', '', w));
    $('ar').replaceChildren(...words.flatMap((w, i) => i ? [' ', w] : [w]));
    $('en').replaceChildren(...l.en.split(rx).map(part => {
      if (!Object.hasOwn(L.terms, part)) return part;
      const b = make('button', '', part); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { const open = b.getAttribute('aria-pressed') !== 'true'; stop(); say(open ? TERMS[part] : '', open ? b : null); if (open) lecture.keep(part); });
      return b;
    }));
    scene(); [...marks.children].forEach((m, i) => { m.style.setProperty('--p', i < at ? 1 : 0); i === at ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'); });
    [...$('script').children].forEach((li, i) => { const b = li.firstChild; b.firstChild.textContent = L.lines[i][dialect]; i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    $('prev').disabled = at === 0; $('next').disabled = at === L.lines.length - 1;
    say(''); light();
  };
  const go = (n, from = 0) => { at = Math.max(0, Math.min(L.lines.length - 1, n)); t = from; done = false; draw(); icon(); if (going) speak(); };
  const stop = () => { going = false; hush(); icon(); };
  const run = now => {
    if (!going) return;
    const s = L.lines[at].s; t += Math.min(.1, (now - last) / 1000) * rate; last = now;
    if (saying) t = Math.min(t, s * .96);   // The voice says when the sentence is over
    if (t >= s + .35) { if (at === L.lines.length - 1) { done = true; t = s; light(); return stop(); } go(at + 1); }
    light(); requestAnimationFrame(run);
  };
  const start = () => { if (going) return; if (done) go(0); say(''); going = true; last = performance.now(); icon(); speak(); requestAnimationFrame(run); };
  const open = (i, from) => {
    stop(); L = LECTURES[i]; rx = new RegExp('(' + Object.keys(L.terms).sort((a, b) => b.length - a.length).join('|') + ')');
    $('title').textContent = L.title; slide.innerHTML = L.slide; slide.toggleAttribute('data-wide', !!slide.querySelector('.chart'));
    marks.replaceChildren(...L.lines.map((l, k) => { const b = make('button'); b.type = 'button'; b.setAttribute('aria-label', `الجملة ${k + 1} من ${L.lines.length}`); b.title = l.en; b.addEventListener('click', () => go(k)); return b; }));
    $('script').replaceChildren(...L.lines.map((l, k) => { const li = make('li'), b = make('button'), en = make('span', '', l.en); b.type = 'button'; en.dir = 'ltr'; en.lang = 'en'; b.append(make('strong'), en); b.addEventListener('click', () => { go(k); start(); }); li.append(b); return li; }));
    $('lectures').querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); go(L.open, from);
    lecture.now = L; dispatchEvent(new Event('bayan-lecture'));
  };
  lecture.jump = n => { go(n); document.getElementById('try').querySelector('.bar').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); start(); };

  $('lectures').append(...LECTURES.map((l, i) => { const b = make('button', '', l.name); b.type = 'button'; b.addEventListener('click', () => { open(i, 0); start(); }); return b; }));
  $('play').addEventListener('click', () => going ? stop() : start());
  $('prev').addEventListener('click', () => go(at - 1)); $('next').addEventListener('click', () => go(at + 1));
  $('again').addEventListener('click', () => { go(at); start(); });
  $('rate').addEventListener('click', () => { const all = [1, 1.25, 1.5, .75]; rate = all[(all.indexOf(rate) + 1) % all.length]; $('rate').querySelector('bdi').textContent = rate + '×'; if (going) speak(); });
  $('why').addEventListener('click', () => { const on = $('why').getAttribute('aria-pressed') !== 'true'; stop(); say(on ? L.lines[at].why : '', on ? 'why' : null); });
  $('talk').addEventListener('click', () => { const on = !talk; setTalk(on); if (on) { if (going) speak(); else { if (!done) go(at); start(); } } });
  // The keys of any player: space, and the arrows in the direction of Arabic
  stage.addEventListener('keydown', e => { if (e.target !== stage || e.ctrlKey || e.metaKey || e.altKey) return; const act = { ' ': () => going ? stop() : start(), ArrowLeft: () => go(at + 1), ArrowRight: () => go(at - 1) }[e.key]; if (act) { e.preventDefault(); act(); } });
  const hear = () => {
    voices = (synth?.getVoices() || []).filter(v => /^ar\b/i.test(v.lang.replace('_', '-'))).sort((a, b) => /natural/i.test(b.name) - /natural/i.test(a.name)); $('talk').hidden = !voices.length;
    $('tip').textContent = voices.length ? 'الصوت هنا صوت متصفحك. في بيان تختار صوتًا عربيًا من عشرة. والكلمات التي تحتها خط تُضغط لتعرف معناها.' : 'اضغط كلمة إنجليزية تحتها خط لتعرف معناها. هذا عرض مكتوب بلا صوت، وفي بيان تسمع الجملة بصوت عربي تختاره من عشرة.';
  };
  if (synth) synth.addEventListener?.('voiceschanged', hear); hear(); addEventListener('pagehide', hush);

  $('tune').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const box = b.closest('[data-set]'), set = box.dataset.set;
    box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (set === 'look') cap.dataset.look = b.value;
    if (set === 'show') { cap.dataset.show = b.value === 'guess' ? 'both' : b.value; cap.toggleAttribute('data-guess', b.value === 'guess'); if (b.value === 'en') hush(); }
    if (set === 'dialect') { dialect = b.value; const note = $('note').textContent; draw(); if (note === L.lines[at].why) say(note, 'why'); if (going) speak(); }
  });
  $('size').addEventListener('input', e => { cap.querySelector('.words').style.setProperty('--size', e.target.value / 100); });

  // ---- The words that were asked about, and which of them are known by now
  let { kept, known } = store.get('bayan-words', {}); const shown = new Set();
  kept = Array.isArray(kept) ? kept.filter(k => Object.hasOwn(TERMS, k)) : []; if (!kept.length) kept = ['setTimeout', 'queue', 'stack'];
  known = new Set(Array.isArray(known) ? known.filter(k => kept.includes(k)) : []);
  const cards = () => {
    store.set('bayan-words', { kept, known: [...known] }); $('known').replaceChildren(gauge(known.size, kept.length), make('p', '', known.size === kept.length ? 'عرفتها كلها. اضغط كلمة جديدة في المحاضرة.' : 'كلمات عرفتها')); $('drill').hidden = known.size === kept.length || !$('round').hidden;
    $('kept').replaceChildren(...[...kept].sort((a, b) => known.has(a) - known.has(b)).map(k => {
      const li = make('li', known.has(k) ? 'known' : ''), b = make('button'), w = make('bdi', '', k), open = shown.has(k); w.dir = 'ltr';
      b.type = 'button'; b.dataset.word = k; b.setAttribute('aria-expanded', String(open)); b.append(w, make('span', '', open ? TERMS[k] : known.has(k) ? 'عرفتها' : 'ما معناها؟')); li.append(b);
      b.addEventListener('click', () => { shown[open ? 'delete' : 'add'](k); cards(); $('kept').querySelector(`[data-word="${k}"]`)?.focus({ preventScroll: true }); });
      if (open) { const row = make('div', 'grade'); for (const [name, yes] of [['عرفتها', true], ['راجعها معي لاحقًا', false]]) { const g = make('button', '', name); g.type = 'button'; g.addEventListener('click', () => { known[yes ? 'add' : 'delete'](k); shown.delete(k); cards(); $('kept').querySelector('button')?.focus({ preventScroll: true }); }); row.append(g); } li.append(row); }
      return li;
    }));
  };
  // ---- A round of review: each word not known yet, with three meanings to choose from. A miss comes back at the end.
  $('drill').addEventListener('click', () => {
    const box = $('round'), left = kept.filter(k => !known.has(k)), all = left.length; let right = 0;
    const close = () => { box.hidden = true; $('kept').hidden = false; cards(); }, later = push('ارجع إلى القائمة', 'link', close);
    const show = () => {
      const k = left.shift(); if (!k) { box.replaceChildren(gauge(right, all), make('p', 'told', right === all ? 'عرفتها كلها من أول مرة.' : 'الكلمات التي فاتتك من أول مرة بقيت في القائمة، لتراجعها مرة أخرى.'), push('ارجع إلى القائمة', 'go is-calm', close)); return; }
      const others = Object.keys(TERMS).filter(x => !x.includes(k) && !k.includes(x)).sort(() => Math.random() - .5).slice(0, 2), list = make('ol'), word = make('h3'), w = make('bdi', '', k), next = push('التالية', 'go is-calm', show), row = make('div', 'row'); w.dir = 'ltr'; word.append(w); next.hidden = true; row.append(next, later);
      for (const o of [k, ...others].sort(() => Math.random() - .5)) { const li = make('li'), b = push(TERMS[o], '', e => { list.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.textContent === TERMS[k]) x.className = 'right'; }); if (o === k) { if (!missed.has(k)) { right++; known.add(k); } } else { b.className = 'wrong'; missed.add(k); left.push(k); } next.hidden = false; if (!e.detail) next.focus({ preventScroll: true }); }); li.append(b); list.append(li); }
      box.replaceChildren(make('p', 'told', 'ما معنى هذه الكلمة؟'), word, list, row);
    };
    const missed = new Set(); $('kept').hidden = true; box.hidden = false; $('drill').hidden = true; show();
  });
  lecture.keep = k => { kept = [k, ...kept.filter(x => x !== k)]; known.delete(k); shown.delete(k); cards(); };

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
    const [, what, who, how] = ACTS[i], goes = $('goes'), [left, way, right] = goes.children;
    $('acts').querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    goes.toggleAttribute('data-none', !what.length); way.replaceWith(way.cloneNode());   // The dot sets off again
    const ul = make('ul'); ul.append(...(what.length ? what : ['لا شيء']).map(x => make('li', '', x)));
    left.replaceChildren(make('h3', '', 'يُرسل'), ul); right.replaceChildren(make('h3', '', 'إلى'), make('strong', '', who), make('p', '', how));
  };
  $('acts').append(...ACTS.map(([name], i) => { const b = make('button', '', name); b.type = 'button'; b.addEventListener('click', () => tell(i)); return b; }));

  open(0, t); cards(); tell(0);
  // Nothing plays where nobody looks
  new IntersectionObserver(([x]) => { if (!x.isIntersecting && going) stop(); }).observe(stage);
}

// ==================== The hall ====================
// English words fall. Where one touches the letter, or a word already in it, it turns into Arabic and stays.
const PAIRS = [['listen', 'اسمع'], ['lecture', 'محاضرة'], ['idea', 'فكرة'], ['memory', 'ذاكرة'], ['queue', 'طابور'], ['energy', 'طاقة'], ['design', 'تصميم'], ['brain', 'دماغ'], ['light', 'ضوء'], ['question', 'سؤال'], ['language', 'لغة'], ['network', 'شبكة'], ['story', 'قصة'], ['market', 'سوق'], ['gravity', 'جاذبية'], ['cell', 'خلية'], ['answer', 'إجابة'], ['data', 'بيانات'], ['history', 'تاريخ'], ['function', 'دالة'], ['motion', 'حركة'], ['heart', 'قلب'], ['practice', 'تدريب'], ['price', 'سعر']];
const TIME = 30;
function hall() {
  const box = $('hall'), cv = $('pool'), c = cv.getContext('2d'), said = $('pair'); let W = 0, H = 0, S = 1, words = [], turn = 0, raf = 0, calmFor = 0, seen = true, held = null, age = 0, hue = {}, lip = 0, game = null;
  const bowl = () => ({ cx: W / 2, half: Math.min(W / 2 - 14, 640), top: Math.max(H * .43, lip + 24), deep: H - 132 - Math.max(H * .43, lip + 24) });
  const floor = x => { const b = bowl(), u = Math.min(1, Math.abs((x - b.cx) / b.half)); return b.top + b.deep * (1 - u ** 5) ** (1 / 5); };
  const size = () => W < 640 ? 17 : 21;
  const ink = () => { const s = getComputedStyle(document.documentElement); for (const k of ['lit', 'ground', 'soft', 'rest', 'lift', 'dot', 'unlit']) hue[k] = s.getPropertyValue('--' + k).trim(); };
  const wide = (w, text, lang) => { c.font = `${lang === 'ar' ? 700 : 600} ${size()}px ${lang === 'ar' ? '"IBM Plex Sans Arabic"' : 'Inter'},system-ui,sans-serif`; return c.measureText(text).width + size() * 1.7; };
  const add = (delay, x) => {
    const [en, ar] = PAIRS[turn++ % PAIRS.length], b = bowl(), w = { en, ar, done: false, pop: 0, back: 0, h: size() * 2.1, tone: turn % 3, wait: delay };
    w.we = wide(w, en, 'en'); w.wa = wide(w, ar, 'ar'); w.w = w.we;
    w.x = w.px = x ?? b.cx + (Math.random() - .5) * b.half * 1.7; w.y = w.py = lip - 10 - Math.random() * 30; words.push(w);
  };
  const fit = () => {
    const was = W; W = box.clientWidth; H = box.clientHeight; S = Math.min(2, devicePixelRatio || 1); cv.width = W * S; cv.height = H * S; lip = box.querySelector('.hall-text').offsetHeight - 6; ink();
    if (was && was !== W) for (const w of words) { w.x = w.px = W / 2 + (w.x - was / 2) * (W / was); w.y = w.py = Math.min(w.y, floor(w.x) - w.h / 2 - 2); w.h = size() * 2.1; w.we = wide(w, w.en, 'en'); w.wa = wide(w, w.ar, 'ar'); w.w = w.done ? w.wa : w.we; }
    wake();
  };
  const land = w => { if (w.done) return; w.done = true; w.pop = 1; if (game) { w.ask = true; w.w = w.we; } else w.w = w.wa; };
  const step = () => {
    let most = 0;
    for (const w of words) {
      if (w.wait > 0) { w.wait--; most = 9; continue; }
      let vx = (w.x - w.px) * .985, vy = (w.y - w.py) * .985 + .42; const v = Math.hypot(vx, vy); if (v > 24) { vx *= 24 / v; vy *= 24 / v; }
      w.px = w.x; w.py = w.y;
      if (w === held) { w.x += (w.tx - w.x) * .4; w.y += (w.ty - w.y) * .4; } else { w.x += vx; w.y += vy; }
      w.pop *= .93; if (w.back) w.back--; if (w.no) w.no--;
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
    calmFor = !held && !game && (!most || age > 480) ? calmFor + 1 : 0;
  };
  const curve = part => { const b = bowl(), n = 160; c.beginPath(); for (let i = 0; i <= n * part; i++) { const a = Math.PI * i / n, x = b.cx + b.half * Math.cos(a); const cs = Math.cos(a), sn = Math.sin(a), q = 2 / 5; const X = b.cx + b.half * Math.sign(cs) * Math.abs(cs) ** q, Y = b.top + b.deep * Math.abs(sn) ** q; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); };
  const paint = () => {
    c.setTransform(S, 0, 0, S, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round'; c.lineWidth = W < 640 ? 7 : 11;
    c.strokeStyle = hue.rest; curve(1); const n = game ? game.left / TIME : words.length ? words.filter(w => w.done).length / words.length : 0; paint.p = (paint.p ?? 0) + (n - (paint.p ?? 0)) * .06; if (Math.abs(n - paint.p) < .03) paint.p = n; if (paint.p > .004) { c.strokeStyle = hue.lit; curve(paint.p); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const w of words) {
      if (w.wait > 0) continue; const ar = w.done && !w.back && !w.ask, clear = Math.max(0, Math.min(1, (w.y - lip) / 50)); if (!clear) continue; const tilt = Math.max(-.16, Math.min(.16, (w.x - w.px) * .02)), z = (1 + w.pop * .16) * (w.gone ?? 1);
      c.save(); c.globalAlpha = clear; c.translate(w.x + (w.no ? Math.sin(w.no) * w.no * .3 : 0), w.y); c.rotate(tilt); c.scale(z, z); c.beginPath(); c.roundRect(-w.w / 2, -w.h / 2, w.w, w.h, w.h / 2);
      if (w.done) { c.fillStyle = w.tone === 0 ? hue.lit : w.tone === 1 ? hue.lift : hue.ground; c.fill(); if (w.tone === 2) { c.lineWidth = 2; c.strokeStyle = hue.unlit; c.stroke(); } if (w.pop > .05) { c.lineWidth = 3 * w.pop; c.strokeStyle = hue.dot; c.stroke(); } c.fillStyle = w.tone === 0 ? hue.ground : hue.lit; }
      else { c.lineWidth = 1.5; c.strokeStyle = hue.rest; c.stroke(); c.fillStyle = hue.unlit; }
      c.font = `${ar ? 700 : 600} ${ar || w.we <= w.w ? size() : size() * w.w / w.we}px ${ar ? '"IBM Plex Sans Arabic"' : 'Inter'},system-ui,sans-serif`; c.direction = ar ? 'rtl' : 'ltr'; c.fillText(ar ? w.ar : w.en, 0, 1); c.restore();
    }
  };
  // Sixty steps a second on any screen, slow or fast
  let last = 0; const loop = now => { raf = 0; if (!seen || document.hidden) return; let due = Math.min(4, Math.round((now - (last || now - 17)) / 16.7)); if (due) last = now; while (due-- > 0) step(); paint(); if (calmFor < 40) raf = requestAnimationFrame(loop); else last = 0; };
  const wake = () => { calmFor = age = 0; if (calm) { for (let i = 0; i < 700; i++) step(); paint.p = game ? game.left / TIME : 1; words.forEach(w => (w.pop = 0)); paint(); } else if (!raf) raf = requestAnimationFrame(loop); };
  const pour = n => { const most = W < 640 ? 13 : 30; for (let i = 0; i < n; i++) add(i * 9); words.slice(0, Math.max(0, words.length - most)).forEach(w => (w.gone ??= 1)); wake(); };
  const find = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return [words.findLast?.(w => w.wait <= 0 && Math.abs(w.x - x) < w.w / 2 + 4 && Math.abs(w.y - y) < w.h / 2 + 4), x, y]; };
  let from = null;
  cv.addEventListener('pointerdown', e => { const [w, x, y] = find(e); if (!w) return; if (game) return shoot(w); from = { w, x, y, moved: false }; if (e.pointerType !== 'touch') { cv.setPointerCapture(e.pointerId); held = w; w.tx = x; w.ty = y; } wake(); });
  let mx = 0, my = 0;
  cv.addEventListener('pointermove', e => { const [w, x, y] = find(e);
    if (!held && !game && !calm && e.pointerType === 'mouse') { const dx = Math.max(-14, Math.min(14, x - mx)), dy = Math.max(-14, Math.min(14, y - my)); let hit = false; if (Math.hypot(dx, dy) > 5) for (const k of words) { const far = Math.hypot(k.x - x, k.y - y); if (k.wait <= 0 && far < 64) { k.px -= dx * .3 * (1 - far / 64); k.py -= dy * .3 * (1 - far / 64); hit = true; } } if (hit) wake(); } mx = x; my = y; if (held) { held.tx = x; held.ty = y; if (Math.hypot(x - from.x, y - from.y) > 6) from.moved = true; wake(); } cv.style.cursor = game ? 'pointer' : held ? 'grabbing' : w ? 'grab' : ''; });
  const drop = () => { if (from && !from.moved) { const w = from.w; land(w); w.back = 90; w.pop = .7; said.replaceChildren(make('b', '', w.ar), ' ', make('bdi', '', w.en)); } held = from = null; wake(); };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', () => { held = from = null; });
  $('pour').addEventListener('click', () => pour(W < 640 ? 4 : 7));
  // ---- The hunt: an Arabic word is called, and its English one is somewhere in the letter. The letter is the clock.
  const next = () => { const open = words.filter(w => w.ask && w.wait <= 0 && w.gone === undefined && w.en !== game.en); if (!open.length) return end(); const w = open[Math.floor(Math.random() * open.length)]; game.en = w.en; said.replaceChildren('أين ', make('b', 'call', w.ar), '؟'); };
  const shoot = w => { if (!w.ask) return; if (w.en !== game.en) { w.no = 18; wake(); return; } game.score++; w.ask = false; w.w = w.wa; w.pop = 1; w.py = w.y + 9; $('count').textContent = game.score; wake(); next(); };
  const end = () => {
    clearInterval(game.clock); const n = game.score, best = Math.max(n, +store.get('bayan-best', 0) || 0); store.set('bayan-best', best); game = null; for (const w of words) { w.ask = false; if (w.done) { w.w = w.wa; w.pop = .6; } }
    said.textContent = !n ? 'اضغط الكلمة الإنجليزية التي معناها مكتوب هنا' : `أمسكت ${n === 1 ? 'كلمة واحدة' : n === 2 ? 'كلمتين' : n < 11 ? n + ' كلمات' : n + ' كلمة'}. ` + (n === best ? 'هذه أفضل نتيجة لك.' : `أفضل نتيجة لك ${best}.`); $('hunt').textContent = 'العب مرة أخرى'; $('count').textContent = ''; $('pour').hidden = false; wake();
  };
  $('hunt').addEventListener('click', () => {
    if (game) return end(); said.textContent = ''; game = { left: TIME, score: 0, en: '' }; const few = W < 640 ? 10 : 18, late = words.length; words.forEach(w => { if (w.done) { w.ask = true; w.w = w.we; } }); if (late < few) for (let i = late; i < few; i++) add((i - late) * 4);
    $('hunt').textContent = 'أوقف اللعبة'; $('count').textContent = '0'; $('pour').hidden = true; wake(); if (!words.some(w => w.ask)) words.forEach(w => { land(w); }); next();
    game.clock = setInterval(() => { if (document.hidden || !seen) return; game.left -= .2; if (game.left <= 0) return end(); if (calm) paint(); else if (!raf) wake(); }, 200);
  });
  new ResizeObserver(fit).observe(box); new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) wake(); }).observe(box);
  document.addEventListener('visibilitychange', () => document.hidden || wake()); addEventListener('bayan-theme', () => { ink(); wake(); });
  document.fonts?.ready.then(() => { for (const w of words) { w.we = wide(w, w.en, 'en'); w.wa = wide(w, w.ar, 'ar'); w.w = w.done ? w.wa : w.we; } wake(); });
  if (matchMedia('(pointer: coarse)').matches) said.textContent = 'اضغط أي كلمة لترى أصلها';
  fit(); pour(W < 640 ? 9 : 20); hall.words = () => words; hall.game = () => game;
}

// ==================== The bench: the drawing of the lecture, in the hands of the reader ====================
const board = (label, high = 330) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', `0 0 640 ${high}`); s.setAttribute('class', 'chart hand'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', label); return s; };
const push = (name, cls, act) => { const b = make('button', cls, name); b.type = 'button'; b.addEventListener('click', act); return b; };
const keepIn = (v, a, b) => Math.max(a, Math.min(b, v));
// A slider with its name and value over it. `move` is called all along, `rest` when it is let go.
function slider(name, [min, max], tell, move, rest) {
  const l = make('label', 'slider'), top = make('span', '', name), out = make('output'), i = make('input'); i.type = 'range'; i.min = min; i.max = max; i.step = 1; top.append(out); l.append(top, i);
  i.addEventListener('input', () => move(+i.value)); i.addEventListener('change', rest); l.put = v => { i.value = v; out.textContent = tell(Math.round(v)); i.setAttribute('aria-valuetext', out.textContent); }; return l;
}
// Dragging on a drawing: `pick` says what is under the finger, `move` takes it along. A finger that goes up or down
// is scrolling the page, so nothing moves for it, unless it began on a grip.
function drag(svg, pick, move, rest) {
  let held = null, from = null, going = false; const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  svg.addEventListener('pointerdown', e => { const grip = !!e.target.closest('.grip'); held = pick(...at(e), e.pointerType === 'touch' && !grip); if (held === null) return; from = [e.clientX, e.clientY, grip]; going = false; svg.setPointerCapture(e.pointerId); svg.classList.add('held'); });
  svg.addEventListener('pointermove', e => { if (held === null) return; const dx = Math.abs(e.clientX - from[0]), dy = Math.abs(e.clientY - from[1]); if (!going && (Math.hypot(dx, dy) < 4 || (e.pointerType === 'touch' && !from[2] && dy >= dx))) return; going = true; move(held, ...at(e)); });
  svg.addEventListener('touchstart', e => { if (e.target.closest('.grip')) e.preventDefault(); }, { passive: false });
  const drop = () => { if (held === null) return; held = null; svg.classList.remove('held'); if (going) rest(); }; svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
}
// Small aims, one after the other: [what is asked, whether it is reached, what it shows]
function aims(list) {
  const box = make('div', 'aim'), count = make('p', 'told'), goal = make('p', 'goal'), note = make('p', 'note'), next = push('', 'go is-calm', () => { i = (i + 1) % list.length; show(); }); note.setAttribute('role', 'status'); let i = 0, done = false;
  const show = () => { done = false; box.removeAttribute('data-done'); count.textContent = list.length > 1 ? `المهمة ${i + 1} من ${list.length}` : 'المهمة'; goal.textContent = list[i][0]; note.textContent = ''; next.hidden = true; next.textContent = i === list.length - 1 ? 'أعد المهام' : 'المهمة التالية'; };
  box.append(count, goal, note, next); show(); box.check = () => { if (done || !list[i][1]()) return; done = true; box.dataset.done = ''; note.textContent = 'تمت. ' + list[i][2]; next.hidden = list.length < 2; }; return box;
}
const reading = (...pairs) => { const d = make('dl', 'reading'), outs = pairs.map(name => { const b = make('div'), v = make('dd'); b.append(make('dt', '', name), v); d.append(b); return v; }); d.put = (...vs) => vs.forEach((v, i) => (outs[i].textContent = v)); return d; };
const bench = (box, draw, ...side) => { const s = make('div', 'side-by'); s.append(...side); box.append(s, draw); };

// The two lines of a market. They are moved along the quantity, and the price follows.
function market(box) {
  let D = 0, S = 0; const X = q => 60 + 5.4 * q, Y = p => 280 - 2.6 * p, price = () => 50 + .4 * (D - S), many = () => 50 + (D + S) / 2;
  const svg = board('خط العرض وخط الطلب. اسحب أحدهما ليتغير السعر'), now = reading('السعر', 'الكمية'), near = (a, b) => Math.abs(a - b) < .7;
  const aim = aims([
    ['ارفع السعر إلى 62، من غير أن تلمس العرض.', () => !S && near(price(), 62), 'زاد الطلب وحده، فارتفع السعر وزادت الكمية معه.'],
    ['أنزل السعر إلى 40، واجعل الكمية أكثر من 50.', () => near(price(), 40) && many() > 50, 'زيادة العرض تُنزل السعر وتزيد ما يُباع.'],
    ['زد الكمية إلى 70، والسعر باقٍ عند 50.', () => near(many(), 70) && near(price(), 50), 'حين يزيد الاثنان بالقدر نفسه، تزيد الكمية ويبقى السعر.']
  ]);
  const signed = v => v > 0 ? 'زاد ' + v : v < 0 ? 'قلّ ' + -v : 'كما كان', d = slider('الطلب', [-40, 40], signed, v => { D = v; draw(); }, aim.check), s = slider('العرض', [-40, 40], signed, v => { S = v; draw(); }, aim.check);
  const draw = () => {
    const q = many(), p = price(), qd = keepIn(D + 84, 8, 90), qs = keepIn(S + 84, 8, 90); d.put(D); s.put(S); now.put(Math.round(p), Math.round(q));
    svg.innerHTML = `<clipPath id="plot"><path d="M60 14H600V280H60z"/></clipPath><path class="axis" d="M60 14V280H612"/><text x="70" y="26">السعر</text><text x="612" y="304" text-anchor="end">الكمية</text>
<g clip-path="url(#plot)"><path class="ghost" d="M${X(0)} ${Y(90)}L${X(112)} ${Y(.4)}M${X(0)} ${Y(10)}L${X(112)} ${Y(99.6)}"/><path class="a" d="M${X(D - 40)} ${Y(122)}L${X(D + 112)} ${Y(.4)}"/><path class="b" d="M${X(S - 12)} ${Y(.4)}L${X(S + 130)} ${Y(114)}"/></g>
<path class="guide" d="M60 ${Y(p)}H${X(q)}V280"/><text class="ta" x="${X(qd) + 8}" y="${Y(90 - .8 * (qd - D)) - 10}">الطلب</text><text class="tb" x="${X(qs) - 8}" y="${Y(10 + .8 * (qs - S)) - 12}" text-anchor="end">العرض</text>
<circle class="meet" cx="${X(q)}" cy="${Y(p)}" r="11"/><text class="up" x="52" y="${Y(p) + 5}" text-anchor="end">${Math.round(p)}</text><text class="up" x="${X(q)}" y="302" text-anchor="middle">${Math.round(q)}</text>`;
  };
  const back = (x, y) => [(x - 60) / 5.4, (280 - y) / 2.6];
  drag(svg, (x, y) => { const [q, p] = back(x, y); return Math.abs(q - D - (90 - p) / .8) < Math.abs(q - S - (p - 10) / .8) ? 'd' : 's'; }, (who, x, y) => { const [q, p] = back(x, y); if (who === 'd') D = Math.round(keepIn(q - (90 - p) / .8, -40, 40)); else S = Math.round(keepIn(q - (p - 10) / .8, -40, 40)); draw(); }, aim.check);
  draw(); bench(box, svg, aim, d, s, now);
}

// Three reviews in the first month, and what is left of the lecture after two. A simple model: a review lifts the
// memory back up, and slows the next fall the most when about half was already gone.
function memory(box) {
  let at = [1, 2, 3], grab = 0; const X = d => 60 + 9 * d, Y = r => 280 - 2.45 * r;
  const fall = days => { let k = .16, from = 0; const parts = []; for (const d of [...days].sort((a, b) => a - b)) { const r = Math.exp(-k * (d - from)); parts.push([from, d, k]); k *= 1 - 2.6 * r * (1 - r); from = d; } parts.push([from, 60, k]); return [parts, Math.exp(-k * (60 - from)) * 100]; };
  const svg = board('منحنى الذاكرة في ستين يومًا، وعليه ثلاث مراجعات تُسحب'), now = reading('يبقى بعد شهرين'), left = () => fall(at)[1];
  const aim = aims([
    ['المراجعات الثلاث في أول ثلاثة أيام. باعد بينها حتى يبقى 30% بعد شهرين.', () => left() >= 30, 'العدد نفسه، والوقت نفسه. الذي تغيّر هو المسافة بينها.'],
    ['أوصلها إلى 60%.', () => left() >= 60, 'أفضل وقت للمراجعة حين تبدأ في النسيان، لا وأنت ما زلت تتذكر كل شيء.'],
    ['ضع الثلاث كلها في آخر ثلاثة أيام من الشهر، وانظر ماذا يبقى.', () => Math.min(...at) >= 28, 'هكذا تفعل مذاكرة ليلة الامتحان: تبدو كافية في يومها، ثم تختفي.']
  ]);
  const names = ['المراجعة الأولى', 'المراجعة الثانية', 'المراجعة الثالثة'], set = (i, v) => { at[i] = v; draw(); }, all = names.map((n, i) => slider(n, [1, 30], v => `اليوم ${v}`, v => set(i, v), aim.check));
  const draw = () => {
    const [parts, end] = fall(at); all.forEach((s, i) => s.put(at[i])); now.put(end < 1 ? 'أقل من 1%' : Math.round(end) + '%');
    const line = parts.map(([a, b, k], i) => { let p = ''; for (let j = 0; j <= 24; j++) { const d = a + (b - a) * j / 24; p += `${i || j ? 'L' : 'M'}${X(d).toFixed(1)} ${Y(100 * Math.exp(-k * (d - a))).toFixed(1)}`; } return p; }).join('');
    svg.innerHTML = `<path class="month" d="M60 35H330V280H60z"/><path class="axis" d="M60 14V280H612"/><text x="52" y="8">ما تتذكره</text><text x="330" y="304" text-anchor="middle">اليوم 30</text><text x="600" y="304" text-anchor="middle">60</text>
<path class="ghost" d="M${Array.from({ length: 61 }, (_, d) => `${X(d)} ${Y(100 * Math.exp(-.16 * d)).toFixed(1)}`).join('L')}"/><path class="b" d="${line}"/>
${at.map(d => `<path class="guide" d="M${X(d)} 46V280"/><circle class="meet" cx="${X(d)}" cy="35" r="12"/>`).join('')}<circle class="end" cx="600" cy="${Y(end)}" r="8"/>`;
  };
  drag(svg, x => { grab = at.reduce((b, d, i) => Math.abs(X(d) - x) < Math.abs(X(at[b]) - x) ? i : b, 0); return Math.abs(X(at[grab]) - x) < 45 ? grab : null; }, (i, x) => set(i, Math.round(keepIn((x - 60) / 9, 1, 30))), aim.check);
  draw(); bench(box, svg, aim, ...all, now, make('p', 'small', 'نموذج مبسّط للشرح، وليس قياسًا لذاكرتك.'));
}

// A line through points: by hand first, then the model does it alone
function model(box) {
  let m = 50, s = -30, raf = 0, hand = null; const X = x => 60 + 5.4 * x, Y = y => 280 - 2.6 * y, u = x => (x - 50) / 50, miss = () => GRADES.reduce((a, [x, y]) => a + Math.abs(m + s * u(x) - y), 0) / GRADES.length;
  const svg = board('نقاط لساعات المذاكرة والدرجات، وخط يُسحب من طرفيه'), now = reading('متوسط الخطأ'), part = (tag, cls) => { const e = document.createElementNS(svg.namespaceURI, tag); e.setAttribute('class', cls); svg.append(e); return e; }, ink = part('g', ''), grips = [60, 600].map(x => { const e = part('circle', 'grip'); e.setAttribute('cx', x); e.setAttribute('r', 46); return e; }), note = make('p', 'note'); note.setAttribute('role', 'status');
  const aim = aims([['اسحب طرفي الخط حتى يقلّ الخطأ عن 8 درجات.', () => miss() < 8, 'هذا ما يفعله النموذج، لكنه لا يرى الرسم. يعرف الخطأ فقط.']]);
  const rest = () => { hand = miss(); aim.check(); }, a = slider('الميل', [-60, 60], String, v => { halt(); s = v; draw(); }, rest), b = slider('الارتفاع', [0, 100], String, v => { halt(); m = v; draw(); }, rest);
  const draw = () => {
    a.put(s); b.put(m); now.put(miss().toFixed(1));
    grips.forEach((e, i) => e.setAttribute('cy', keepIn(Y(i ? m + s : m - s), 14, 280)));   // They stay in place while a finger holds them
    ink.innerHTML = `<clipPath id="plot"><path d="M60 14H612V280H60z"/></clipPath><path class="axis" d="M60 14V280H612"/><text x="70" y="26">الدرجة</text><text x="612" y="304" text-anchor="end">ساعات المذاكرة</text><g clip-path="url(#plot)">${GRADES.map(([x, y]) => `<path class="gap" d="M${X(x)} ${Y(y)}V${Y(m + s * u(x))}"/>`).join('')}<path class="a" d="M60 ${Y(m - s)}L600 ${Y(m + s)}"/></g>
${GRADES.map(([x, y]) => `<circle class="spot" cx="${X(x)}" cy="${Y(y)}" r="7"/>`).join('')}<circle class="meet" cx="60" cy="${keepIn(Y(m - s), 14, 280)}" r="11"/><circle class="meet" cx="600" cy="${keepIn(Y(m + s), 14, 280)}" r="11"/>`;
  };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; learn.textContent = 'دعه يتعلم وحده'; };
  const learn = push('دعه يتعلم وحده', 'go', () => {
    if (raf) return halt(); const mine = hand; m = 50; s = -30; let n = 0; learn.textContent = 'أوقفه'; note.textContent = '';
    const step = () => { let gm = 0, gs = 0; for (const [x, y] of GRADES) { const e = m + s * u(x) - y; gm += e / GRADES.length; gs += e * u(x) / GRADES.length; } m -= gm * .14; s -= gs * .14; n++; };
    const end = () => { halt(); draw(); note.textContent = `وصل إلى ${miss().toFixed(1)} بعد ${n} خطوة صغيرة.` + (mine === null ? '' : mine <= miss() + .05 ? ` وأنت وصلت إلى ${mine.toFixed(1)}. غلبته.` : ` وأنت وصلت إلى ${mine.toFixed(1)}.`); };
    if (calm) { while (n < 90) step(); return end(); } const run = () => { step(); draw(); if (n < 90) raf = requestAnimationFrame(run); else end(); }; raf = requestAnimationFrame(run);
  });
  const level = y => (280 - keepIn(y, 20, 280)) / 2.6;
  drag(svg, (x, y, off) => { if (off) return null; halt(); return x < 330 ? 'l' : 'r'; }, (e, x, y) => { let l = m - s, r = m + s; if (e === 'l') l = level(y); else r = level(y); m = Math.round(keepIn((l + r) / 2, 0, 100)); s = Math.round(keepIn((r - l) / 2, -60, 60)); draw(); }, rest);
  draw(); bench(box, svg, aim, a, b, now, learn, note); return halt;
}

// A program of a few lines. First a guess at what it prints, then it runs.
function program(box) {
  let lines = [{ wait: null }, { wait: 0 }, { wait: null }], guess = [], run = 0; const name = i => 'ABCDEF'[i], out = make('div', 'paper'), code = make('ol', 'code'), note = make('p', 'goal'); note.setAttribute('role', 'status'); code.dir = 'ltr';
  const lane = head => { const d = make('div', 'lane'), u = make('ul'); u.dir = 'ltr'; d.append(make('h3', '', head), u); return [d, u]; }, [l1, mine] = lane('توقّعك'), [l2, queue] = lane('ينتظر في الطابور'), [l3, paper] = lane('طُبع');
  const order = () => [...lines.keys()].sort((a, b) => (lines[a].wait ?? -1) - (lines[b].wait ?? -1) || a - b);
  const clear = () => { run++; queue.replaceChildren(); paper.replaceChildren(); code.querySelectorAll('.on').forEach(x => x.classList.remove('on')); go.disabled = false; };
  const fresh = () => { clear(); guess = []; draw(); };
  const draw = () => {
    code.replaceChildren(...lines.map((l, i) => {
      const li = make('li'), c = make('code'); if (l.wait === null) c.innerHTML = `console.<b>log</b>(<i>'${name(i)}'</i>);`;
      else { c.innerHTML = `<b>setTimeout</b>(() =&gt; <b>log</b>(<i>'${name(i)}'</i>), `; const d = push(String(l.wait), '', () => { l.wait = { 0: 1000, 1000: 2000, 2000: 0 }[l.wait]; fresh(); code.children[i].querySelector('code button').focus(); }); d.setAttribute('aria-label', `المدة ${l.wait} من ألف من الثانية. اضغط لتغييرها`); c.append(d, ');'); }
      const x = push('×', 'cut', () => { lines.splice(i, 1); fresh(); }); x.setAttribute('aria-label', `احذف السطر ${i + 1}`); x.hidden = lines.length < 2; li.append(c, x); return li;
    }));
    addLog.disabled = addWait.disabled = lines.length > 5;
    mine.replaceChildren(...lines.map((_, i) => { const li = make('li'), at = guess.indexOf(i), b = push(name(i), '', () => { clear(); at < 0 ? guess.push(i) : guess.splice(at, 1); draw(); mine.children[i].firstChild.focus(); }); b.setAttribute('aria-pressed', String(at >= 0)); b.setAttribute('aria-label', at < 0 ? `${name(i)}، لم تُرتَّب` : `${name(i)}، رقم ${at + 1}`); if (at >= 0) b.append(make('small', '', at + 1)); li.append(b); return li; }));
    note.textContent = guess.length < lines.length ? 'بأي ترتيب ستُطبع الحروف؟ اضغطها بالترتيب، ثم شغّل البرنامج.' : 'توقّعك جاهز. شغّل البرنامج.';
  };
  const go = push('شغّل البرنامج', 'go', async () => {
    clear(); const me = run, hold = ms => new Promise(r => setTimeout(r, ms)), chip = (to, i, cls) => { const li = make('li', cls, name(i)); to.append(li); return li; }; go.disabled = true; note.textContent = 'يقرأ السطور من فوق إلى تحت.'; const waits = new Map();
    for (const [i, l] of lines.entries()) { code.children[i].classList.add('on'); await hold(330); if (me !== run) return; if (l.wait === null) chip(paper, i); else waits.set(i, chip(queue, i, 'late')); await hold(430); if (me !== run) return; code.children[i].classList.remove('on'); }
    if (waits.size) { note.textContent = 'انتهت السطور. الآن يخرج من ينتظر في الطابور.'; await hold(600); } for (const i of order()) if (waits.has(i)) { if (me !== run) return; waits.get(i).remove(); chip(paper, i, 'late'); await hold(560); }
    if (me !== run) return; go.disabled = false; const right = order(), jumped = right.some((v, k) => v !== k);
    note.textContent = guess.length < lines.length ? (jumped ? 'ما في الطابور خرج بعد كل السطور العادية.' : 'خرجت كما كُتبت. أضف setTimeout في الأول وجرّب.') : guess.every((v, k) => v === right[k]) ? 'توقّعك صحيح. غيّر السطور وجرّب ترتيبًا أصعب.' : `خرجت ${right.map(name).join(' ثم ')}. السطور العادية أولًا، ثم الأقصر انتظارًا.`;
  });
  const add = wait => () => { lines.push({ wait }); fresh(); }, addLog = push('أضف سطرًا عاديًا', 'link', add(null)), addWait = push('أضف setTimeout', 'link', add(0)), row = make('div', 'row'); row.append(addLog, addWait);
  const left = make('div', 'desk'); left.append(code, row); out.append(l1, go, l2, l3); draw(); const side = make('div', 'side-by'); side.append(note, out); box.append(side, left); return () => run++;
}
function lab() {
  const box = $('bench'); let off;
  const show = () => { off?.(); const [head, text, build] = lecture.now.lab; $('lab-head').textContent = head; $('lab-text').textContent = text; box.replaceChildren(); off = build(box); };
  addEventListener('bayan-lecture', show); show();
}

// ==================== The assistant: it asks, or is asked ====================
function helper() {
  const box = $('quiz'); let mode = 'quiz', run = 0;
  const back = line => { const b = make('button', 'link', 'شاهد الجملة في المحاضرة'); b.type = 'button'; b.addEventListener('click', () => lecture.jump(line)); return b; };
  const quiz = () => {
    const ASK = lecture.now.ask; let at = 0, score = 0;
    const show = () => {
      const [q, options, right, told, line] = ASK[at], list = make('ol'), note = make('p', 'told'), next = make('button', 'go is-calm', at === ASK.length - 1 ? 'النتيجة' : 'السؤال التالي'), see = back(line); next.type = 'button'; next.hidden = see.hidden = true; note.setAttribute('role', 'status');
      options.forEach((o, i) => { const li = make('li'), b = make('button', '', o); b.type = 'button'; b.dir = 'auto'; li.append(b); list.append(li); b.addEventListener('click', e => { list.querySelectorAll('button').forEach((x, k) => { x.disabled = true; if (k === right) x.className = 'right'; }); if (i === right) score++; else { b.className = 'wrong'; see.hidden = false; } note.textContent = (i === right ? 'صحيح. ' : 'ليست هذه. ') + told; next.hidden = false; if (!e.detail) next.focus({ preventScroll: true }); }); });
      next.addEventListener('click', () => { at++; at < ASK.length ? show() : end(); });
      const row = make('div', 'row'); row.append(next, see); box.replaceChildren(make('p', 'told', `سؤال ${at + 1} من ${ASK.length}`), make('h3', '', q), list, note, row);
    };
    const end = () => {
      const again = make('button', 'go is-calm', 'أعد الأسئلة'); again.type = 'button'; again.addEventListener('click', quiz);
      box.replaceChildren(gauge(score, ASK.length), make('p', 'told', score === ASK.length ? 'فهمتها كلها. في بيان يسألك المساعد هكذا بعد أي محاضرة.' : 'أعد المحاضرة التي فوق، واضغط «اشرحها» عند الجملة التي فاتتك.'), again);
    };
    show();
  };
  const chat = () => {
    const log = make('div', 'log'), picks = make('div', 'asks'); log.setAttribute('role', 'log'); const mine = run;
    for (const [q, a, line] of lecture.now.chat) {
      const b = make('button', '', q); b.type = 'button'; picks.append(b);
      b.addEventListener('click', () => {
        b.disabled = true; const p = make('p', 'answer'), parts = a.split(' ').map(w => make('span', '', w + ' ')); p.append(...parts); const turn = make('div', 'turn'); turn.append(make('p', 'question', q), p); log.append(turn); log.scrollTo({ top: log.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
        const end = () => { if (mine !== run) return; turn.append(back(line)); log.scrollTo({ top: log.scrollHeight }); };
        if (calm) return end(); parts.forEach((s, i) => s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 350 + i * 55, fill: 'backwards' })); setTimeout(end, 500 + parts.length * 55);
      });
    }
    log.append(make('p', 'told', 'اختر سؤالًا. الأجوبة هنا مكتوبة مسبقًا لهذا العرض، وفي بيان تكتب سؤالك بنفسك.')); box.replaceChildren(log, picks);
  };
  const show = () => { run++; $('mode').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.value === mode))); $('about').textContent = `من محاضرة «${lecture.now.name}» التي فوق.`; mode === 'quiz' ? quiz() : chat(); };
  $('mode').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mode = b.value; show(); } });
  addEventListener('bayan-lecture', show); show();
}

// ==================== Is this the right place to install it? ====================
function place() {
  const ua = navigator.userAgent, phone = /Android|iPhone|iPad|Mobile/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const edge = !phone && /Edg\//.test(ua), chromium = !phone && !edge && /Chrome\/|Chromium\//.test(ua);
  const primary = edge ? SETTINGS.edge : chromium ? SETTINGS.chrome : '', url = location.origin + '/', box = $('fit');
  const send = b => async () => { const was = b.textContent; if (phone && navigator.share) { try { await navigator.share({ title: 'بيان', url }); } catch { /* Changed their mind */ } return; } try { await navigator.clipboard.writeText(url); b.textContent = 'نُسخ الرابط'; } catch { b.textContent = url; } setTimeout(() => (b.textContent = was), 2400); };
  const act = name => { const b = make('button', 'go', name); b.type = 'button'; b.addEventListener('click', send(b)); return b; };
  const link = (name, href, cls = 'go') => { const a = make('a', cls, name); a.href = href; a.target = '_blank'; a.rel = 'noopener'; return a; };
  const both = () => { const d = make('div', 'doors'); d.append(link('متجر Chrome', SETTINGS.chrome), link('متجر Edge', SETTINGS.edge, 'go is-calm')); return d; };
  if (!SETTINGS.chrome && !SETTINGS.edge) { document.querySelector('.doors [data-store]')?.remove(); box.remove(); return { phone, primary: '' }; }
  $('soon').textContent = phone
    ? 'بيان يعمل على الكمبيوتر. أرسل رابط الصفحة إلى نفسك، وافتحه هناك في Chrome أو Edge.'
    : primary
      ? 'بيان على متجر Chrome ومتجر Edge، والتركيب مجاني.'
      : 'بيان يحتاج Chrome أو Edge على الكمبيوتر، وهو متاح على متجر Chrome ومتجر Edge مجانًا.';
  const last = document.querySelector('.last .go');
  if (last) { last.dataset.store = ''; last.textContent = 'ركّب بيان'; }
  document.querySelectorAll('[data-store]').forEach(x => {
    const fixed = x.dataset.store;
    if (fixed && SETTINGS[fixed]) { x.href = SETTINGS[fixed]; x.target = '_blank'; x.rel = 'noopener'; return; }
    if (phone && x.classList.contains('go')) { x.replaceWith(act('أرسله إلى كمبيوترك')); return; }
    if (primary) { x.href = primary; x.target = '_blank'; x.rel = 'noopener'; return; }
    if (x === last) { x.replaceWith(both()); return; }
    x.href = '#start';
  });
  const put = (head, text, door) => box.replaceChildren((() => { const d = make('div'); d.append(make('h3', '', head), make('p', '', text)); return d; })(), door);
  if (phone) put('أنت على الهاتف', 'بيان إضافة للكمبيوتر. أرسل الرابط إلى نفسك وافتحه هناك.', act('أرسل الرابط'));
  else if (edge) put('متصفحك مناسب', 'أنت على Microsoft Edge في الكمبيوتر، فابدأ من هنا.', link('ركّب بيان', SETTINGS.edge));
  else if (chromium) put('متصفحك مناسب', 'متصفحك يدعم إضافات متجر Chrome على الكمبيوتر، فابدأ من هنا.', link('ركّب بيان', SETTINGS.chrome));
  else put('بيان يحتاج Chrome أو Edge', 'افتح أحد المتجرين في Chrome أو Microsoft Edge على الكمبيوتر.', both());
  return { phone, primary };
}

// ==================== The bar on top ====================
function bar(info = {}) {
  const top = document.querySelector('.top'), nav = top?.querySelector('nav'); if (!nav) return;
  if ((SETTINGS.chrome || SETTINGS.edge) && !info.phone) { const a = make('a', 'go small', 'ركّب بيان'); if (info.primary) { a.href = info.primary; a.target = '_blank'; a.rel = 'noopener'; } else a.href = '#start'; a.inert = true; top.append(a); new IntersectionObserver(([x]) => { a.inert = x.isIntersecting; top.toggleAttribute('data-past', !x.isIntersecting); }).observe(document.querySelector('.doors')); }
  const links = new Map([...nav.querySelectorAll('a[href*="#"]')].map(a => [document.getElementById(a.hash.slice(1)), a])); links.delete(null);
  const parts = [...document.querySelectorAll('.hall,section.hero,section.part,.last')];
  const go = () => { const here = parts.findLast(p => p.getBoundingClientRect().top < innerHeight * .4); for (const [p, a] of links) p === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); };
  addEventListener('scroll', go, { passive: true }); go();
}
// The letter of the brand fills up as the page is read
function fill(share) {
  const p = document.querySelector('.brand path'); if (!p) return; const lit = p.cloneNode(); p.style.stroke = 'var(--rest)'; lit.setAttribute('pathLength', 100); p.after(lit);
  const go = () => lit.setAttribute('stroke-dasharray', `${Math.max(1, Math.min(1, share()) * 100)} 200`); addEventListener('scroll', go, { passive: true }); go();
}

// ==================== The frame: head, body and foot of every page ====================
const LOGO = '<svg aria-hidden="true" height="44" viewBox="0 0 64 64" width="44"><path d="M55 17V25Q55 39 41 39H23Q9 39 9 25V17" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="7"/><circle cx="32" cy="53" fill="#FF6B2C" r="6"/></svg>';
function frame() {
  if (document.querySelector('.top')) return;   // An older theme, which draws them itself
  const home = location.pathname === '/'; $('main')?.remove(); document.body.classList.toggle('home', home);
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">إلى المحتوى</a>
<header class="top wrap"><a class="brand" href="/">${LOGO}بيان</a><nav aria-label="الصفحات"><a href="/#try">جرّبه</a><a href="/#sent">ماذا يُرسل</a><a href="/#start">كيف تبدأ</a><a href="/p/privacy-policy.html">الخصوصية</a></nav></header>
<main id="main"><div ${home ? 'id="app"' : 'class="main" data-feed=""'}></div>${home ? '<div id="posts"></div>' : ''}</main>
<footer class="foot wrap"><p>بيان مستقل، ولا يتبع أي موقع أو شركة مذكورة هنا.</p><a href="/p/privacy-policy.html">سياسة الخصوصية</a></footer>`);
}

// ==================== Posts and pages ====================
const feed = async (kind, most = 150) => { const r = await fetch(`/feeds/${kind}/default?alt=json&max-results=${most}`); if (!r.ok) throw new Error(r.status); return (await r.json()).feed.entry || []; };
const address = e => e.link.find(l => l.rel === 'alternate')?.href || '/', inside = e => new DOMParser().parseFromString((e.content || e.summary)?.$t || '', 'text/html').body;
// The list of posts. With none there is no heading either.
async function posts(box, most) {
  const all = await feed('posts', most); if (!all.length) return false; const part = make('section', 'part read wrap list'), ul = make('ul', 'posts');
  for (const e of all) { const li = make('li'), h = make('h3'), a = make('a', '', e.title.$t), t = inside(e).textContent.replace(/\s+/g, ' ').trim(), p = make('p', '', t.length > 150 ? t.slice(0, 150) + '…' : t); a.href = new URL(address(e)).pathname; h.dir = p.dir = 'auto'; h.append(a); li.append(h); if (e.media$thumbnail) { const i = make('img'); i.alt = ''; i.loading = 'lazy'; i.src = e.media$thumbnail.url.replace(/\/s72[^/]*\//, '/w400/'); li.append(i); } li.append(p); ul.append(li); }
  part.append(make('h2', '', 'من المدونة'), ul); box.append(part); return true;
}
function notice(box, head, text, name, act) { const d = make('div', 'read wrap'), b = make(typeof act === 'string' ? 'a' : 'button', 'go is-calm', name); if (typeof act === 'string') b.href = act; else { b.type = 'button'; b.addEventListener('click', act); } d.append(make('h1', '', head), make('p', '', text), b); box.append(d); }
async function article() {
  const place = document.querySelector('.main'); if (!place) return;
  // The text is read from the blog's own feed, unless Blogger already drew it
  if (!place.textContent.trim() && !document.body.classList.contains('error')) try {
    const path = location.pathname, e = (await feed(path.startsWith('/p/') ? 'pages' : 'posts')).find(x => new URL(address(x)).pathname === path);
    if (e) { const a = make('article', 'read wrap'), h = make('h1', '', e.title.$t), t = make('div', 'text'); h.dir = t.dir = 'auto'; t.append(...inside(e).childNodes); a.append(h, t); place.append(a); if (location.hash.length > 1) setTimeout(() => $(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()); }
    else if (!/^\/(search|\d{4}\/(\d\d\/)?$)/.test(path) || !await posts(place, 50)) notice(place, 'هذه الصفحة غير موجودة', 'ربما تغيّر رابطها أو حُذفت.', 'ارجع إلى صفحة بيان', '/');
  } catch { notice(place, 'لم تُفتح الصفحة', 'تأكد من اتصالك بالإنترنت، ثم أعد المحاولة.', 'أعد المحاولة', () => location.reload()); }
  const read = document.querySelector('article.read'); if (!read) return; const text = read.querySelector('.text'), heads = [...text.querySelectorAll('h2')];
  if (heads.length > 2) { const d = make('details', 'toc'); d.append(make('summary', '', /[\u0621-\u064A]/.test(heads[0].textContent) ? 'في هذه الصفحة' : 'On this page')); heads.forEach((h, i) => { h.id ||= 'part-' + (i + 1); const a = make('a', '', h.textContent); a.href = '#' + h.id; d.append(a); }); d.dir = 'auto'; text.before(d); }
  const share = make('button', 'share', 'انسخ رابط الصفحة'); share.type = 'button'; share.addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href.split('#')[0]); share.textContent = 'اتنسخ'; } catch { share.textContent = location.href; } setTimeout(() => (share.textContent = 'انسخ رابط الصفحة'), 2000); }); read.append(share);
  fill(() => { const r = text.getBoundingClientRect(); return Math.max(0, (innerHeight * .6 - r.top) / r.height); });
}

// A browser keeps these files for a week. Each visit asks whether they changed, so the next one has the new release.
function fresh() {
  const go = () => document.querySelectorAll('script[src*="/Bayan@"],link[href*="/Bayan@"]').forEach(e => fetch(e.src || e.href, { cache: 'no-cache' }).catch(() => {}));
  document.readyState === 'complete' ? setTimeout(go, 1500) : addEventListener('load', () => setTimeout(go, 1500));
}

// ==================== Night and day ====================
function night() {
  const nav = document.querySelector('.top nav'), root = document.documentElement; if (!nav) return; let kept = null; try { kept = localStorage.getItem('bayan-theme'); } catch { /* Not remembered */ } if (kept) root.dataset.theme = kept;
  const b = make('button', 'night'); b.type = 'button'; const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : !matchMedia('(prefers-color-scheme: light)').matches;
  const draw = () => { const d = isDark(), tint = document.querySelector('meta[name=theme-color]'); if (tint) tint.content = getComputedStyle(root).getPropertyValue('--ground').trim(); b.setAttribute('aria-label', d ? 'ألوان النهار' : 'ألوان الليل'); b.title = b.getAttribute('aria-label'); b.innerHTML = d ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2z"/></svg>'; };
  const turn = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('bayan-theme', root.dataset.theme); } catch { /* Not remembered */ } draw(); dispatchEvent(new Event('bayan-theme')); };
  // The new colours open out from the button
  b.addEventListener('click', () => { if (calm || !document.startViewTransition) return turn(); const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); document.startViewTransition(turn).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 520, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {}); });
  draw(); nav.before(b);
}

const HOME = `<section class="hall" id="hall"><canvas id="pool" role="img" aria-label="كلمات إنجليزية تقع في حرف الباء فتصير عربية"></canvas>
<div class="hall-text"><h1>اسمع المحاضرة بالعربية</h1><p>بيان إضافة للمتصفح تدبلج المحاضرات الإنجليزية وتترجمها فوق الفيديو نفسه.</p><div class="doors"><a class="go" data-store="" href="#try">ركّب بيان</a><a class="go is-calm" href="#try">جرّبه هنا</a></div></div>
<div class="pour"><p id="pair" role="status">امسك كلمة وارمها، أو اضغطها لترى أصلها</p><div class="play"><button type="button" class="hunt" id="hunt">اصطد الكلمة</button><button type="button" class="dot" id="pour" aria-label="صبّ كلمات جديدة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v13M6.5 12.5 12 18l5.5-5.5"/></svg></button><span id="count" aria-hidden="true"></span></div></div></section>
<section class="hero wrap" id="try">
<h2>أربع محاضرات صغيرة، شغّل واحدة</h2>
<p>غيّر اللهجة والشكل، واضغط أي كلمة تحتها خط، واطلب شرح الجملة. هكذا يعمل بيان فوق الفيديو.</p>
<div class="bar"><div class="pick" id="lectures" role="group" aria-label="المحاضرات"></div><div class="sound"><button type="button" class="rate" id="rate">السرعة <bdi dir="ltr">1×</bdi></button><button type="button" class="talk" id="talk" aria-pressed="false" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="wave" d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4"/></svg><span>اسمعها بالعربية</span></button></div></div>
<div class="stage" id="player" tabindex="0" role="group" aria-label="مشغّل تجريبي. المسافة للتشغيل، والأسهم للتنقل بين الجمل">
<div class="slide" dir="ltr" lang="en"><h2 id="title"></h2><div id="slide"></div></div>
<div class="cap" id="cap" data-look="calm" data-show="both">
<div class="letter"><i></i><b></b><b></b><div class="words"><p class="ar" id="ar">حتى لو كتبت صفر، هيشتغل بعد الكود اللي حواليه.</p><p class="en" id="en" lang="en">Even with zero, it runs after the code around it.</p><p class="note" id="note" role="status"></p></div></div>
<div class="tools"><div class="side"><button type="button" id="prev">السابقة</button><button type="button" id="again">أعدها</button></div>
<button type="button" class="dot" id="play" aria-label="شغّل"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path id="icon" d="M7 4.5v15l12.5-7.5z"></path></svg></button>
<div class="side"><button type="button" id="why" aria-pressed="false">اشرحها</button><button type="button" id="next">التالية</button></div></div><div class="marks" id="marks" role="group" aria-label="جمل المحاضرة"></div></div></div>
<div class="tune" id="tune">
<fieldset><legend>اللهجة</legend><div class="pick" data-set="dialect"><button type="button" value="eg" aria-pressed="true">المصرية</button><button type="button" value="ms" aria-pressed="false">الفصحى</button></div></fieldset>
<fieldset><legend>ما يظهر</legend><div class="pick" data-set="show"><button type="button" value="both" aria-pressed="true">اللغتان</button><button type="button" value="ar" aria-pressed="false">العربية</button><button type="button" value="guess" aria-pressed="false">خمّن أولًا</button><button type="button" value="en" aria-pressed="false">بدون بيان</button></div></fieldset>
<fieldset><legend>الشكل</legend><div class="pick" data-set="look"><button type="button" value="calm" aria-pressed="true">هادئ</button><button type="button" value="small" aria-pressed="false">مدمج</button><button type="button" value="cinema" aria-pressed="false">سينمائي</button><button type="button" value="contrast" aria-pressed="false">تباين</button><button type="button" value="poster" aria-pressed="false">أفيش</button></div></fieldset>
<div><label class="name" for="size">الحجم</label><input type="range" id="size" min="80" max="130" step="5" value="100"/></div></div>
<p class="tip" id="tip"></p>
<details class="script"><summary>نص المحاضرة كاملًا</summary><ol id="script"></ol></details>
</section>
<section class="part wrap" id="lab"><h2 id="lab-head"></h2><p id="lab-text"></p><div class="bench" id="bench"></div></section>
<section class="part wrap two" id="test"><div><h2>ماذا بقي في رأسك؟</h2><p>في بيان مساعد قرأ المحاضرة معك. يسألك، أو تسأله. <span id="about"></span></p><div class="pick" id="mode"><button type="button" value="quiz" aria-pressed="true">يسألني</button><button type="button" value="chat" aria-pressed="false">أسأله</button></div></div><div class="quiz" id="quiz"></div></section>
<section class="part wrap two" id="words"><div><h2>كل كلمة تسأل عنها تبقى معك</h2><p>هذه كلمات من المحاضرة التي فوق، وأي كلمة تضغطها هناك تصعد إلى أول القائمة. خمّن المعنى، ثم اضغط لتراه.</p><div class="known" id="known"></div><button type="button" class="go is-calm" id="drill">راجعها الآن</button></div>
<div><ul class="kept" id="kept"></ul><div class="quiz" id="round" hidden></div></div></section>
<section class="part wrap" id="sent"><h2>ماذا يخرج من متصفحك؟</h2><p>لا خادم لبيان. ما يُرسل يذهب مباشرة إلى الخدمة التي ربطتها أنت. اختر ما تفعله لترى ما يُرسل.</p>
<div class="send"><div class="pick" id="acts"></div>
<div class="goes" id="goes" aria-live="polite"><div><h3>يُرسل</h3><ul><li>نص الكلام في المحاضرة وعنوانها</li><li>السطور القريبة منه، ومصطلحات قاموسك</li></ul></div><div class="way" aria-hidden="true"></div><div><h3>إلى</h3><strong>الخدمة التي ربطتها</strong><p>Google Gemini، أو خدمة أخرى تختارها.</p></div></div>
<p class="stay">يبقى على جهازك دائمًا: مكتبتك وكلماتك وتقدّمك. ومفتاحك لا يذهب إلا إلى صاحب الخدمة نفسها. <a href="/p/privacy-policy.html">سياسة الخصوصية كاملة</a></p></div></section>
<section class="part wrap" id="start"><h2>ثلاث خطوات قبل أول محاضرة</h2><div class="fit" id="fit"></div>
<ol class="steps"><li><h3>ركّب بيان</h3><p>بيان على <a data-store="chrome" href="#try">متجر Chrome</a> و<a data-store="edge" href="#try">متجر Edge</a>، على الكمبيوتر. التركيب مجاني.</p></li><li><h3>اربط حسابك على Google</h3><p>تنسخ مفتاحًا من صفحة Google وتلصقه في بيان، مرة واحدة. فيه قدر مجاني كل يوم.</p></li><li><h3>افتح أي محاضرة</h3><p>على YouTube أو Udemy أو Coursera أو Vimeo، أو موقع آخر تفعّله عليه.</p></li></ol></section>
<section class="part wrap two" id="ask"><div><h2>قبل أن تسأل</h2></div><div>
<details name="ask" open="open"><summary>هل بيان مجاني؟</summary><p>نعم. لكنه يعمل بحسابك أنت على Google، وفيه قدر مجاني يومي. إن أضفت طريقة دفع إلى حسابك هناك فقد تُحسب عليك رسوم من Google، لا من بيان.</p></details>
<details name="ask"><summary>هل يحتاج الفيديو إلى ترجمة مكتوبة؟</summary><p>يحتاج إلى نص بلغته الأصلية، وأغلب فيديوهات YouTube لها نص تلقائي. إن لم يوجد، يمكنك أن تطلب من بيان كتابته من الصوت.</p></details>
<details name="ask"><summary>من يرى نص محاضراتي؟</summary><p>الخدمة التي ربطتها. في الحساب المجاني قد تستعمل Google ما يُرسل لتحسين خدماتها، وقد يقرؤه مراجعون عندها. فلا تستعمله مع مادة سرية.</p></details>
<details name="ask"><summary>هل له سن معينة؟</summary><p>تشترط Google أن يكون عمر من يستعمل خدمتها 18 سنة أو أكثر.</p></details></div></section>
<div class="last"><div class="wrap"><h2>المحاضرة القادمة بالعربية</h2><p id="soon">بيان على متجر Chrome ومتجر Edge، والتركيب مجاني.</p>
<p lang="en" dir="ltr">Bayan is a browser extension that dubs and subtitles English lectures in Arabic, using the viewer's own AI account.</p>
<a class="go" href="#try">جرّب المحاضرة مرة أخرى</a></div></div>`;

frame(); night(); fresh();
const app = $('app');
if (app) { app.innerHTML = HOME; hall(); lecture(); lab(); helper(); bar(place()); if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView(); if ($('posts')) posts($('posts'), 6).catch(() => {}); } else article();
if (SETTINGS.email) { const a = make('a', '', SETTINGS.email); a.href = 'mailto:' + SETTINGS.email; a.dir = 'ltr'; document.querySelector('.foot')?.append(a); }
})();
