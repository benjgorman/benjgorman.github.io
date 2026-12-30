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
