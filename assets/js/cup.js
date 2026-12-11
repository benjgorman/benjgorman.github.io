// The cappuccino in the footer: three sips empties it, one more tap refills it.
(function () {
  var cup = document.getElementById('cup');
  var status = document.getElementById('cup-status');
  if (!cup) return;
  var said = ['Fresh cappuccino.', 'One sip taken.', 'Nearly gone.', 'All gone.'];
  var sips = 0;

  cup.addEventListener('click', function () {
    sips = (sips + 1) % said.length;
    cup.setAttribute('data-sips', sips);
    cup.setAttribute('aria-label', sips === said.length - 1 ? 'Refill the coffee' : 'Take a sip of coffee');
    status.textContent = said[sips];
  });
})();
