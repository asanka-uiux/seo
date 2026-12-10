/* co-footer.js — footer link groups: accordion on mobile, always open on desktop */
(function () {
  var footer = document.querySelector('.cf');
  if (!footer) return;
  var buttons = footer.querySelectorAll('.cf-btn');
  var mq = window.matchMedia('(max-width: 860px)');

  function panel(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }

  function setOpen(btn, open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var p = panel(btn);
    if (p) p.hidden = !open;
  }

  function sync() {
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      if (mq.matches) {            // mobile: collapsed accordion
        setOpen(b, false);
        b.removeAttribute('tabindex');
      } else {                      // desktop: every group visible, heading not interactive
        setOpen(b, true);
        b.setAttribute('tabindex', '-1');
      }
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (e) {
      if (!mq.matches) return;
      var btn = e.currentTarget;
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      for (var j = 0; j < buttons.length; j++) setOpen(buttons[j], false);   // one open at a time (as in the prototype)
      setOpen(btn, willOpen);
    });
  }

  if (mq.addEventListener) mq.addEventListener('change', sync);
  else if (mq.addListener) mq.addListener(sync);   // Safari < 14
  sync();
})();
