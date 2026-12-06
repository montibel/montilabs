// Aviso de idioma: si el navegador está en otro idioma, ofrece la otra versión de la página.
// No redirige: solo muestra una franja que se puede cerrar (y no vuelve a aparecer).
(function () {
  var KEY = 'montilabs-aviso-idioma';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  var pageEs = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
  var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  var browserEs = String(langs[0] || '').toLowerCase().indexOf('es') === 0;
  if (pageEs === browserEs) return;

  var target = pageEs ? 'en' : 'es';
  var alt = document.querySelector('link[rel="alternate"][hreflang="' + target + '"]');
  if (!alt) return;
  var href = alt.getAttribute('href').replace(/^https?:\/\/[^/]+/, '');

  var t = target === 'en'
    ? { msg: 'This site is also available in English.', go: 'View in English', close: 'Close' }
    : { msg: 'Este sitio también está en español.', go: 'Ver en español', close: 'Cerrar' };

  var css = document.createElement('style');
  css.textContent =
    '.aviso-idioma{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 20px;padding:12px 52px;position:relative;' +
    'background:var(--ink,#17150F);color:var(--bg,#F2EEE6);font:500 14px/1.4 var(--sans,system-ui,sans-serif);text-align:center}' +
    '.aviso-idioma a{color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:4px}' +
    '.aviso-idioma a:hover{color:#8FB0FF}' +
    '.aviso-idioma button{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:36px;height:36px;border:0;background:none;color:inherit;font-size:18px;line-height:1;cursor:pointer}' +
    '.aviso-idioma :focus-visible{outline:2px solid #8FB0FF;outline-offset:3px}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.className = 'aviso-idioma';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', target === 'en' ? 'Language' : 'Idioma');
  bar.lang = target;
  bar.innerHTML = '<span></span><a hreflang="' + target + '"></a><button type="button">✕</button>';
  bar.querySelector('span').textContent = t.msg;
  var link = bar.querySelector('a');
  link.href = href;
  link.textContent = t.go + ' →';
  var btn = bar.querySelector('button');
  btn.setAttribute('aria-label', t.close);

  function recordar() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
  link.addEventListener('click', recordar);
  btn.addEventListener('click', function () { recordar(); bar.remove(); });

  document.body.insertBefore(bar, document.body.firstChild);
})();
