/*
 * ORTAK METİN İÇERİKLERİ — üç tasarımda da aynı bilgilendirme içerikleri kullanılır.
 * Her tasarım bu verileri kendi düzeniyle gösterir.
 *
 * Metinler geneldir: tedavi garantisi, başarı oranı, süre/fiyat taahhüdü veya kişisel
 * tıbbi tavsiye içermez. Hekimin kendi sözleri gibi yazılmamıştır; yayından önce hekim
 * tarafından gözden geçirilecektir.
 */
(function () {
  "use strict";

  window.CLINIC_CONTENT = {
    services: [
      {
        icon: "tooth",
        title: "Estetik Diş Hekimliği",
        text: "Dişlerin rengi, biçimi ve gülüşün genel görünümüyle ilgili tedaviler. Hangi uygulamanın uygun olduğu muayeneden sonra konuşulur."
      },
      {
        icon: "implant",
        title: "İmplantoloji",
        text: "Eksik dişlerin yerine çene kemiğine yerleştirilen implantlarla yapılan tedaviler. İmplantın uygun olup olmadığı muayene ve röntgenle değerlendirilir."
      },
      {
        icon: "exam",
        title: "Muayene ve Planlama",
        text: "İlk görüşmede ağız içi muayene yapılır, gerekirse röntgen istenir. Sonrasında tedavi seçenekleri ve hangi sırayla ilerleneceği anlatılır."
      },
      {
        icon: "shield",
        title: "Ağız ve Diş Sağlığı",
        text: "Düzenli kontrol ve evde doğru bakım, ağız sağlığını korumanın en temel yolu."
      }
    ],

    tips: [
      {
        title: "Günde iki kez fırçalayın",
        text: "Sabah ve gece yatmadan önce, iki dakika kadar. Florürlü bir macun yeterli."
      },
      {
        title: "Diş aralarını atlamayın",
        text: "Fırçanın ulaşamadığı aralar için günde bir kez diş ipi ya da ara yüz fırçası kullanın."
      },
      {
        title: "Kontrolü ertelemeyin",
        text: "Bir şikâyetiniz olmasa da düzenli kontrol önemlidir. Ne sıklıkla gelmeniz gerektiği muayenede belirlenir."
      },
      {
        title: "Şekerli ve asitli içeceklere dikkat",
        text: "Özellikle öğün aralarında sık tüketildiğinde dişlere zarar verebilir."
      },
      {
        title: "Fırçanızı yenileyin",
        text: "Kılları açıldığında ya da üç ayda bir."
      },
      {
        title: "Belirtileri beklemeye almayın",
        text: "Diş eti kanaması, hassasiyet ya da ağrı varsa geçmesini beklemeden bir diş hekimine görünün."
      }
    ],

    faq: [
      {
        q: "Randevu nasıl alabilirim?",
        a: "Telefonla arayabilir ya da e-posta gönderebilirsiniz. Numara ve adres iletişim bölümünde."
      },
      {
        q: "Klinik nerede?",
        a: "Adıyaman, Siteler Mahallesi, Kavi Caddesi No:48/A. Polis Amca Ortaokulu'nun yaklaşık 100 metre doğusunda. Haritada görmek için yol tarifi bağlantısını kullanabilirsiniz."
      },
      {
        q: "İmplant herkese yapılabilir mi?",
        a: "Her zaman değil. Genel sağlık durumu ve çene kemiğinin yapısı belirleyicidir; uygun olup olmadığı muayene ve röntgenle anlaşılır."
      },
      {
        q: "Estetik diş hekimliği neleri kapsar?",
        a: "Dişlerin rengi, şekli ve dizilişiyle ilgili farklı uygulamaları. Hangisinin size uygun olduğu muayeneden sonra konuşulur."
      },
      {
        q: "Ne sıklıkla kontrole gitmeliyim?",
        a: "Kişiden kişiye değişir. Size uygun aralık, ağız sağlığınıza bakılarak muayenede belirlenir."
      },
      {
        q: "Çalışma saatleri nedir?",
        a: "Güncel saatler ve randevu durumu için lütfen telefonla arayın."
      }
    ]
  };
})();
