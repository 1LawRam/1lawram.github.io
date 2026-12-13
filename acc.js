/* Academic Command Center entry.
   The app is a private Claude artifact: Claude's servers allow only Lawrence's signed-in account to open it
   or read its data, so this page holds no password and no data. It only links to the app. */
(function () {
  var APP = 'https://claude.ai/artifact/WFNqam9uHNNjHzymTWX9t6';
  var btn = document.getElementById('accBtn'), dlg = document.getElementById('accDlg');
  if (!btn || !dlg || typeof dlg.showModal !== 'function') { if (btn) btn.addEventListener('click', function () { location.href = APP; }); return; }
  btn.addEventListener('click', function () { dlg.showModal(); btn.setAttribute('aria-expanded', 'true'); });
  dlg.addEventListener('close', function () { btn.setAttribute('aria-expanded', 'false'); btn.focus(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.querySelector('[data-acc-close]').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.acc-go').href = APP;
})();
