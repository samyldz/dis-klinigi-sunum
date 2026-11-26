/*
 * ORTAK KLİNİK VERİLERİ — üç tasarım da bu dosyayı kullanır.
 * Kaynak: references/kartvizit-on.png ve references/logo.png (görsel olarak doğrulandı).
 *
 * KURAL: Burada yalnızca doğrulanmış bilgiler yer alır. Çalışma saatleri, özgeçmiş,
 * hasta yorumu, başarı oranı, kampanya vb. bilgiler hekimden teyit alınmadan EKLENMEZ.
 */
(function () {
  "use strict";

  var address = {
    line1: "Siteler Mah. Kavi Caddesi No:48/A",
    landmark: "Polis Amca Ortaokulu 100 m doğusu",
    city: "Adıyaman"
  };

  var mapsQuery = address.line1 + ", " + address.city;

  window.CLINIC = {
    doctor: {
      name: "Uğur Güleç",
      title: "Diş Hekimi",
      // Unvan kısaltması (Dt./Dr.) kullanılmaz; kartvizitteki ifade esas alınır.
      displayName: "Diş Hekimi Uğur Güleç",
      // Logodaki ibare (logo.png): hekimin kendi kurumsal kimliğinde yer alıyor.
      focus: "Estetik Diş Hekimliği & İmplantoloji"
    },
    contact: {
      phoneDisplay: "0551 060 34 46",
      phoneHref: "tel:+905510603446",
      email: "dt.ugur.gulec@gmail.com",
      emailHref: "mailto:dt.ugur.gulec@gmail.com"
    },
    address: {
      line1: address.line1,
      landmark: address.landmark,
      city: address.city,
      cityUpper: "ADIYAMAN",
      full: address.line1 + " (" + address.landmark + ") " + address.city,
      // Ücretsiz Google Maps arama bağlantısı (API anahtarı gerekmez)
      mapsHref: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery)
    },
    // Doğrulanmamış bilgiler için kullanılan nötr ifadeler
    notes: {
      hours: "Çalışma saatleri ve randevu için lütfen telefonla arayın.",
      imagery: "Sitedeki klinik fotoğrafları temsilidir, kliniğe ait değildir.",
      medical: "Buradaki bilgiler geneldir ve muayenenin yerini tutmaz. Yayından önce hekim tarafından gözden geçirilecektir.",
      demo: "Bu sayfa bir tasarım demosudur."
    }
  };
})();
