var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// floating code symbols in the hero
(function () {
  var box = document.getElementById('glyphs');
  var words = ['<div>', '{ code }', '=>', 'const', 'async', 'LLM', 'useEffect()', 'hi-en', 'SELECT *', '</>', 'git push', '[ ]', 'npm run', 'Whisper'];
  var html = '';
  words.forEach(function (w, i) {
    var top = (i * 37) % 88 + 4, left = (i * 53) % 90 + 3;
    html += '<span style="top:' + top + '%;left:' + left + '%;--s:' + (20 + (i * 7) % 18) + 'px;--d:' + (7 + i % 5) +
            's;--delay:-' + i + 's">' + w.replace(/</g, '&lt;') + '</span>';
  });
  box.innerHTML = html;
})();

// voice waveform bars under the polaroid
(function () {
  var wave = document.getElementById('wave'), html = '';
  for (var k = 0; k < 40; k++) {
    var h = 20 + Math.abs(Math.sin(k * 0.55) * Math.cos(k * 0.21)) * 80;
    html += '<span style="--h:' + h.toFixed(0) + '%;--d:' + (-(k * 0.09)).toFixed(2) + 's"></span>';
  }
  wave.innerHTML = html;
})();

// "I build ___" rotating words
(function () {
  var el = document.getElementById('typed');
  var list = ['AI products', 'voice AI', 'full-stack apps', 'PWAs', 'LLM pipelines'];
  if (still) return;
  var w = 0, n = list[0].length, del = true;
  setTimeout(function tick() {
    var word = list[w];
    n += del ? -1 : 1;
    el.textContent = word.slice(0, n);
    if (del && n === 0) { del = false; w = (w + 1) % list.length; word = list[w]; }
    else if (!del && n === word.length) { del = true; return setTimeout(tick, 1800); }
    setTimeout(tick, del ? 45 : 90);
  }, 2000);
})();

// Home / Resume: #resume shows the resume sheets, anything else shows home
(function () {
  var home = document.getElementById('home'), rv = document.getElementById('resume');
  var onHome = document.getElementById('go-home'), onRes = document.getElementById('go-resume');
  function route(first) {
    var isRes = location.hash === '#resume';
    var switched = home.hidden !== isRes;
    home.hidden = isRes; rv.hidden = !isRes;
    document.body.classList.toggle('resume-mode', isRes);
    onHome.classList.toggle('on', !isRes); onRes.classList.toggle('on', isRes);
    if (!switched && first !== true) return;      // same view: normal smooth anchor scroll
    var id = location.hash.slice(1), target = id && id !== 'home' && id !== 'resume' && document.getElementById(id);
    var root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';           // jump instantly when switching views
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }
  window.addEventListener('hashchange', route);
  route(true);
})();

// fade things in as they scroll into view
(function () {
  var els = document.querySelectorAll('.reveal');
  if (still || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
