(function () {
  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function init(el) {
    if (el.hasAttribute('data-hw-ready')) return;
    el.setAttribute('data-hw-ready', '');
    var start = Number(el.getAttribute('data-start')) || 0;
    var end = Number(el.getAttribute('data-end')) || 0;
    var title = el.querySelector('[data-hw-ann-title]');
    var count = el.querySelector('[data-hw-ann-count]');
    var sec = el.querySelector('[data-s]');

    function update() {
      var now = Date.now();
      if (end && now > end) {
        el.hidden = true;
        return;
      }
      if (start && now >= start) {
        var live = title && title.getAttribute('data-live');
        if (live) {
          title.textContent = live;
          el.setAttribute('aria-label', live);
        }
        if (count) count.remove();
        if (end) setTimeout(update, Math.min(end - now + 5, 6e4));
        return;
      }
      if (!count) return;
      if (!start) {
        count.remove();
        return;
      }
      var ms = start - now;
      count.querySelector('[data-d]').textContent = pad(Math.floor(ms / 864e5));
      count.querySelector('[data-h]').textContent = pad(Math.floor(ms / 36e5) % 24);
      count.querySelector('[data-m]').textContent = pad(Math.floor(ms / 6e4) % 60);
      if (sec) sec.textContent = pad(Math.floor(ms / 1e3) % 60);
      count.classList.add('is-ready');
      setTimeout(update, (ms % 1000) + 5);
    }

    update();
  }

  function initAll() {
    document.querySelectorAll('[data-hw-ann]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
