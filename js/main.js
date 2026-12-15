(function () {
  var S = window.SHOP || {};

  // Fill shop data from js/config.js
  var map = { name_a: S.name_a, name_b: S.name_b, phone: S.phone, email: S.email, address: S.address,
              hours_weekdays: S.hoursWeekdays, hours_saturday: S.hoursSaturday, hours_sunday: S.hoursSunday };
  document.querySelectorAll('[data-shop]').forEach(function (el) {
    var v = map[el.dataset.shop]; if (v) el.textContent = v;
  });
  document.querySelectorAll('[data-tel]').forEach(function (a) { if (S.phoneLink) a.href = 'tel:' + S.phoneLink; });
  document.querySelectorAll('[data-wa]').forEach(function (a) { if (S.whatsapp) a.href = 'https://wa.me/' + S.whatsapp; });
  document.querySelectorAll('[data-mail]').forEach(function (a) { if (S.email) a.href = 'mailto:' + S.email; });
  var q = encodeURIComponent(S.mapQuery || S.address || '');
  document.querySelectorAll('[data-map]').forEach(function (a) { if (q) a.href = 'https://www.google.com/maps/search/?api=1&query=' + q; });
  var frame = document.getElementById('mapFrame');
  if (frame && q) frame.src = 'https://www.google.com/maps?q=' + q + '&output=embed';

  // Mobile menu
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Paint color swatches
  var swatches = document.querySelectorAll('.sw');
  swatches.forEach(function (b) {
    b.addEventListener('click', function () {
      document.documentElement.style.setProperty('--car', b.dataset.c);
      swatches.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
  });

  // Quote form -> WhatsApp
  var form = document.getElementById('qform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var text = 'Hello, I would like a free quote.\n' +
        'Name: ' + f.get('name') + '\n' +
        'Phone: ' + f.get('phone') + '\n' +
        'Vehicle: ' + f.get('car') + '\n' +
        'Service: ' + f.get('service') + '\n' +
        'Location: ' + f.get('where') + '\n' +
        'Problem: ' + (f.get('msg') || '');
      document.getElementById('status').textContent = 'Thank you! Opening WhatsApp to send your request.';
      window.open('https://wa.me/' + (S.whatsapp || '') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
