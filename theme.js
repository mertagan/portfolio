// Light or dark. Follows the system until someone uses the switch, and goes back
// to following it when they switch to what the system already shows.
(function () {
  var root = document.documentElement;
  var system = matchMedia('(prefers-color-scheme: dark)');

  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function save(v) { try { v ? localStorage.setItem('theme', v) : localStorage.removeItem('theme'); } catch (e) {} }

  function base() { return system.matches ? 'dark' : 'light'; }
  function now() { return root.getAttribute('data-mode') || base(); }

  function set(v) {
    if (v === 'dark' || v === 'light') root.setAttribute('data-mode', v);
    else root.removeAttribute('data-mode');
  }

  function label() {
    var other = now() === 'dark' ? 'light' : 'dark';
    var bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.content = now() === 'dark' ? '#14151A' : '#ffffff';
    [].forEach.call(document.querySelectorAll('[data-switch]'), function (b) {
      var word = other === 'dark' ? 'Dark' : 'Light';
      b.textContent = b.getAttribute('data-switch') ? word + ' mode' : word;
      b.setAttribute('aria-label', word + ' mode');
      b.hidden = false;
    });
  }

  set(saved());   // before anything is drawn, so there is no flash

  document.addEventListener('DOMContentLoaded', function () {
    label();
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('[data-switch]')) return;
      var next = now() === 'dark' ? 'light' : 'dark';
      var v = next === base() ? null : next;
      set(v); save(v); label();
    });
  });

  if (system.addEventListener) system.addEventListener('change', label);
  addEventListener('storage', function (e) { if (e.key === 'theme') { set(e.newValue); label(); } });
  addEventListener('pageshow', function (e) { if (e.persisted) { set(saved()); label(); } });
})();
