// Copies the short biography. The button only appears when JavaScript is running.
(function () {
  var button = document.querySelector('.copy-bio');
  var bio = document.querySelector('.media-bio');
  if (!button || !bio) return;
  var status = document.querySelector('.copy-status');
  var timer;

  function report(message) {
    clearTimeout(timer);
    status.textContent = message;
    timer = setTimeout(function () { status.textContent = ''; }, 6000);
  }

  // If the clipboard is unavailable, select the text so it can be copied by hand.
  function select() {
    var range = document.createRange();
    range.selectNodeContents(bio);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    report('Couldn’t copy automatically. The biography is selected, ready for you to copy.');
  }

  button.hidden = false;
  button.addEventListener('click', function () {
    var text = Array.prototype.map.call(bio.querySelectorAll('p'), function (p) {
      return p.textContent.trim();
    }).join('\n\n');
    if (!navigator.clipboard) return select();
    navigator.clipboard.writeText(text).then(function () { report('Biography copied.'); }, select);
  });
})();
