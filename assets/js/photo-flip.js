// Turns the media page polaroid over. The photo and the button both work; the button is the keyboard route.
(function () {
  var box = document.getElementById('photo-flip');
  if (!box) return;
  var button = box.querySelector('.flip-button');
  var front = box.querySelector('.flip-front');
  var back = box.querySelector('.flip-back');

  function flip() {
    var turned = box.classList.toggle('is-turned');
    // Only the side facing the visitor is read out.
    front.setAttribute('aria-hidden', String(turned));
    back.setAttribute('aria-hidden', String(!turned));
    button.textContent = turned ? 'Back to the photo' : 'Turn over: what I bring to a story';
  }

  button.hidden = false;
  button.addEventListener('click', flip);
  box.querySelector('.flip-card').addEventListener('click', flip);
})();
