(function () {
  var cfg = window.HOOP_QUIZ;
  if (!cfg) return;
  var box = document.getElementById('quiz');
  if (!box) return;
  var S = cfg.strings, QS = cfg.questions;
  var i = 0, score = 0, answered = false, chosen = -1;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function draw() {
    if (i >= QS.length) { finish(); return; }
    var q = QS[i];
    var h = '<div class="prog"><i style="width:' + Math.round(i * 100 / QS.length) + '%"></i></div>';
    h += '<div class="qmeta">' + S.counter.replace('{n}', i + 1).replace('{t}', QS.length) + '</div>';
    h += '<div class="q">' + esc(q.q) + '</div>';
    q.opts.forEach(function (o, idx) {
      var cls = 'opt';
      if (answered) { if (idx === q.a) cls += ' ok'; else if (idx === chosen) cls += ' no'; }
      h += '<button class="' + cls + '" type="button" data-opt="' + idx + '"' + (answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
    });
    if (answered) {
      h += '<div class="exp"><b>' + (chosen === q.a ? S.right : S.correctIs.replace('{a}', esc(q.opts[q.a]))) + '</b> ' + esc(q.why) + '</div>';
      h += '<button class="btn" type="button" data-act="next">' + (i + 1 < QS.length ? S.next : S.showResult) + '</button>';
    }
    box.innerHTML = h;
  }

  function finish() {
    var pct = Math.round(score * 100 / QS.length);
    var msg = pct >= 80 ? S.msgHigh : (pct >= 50 ? S.msgMid : S.msgLow);
    box.innerHTML =
      '<div class="result"><div class="score">' + score + '<small> / ' + QS.length + '</small></div>' +
      '<p>' + esc(msg) + '</p>' +
      '<button class="btn" type="button" data-act="retry">' + S.retry + '</button>' +
      '<a class="btn ghost" href="#top">' + S.review + '</a></div>';
  }

  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-opt]');
    if (b && !answered) {
      chosen = +b.getAttribute('data-opt');
      answered = true;
      if (chosen === QS[i].a) score++;
      draw();
      return;
    }
    var a = e.target.closest('[data-act]');
    if (!a) return;
    var act = a.getAttribute('data-act');
    if (act === 'next') { i++; answered = false; chosen = -1; draw(); }
    if (act === 'retry') { i = 0; score = 0; answered = false; chosen = -1; draw(); }
  });

  draw();
})();

(function () {
  var links = [].slice.call(document.querySelectorAll('nav.main a[href^="#"]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (l) {
        l.classList.toggle('on', l.getAttribute('href') === '#' + en.target.id);
      });
    });
  }, { rootMargin: '-96px 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { obs.observe(s); });
})();
