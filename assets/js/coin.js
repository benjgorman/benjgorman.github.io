(function () {
  var coin = document.getElementById('coin');
  if (!coin) return;
  var flipper = coin.querySelector('.coin-flip');
  var status = document.getElementById('coin-status');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var backs = coin.querySelectorAll('.coin-back [data-says]');
  var angle = 0, next = 0, busy = false;

  coin.addEventListener('click', function () {
    if (busy) return;
    var from = angle;
    // An odd number of half turns: photo, then a back, then the photo again.
    angle += 180 * (5 + 2 * Math.floor(Math.random() * 2));
    var message = 'Showing the photo.';
    if ((angle / 180) % 2) {
      // The back is out of sight now, so it can change.
      for (var i = 0; i < backs.length; i++) backs[i].style.display = i === next ? '' : 'none';
      message = backs[next].getAttribute('data-says');
      next = (next + 1) % backs.length;
    }
    flipper.style.transform = 'rotateY(' + angle + 'deg)';
    status.textContent = '';
    if (calm.matches || !flipper.animate) {
      status.textContent = message;
      return;
    }
    busy = true;
    coin.classList.add('is-flipping');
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
    ], { duration: 1500 }).onfinish = function () {
      busy = false;
      coin.classList.remove('is-flipping');
      status.textContent = message;
    };
  });
})();
