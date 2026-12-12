// Shows one slide at a time, with buttons, arrow keys, swiping and full screen.
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.slide-viewer'), function (viewer) {
    var slides = viewer.querySelectorAll('.slide');
    if (!slides.length) return;

    var stage = viewer.querySelector('.slide-stage');
    var controls = viewer.querySelector('.slide-controls');
    var previous = controls.querySelector('[data-slide="previous"]');
    var next = controls.querySelector('[data-slide="next"]');
    var full = controls.querySelector('[data-slide="full"]');
    var count = controls.querySelector('.slide-count');
    var status = viewer.querySelector('.slide-status');
    var current = 0;

    function show(index, announce) {
      current = Math.max(0, Math.min(slides.length - 1, index));
      Array.prototype.forEach.call(slides, function (slide, i) {
        slide.hidden = i !== current;
      });
      // aria-disabled, not disabled, so keyboard focus stays on the button at either end.
      previous.setAttribute('aria-disabled', current === 0);
      next.setAttribute('aria-disabled', current === slides.length - 1);
      count.textContent = (current + 1) + ' / ' + slides.length;
      if (announce) status.textContent = slides[current].alt;
      // Fetch the following slide ahead of time.
      if (slides[current + 1]) slides[current + 1].loading = 'eager';
    }

    previous.addEventListener('click', function () { show(current - 1, true); });
    next.addEventListener('click', function () { show(current + 1, true); });

    viewer.tabIndex = 0;
    viewer.addEventListener('keydown', function (event) {
      var moves = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 };
      if (!(event.key in moves) || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      show(moves[event.key], true);
    });

    var startX = null;
    stage.addEventListener('touchstart', function (event) {
      startX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    stage.addEventListener('touchend', function (event) {
      if (startX === null) return;
      var moved = event.changedTouches[0].clientX - startX;
      if (Math.abs(moved) > 40) show(current + (moved < 0 ? 1 : -1), true);
    }, { passive: true });

    if (viewer.requestFullscreen) {
      full.hidden = false;
      full.addEventListener('click', function () {
        if (document.fullscreenElement) document.exitFullscreen();
        else viewer.requestFullscreen();
      });
      document.addEventListener('fullscreenchange', function () {
        full.textContent = document.fullscreenElement === viewer ? 'Exit full screen' : 'Full screen';
      });
    }

    viewer.classList.add('is-ready');
    controls.hidden = false;
    show(0, false);
  });
})();
