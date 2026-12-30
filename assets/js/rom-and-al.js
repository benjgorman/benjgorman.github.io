// Original frame durations in milliseconds, in strip order.
(() => {
  const timings = {
    happy: [900,700,900,130,500,700,900,700],
    panic: [1100,700,130,1000,190,190,190,190,190,190,190,190,190,190],
    scan: [420,300,420,380,300,420,130,90,230,100,120,420],
    search: [75,75,75,75,210,75,75,75,75,210,75,75,75,75,210,1300,90,900,260,800],
    read: [800,500,800,110,110,110,160,800,500,800,110,110,110,160],
    sleep: [900,800,700,380,600,900,500,60,110,90,500,700,700,700,1100]
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = '/assets/images/post_images/rom-al/';
  const control = document.getElementById('ra-motion');
  let paused = reduced.matches;
  const actors = Array.from(document.querySelectorAll('.ra-frame'), frame => {
    const rom = frame.dataset.move === 'happy';
    const moves = rom ? ['happy','scan','panic'] : ['read','sleep','search'];
    let index = 0;
    let animation;
    function play() {
      animation?.cancel();
      const move = moves[index];
      const times = timings[move];
      const duration = times.reduce((sum, value) => sum + value, 0);
      let elapsed = 0;
      const frames = times.map((ms, i) => {
        const offset = elapsed / duration;
        elapsed += ms;
        return {offset, backgroundPosition: (100*i/(times.length-1)) + '% 0', easing: 'steps(1, end)'};
      });
      frames.push({...frames.at(-1), offset: 1});
      frame.style.backgroundImage = 'url(' + root + move + '.png)';
      frame.style.backgroundSize = times.length * 100 + '% 100%';
      animation = frame.animate(frames, {duration, fill: 'forwards'});
      animation.onfinish = () => {
        if (!paused) advance();
      };
      if (paused) animation.pause();
    }
    function advance() {
      index = (index + 1) % moves.length;
      play();
    }
    frame.setAttribute('aria-label', (rom ? 'ROM' : 'AL') + ' — next pose');
    frame.onclick = advance;
    play();
    return {
      pause: () => animation.pause(),
      resume: () => animation.currentTime >= animation.effect.getTiming().duration ? advance() : animation.play()
    };
  });
  function setPaused(value) {
    paused = value;
    actors.forEach(actor => paused ? actor.pause() : actor.resume());
    control.classList.toggle('is-paused', paused);
    control.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
  }
  control.hidden = false;
  control.onclick = () => setPaused(!paused);
  reduced.addEventListener('change', event => setPaused(event.matches));
  setPaused(paused);
  // The two handhelds. Every screen was captured from the real apps, and the buttons do what they do there.
  const shown = {};
  function picture(name, ready) {
    const image = shown[name] ||= Object.assign(new Image(), {src: root + name + '.webp'});
    if (!image.complete && ready) image.addEventListener('load', ready, {once: true});
    return image;
  }
  // Lines only break between buttons, not between a button and what it does
  const together = hint => hint.replace(/(?<!·) (?!·)/g, '\u00a0');
  // press hears about taps and keys. hold hears about a button that has been down for a while, then null.
  function controls(device, press, hold) {
    let down = null;
    const release = () => { if (down) clearTimeout(down.timer); hold?.(null); down = null; };
    function start(key) {
      release();
      const mine = down = {key, held: false};
      mine.timer = setTimeout(() => { mine.held = !!hold?.(key); }, 170);
    }
    device.querySelectorAll('[data-key]').forEach(button => {
      let skip = false;
      button.addEventListener('pointerdown', event => {
        skip = false;
        if (event.button === 0) start(button.dataset.key);
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(name => button.addEventListener(name, () => {
        skip = !!down?.held;
        release();
      }));
      button.addEventListener('contextmenu', event => event.preventDefault());
      button.addEventListener('click', () => { if (!skip) press(button.dataset.key); skip = false; });
    });
    const others = {escape: 'b', l: 'l1', r: 'r1'};
    const named = event => {
      const key = event.key.replace('Arrow', '').toLowerCase();
      return others[key] || key;
    };
    device.addEventListener('keydown', event => {
      const key = named(event);
      if (event.altKey || event.ctrlKey || event.metaKey || !/^(left|right|up|down|a|b|x|y|l1|r1)$/.test(key)) return;
      event.preventDefault();
      if (!event.repeat) start(key);
      if (!event.repeat || !down?.held) press(key);
    });
    device.addEventListener('keyup', release);
    device.addEventListener('focusout', release);
    return works => device.querySelectorAll('[data-key]').forEach(button => {
      // aria-disabled, not disabled: a button that loses its focus would drop keyboard users out of the handheld
      button.setAttribute('aria-disabled', !works(button.dataset.key));
    });
  }

  // The screens are pictures, so what is on them is also written beside them, where only a screen reader finds it.
  // news is the short version, announced when something changes.
  function narrator(device) {
    const words = device.querySelector('.ra-words');
    const live = device.querySelector('.ra-live');
    const element = (tag, text) => Object.assign(document.createElement(tag), {textContent: text});
    let begun = false;
    return (lines, rows, chosen, news) => {
      const list = document.createElement('ul');
      list.append(...(rows || []).map((row, i) => element('li', row + (i === chosen ? ' (selected)' : ''))));
      words.replaceChildren(...lines.filter(Boolean).map(line => element('p', line)), ...(rows ? [list] : []));
      if (begun && news) live.textContent = news;
      begun = true;
    };
  }
  const sentences = parts => parts.filter(Boolean).map(part => /[.?!…]$/.test(part) ? part : part + '.').join(' ');

  function storage(states, words) {
    const meter = document.querySelector('.ra-meter');
    const display = meter.querySelector('.ra-storage img');
    const add = meter.querySelector('#ra-add');
    const remove = meter.querySelector('#ra-remove');
    const names = {up: '↑', left: '←', right: '→', down: '↓'};
    let fill = 60;
    let state = 0;
    let scan = 0;
    const tell = narrator(meter);
    let told = {};
    const file = n => 'rom/' + (typeof states[n][0] === 'number' ? 'card-' + fill + '-' + (states[n][0] + 1) : states[n][0]);
    const enable = controls(meter.querySelector('.ra-console'), press);
    function render() {
      const [, title, moves] = states[state];
      const image = picture(scan ? 'rom/scanning' : file(state));
      display.src = image.src;
      const label = scan ? 'Reading the card' : title === 'Dashboard' ? 'Dashboard · ' + fill + '% full' : title;
      display.alt = 'memROMry: ' + label;
      const arrows = Object.keys(names).filter(key => key in moves).map(key => names[key]).join(' ');
      const text = /^(details|advice)/.test(states[state][0]);
      meter.querySelector('.ra-status').textContent = label;
      meter.querySelector('.ra-hint').textContent = scan ? 'B Cancel' : together([
        arrows && arrows + (text ? ' Scroll' : ' Choose'), ('l1' in moves || 'r1' in moves) && 'L1 R1 Page',
        'a' in moves && 'A Open', 'b' in moves && 'B Back', 'x' in moves && 'X Sort', !text && 'Y Rescan'
      ].filter(Boolean).join(' · '));
      enable(key => scan ? key === 'b' : key === 'y' || key in moves);
      const now = words[scan ? 'scanning' : file(state).slice(4)];
      if (now !== told.now) {
        const {say, text: lines = [], rows, at, part, note} = now;
        const heading = [label, note].filter(Boolean).join(', ');
        const chosen = rows && [rows[at], part].filter(Boolean).join(', ');
        const news = told.heading === heading
          ? rows ? [chosen] : lines.filter(text => !told.lines.includes(text))
          : [heading, 'ROM says: ' + say, ...(rows ? [lines[0], chosen] : lines)];
        tell([[heading, part].filter(Boolean).join(', '), 'ROM says: ' + say, ...lines], rows, at, sentences(news));
        told = {now, heading, lines};
      }
      add.setAttribute('aria-disabled', fill === 100);
      remove.setAttribute('aria-disabled', fill === 20);
      if (!scan) Object.values(moves).forEach(next => picture(file(next)));
    }
    function press(key) {
      if (scan) {
        if (key !== 'b') return;
        clearTimeout(scan);
        scan = 0;
      } else if (key === 'y') {
        scan = setTimeout(() => { scan = state = 0; render(); }, 1400);
      } else if (key in states[state][2]) {
        state = states[state][2][key];
      }
      render();
    }
    function change(step) {
      if (fill === (step > 0 ? 100 : 20)) return;
      clearTimeout(scan);
      fill = Math.max(20, Math.min(100, fill + step));
      scan = state = 0;
      render();
    }
    add.onclick = () => change(20);
    remove.onclick = () => change(-20);
    render();
  }

  // eManuAL's own numbers, from view.py, reader.py and shelf.py
  function reader({spots, covers, hits, pages, found: snippets, says}) {
    const handheld = document.querySelector('.ra-versions');
    const find = selector => handheld.querySelector(selector);
    const still = find('.ra-library');
    const targets = find('.ra-targets');
    const canvas = Object.assign(document.createElement('canvas'), {width: 640, height: 480, className: 'ra-library'});
    const pen = canvas.getContext('2d');
    canvas.setAttribute('role', 'img');
    const WIDE = 640, TALL = 480, GAP = 6, PAGES = 8, FIT = 1, WHOLE = 0, CLOSE = 2;
    const LINGER = {open: 3200, zoom: 1500, said: 3000, page: 900, end: 4200};
    const titles = ['Iron Meridian', 'Oversteer', 'Sideways Sid'];
    const words = ['door', 'horn', 'gary'];
    const places = [null, null, null];
    const steps = {left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1]};
    const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
    let mode = 'shelf';                 // shelf, settings, titles, read, pages, ask or hits
    let book = 1;                       // the one that is chosen
    let kept = 1;                       // the one to come back to after a search
    let found = false;
    let line = null;                    // what AL is saying on the shelf
    let view = null;                    // the open manual
    let cursor = 0;
    let typed = 0;
    let typing = 0;
    let holding = null;
    let last = 0;
    let frame = 0;

    // Looking at a page
    const size = () => view.zoom ? WIDE * view.zoom : TALL;
    const top = page => page * (size() + GAP);
    const middle = y => clamp(Math.floor((y + TALL / 2) / (size() + GAP)), 0, PAGES - 1);
    const first = () => Math.min(0, (size() - TALL) / 2);
    const end = () => Math.max(first(), top(PAGES) - GAP - TALL, top(PAGES - 1) + (size() - TALL) / 2);
    const atEnd = () => view.y >= end() - 2;
    function aim(x, y) {
      view.toX = clamp(x, 0, Math.max(0, size() - WIDE));
      view.toY = clamp(y, first(), end());
    }
    function arrive() { view.x = view.toX; view.y = view.toY; }
    function place([page, down, across]) {
      aim(across * size() - WIDE / 2, top(page) + down * size() - TALL / 2);
      arrive();
    }
    function spot() {
      const page = middle(view.toY);
      return [page, clamp((view.toY + TALL / 2 - top(page)) / size(), 0, 1), size() > WIDE ? (view.toX + WIDE / 2) / size() : .5];
    }
    function go(page) {
      page = clamp(page, 0, PAGES - 1);
      aim(view.toX, top(page) + Math.min(0, (size() - TALL) / 2));
      const away = view.toY - view.y;
      if (Math.abs(away) > TALL * 1.5) view.y = view.toY - Math.sign(away) * TALL / 2;
    }
    function turn(step) {
      const page = middle(view.toY) + step;
      if (page >= PAGES) aim(view.toX, end()); else go(page);
      show('page');
    }
    function zoom() {
      const order = [FIT, WHOLE, CLOSE];
      let now = spot();
      if (view.zoom === WHOLE && view.spot[0] === now[0]) now = view.spot;
      view.spot = now;
      view.zoom = order[(order.indexOf(view.zoom) + 1) % 3];
      place(now);
      if (view.zoom === WHOLE) { go(now[0]); arrive(); }
      const close = view.zoom === CLOSE;
      show('zoom', close && !view.said ? 'zoom-said' : 'zoom-' + ['whole', 'fit', 'close'][view.zoom]);
      if (close && !view.said) { view.said = true; view.until = last + LINGER.said; }
    }
    function show(what, piece) {
      view.showing = what;
      view.piece = piece;
      view.until = last + LINGER[what];
    }
    function keep() {
      const [page, down, across] = spot();
      places[book] = {page: atEnd() ? PAGES - 1 : page, down, across, zoom: view.zoom, finished: view.finished};
    }
    const underWay = b => places[b] && !places[b].finished && (places[b].page > 0 || places[b].down > .6);
    function open() {
      const was = places[book];
      kept = book;
      line = null;
      last = performance.now();
      view = {x: 0, y: 0, toX: 0, toY: 0, zoom: was ? was.zoom : FIT, spot: [0, 0, .5], was, finished: !!was?.finished, began: last};
      place(was ? [was.page, was.down, was.across] : [0, 0, .5]);
      if (view.finished && atEnd()) place([0, 0, .5]);
      view.page = middle(view.y);
      mode = 'read';
      ['grid-', 'hits-'].forEach(name => picture('reader/' + name + book));
    }
    function opened() {
      view.began = 0;
      show('open', view.finished ? 'open-read-again' : view.was ? 'open-welcome-back' : 'open-' + book);
      keep();
    }
    function close() {
      if (!view.began) keep();
      const say = view.finished && !view.was?.finished ? 'shelf-returned' : view.was ? null : 'shelf-first';
      line = say && !view.began ? {say, until: performance.now() + 4800} : null;
      view = null;
      mode = 'shelf';
    }

    // Drawing
    function draw(name) {
      const [sheet, sx, sy, w, h, x, y] = spots[name];
      pen.drawImage(picture(sheet ? 'reader/sheet-photo' : 'reader/sheet', wake), sx, sy, w, h, x, y, w, h);
    }
    function drawAll(name) {
      draw(name);
      for (let i = 1; spots[name + '+' + i]; i++) draw(name + '+' + i);
    }
    // The old screen stays where it is until all of the new one has arrived
    function base(name) {
      const image = picture('reader/' + name, wake);
      const sheets = ['reader/sheet', 'reader/sheet-photo'].map(sheet => picture(sheet, wake));
      if (![image, ...sheets].every(part => part.complete)) return false;
      pen.drawImage(image, 0, 0);
      return true;
    }
    const page = (n, ready) => picture('reader/' + book + '-' + (n + 1), ready);
    function drawShelf() {
      if (!base(found ? 'found' : (mode === 'settings' ? 'settings-' : 'shelf-') + book)) return;
      if (found) {
        if (underWay(2)) draw('found-ribbon');
      } else {
        titles.forEach((_, b) => { if (underWay(b)) draw('ribbon-' + book + '-' + b); });
      }
      if (mode === 'settings') {
        const count = places.filter(Boolean).length;
        if (places[book]) draw(underWay(book) ? 'state-part' : 'state-read');
        if (count) draw('forget-' + count);
        return;
      }
      if (underWay(book)) draw('note-' + (places[book].page + 1));
      if (line) drawAll(line.say);
    }
    function drawOpening() {
      const share = 1 - (1 - Math.min(1, (last - view.began) / 280)) ** 3;
      const from = found ? covers[0] : covers[book];
      const to = view.zoom ? [0, 0, WIDE * view.zoom, WIDE * view.zoom] : [(WIDE - TALL) / 2, 0, TALL, TALL];
      drawShelf();
      pen.globalCompositeOperation = 'multiply';
      pen.fillStyle = 'rgb(' + [12, 8, 26].map(tone => Math.round(255 + (tone - 255) * share)) + ')';
      pen.fillRect(0, 0, WIDE, TALL);
      pen.globalCompositeOperation = 'source-over';
      const cover = page(0, wake);
      if (cover.complete) pen.drawImage(cover, ...from.map((side, i) => side + (to[i] - side) * share));
    }
    function drawPages() {
      const wide = size(), left = (Math.max(wide, WIDE) - wide) / 2 - Math.round(view.x);
      pen.fillStyle = 'rgb(12, 8, 26)';
      pen.fillRect(0, 0, WIDE, TALL);
      for (let n = 0; n < PAGES; n++) {
        const y = top(n) - Math.round(view.y);
        if (y + wide <= 0 || y >= TALL) continue;
        const image = page(n, wake);
        if (image.complete) pen.drawImage(image, left, y, wide, wide);
        else { pen.fillStyle = 'rgb(34, 24, 64)'; pen.fillRect(left, y, wide, wide); }
      }
      const now = middle(view.y);
      [now + 1, now - 1].forEach(n => { if (n >= 0 && n < PAGES) page(n); });
      if (view.showing === 'open') {
        draw('bar-' + book);
        draw(['whole-', 'fit-', 'close-'][view.zoom] + (now + 1));
        draw(view.piece);
      } else if (view.showing === 'page') {
        draw('page-' + (now + 1));
      } else if (view.showing) {
        draw(view.piece || view.showing);
      }
    }
    function render() {
      pen.imageSmoothingQuality = 'high';
      if (mode === 'shelf' || mode === 'settings') drawShelf();
      else if (mode === 'read') view.began ? drawOpening() : drawPages();
      else if (mode === 'pages') {
        const here = middle(view.y);
        if (base('grid-' + book)) {
          drawAll('cell-' + book + '-' + (cursor + 1));
          draw((here === cursor ? 'here-on-' : 'here-') + (here + 1));
        }
      } else if (mode === 'hits') {
        if (base('hits-' + book) && cursor) drawAll('hit-' + book + '-' + cursor);
      } else if (base('keys')) {
        if (mode === 'ask') drawAll('ask-' + book);
        if (typed) drawAll((mode === 'ask' ? 'ask-' + book : 'title') + '-' + typed);
      }
      describe();
      narrate();
    }

    // Time only passes while something is moving
    function tick(now) {
      const gone = Math.min(250, now - last);
      last = now;
      frame = 0;
      let busy = false;
      if (line && now >= line.until) line = null;
      if (mode === 'read' && view.began) {
        if ((reduced.matches || now - view.began >= 280) && page(view.page, wake).complete) opened();
        else busy = now - view.began < 280;
      }
      if (mode === 'read' && !view.began) {
        const pushed = holding && view.zoom;
        if (pushed) {
          const held = now - holding.since;
          const far = 430 * (1 + 1.2 * clamp((held - 1100) / 1500, 0, 1)) * gone / 1000;
          aim(view.toX + holding.way[0] * far, view.toY + holding.way[1] * far);
        }
        const moving = view.x !== view.toX || view.y !== view.toY;
        if (moving) {
          const share = reduced.matches ? 1 : 1 - Math.exp(-gone / 70);
          view.x += (view.toX - view.x) * share;
          view.y += (view.toY - view.y) * share;
          if (Math.abs(view.toX - view.x) < .5 && Math.abs(view.toY - view.y) < .5) arrive();
        }
        if (middle(view.y) !== view.page) {
          view.page = middle(view.y);
          if (!view.showing) show('page');
        }
        if (view.showing && now >= view.until) view.showing = '';
        if (moving || pushed) {
          if (view.showing === 'open') view.until = Math.min(view.until, now + 250);
          if (atEnd() && !view.ended) { view.ended = view.finished = true; show('end'); }
        }
        busy = moving || !!pushed || !!view.showing;
      }
      render();
      if (busy || line) wake();
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    // Typing a word, so that nobody has to do it with a D-pad
    function type(next) {
      mode = next;
      const word = next === 'ask' ? words[book] : 'sid';
      typed = reduced.matches ? word.length : 0;
      clearTimeout(typing);
      typing = setTimeout(function letter() {
        if (typed < word.length) {
          typed++;
          typing = setTimeout(letter, typed < word.length ? 260 : 900);
        } else {
          results();
        }
        wake();
      }, 600);
    }
    function results() {
      clearTimeout(typing);
      if (mode === 'ask') { mode = 'hits'; cursor = 0; return; }
      mode = 'shelf';
      found = true;
      book = 2;
      line = {say: 'found-line', until: performance.now() + 3400};
    }

    const buttons = {
      shelf: key => /left|right|a|x|y/.test(key) && !(found && /left|right|y/.test(key)) || key === 'b' && found,
      settings: key => /^[bxy]$/.test(key),
      titles: key => /^[ab]$/.test(key),
      ask: key => /^[ab]$/.test(key),
      hits: key => /^[ab]$/.test(key) || /up|down/.test(key) && hits[book].length > 1,
      read: () => true,
      pages: () => true
    };
    const press = {
      shelf(key) {
        if (key === 'a') open();
        else if (key === 'x') { kept = found ? kept : book; found = false; line = null; type('titles'); }
        else if (key === 'y') { mode = 'settings'; line = null; }
        else if (key === 'b') { found = false; book = kept; line = null; }
        else book = clamp(book + steps[key][0], 0, 2);
      },
      settings(key) {
        if (key === 'x') { kept = book; type('titles'); } else mode = 'shelf';
      },
      titles(key) {
        if (key === 'a') results(); else { clearTimeout(typing); mode = 'shelf'; book = kept; }
      },
      ask(key) {
        if (key === 'a') results(); else { clearTimeout(typing); mode = 'read'; }
      },
      hits(key) {
        if (key === 'up' || key === 'down') { cursor = clamp(cursor + steps[key][1], 0, hits[book].length - 1); return; }
        mode = 'read';
        if (key === 'a') { go(hits[book][cursor]); arrive(); show('page'); }
      },
      pages(key) {
        const step = {left: -1, right: 1, up: -5, down: 5, l1: -10, r1: 10}[key];
        if (step) {
          const next = cursor + step;
          if (Math.abs(step) === 10 || next >= 0 && next < PAGES) cursor = clamp(next, 0, PAGES - 1);
          return;
        }
        if (key === 'x') { type('ask'); return; }
        mode = 'read';
        if (key === 'a') { go(cursor); arrive(); show('page'); }
      },
      read(key) {
        if (key === 'b') return close();
        if (view.began) return;
        const way = steps[key];
        if (key === 'l1' || key === 'r1') turn(key === 'r1' ? 1 : -1);
        else if (key === 'a') zoom();
        else if (key === 'x') type('ask');
        else if (key === 'y') { mode = 'pages'; cursor = middle(view.y); }
        else if (view.zoom) aim(view.toX + way[0] * 56, view.toY + way[1] * 56);
        else turn(way[0] + way[1]);
      }
    };
    function act(key) {
      if (!buttons[mode](key)) return;
      last = performance.now();
      press[mode](key);
      render();
      wake();
    }
    function hold(key) {
      holding = key && steps[key] && mode === 'read' && !view.began && view.zoom ? {way: steps[key], since: performance.now() - 170} : null;
      if (holding) wake();
      return !!holding;
    }

    // What is on the screen, in words, and the things on it that can be tapped
    const enable = controls(handheld.querySelector('.ra-console'), act, hold);
    let described = '';
    function describe() {
      const at = mode === 'read' || mode === 'pages' ? ' · Page ' + ((mode === 'read' ? middle(view.y) : cursor) + 1) + ' of 8' : '';
      const label = {settings: 'Settings', titles: 'Searching for “sid”', ask: 'Searching ' + titles[book] + ' for “' + words[book] + '”',
        hits: 'Pages that mention “' + words[book] + '”'}[mode] || (found && mode === 'shelf' ? 'Found “sid”: ' : '') + titles[book] + at;
      const marked = mode === 'shelf' && underWay(book) ? ' · Kept at page ' + (places[book].page + 1) : '';
      const hint = {
        shelf: found ? 'A Open · B Back to the shelf · X Search again' : '← → Choose · A Open · X Search · Y Settings',
        settings: 'B Done · X Search', titles: 'A Show results · B Back', ask: 'A Show results · B Back',
        hits: (hits[book].length > 1 ? '↑ ↓ Choose · ' : '') + 'A Go there · B Back',
        read: 'D-pad ' + (view?.zoom ? 'Scroll' : 'Turn page') + ' · L1 R1 Page · A View · X Search · Y Pages · B Shelf',
        pages: 'D-pad Choose · A Read · X Search · B Back'
      }[mode];
      const key = [label, marked, hint, book, cursor].join();
      if (key === described) return;
      described = key;
      canvas.setAttribute('aria-label', 'eManuAL: ' + label + marked);
      find('.ra-status').textContent = label + marked;
      find('.ra-hint').textContent = together(hint);
      enable(buttons[mode]);
      const spotsToTap = mode === 'shelf' ? (found ? [['Open Sideways Sid', covers[0], () => open()]] :
        titles.map((title, b) => ['Open ' + title, covers[b], () => { book = b; open(); }])) :
        mode === 'pages' ? Array.from({length: PAGES}, (_, n) => ['Open page ' + (n + 1) + ', ' + pages[book][n][0], spots['cell-' + book + '-' + (n + 1)].slice(5).concat(spots['cell-' + book + '-' + (n + 1)].slice(3, 5)), () => { cursor = n; press.pages('a'); }]) :
        mode === 'hits' ? hits[book].map((n, i) => ['Go to page ' + (n + 1), [14, 78 + i * 60, 612, 57], () => { cursor = i; press.hits('a'); }]) : [];
      targets.replaceChildren(...spotsToTap.map(([name, [x, y, w, h], go]) => {
        const button = Object.assign(document.createElement('button'), {type: 'button'});
        button.setAttribute('aria-label', name);
        button.style.cssText = 'left:' + x / 6.4 + '%;top:' + y / 4.8 + '%;width:' + w / 6.4 + '%;height:' + h / 4.8 + '%';
        button.onclick = () => { last = performance.now(); go(); find('[data-key="a"]').focus({preventScroll: true}); wake(); };
        return button;
      }));
    }

    // The same for a screen reader: every row, and every word on the page
    const tell = narrator(handheld);
    let told = {};
    function narrate() {
      if (view?.began) return;
      const kept = b => underWay(b) ? ', kept at page ' + (places[b].page + 1) : '';
      const cover = b => titles[b] + kept(b) + '. ' + pages[b][0][1];
      const said = mode === 'shelf' ? line?.say : mode !== 'read' ? mode : view.showing === 'open' || view.piece === 'zoom-said' && view.showing === 'zoom' ? view.piece : view.showing === 'end' && 'end';
      const say = says[said];
      let place, item = '', look = '', lines = [], rows, chosen;
      if (mode === 'shelf') {
        place = found ? 'Searching for “sid” found one manual' : 'The bookshelf';
        item = titles[book] + kept(book);
        rows = found ? [cover(2)] : titles.map((_, b) => cover(b));
        chosen = found ? 0 : book;
      } else if (mode === 'settings') {
        const count = places.filter(Boolean).length;
        place = 'Settings';
        rows = ['This manual: ' + (underWay(book) ? 'Part read' : places[book] ? 'Read' : 'Unread'), 'Animation: Full', 'AL: Shown', 'AL’s comments: On',
          'Forget what I’ve read: ' + (count ? count + (count > 1 ? ' manuals' : ' manual') : 'Nothing yet'), 'About eManuAL'];
        item = rows[chosen = 0];
      } else if (mode === 'titles' || mode === 'ask') {
        place = mode === 'ask' ? 'Search this manual' : 'Search by title';
        item = '“' + (mode === 'ask' ? words[book] : 'sid') + '” is being typed for you';
      } else if (mode === 'hits') {
        rows = snippets[book];
        place = '“' + words[book] + '” is on ' + rows.length + (rows.length > 1 ? ' pages' : ' page');
        item = rows[chosen = cursor];
      } else if (mode === 'pages') {
        place = 'Every page of ' + titles[book];
        rows = pages[book].map(([name], n) => 'Page ' + (n + 1) + ', ' + name);
        item = rows[chosen = cursor];
      } else {
        const n = middle(view.y);
        const [name, picture, ...text] = pages[book][n];
        place = titles[book];
        item = 'Page ' + (n + 1) + ' of 8, ' + name;
        look = {[FIT]: 'Fit width', [WHOLE]: 'Whole page', [CLOSE]: '200%'}[view.zoom];
        lines = [picture && 'Picture: ' + picture, ...text];
      }
      const now = {place, item, look, say};
      if (Object.keys(now).every(key => now[key] === told[key])) return;
      const moved = place !== told.place;
      const news = [moved && place, (moved || item !== told.item) && item, !moved && look !== told.look && look, say && say !== told.say && 'AL says: ' + say,
        mode === 'read' && !told.reading && 'The full text of the page comes after the picture of the screen'];
      tell([sentences([place, !rows && item]), say && 'AL says: ' + say, ...lines], rows, chosen, sentences(news));
      told = {...now, reading: told.reading || mode === 'read'};
    }

    // Nothing is swapped in until all of the first screen has arrived
    const needed = ['shelf-0', 'shelf-1', 'shelf-2', 'sheet', 'sheet-photo'].map(name => picture('reader/' + name).decode());
    Promise.all(needed).then(() => {
      still.replaceWith(canvas);
      render();
      titles.forEach((_, b) => picture('reader/' + b + '-1'));
      ['keys', 'found', 'settings-0', 'settings-1', 'settings-2'].forEach(name => picture('reader/' + name));
    });
  }

  document.querySelector('.ra-meter').hidden = false;
  const near = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    near.disconnect();
    fetch('/assets/js/rom-and-al.json').then(answer => answer.json()).then(data => {
      storage(data.rom, data.words);
      reader(data.al);
    });
  }, {rootMargin: '1200px'});
  document.querySelectorAll('.ra-meter, .ra-versions').forEach(device => near.observe(device));

  // Remember the furthest point reached when the reader comes back to the header.
  const body = document.querySelector('.rom-al-post .project-body');
  const progress = document.getElementById('ra-progress');
  let furthest = 0;
  function update() {
    const rect = body.getBoundingClientRect();
    if (rect.top > 0) return;
    const percent = Math.min(100, Math.floor(100 * (innerHeight - rect.top) / rect.height));
    if (percent <= furthest) return;
    furthest = percent;
    progress.textContent = percent === 100 ? 'You found the end. I checked.' : percent + '% down the page. I’ve kept count.';
  }
  addEventListener('scroll', update, {passive: true});
  update();
})();
