/* The four moves, for the Three Frogs article. Timings and paths are ported
   from the app (hop-away.ts, drift-away.ts, swim-away.ts, jumping-frog.tsx). */
(function () {
  var root = document.querySelector('.fp-try');
  if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var stage = $('.fp-try-stage'), sit = $('.fp-try-sit'), pad = $('.fp-try-pad'), raft = $('.fp-try-raft');
  var wet = $('.fp-try-wet'), sinkers = root.querySelectorAll('.fp-try-sink'), rings = root.querySelectorAll('.fp-try-ring');
  var hops = root.querySelectorAll('.fp-try-splash'), status = $('.fp-try-status'), back = $('.fp-try-reset');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var done = false, busy = false;

  function between(t, a, b) { return Math.min(1, Math.max(0, (t - a) / (b - a))); }
  function arc(p) { return 4 * p * (1 - p); }
  function easeOut(p) { return 1 - (1 - p) * (1 - p); }
  function easeInOut(p) { return p < 0.5 ? 2 * p * p : 1 - ((2 - 2 * p) * (2 - 2 * p)) / 2; }
  function move(el, x, y, sx, sy, r) {
    el.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (r || 0) + 'deg) scale(' + (sx == null ? 1 : sx) + ',' + (sy == null ? 1 : sy) + ')';
  }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  function run(duration, pose) {
    return new Promise(function (resolve) {
      var start = null;
      requestAnimationFrame(function frame(now) {
        if (start === null) start = now;
        var t = Math.min(1, (now - start) / duration);
        pose(t);
        if (t < 1) requestAnimationFrame(frame); else resolve();
      });
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function reset() {
    done = false;
    [sit, pad, raft].concat(Array.prototype.slice.call(sinkers), Array.prototype.slice.call(rings), Array.prototype.slice.call(hops))
      .forEach(function (el) { el.style.transform = ''; el.style.opacity = ''; });
    wet.style.opacity = '';
    wet.style.transform = '';
    back.hidden = true;
    return run(400, function (t) { raft.style.opacity = t; });
  }

  var moves = {
    hop: function () {
      var distance = stage.clientWidth, height = sit.offsetHeight;
      var landings = [0.12, 0.27, 1], ends = [0.3, 0.6, 1], rise = [0.3, 0.3, 0.45];
      each(hops, function (el, i) { el.style.marginLeft = landings[i] * distance + 'px'; });
      return run(1000, function (t) {
        pad.style.opacity = 1 - between(t, 0.1, still.matches ? 0.4 : 0.45);
        if (still.matches) { sit.style.opacity = 1 - between(t, 0, 0.4); return; }
        var i = t <= ends[0] ? 0 : t <= ends[1] ? 1 : 2;
        var from = i ? landings[i - 1] * distance : 0, to = landings[i] * distance;
        var p = between(t, i ? ends[i - 1] : 0, ends[i]);
        if (p < 0.25) {
          var squash = arc(p / 0.25);
          move(sit, from, 0, 1 + 0.06 * squash, 1 - 0.12 * squash);
        } else {
          var air = (p - 0.25) / 0.75;
          move(sit, from + (to - from) * air, -rise[i] * height * arc(air), 1, 1 + 0.04 * arc(air), 4 * arc(air));
        }
        each(hops, function (el, j) {
          var after = between(t, ends[j], ends[j] + 0.35);
          el.style.opacity = t < ends[j] ? 0 : 0.8 * (1 - after);
          el.style.transform = 'scale(' + (0.5 + 0.7 * easeOut(after)) + ')';
        });
      }).then(function () { return 'Hopped along to tomorrow.'; });
    },
    drift: function () {
      var distance = stage.clientWidth;
      return run(1800, function (t) {
        if (still.matches) { raft.style.opacity = 1 - Math.min(1, t / 0.4); return; }
        var wave = Math.sin(t * 2.5 * 2 * Math.PI);
        move(raft, -distance * t * t, -3 * Math.abs(wave), 1, 1, -3 * wave);
      }).then(function () { return 'Released. It drifted off on its pad.'; });
    },
    tick: function () {
      var dx = wet.offsetLeft - sit.offsetLeft, dy = wet.offsetTop - sit.offsetTop, height = sit.offsetHeight;
      return run(still.matches ? 250 : 600, function (t) {
        if (still.matches) { sit.style.opacity = pad.style.opacity = 1 - t; wet.style.opacity = t; return; }
        var crouch = between(t, 0, 0.15), flight = between(t, 0.15, 0.7), flying = t >= 0.15, landed = t >= 0.7;
        move(sit, dx * flight, dy * flight - height * 0.35 * arc(flight),
          flying ? 1 : 1 + 0.08 * crouch, flying ? 1 + 0.05 * (1 - flight) : 1 - 0.15 * crouch);
        sit.style.opacity = landed ? 0 : 1;
        wet.style.opacity = landed ? 1 : 0;
        var after = between(t, 0.7, 1);
        wet.style.transform = 'translateY(' + (landed ? 4 * Math.sin(after * Math.PI) * (1 - after) : 0) + 'px)';
        pad.style.opacity = 1 - between(t, 0.6, 1);
        move(pad, 0, 8 * between(t, 0.6, 1));
      }).then(function () { done = true; back.hidden = false; return 'Done. It hopped into the pond.'; });
    },
    swim: function () {
      var depth = wet.offsetHeight * 0.75;
      return run(1400, function (t) {
        var sinkY = 0, opacity, ringScale = 1, ringOpacity;
        if (still.matches) {
          opacity = ringOpacity = 1 - between(t, 0, 0.5);
        } else {
          var lift = -3 * Math.sin(between(t, 0, 0.11) * Math.PI * 0.5) * (1 - between(t, 0.11, 0.57));
          sinkY = lift + depth * easeInOut(between(t, 0.11, 0.57));
          opacity = 1 - between(t, 0.5, 0.62);
          var p = between(t, 0.43, 0.95);
          ringOpacity = 1 - p;
          ringScale = 1 + 0.25 * easeOut(p);
        }
        each(sinkers, function (el) { el.style.transform = 'translateY(' + sinkY + 'px)'; el.style.opacity = opacity; });
        each(rings, function (el) { el.style.opacity = ringOpacity; el.style.transform = 'scale(' + ringScale + ')'; });
      }).then(function () { done = false; back.hidden = true; return 'Swum away, below the surface.'; });
    }
  };

  function play(name) {
    if (busy) return;
    busy = true;
    var ready = Promise.resolve();
    status.textContent = '';
    if (name === 'swim' && !done) ready = moves.tick().then(function () { return wait(500); });
    else if (name !== 'swim' && done) ready = reset();
    ready.then(moves[name]).then(function (message) {
      status.textContent = message;
      if (done) return;
      return wait(1100).then(reset);
    }).then(function () { busy = false; });
  }

  var go = document.querySelector('.fp-nb-go');
  if (go) go.classList.add('is-on');
  each(root.querySelectorAll('[data-move]'), function (button) {
    button.disabled = false;
    button.addEventListener('click', function () { play(button.getAttribute('data-move')); });
  });
  back.addEventListener('click', function () {
    if (busy) return;
    busy = true;
    status.textContent = '';
    reset().then(function () { busy = false; status.textContent = 'Back on its pad.'; });
    root.querySelector('[data-move="tick"]').focus();
  });
})();

/* Screenshots and diagrams open larger in a dialog. Without script, or with a
   modifier key, the link just opens the image. */
(function () {
  if (!window.HTMLDialogElement) return;
  var dialog, image, opener;
  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'fp-zoom-box';
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close';
    close.addEventListener('click', function () { dialog.close(); });
    image = document.createElement('img');
    dialog.appendChild(close);
    dialog.appendChild(image);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { if (opener) opener.focus(); });
    opener = null;
    document.querySelector('.frog-post .project-body').appendChild(dialog);
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a.fp-zoom');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (!dialog) build();
    opener = link;
    var thumb = link.querySelector('img');
    image.src = link.href;
    image.alt = thumb ? thumb.alt : '';
    image.className = /\.svg$/.test(link.pathname) ? 'is-diagram' : '';
    dialog.setAttribute('aria-label', 'Enlarged picture');
    dialog.showModal();
  });
})();
