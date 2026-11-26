/*
 * MÜŞTERİ SUNUM PANELİ — Diş Hekimi Uğur Güleç
 * Üç tamamlanmış web sitesini (noir/, modern/, signature/) DEĞİŞTİRMEDEN canlı olarak
 * iframe içinde gösterir. Tasarım tercihi yalnızca bu cihazda (localStorage) saklanır;
 * herhangi bir sipariş, ödeme veya sözleşme oluşturmaz.
 */
(function () {
  "use strict";

  var CONCEPTS = [
    {
      id: "noir", no: "01", name: "Tasarım 01", url: "noir/",
      desc: "Koyu renklerin ve altın detayların kullanıldığı bir tasarım.",
      preview: "presentation/previews/noir-desktop.jpg",
      palette: [["#0C0B0A", "Siyah"], ["#C9A45C", "Altın"], ["#F2EBDF", "Krem"], ["#181613", "Antrasit"]]
    },
    {
      id: "modern", no: "02", name: "Tasarım 02", url: "modern/",
      desc: "Beyaz ve mavi tonlarının ağırlıkta olduğu sade bir tasarım.",
      preview: "presentation/previews/modern-desktop.jpg",
      palette: [["#163B70", "Lacivert"], ["#00A9D1", "Turkuaz"], ["#FFFFFF", "Beyaz"], ["#F1F6FA", "Açık mavi"]]
    },
    {
      id: "signature", no: "03", name: "Tasarım 03", url: "signature/",
      desc: "Krem ve altın tonlarının kullanıldığı sıcak bir tasarım.",
      preview: "presentation/previews/signature-desktop.jpg",
      palette: [["#F6F3EC", "Fildişi"], ["#E2D9C9", "Kum"], ["#A58A59", "Mat altın"], ["#43463D", "Zeytin"]]
    }
  ];
  var DEVICES = { desktop: null, tablet: { w: 820, h: 1180 }, mobile: { w: 390, h: 844 } };
  var STORE_KEY = "ug-sunum-tercih";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (id) { return CONCEPTS.filter(function (c) { return c.id === id; })[0]; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- Tercih (yalnızca bu cihazda) ---------- */
  function getChoice() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
  function setChoice(id) {
    try { if (id) localStorage.setItem(STORE_KEY, id); else localStorage.removeItem(STORE_KEY); } catch (e) { /* gizli mod vb. */ }
    memChoice = id;
    renderChoice();
  }
  var memChoice = getChoice();
  function currentChoice() { return getChoice() || memChoice; }

  /* ---------- Giriş ekranı ---------- */
  var home = $("#home"), viewer = $("#viewer");

  function renderConcepts() {
    $("#concepts").innerHTML = CONCEPTS.map(function (c) {
      return '<li class="concept" data-id="' + c.id + '"><article aria-labelledby="c-' + c.id + '">' +
        '<header class="concept__head"><h2 class="concept__name" id="c-' + c.id + '">' + esc(c.name) + "</h2>" +
        '<span class="concept__chosen">Seçtiğiniz tasarım</span></header>' +
        '<a class="concept__preview" href="#/onizleme/' + c.id + '" aria-label="' + esc(c.name) + ' web sitesini incele">' +
        '<span class="browser"><span class="browser__bar" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<img src="' + c.preview + '" alt="' + esc(c.name) + ' web sitesinin masaüstü görünümü" width="1440" height="900" loading="lazy"></span>' +
        '<span class="concept__hint" aria-hidden="true">Tasarımı İncele</span></a>' +
        '<p class="concept__desc">' + esc(c.desc) + "</p>" +
        '<ul class="palette" aria-label="' + esc(c.name) + ' renk paleti">' + c.palette.map(function (p) {
          return '<li><span class="palette__dot" style="background:' + p[0] + '" aria-hidden="true"></span><span class="palette__label"><b>' + esc(p[1]) + "</b>" + p[0] + "</span></li>";
        }).join("") + "</ul>" +
        '<div class="concept__actions"><a class="btn btn--gold" href="#/onizleme/' + c.id + '">Tasarımı İncele</a>' +
        '<button class="btn-like" type="button" data-like="' + c.id + '" aria-pressed="false"><span>Bu Tasarımı Seç</span></button></div>' +
        "</article></li>";
    }).join("");
  }

  function renderChoice() {
    var choice = currentChoice(), c = byId(choice);
    $$(".concept").forEach(function (li) { li.classList.toggle("is-selected", li.getAttribute("data-id") === choice); });
    $$("[data-like]").forEach(function (b) {
      var on = b.getAttribute("data-like") === choice;
      b.setAttribute("aria-pressed", String(on));
      $("span", b).textContent = on ? "Seçildi · kaldır" : "Bu Tasarımı Seç";
      b.setAttribute("aria-label", on ? b.closest(".concept").querySelector(".concept__name").textContent + " seçili — seçimi kaldır" : b.closest(".concept").querySelector(".concept__name").textContent + " tasarımını seç");
    });
    var sum = $("#choiceSummary");
    if (c) {
      sum.hidden = false;
      sum.innerHTML = 'Seçtiğiniz tasarım: <strong>' + esc(c.name) + '</strong> <button type="button" class="link-btn" data-clear>Seçimi kaldır</button>';
    } else {
      sum.hidden = true; sum.textContent = "";
    }
    // Araç çubuğu
    if (state.id) {
      var liked = choice === state.id;
      var lb = $("#btnLike");
      lb.setAttribute("aria-pressed", String(liked));
      lb.classList.toggle("is-on", liked);
      $("#btnLikeLabel").textContent = liked ? "Seçildi" : "Bu Tasarımı Seç";
      lb.setAttribute("aria-label", liked ? state.name + " seçili — seçimi kaldırmak için basın" : state.name + " tasarımını seç");
      $$("[data-goto]").forEach(function (b) { b.classList.toggle("is-liked", b.getAttribute("data-goto") === choice); });
    }
  }

  document.addEventListener("click", function (e) {
    var like = e.target.closest("[data-like]");
    if (like) {
      var id = like.getAttribute("data-like");
      setChoice(currentChoice() === id ? null : id);
    }
    if (e.target.closest("[data-clear]")) setChoice(null);
  });

  /* ---------- Canlı ön izleme ---------- */
  var state = { id: null, name: "", device: "desktop", presenting: false, viaFs: false };
  var frames = {};
  var screen = $("#screen"), device = $("#device"), stage = $("#stage"), loading = $("#loading");

  function renderToolbarConcepts() {
    $("#tbConcepts").innerHTML = CONCEPTS.map(function (c) {
      return '<button class="tb-btn tb-concept" type="button" data-goto="' + c.id + '" aria-pressed="false" title="' + esc(c.name) + '"><span class="tb-name">' + esc(c.name) + '</span><span class="tb-short" aria-hidden="true">' + c.no + "</span></button>";
    }).join("");
  }

  function frameFor(c) {
    if (frames[c.id]) return frames[c.id];
    var f = document.createElement("iframe");
    f.className = "site-frame";
    f.title = c.name + " — web sitesi ön izlemesi";
    f.src = c.url;
    f.setAttribute("data-id", c.id);
    f.addEventListener("load", function () {
      f.classList.add("is-loaded");
      if (state.id === c.id) loading.classList.remove("is-on");
    });
    screen.appendChild(f);
    frames[c.id] = f;
    return f;
  }

  function show(id, deviceName) {
    var c = byId(id) || CONCEPTS[0];
    state.id = c.id; state.name = c.name;
    if (deviceName && DEVICES.hasOwnProperty(deviceName)) state.device = deviceName;
    home.hidden = true; viewer.hidden = false;
    document.body.classList.add("is-viewing");
    document.title = c.name + " — Diş Hekimi Uğur Güleç";

    var f = frameFor(c);
    Object.keys(frames).forEach(function (k) { frames[k].classList.toggle("is-active", k === c.id); });
    loading.classList.toggle("is-on", !f.classList.contains("is-loaded"));

    $$("[data-goto]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-goto") === c.id)); });
    $$("[data-device]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-device") === state.device)); });
    $("#btnNewTab").href = c.url;
    $("#btnNewTab").setAttribute("aria-label", c.name + " web sitesini ayrı sekmede aç");
    $("#tbStatus").textContent = "";
    renderChoice();
    layout();
    // Arka planda diğer iki siteyi de hazırla → geçişler anlık olsun
    setTimeout(function () { CONCEPTS.forEach(frameFor); }, 900);
  }

  function goHome() {
    viewer.hidden = true; home.hidden = false;
    document.body.classList.remove("is-viewing");
    document.title = "Diş Hekimi Uğur Güleç — Web Sitesi Tasarım Sunumu";
    if (state.presenting) exitPresent();
    state.id = null;
    renderChoice();
  }

  /* Cihaz modları: iframe GERÇEK viewport genişliğine (820 / 390 px) ayarlanır, site kendi
     responsive düzenine geçer. Alan yetmezse cihaz çerçevesi orantılı küçültülür. */
  function layout() {
    if (viewer.hidden) return;
    var pad = state.device === "desktop" ? 0 : (window.innerWidth < 600 ? 10 : 28);
    var sw = stage.clientWidth, sh = stage.clientHeight;
    device.setAttribute("data-device", state.device);
    var d = DEVICES[state.device];
    if (!d) {
      device.style.width = sw + "px"; device.style.height = sh + "px";
      device.style.transform = "none"; device.style.left = "0"; device.style.top = "0";
      device.removeAttribute("data-scaled");
      return;
    }
    var scale = Math.min(1, (sw - pad * 2) / d.w);
    var h = Math.min(d.h, Math.floor((sh - pad * 2) / scale));
    device.style.width = d.w + "px";
    device.style.height = h + "px";
    device.style.left = Math.round((sw - d.w * scale) / 2) + "px";
    device.style.top = pad + "px";
    device.style.transform = scale < 1 ? "scale(" + scale.toFixed(4) + ")" : "none";
    if (scale < 1) device.setAttribute("data-scaled", Math.round(scale * 100) + "%"); else device.removeAttribute("data-scaled");
  }
  window.addEventListener("resize", layout);

  /* ---------- Tam ekran sunum modu ---------- */
  var root = document.documentElement;
  var fsSupported = !!(document.fullscreenEnabled && root.requestFullscreen);
  function enterPresent() {
    state.presenting = true;
    document.body.classList.add("is-presenting");
    $("#btnExit").hidden = false;
    if (fsSupported) {
      state.viaFs = true;
      root.requestFullscreen().catch(function () { state.viaFs = false; layout(); });
    }
    requestAnimationFrame(layout);
  }
  function exitPresent() {
    state.presenting = false;
    document.body.classList.remove("is-presenting");
    $("#btnExit").hidden = true;
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    state.viaFs = false;
    requestAnimationFrame(layout);
  }
  document.addEventListener("fullscreenchange", function () {
    // Tarayıcının kendi Esc / çıkış hareketi → sunum modunu da kapat
    if (!document.fullscreenElement && state.presenting && state.viaFs) exitPresent();
    layout();
  });
  $("#btnPresent").addEventListener("click", enterPresent);
  $("#btnExit").addEventListener("click", exitPresent);
  if (!fsSupported) {
    // Desteklemeyen tarayıcılarda (örn. iOS Safari) CSS tabanlı sunum modu
    $("#btnPresent").setAttribute("aria-label", "Sunum modu (araç çubuğunu gizle)");
    $("#btnPresent").title = "Sunum modu";
  }
  // Çıkış düğmesi sunum sırasında fare/dokunma ile belirginleşir
  var idleTimer;
  ["mousemove", "touchstart"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (!state.presenting) return;
      document.body.classList.add("show-exit");
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { document.body.classList.remove("show-exit"); }, 2600);
    }, { passive: true });
  });

  /* ---------- Araç çubuğu ---------- */
  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-goto]");
    if (g) { location.hash = "#/onizleme/" + g.getAttribute("data-goto") + (state.device !== "desktop" ? "/" + state.device : ""); return; }
    var dv = e.target.closest("[data-device]");
    if (dv) { location.hash = "#/onizleme/" + state.id + (dv.getAttribute("data-device") !== "desktop" ? "/" + dv.getAttribute("data-device") : ""); }
  });
  $("#btnLike").addEventListener("click", function () {
    var was = currentChoice() === state.id;
    setChoice(was ? null : state.id);
    $("#tbStatus").textContent = was ? "Seçim kaldırıldı" : "Seçiminiz kaydedildi";
    clearTimeout($("#tbStatus")._t);
    $("#tbStatus")._t = setTimeout(function () { $("#tbStatus").textContent = ""; }, 2600);
  });

  document.addEventListener("keydown", function (e) {
    if (viewer.hidden) return;
    if (e.key === "Escape" && state.presenting && !state.viaFs) { exitPresent(); return; }
    if (e.target.closest("input, textarea")) return;
    var n = { "1": "noir", "2": "modern", "3": "signature" }[e.key];
    if (n && !e.ctrlKey && !e.metaKey && !e.altKey) location.hash = "#/onizleme/" + n + (state.device !== "desktop" ? "/" + state.device : "");
  });

  /* ---------- Yönlendirme (#/  ·  #/onizleme/<tasarım>[/<cihaz>]) ---------- */
  function route() {
    var m = location.hash.match(/^#\/onizleme\/([a-z]+)(?:\/([a-z]+))?/);
    if (m && byId(m[1])) show(m[1], m[2] || "desktop");
    else goHome();
  }
  window.addEventListener("hashchange", route);

  renderConcepts();
  renderToolbarConcepts();
  renderChoice();
  route();
})();
