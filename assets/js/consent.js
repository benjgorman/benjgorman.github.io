// Asks before Google Analytics loads, and remembers the answer in this browser.
(function () {
  var id = document.currentScript.getAttribute('data-id');
  var banner = document.getElementById('consent');
  var settings = document.getElementById('cookie-settings');
  var KEY = 'analytics-consent';
  var loaded = false;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function load() {
    window['ga-disable-' + id] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function unload() {
    window['ga-disable-' + id] = true;
    // Remove any cookies left from an earlier yes.
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name.indexOf('_g') !== 0) return;
      var gone = name + '=; max-age=0; path=/';
      document.cookie = gone;
      document.cookie = gone + '; domain=.' + location.hostname.replace(/^www\./, '');
    });
  }

  banner.addEventListener('click', function (e) {
    var answer = e.target.getAttribute('data-consent');
    if (!answer) return;
    try { localStorage.setItem(KEY, answer); } catch (err) {}
    banner.hidden = true;
    if (answer === 'yes') load(); else unload();
  });

  settings.addEventListener('click', function () {
    banner.hidden = false;
    banner.querySelector('button').focus();
  });

  var choice = read();
  if (choice === 'yes') load();
  else if (choice === 'no') unload();
  else banner.hidden = false;
})();
