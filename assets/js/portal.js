// The About portrait is a portal: each click sucks the picture into a black hole and
// opens it somewhere else, ending back at the headshot. Photos live in _data/portal.yml.
(function () {
  var portal = document.getElementById('portal');
  if (!portal) return;
  var view = portal.querySelector('.portal-view');
  var depth = portal.querySelector('.portal-depth');
  var hole = portal.querySelector('.portal-hole');
  var shock = portal.querySelector('.portal-shock');
  var img = portal.querySelector('img');
  var note = document.getElementById('portal-note');
  var text = note.querySelector('.coin-note-text');
  var status = document.getElementById('portal-status');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  var aside = text.textContent;
  var home = { src: img.getAttribute('src'), alt: img.alt };
  var stops = [home].concat(JSON.parse(portal.getAttribute('data-photos')) || []);
  var current = 0, busy = false, shown = false;

  // Fetch and decode ahead of time, so nothing pops in halfway through the trick.
  function preload(stop) {
    if (!stop.ready) {
      var photo = new Image();
      photo.src = stop.src;
      stop.photo = photo; // keep a reference so it stays cached
      stop.ready = photo.decode ? photo.decode() : new Promise(function (done, fail) {
        photo.onload = done;
        photo.onerror = fail;
      });
      stop.ready.catch(function () { stop.ready = null; }); // try again next time
    }
    return stop.ready;
  }
  window.addEventListener('load', function () { stops.forEach(preload); });

  // The handwriting, drawn in the same way as the one by the homepage coin.
  function reveal() {
    if (shown) return;
    shown = true;
    note.classList.add('is-shown');
    window.removeEventListener('scroll', onScroll);
  }
  function revealIfSeen() {
    var face = portal.getBoundingClientRect();
    var own = note.getBoundingClientRect();
    if (face.top + face.height / 2 > 0 && own.bottom <= window.innerHeight) reveal();
  }
  function onScroll() {
    if (window.pageYOffset >= 8) revealIfSeen();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  if (window.matchMedia('(min-width: 701px)').matches) window.addEventListener('load', revealIfSeen);
  portal.addEventListener('focus', function () {
    if (portal.matches(':focus-visible')) reveal();
  });

  function write(words) {
    if (text.textContent === words) return;
    // Taking the element out and back restarts the writing animation.
    var fresh = text.cloneNode(false);
    fresh.textContent = words;
    fresh.classList.add('is-reply');
    fresh.classList.toggle('is-caption', words !== aside);
    note.replaceChild(fresh, text);
    text = fresh;
  }

  // Swap the picture. Called only while it is out of sight.
  function show(index) {
    var stop = stops[index];
    current = index;
    img.src = stop.src;
    img.alt = stop.alt || '';
    portal.classList.toggle('is-away', index > 0);
    return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
  }
  function announce() {
    var stop = stops[current];
    status.textContent = [stop.alt, stop.caption].filter(Boolean).join(' ');
  }

  function run(element, frames, options) {
    var animation = element.animate(frames, options);
    return { animation: animation, done: new Promise(function (done) { animation.onfinish = done; }) };
  }

  function travel(index) {
    // Reduced motion, or no Web Animations: a plain fade.
    if (calm.matches || !view.animate) {
      if (!view.animate) return show(index);
      var out = run(view, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' });
      return out.done.then(function () { return show(index); }).then(function () {
        out.animation.cancel();
        return run(view, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 }).done;
      });
    }

    // Kept gentle on purpose: the picture never turns more than half way round.
    // 1. A little wind-up, then down the plughole.
    var suck = run(view, [
      { transform: 'scale(1) rotate(0deg)', easing: 'ease-out' },
      { transform: 'scale(1.04) rotate(-6deg)', offset: 0.22, easing: 'cubic-bezier(.5,0,.8,.5)' },
      { transform: 'scale(0) rotate(150deg)' }
    ], { duration: 650, fill: 'forwards' });
    var open = run(hole, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }],
      { duration: 650, easing: 'ease-in-out', fill: 'forwards' });
    var gulp;

    return suck.done.then(function () {
      // 2. A moment to enjoy the swirl, then the hole shrinks to a dot with one small hiccup.
      gulp = run(hole, [
        { transform: 'scale(1, 1)' },
        { transform: 'scale(1, 1)', offset: 0.4, easing: 'ease-in-out' },
        { transform: 'scale(.12, .12)', offset: 0.8 },
        { transform: 'scale(.18, .14)', offset: 0.9 },
        { transform: 'scale(.16, .16)' }
      ], { duration: 650, fill: 'forwards' });
      return gulp.done;
    }).then(function () {
      return show(index);
    }).then(function () {
      // 3. It opens somewhere else, with the far side coming up to meet you.
      suck.animation.cancel();
      open.animation.cancel();
      gulp.animation.cancel();
      run(hole, [{ transform: 'scale(.16)' }, { transform: 'scale(1)' }], { duration: 500, easing: 'ease-out' });
      run(depth, [{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }],
        { duration: 900, easing: 'cubic-bezier(.15,.7,.25,1)' });
      run(shock, [
        { transform: 'scale(.7)', opacity: 0 },
        { transform: 'scale(1)', opacity: 0.6, offset: 0.4 },
        { transform: 'scale(1.18)', opacity: 0 }
      ], { duration: 700, easing: 'ease-out' });
      return run(view, [
        { transform: 'scale(.16) rotate(-60deg)', easing: 'cubic-bezier(.2,.7,.3,1)' },
        { transform: 'scale(1.05) rotate(2deg)', offset: 0.7, easing: 'ease-in-out' },
        { transform: 'scale(1) rotate(0deg)' }
      ], { duration: 650 }).done;
    });
  }

  // Enter and Space arrive here too, as the portal is a button.
  portal.addEventListener('click', function () {
    if (busy) return;
    reveal();
    var index = (current + 1) % stops.length;
    if (index === current) return;
    busy = true;
    status.textContent = '';
    // A photo that won't load is dropped from the tour rather than shown broken.
    preload(stops[index]).then(function () {
      write(aside);
      return Promise.resolve(travel(index)).then(function () {
        write(stops[current].caption || aside);
        announce();
      });
    }, function () {
      stops.splice(index, 1);
      if (current >= stops.length) current = 0;
    }).then(function () { busy = false; }, function () { busy = false; });
  });

  // Looking through a window: the far side shifts as you move your head.
  function lean(x, y) {
    portal.style.setProperty('--lean-x', x);
    portal.style.setProperty('--lean-y', y);
  }
  portal.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || calm.matches) return;
    var box = portal.getBoundingClientRect();
    lean((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
  });
  portal.addEventListener('pointerleave', function () { lean(0, 0); });
})();
