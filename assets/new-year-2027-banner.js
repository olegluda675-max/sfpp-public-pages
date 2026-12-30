(function () {
  var banner = document.getElementById('ny2027-banner');
  if (!banner) return;
  var start = Date.parse('2026-12-31T00:00:00+03:00');
  var newYear = Date.parse('2027-01-01T00:00:00+03:00');
  var end = Date.parse('2027-01-12T00:00:00+03:00');
  var timer = null;

  function update() {
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
    }
    var now = Date.now();
    banner.hidden = !(now >= start && now < end);
    var title = banner.querySelector('strong');
    if (title) {
      var text = now >= newYear ? 'С Новым 2027 годом!' : 'С наступающим 2027 годом!';
      if (title.textContent !== text) title.textContent = text;
    }
    if (now < end) {
      var next = now < start ? start : (now < newYear ? newYear : end);
      timer = window.setTimeout(update, Math.max(1, Math.min(next - now, 60000)));
    }
  }

  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  update();
})();
