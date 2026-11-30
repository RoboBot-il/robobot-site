/* סרגל נגישות. ההגדרות נשמרות בדפדפן של המשתמש. */
(function () {
  var KEY = 'robobot-a11y';
  var root = document.documentElement;
  var state = { size: 0, contrast: false, links: false, readable: false, nomotion: false, cursor: false };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in saved) if (k in state) state[k] = saved[k]; } catch (e) {}

  var ZOOM = [1, 1.15, 1.3, 1.5];
  function apply() {
    root.classList.toggle('a11y-contrast', !!state.contrast);
    root.classList.toggle('a11y-links', !!state.links);
    root.classList.toggle('a11y-readable', !!state.readable);
    root.classList.toggle('a11y-nomotion', !!state.nomotion);
    root.classList.toggle('a11y-cursor', !!state.cursor);
    document.body.style.zoom = ZOOM[state.size] === 1 ? '' : ZOOM[state.size];
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    if (panel) {
      panel.querySelectorAll('button.opt[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', state[b.dataset.k] ? 'true' : 'false'); });
      sizeOut.textContent = Math.round(ZOOM[state.size] * 100) + '%';
    }
  }

  var btn = document.createElement('button');
  btn.className = 'a11y-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'פתיחת תפריט נגישות');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'a11y-panel');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2"/><path d="M19 8.5l-5 1V13l2 7.5a1 1 0 01-1.9.6L12 15.5l-2.1 5.6A1 1 0 018 20.5L10 13V9.5l-5-1a1 1 0 01.4-2l6.6 1.2 6.6-1.2a1 1 0 01.4 2z"/></svg>';

  var panel = document.createElement('div');
  panel.className = 'a11y-panel';
  panel.id = 'a11y-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'a11y-title');
  panel.hidden = true;
  panel.innerHTML =
    '<button type="button" class="close" aria-label="סגירת תפריט הנגישות">×</button>' +
    '<h2 id="a11y-title">נגישות</h2>' +
    '<div class="size"><span>גודל טקסט: <b id="a11y-size">100%</b></span><div>' +
      '<button type="button" class="opt" data-act="smaller" aria-label="הקטנת טקסט">א−</button>' +
      '<button type="button" class="opt" data-act="bigger" aria-label="הגדלת טקסט">א+</button></div></div>' +
    '<div class="row">' +
      '<button type="button" class="opt" data-k="contrast" aria-pressed="false">ניגודיות גבוהה</button>' +
      '<button type="button" class="opt" data-k="links" aria-pressed="false">הדגשת קישורים</button>' +
      '<button type="button" class="opt" data-k="readable" aria-pressed="false">גופן קריא</button>' +
      '<button type="button" class="opt" data-k="nomotion" aria-pressed="false">עצירת אנימציות</button>' +
      '<button type="button" class="opt" data-k="cursor" aria-pressed="false">סמן עכבר גדול</button>' +
      '<button type="button" class="opt" data-act="reset">איפוס הגדרות</button>' +
    '</div>' +
    '<div class="foot"><a href="accessibility.html">הצהרת נגישות</a></div>';

  var sizeOut;
  function open(v) {
    panel.hidden = !v;
    btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) panel.querySelector('button.opt').focus(); else btn.focus();
  }

  function init() {
    document.body.appendChild(btn);
    document.body.appendChild(panel);
    sizeOut = panel.querySelector('#a11y-size');
    btn.addEventListener('click', function () { open(panel.hidden); });
    panel.querySelector('.close').addEventListener('click', function () { open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) open(false); });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button.opt'); if (!b) return;
      if (b.dataset.k) state[b.dataset.k] = !state[b.dataset.k];
      else if (b.dataset.act === 'bigger') state.size = Math.min(ZOOM.length - 1, state.size + 1);
      else if (b.dataset.act === 'smaller') state.size = Math.max(0, state.size - 1);
      else if (b.dataset.act === 'reset') state = { size: 0, contrast: false, links: false, readable: false, nomotion: false, cursor: false };
      apply();
    });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
