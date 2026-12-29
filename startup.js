
  (function () {
    function show() {
      var el = document.getElementById('startup-status');
      if (el) el.textContent = 'Приложение не загрузилось. Проверьте подключение и откройте страницу снова. Данные не удалены.';
    }
    window.setTimeout(show, 8000);
    window.addEventListener('error', function (e) {
      if (e.target && e.target.tagName === 'SCRIPT') show();
    }, true);
  })();
  