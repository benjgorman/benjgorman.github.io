// The handwritten aside by the coin: drawn in once per visit, then it answers each toss.
// Wide screens see it on load; phones see it once they scroll.
(function () {
  var coin = document.getElementById('coin');
  var note = document.getElementById('coin-note');
  if (!coin || !note) return;
  var text = note.querySelector('.coin-note-text');
  var status = document.getElementById('coin-status');
  var shown = false;
  var flips = 0;
  // Once "best of three" has run out, the aside gets chattier.
  var more = [
    'Next one wins.',
    'Are you flipping out?',
    'You need a games console.',
    'Okay, best of five?',
    'This is not how probability works.',
    'I’m getting dizzy.'
  ];

  function reveal() {
    if (shown) return;
    shown = true;
    note.classList.add('is-shown');
    window.removeEventListener('scroll', onScroll);
  }

  // Wait until the portrait and the whole note are on screen, so the drawing is seen.
  function revealIfSeen() {
    var face = coin.getBoundingClientRect();
    var own = note.getBoundingClientRect();
    if (face.top + face.height / 2 > 0 && own.bottom <= window.innerHeight) reveal();
  }

  function onScroll() {
    if (window.pageYOffset >= 8) revealIfSeen();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Matches the stylesheet's side-by-side hero.
  if (window.matchMedia('(min-width: 701px)').matches) window.addEventListener('load', revealIfSeen);

  // Keyboard visitors may reach the coin without scrolling.
  coin.addEventListener('focus', function () {
    if (coin.matches(':focus-visible')) reveal();
  });

  coin.addEventListener('coin:landed', function (e) {
    reveal();
    flips++;
    var reply;
    if (e.detail.heads) reply = 'Well, a deal’s a deal.';
    else if (flips <= 3) reply = 'Best of three?';
    else reply = more[(flips - 4) % more.length];
    // Taking the element out and back restarts the writing animation.
    var fresh = text.cloneNode(false);
    fresh.textContent = reply;
    fresh.classList.add('is-reply');
    note.replaceChild(fresh, text);
    text = fresh;
    if (status) status.textContent += ' ' + reply;
  });
})();
