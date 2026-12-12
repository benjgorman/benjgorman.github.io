// Steps through the scripted learning-aware AI concept, one reply at a time.
(function () {
  var demo = document.getElementById('learning-demo');
  if (!demo) return;

  var steps = demo.querySelectorAll('.ld-step');
  var reset = demo.querySelector('.ld-reset');

  function step(name) {
    return demo.querySelector('[data-step="' + name + '"]');
  }

  function start() {
    Array.prototype.forEach.call(steps, function (el) {
      el.hidden = el.getAttribute('data-step') !== 'start';
    });
    Array.prototype.forEach.call(demo.querySelectorAll('.ld-choices button'), function (button) {
      button.disabled = false;
      button.removeAttribute('aria-pressed');
    });
    Array.prototype.forEach.call(demo.querySelectorAll('.ld-hint'), function (hint) {
      hint.textContent = '';
    });
    reset.hidden = true;
  }

  demo.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (!button) return;

    if (reset.contains(button)) {
      start();
      step('start').querySelector('button').focus();
      return;
    }

    var current = button.closest('.ld-step');
    var hint = button.getAttribute('data-hint');
    reset.hidden = false;

    if (hint) {
      current.querySelector('.ld-hint').textContent = hint;
      return;
    }

    button.setAttribute('aria-pressed', 'true');
    Array.prototype.forEach.call(current.querySelectorAll('button'), function (other) {
      other.disabled = true;
    });
    if (current.querySelector('.ld-hint')) current.querySelector('.ld-hint').textContent = '';

    var next = step(button.getAttribute('data-next'));
    next.hidden = false;
    next.setAttribute('tabindex', '-1');
    next.focus();
  });

  start();
})();
