// Google Play buttons: <a class="play" data-package="com.example.app">. On Android the link is an intent:// URL, so the
// Play Store app opens even from in-app browsers (Instagram, Facebook, TikTok); elsewhere the normal Play web page.
(function () {
  var ua = navigator.userAgent || "";
  var android = /Android/i.test(ua);
  var inApp = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Snapchat|Line\//i.test(ua);
  document.querySelectorAll("a.play[data-package]").forEach(function (a) {
    var web = "https://play.google.com/store/apps/details?id=" + a.dataset.package;
    a.href = android
      ? "intent://details?id=" + a.dataset.package + "#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=" + encodeURIComponent(web) + ";end"
      : web;
    a.rel = "noopener";
  });
  if (inApp) document.querySelectorAll(".inapp-hint").forEach(function (e) { e.hidden = false; });
})();
