/* SIGNATURE BOUTIQUE — etkileşimler (Vanilla JS). Noir ve Modern'den bağımsız kopya;
   burada yapılan değişiklikler diğer tasarımları etkilemez. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // Ekran görüntüsü modu (tools/screenshots.ps1): ?shot=1&vh=941
  var params = new URLSearchParams(location.search);
  if (params.get("shot")) {
    document.documentElement.classList.add("is-shot");
    if (params.get("vh")) document.documentElement.style.setProperty("--hero-min", params.get("vh") + "px");
  }

  var content = window.CLINIC_CONTENT || { services: [], tips: [], faq: [] };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /*
   * GALERİ — Bu tasarıma özel görsel listesi.
   * Şu an yalnızca bir temsili görsel var → tek büyük editoryal alan gösterilir.
   * Gerçek klinik fotoğrafları geldiğinde listeye eklemek yeterlidir; 2+ görselde
   * ızgara düzeni ve lightbox gezinmesi otomatik devreye girer.
   *   { src: "../assets/images/klinik-01.jpg", title: "Tedavi odası", representative: false }
   */
  var GALLERY = [
    { src: "../assets/images/signature-frame.jpg", title: "Örnek tedavi odası", representative: true, width: 772, height: 641 }
  ];
  var repLabel = function (g) { return g.representative ? "Temsili görsel" : ""; };

  /* ---------- İçerik render ---------- */
  function renderServices() {
    var el = $("#serviceGrid");
    if (!el) return;
    // Bento düzeni: ilk kart öne çıkan (lacivert, 2 satır), diğerleri beyaz
    // Revizyon (doğal tasarım): numara ve ikon yok — serif başlık + sade açıklama
    el.innerHTML = content.services.map(function (s) {
      return '<article class="svc reveal"><h3 class="svc__title">' + esc(s.title) + '</h3><p class="svc__text">' + esc(s.text) + "</p></article>";
    }).join("");
  }

  function renderTips() {
    var el = $("#tipList");
    if (!el) return;
    // Revizyon (doğal tasarım): broşür gibi akan metin — numara yok, başlık cümlenin başında
    el.innerHTML = content.tips.map(function (t) {
      return '<li class="note reveal"><p><strong>' + esc(t.title) + ".</strong> " + esc(t.text) + "</p></li>";
    }).join("");
  }

  function renderFaq() {
    var el = $("#faqList");
    if (!el) return;
    el.innerHTML = content.faq.map(function (f, i) {
      var id = "faq-" + i;
      return '<div class="acc-item reveal">' +
        '<h3><button class="acc-btn" id="' + id + '-btn" aria-expanded="false" aria-controls="' + id + '">' +
        "<span>" + esc(f.q) + '</span><span class="acc-icon" aria-hidden="true"><svg><use href="#i-plus"/></svg></span></button></h3>' +
        '<div class="acc-panel" id="' + id + '" role="region" aria-labelledby="' + id + '-btn"><div><p>' + esc(f.a) + "</p></div></div></div>";
    }).join("");

    el.addEventListener("click", function (e) {
      var btn = e.target.closest(".acc-btn");
      if (!btn) return;
      var item = btn.closest(".acc-item");
      var open = btn.getAttribute("aria-expanded") === "true";
      $$(".acc-item.is-open", el).forEach(function (other) {
        if (other !== item) {
          other.classList.remove("is-open");
          $(".acc-btn", other).setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("is-open", !open);
      btn.setAttribute("aria-expanded", String(!open));
    });
  }

  function renderGallery() {
    var el = $("#galleryGrid");
    if (!el || !GALLERY.length) return;
    var single = GALLERY.length === 1;
    el.classList.toggle("gallery-grid--single", single);
    el.innerHTML = GALLERY.map(function (g, i) {
      var rep = repLabel(g);
      var alt = g.title + (rep ? " (temsili görsel)" : "");
      return '<button class="g-item reveal" data-index="' + i + '" aria-label="' + esc(alt) + ' — büyüt">' +
        '<img src="' + esc(g.src) + '" alt="' + esc(alt) + '" loading="lazy"' +
        (g.width ? ' width="' + g.width + '" height="' + g.height + '"' : "") + ">" +
        '<span class="g-item__cap"><span><strong>' + esc(g.title) + "</strong>" +
        (rep ? "<small>" + esc(rep) + " — kliniğe ait değildir</small>" : "") + "</span>" +
        '<svg aria-hidden="true"><use href="#i-expand"/></svg></span></button>';
    }).join("") + (single
      ? '<p class="gallery__pending reveal">Kliniğin kendi fotoğrafları geldiğinde bu alan galeriye dönüşecek.</p>'
      : "");
    if (lb) lb.classList.toggle("lightbox--single", single);
    el.addEventListener("click", function (e) {
      var item = e.target.closest(".g-item");
      if (item) openLightbox(Number(item.getAttribute("data-index")), item);
    });
  }

  /* ---------- Kaydırma kilidi (iOS Safari dahil) ---------- */
  var lockedY = 0, lockCount = 0;
  function lockScroll(on) {
    var b = document.body;
    if (on) {
      if (lockCount++ > 0) return;
      lockedY = window.scrollY;
      b.style.position = "fixed";
      b.style.top = -lockedY + "px";
      b.style.left = "0";
      b.style.right = "0";
      b.style.width = "100%";
    } else {
      if (lockCount === 0 || --lockCount > 0) return;
      b.style.position = b.style.top = b.style.left = b.style.right = b.style.width = "";
      var html = document.documentElement, prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, lockedY);
      html.style.scrollBehavior = prev;
    }
  }

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lightboxImg"), lbCap = $("#lightboxCaption"), lbCount = $("#lightboxCount");
  var lbIndex = 0, lbReturnFocus = null;

  function showSlide(i) {
    lbIndex = (i + GALLERY.length) % GALLERY.length;
    var g = GALLERY[lbIndex];
    lbImg.src = g.src;
    lbImg.alt = g.title + (g.representative ? " (temsili görsel)" : "");
    lbCap.textContent = g.title;
    lbCount.textContent = GALLERY.length > 1 ? pad(lbIndex + 1) + " / " + pad(GALLERY.length) : "";
    var note = $("figcaption em", lb);
    if (note) note.hidden = !g.representative;
  }
  function openLightbox(i, trigger) {
    lbReturnFocus = trigger || document.activeElement;
    showSlide(i);
    lb.hidden = false;
    lockScroll(true);
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    $(".lightbox__close", lb).focus();
  }
  function closeLightbox() {
    lb.classList.remove("is-open");
    lockScroll(false);
    setTimeout(function () { lb.hidden = true; }, 300);
    if (lbReturnFocus) lbReturnFocus.focus({ preventScroll: true });
  }
  if (lb) {
    lb.addEventListener("click", function (e) {
      var action = e.target.closest("[data-lb]");
      if (action) {
        var a = action.getAttribute("data-lb");
        if (a === "close") closeLightbox();
        if (a === "prev") showSlide(lbIndex - 1);
        if (a === "next") showSlide(lbIndex + 1);
      } else if (e.target === lb) {
        closeLightbox();
      }
    });
    var touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX == null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50 && GALLERY.length > 1) showSlide(lbIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    });
  }

  /* ---------- Header & mobil menü ---------- */
  var header = $("#siteHeader");
  var toggle = $("#menuToggle");
  var menu = $("#mobileMenu");

  function onScroll() {
    // Menü/lightbox açıkken gövde kilitlidir (scrollY=0 görünür); sticky header'ın boyutu
    // değişmesin, yoksa kapanışta kaydırma konumu kayar.
    if (lockCount > 0) return;
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  }

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    if ((toggle.getAttribute("data-open") === "1") === open) return;
    toggle.setAttribute("data-open", open ? "1" : "0");
    header.classList.toggle("menu-open", open);
    lockScroll(open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
    } else {
      menu.classList.remove("is-open");
      setTimeout(function () { if (toggle.getAttribute("aria-expanded") === "false") menu.hidden = true; }, 350);
    }
  }

  if (toggle && menu) {
    // Mobil menüde odak döngüsü
    menu.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = $$("a, button", menu).concat([toggle]);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggle.focus(); }
    });
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      // Panel dışındaki karartılmış alana tıklayınca kapan
      if (e.target === menu) { setMenu(false); return; }
      var link = e.target.closest("a");
      if (!link) return;
      var href = link.getAttribute("href") || "";
      setMenu(false); // overflow kilidini kaldırır
      if (href.charAt(0) === "#") {
        var target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          history.replaceState(null, "", href);
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  // Tooltip: ESC ile gizlenebilir, fare çıkınca / odak gidince yeniden kullanılabilir
  $$(".icon-btn").forEach(function (btn) {
    var reset = function () { btn.classList.remove("tip-off"); };
    btn.addEventListener("mouseleave", reset);
    btn.addEventListener("blur", reset);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      $$(".icon-btn").forEach(function (btn) { btn.classList.add("tip-off"); });
      if (lb && !lb.hidden) closeLightbox();
      else if (toggle && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
    }
    if (lb && !lb.hidden) {
      if (e.key === "ArrowLeft") showSlide(lbIndex - 1);
      if (e.key === "ArrowRight") showSlide(lbIndex + 1);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1100 && toggle.getAttribute("aria-expanded") === "true") setMenu(false);
  });

  /* ---------- Aktif menü bağlantısı ---------- */
  function setupScrollSpy() {
    var links = $$('.main-nav a, .mobile-menu nav a');
    var ids = ["top", "hakkimizda", "hizmetler", "klinik", "sss", "iletisim"];
    // Bilgilendirme bölümü "Hizmetler" altında sayılır
    var alias = { bilgilendirme: "hizmetler" };
    var sections = $$("main > section[id]");

    function update() {
      var y = window.scrollY + window.innerHeight * 0.35;
      var current = "top";
      sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "iletisim";
      current = alias[current] || current;
      if (ids.indexOf(current) === -1) return;
      links.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- Reveal ---------- */
  function setupReveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el, i) {
      // Aynı grup içindeki öğelere kademeli gecikme
      var siblings = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [];
      var idx = siblings.indexOf(el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx * 90, 450) + "ms";
      io.observe(el);
    });
  }

  renderServices();
  renderTips();
  renderFaq();
  renderGallery();
  if (window.ClinicBind) window.ClinicBind();
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  setupScrollSpy();
  setupReveal();
})();
