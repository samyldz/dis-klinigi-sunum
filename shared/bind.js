/*
 * Ortak veri bağlayıcı. HTML'de:
 *   <span data-clinic="contact.phoneDisplay"></span>        → metin doldurur
 *   <a data-clinic-href="contact.phoneHref">…</a>           → href doldurur
 * Tasarımlar markup'larını serbestçe düzenleyebilir; veriler tek kaynaktan gelir.
 */
(function () {
  "use strict";

  function get(path) {
    return path.split(".").reduce(function (obj, key) {
      return obj == null ? undefined : obj[key];
    }, window.CLINIC);
  }

  function bind(root) {
    root = root || document;
    root.querySelectorAll("[data-clinic]").forEach(function (el) {
      var v = get(el.getAttribute("data-clinic"));
      if (v != null) el.textContent = v;
    });
    root.querySelectorAll("[data-clinic-href]").forEach(function (el) {
      var v = get(el.getAttribute("data-clinic-href"));
      if (v != null) el.setAttribute("href", v);
      if (/^https?:/.test(v || "")) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer nofollow");
      }
    });
    root.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  window.ClinicBind = bind;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { bind(); });
  } else {
    bind();
  }
})();
