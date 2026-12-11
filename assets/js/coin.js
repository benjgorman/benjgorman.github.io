(function () {
  var coin = document.getElementById('coin');
  if (!coin) return;
  var flipper = coin.querySelector('.coin-flip');
  var status = document.getElementById('coin-status');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var backs = coin.querySelectorAll('.coin-back [data-says]');
  var angle = 0, next = 0, shown = 0, busy = false;

  var HOLD = 300;      // ms before a press counts as holding
  var TOP_SPEED = 0.72; // degrees per ms: two turns a second, below the flashing limit
  var timer = null, press = null, spinning = false, released = false, ignoreClicksUntil = 0;

  function showBack(i) {
    shown = i;
    for (var b = 0; b < backs.length; b++) backs[b].style.display = b === i ? '' : 'none';
  }
  function backUp(turn) { return Math.round(turn / 180) % 2 !== 0; }
  function message() { return backUp(angle) ? backs[shown].getAttribute('data-says') : 'Showing the photo.'; }
  function start() {
    busy = true;
    status.textContent = '';
    coin.classList.add('is-flipping');
  }
  function finish() {
    busy = false;
    coin.classList.remove('is-flipping');
    status.textContent = message();
    coin.dispatchEvent(new CustomEvent('coin:landed', { detail: { heads: !backUp(angle) } }));
  }

  // A tap tosses the coin.
  function toss() {
    if (busy) return;
    var from = angle;
    // Five to eight half turns, so heads and tails are equally likely.
    angle += 180 * (5 + Math.floor(Math.random() * 4));
    // A new design for the back. If the back is showing now, wait until it turns away.
    var redesign = backUp(angle);
    function swap() {
      redesign = false;
      showBack(next);
      next = (next + 1) % backs.length;
    }
    if (redesign && (!backUp(from) || calm.matches || !flipper.animate)) swap();
    flipper.style.transform = 'rotateY(' + angle + 'deg)';
    start();
    if (calm.matches || !flipper.animate) return finish();
    var height = coin.offsetWidth * (0.5 + Math.random() * 0.4);
    function at(offset, y, turn, tilt, easing) {
      return {
        offset: offset, easing: easing || 'ease-in-out',
        transform: 'translateY(' + y + 'px) rotateX(' + tilt + 'deg) rotateY(' + turn + 'deg)'
      };
    }
    flipper.animate([
      at(0, 0, from, 0, 'cubic-bezier(.2,.7,.4,1)'),
      at(0.38, -height, from + (angle - from) * 0.55, 25, 'cubic-bezier(.6,0,.8,.4)'),
      at(0.68, 0, angle, 0),
      at(0.76, -height * 0.08, angle + 14, 20),
      at(0.84, 0, angle - 10, -13),
      at(0.92, 0, angle + 5, 7),
      at(1, 0, angle, 0)
    ], { duration: 1500 }).onfinish = finish;
    (function watch() {
      if (!redesign || !busy) return;
      // The matrix's m33 is positive while the photo faces the visitor.
      if (new DOMMatrix(getComputedStyle(flipper).transform).m33 > 0.2) return swap();
      requestAnimationFrame(watch);
    })();
  }

  // Holding spins it until you let go.
  function spin() {
    spinning = true;
    released = false;
    start();
    var speed = 0, last = null, slow = null;
    var hidden = false, unseen = false; // has the back gone out of sight, and is its new design unseen?
    function frame(now) {
      var dt = last === null ? 0 : Math.min(now - last, 50);
      last = now;
      if (released && !slow) {
        // Coast on, further the faster it was going, and stop flat on a face.
        var extra = Math.random() < 0.5 ? 180 : 0; // so letting go can't pick the side
        var target = Math.ceil((angle + speed * 500) / 180) * 180 + extra;
        var from = angle;
        slow = { from: from, to: target, start: now, time: 2 * (target - from) / Math.max(speed, 0.3) };
      }
      if (slow) {
        var t = Math.min((now - slow.start) / slow.time, 1);
        angle = slow.from + (slow.to - slow.from) * (1 - (1 - t) * (1 - t));
      } else {
        speed = Math.min(speed + dt * 0.0012, TOP_SPEED);
        angle += speed * dt;
      }
      // Each time the back turns away, put the next design on it.
      var facing = Math.cos(angle * Math.PI / 180);
      if (facing > 0.2 && !hidden) {
        hidden = true;
        showBack(next);
        next = (next + 1) % backs.length;
        unseen = true;
      } else if (facing < -0.2) {
        hidden = unseen = false;
      }
      flipper.style.transform = 'rotateY(' + angle + 'deg)';
      if (slow && now - slow.start >= slow.time) {
        spinning = false;
        angle = slow.to;
        if (unseen && !backUp(angle)) next = shown; // keep it for next time
        return finish();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function pressStart(how) {
    if (busy || press || calm.matches) return;
    press = how;
    timer = setTimeout(function () { timer = null; spin(); }, HOLD);
  }
  // Returns true if the press was short enough to be a tap.
  function pressEnd() {
    if (!press) return false;
    press = null;
    if (timer) {
      clearTimeout(timer);
      timer = null;
      return true;
    }
    released = true;
    ignoreClicksUntil = performance.now() + 100;
    return false;
  }

  coin.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    pressStart('pointer');
    try { coin.setPointerCapture(e.pointerId); } catch (error) {}
  });
  coin.addEventListener('pointerup', pressEnd);
  coin.addEventListener('pointercancel', pressEnd);
  coin.addEventListener('contextmenu', function (e) {
    if (press || spinning) e.preventDefault();
  });

  coin.addEventListener('keydown', function (e) {
    if ((e.key !== 'Enter' && e.key !== ' ') || calm.matches) return;
    e.preventDefault();
    if (!e.repeat) pressStart('key');
  });
  coin.addEventListener('keyup', function (e) {
    if ((e.key !== 'Enter' && e.key !== ' ') || calm.matches) return;
    e.preventDefault();
    if (press === 'key' && pressEnd()) toss();
  });
  coin.addEventListener('blur', pressEnd);
  window.addEventListener('blur', pressEnd);

  coin.addEventListener('click', function () {
    if (!spinning && performance.now() >= ignoreClicksUntil) toss();
  });
})();
