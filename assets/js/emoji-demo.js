// "What you see" against "what a screen reader says", using the examples from the research.
(function () {
  var demo = document.getElementById('emoji-demo');
  if (!demo) return;
  var seen = document.getElementById('demo-seen');
  var said = document.getElementById('demo-said');
  var seenLabel = document.getElementById('demo-seen-label');
  var skip = document.getElementById('demo-skip');
  var play = document.getElementById('demo-play');
  var count = document.getElementById('demo-count');
  var voice = window.speechSynthesis && window.SpeechSynthesisUtterance;

  var JOY = { show: '😂', name: 'face with tears of joy' };
  var SUN = { show: '☀️', name: 'sun' };
  // Strings are ordinary words; objects are emoji, read out by name.
  var messages = {
    laugh: { before: ['So funny! ', JOY, JOY, JOY, JOY, JOY, JOY], after: ['So funny! ', JOY, JOY, JOY] },
    sun: { before: ['It is ', SUN, ' today.'], after: ['It is sunny today ', SUN, '.'] }
  };

  // The picture, described once, so six laughing faces aren't read out six times.
  var pictures = {
    laugh: { before: '“So funny!” followed by six laughing-face emoji.', after: '“So funny!” followed by three laughing-face emoji.' },
    sun: { before: '“It is”, then a sun emoji, then “today”.', after: '“It is sunny today”, then a sun emoji.' }
  };

  var parts = [], chunks = [], queue = [], run = 0, playing = false;

  function chosen(name) { return demo.querySelector('input[name="' + name + '"]:checked').value; }

  function stop() {
    run++;
    playing = false;
    if (voice) window.speechSynthesis.cancel();
    play.textContent = 'Play the message';
    chunks.forEach(function (c) { c.classList.remove('is-speaking'); });
  }

  function show() {
    stop();
    parts = messages[chosen('demo-message')][chosen('demo-version')];
    seen.textContent = parts.map(function (p) { return p.show || p; }).join('');
    seenLabel.textContent = pictures[chosen('demo-message')][chosen('demo-version')];
    said.textContent = '';
    chunks = parts.map(function (p, i) {
      var span = document.createElement('span');
      span.textContent = (p.name || p).trim();
      if (p.name) span.className = 'is-emoji';
      said.appendChild(span);
      // No gap before a closing full stop.
      if (parts[i + 1] !== '.') said.appendChild(document.createTextNode(' '));
      return span;
    });
    var words = said.textContent.split(/\s+/).filter(function (w) { return /\w/.test(w); }).length;
    count.textContent = words + ' words to listen to.';
  }

  function speak() {
    var mine = ++run;
    playing = true;
    play.textContent = 'Stop playback';
    window.speechSynthesis.cancel();
    // Held in a variable so the browser doesn't discard them before they finish.
    var spoken = parts.map(function (p, i) { return { part: p, at: i }; })
      .filter(function (item) { return item.part !== '.'; });
    queue = spoken.map(function (item, n) {
      var p = item.part;
      var line = new SpeechSynthesisUtterance(p.name || p);
      line.lang = 'en-GB';
      line.onstart = function () {
        if (mine !== run) return;
        chunks.forEach(function (c, i) { c.classList.toggle('is-speaking', i === item.at); });
      };
      line.onend = line.onerror = function () {
        if (mine === run && n === spoken.length - 1) stop();
      };
      return line;
    });
    queue.forEach(function (line) { window.speechSynthesis.speak(line); });
  }

  demo.addEventListener('change', show);
  play.addEventListener('click', function () { if (playing) stop(); else speak(); });
  skip.addEventListener('click', stop);
  window.addEventListener('pagehide', stop);

  if (!voice) play.hidden = true;
  demo.hidden = false;
  skip.hidden = false;
  show();
})();
