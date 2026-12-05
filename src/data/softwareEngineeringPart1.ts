import type { SEChapter } from './softwareEngineeringTypes';

export const SE_CHAPTERS_PART1: SEChapter[] = [
  // ================= BÖLÜM 0 =================
  {
    id: 'se-ch-0',
    number: 0,
    title: 'Yazılım Mühendisliği Nedir?',
    subtitle: 'Yazılım krizi, program ile ürün farkı, yaşam döngüsü ve mühendislik etiği',
    overview:
      'Yüzlerce kişinin yıllarca üzerinde çalıştığı gerçek bir yazılım ürünü, bir hafta sonu yazılan küçük programdan neden temelden farklıdır? 1968 NATO konferansından 19 Temmuz 2024 kesintisine kadar yazılım mühendisliğini doğuran gerçekleri, 6 aşamalı yaşam döngüsünü ve ACM/IEEE etik ilkelerini Halı Saha Rezervasyon Uygulaması üzerinden inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-0-1',
        title: 'Yüzlerce Kişi, Tek Program',
        leadQuestion:
          'Bir hafta sonu yazılan küçük program ile yüzlerce mühendisin yıllarca geliştirdiği yazılım ürünü arasındaki dört temel fark nedir?',
        paragraphs: [
          'Tek kişiyle yazılan küçük bir mahalle halı saha listesi birkaç yüz satır kodla çalışabilir. Ancak bütün ülkedeki sahalara hizmet veren, telefon uygulaması, sunucusu, ödeme bağlantısı ve veritabanı bulunan bir sistem artık “program” değil, bir “yazılım ürünü”dür.',
          '1960’ların sonunda donanım hızla güçlenirken yazılım projeleri planlanan süreyi ve bütçeyi katlayarak aşmaya başladı. IBM’in OS/360 işletim sistemi yılda 50 milyon dolardan fazla maliyetle en az 5.000 kişi-yılı emek tüketti. 7–11 Ekim 1968’de Almanya’nın Garmisch kentinde toplanan NATO Bilim Komitesi konferansına bilerek kışkırtıcı bir ad seçildi: “Yazılım Mühendisliği”. Raporun editörlerinden Brian Randell’in vurguladığı gibi bu ad o gün olgunlaşmış bir mesleği değil, yazılım üretiminin de köklü mühendislik dalları gibi teori ve disipline dayanması gerektiği ihtiyacını anlatıyordu.',
          'Modern dünyada büyük yazılımların ölçeği çok daha büyüktür: 1991’den beri geliştirilen Linux çekirdeği 40 milyon satırı aşmıştır. Sadece 6.17 (28 Eylül 2025) ile 6.18 (30 Kasım 2025) sürümleri arasındaki 63 günde (9 haftada) 217 kurumdan 2.134 geliştirici 13.710 değişiklik birleştirmiştir.',
        ],
        table: {
          caption: 'Küçük Program ile Yazılım Ürünü Arasındaki Dört Temel Fark',
          headers: ['Fark Boyutu', 'Küçük Program', 'Yazılım Ürünü (Örn. Halı Saha Uygulaması)'],
          rows: [
            ['Büyüklük', 'Tek dosya, birkaç yüz satır', 'Mobil uygulama, sunucu, veritabanı, ödeme servisi — yüzlerce dosya'],
            ['Ekip', 'Tek yazılımcı', 'Aynı anda çalışan birden fazla geliştirici, testçi ve tasarımcı'],
            ['Ömür', 'Bir hafta veya bir dönem kullanılır', 'Yıllarca yaşar; kodu yazan ayrılır, yerine gelen başkası devralır'],
            ['Değişen İstek', 'Kurallar baştan sona sabittir', 'Her ay yeni kurallar eklenir (abonelik, kampanya, yeni iptal kuralı)'],
          ],
        },
        caseStudy: {
          title: '1968 NATO Garmisch Konferansı & IBM OS/360',
          yearOrDate: '7–11 Ekim 1968',
          summary:
            'OS/360 projesi 5.000’den fazla kişi-yılı emek yutarak yazılım krizinin simgesi oldu. Konferansta “yazılım mühendisliği” kavramı ilk kez uluslararası düzeyde tanımlandı.',
          engineeringLesson:
            'Büyük sistemler yalnızca kod yazma becerisiyle değil; planlama, mimari, test ve ekip koordinasyonu disipliniyle ayakta kalır.',
        },
      },
      {
        id: 'se-0-2',
        title: '19 Temmuz 2024, Yaşam Döngüsü ve Etik',
        leadQuestion:
          'Bir köprüdeki çatlak tek köprüyü etkilerken, bir yazılım hatası nasıl aynı sabah milyonlarca bilgisayarı durdurabilir?',
        paragraphs: [
          'Fiziksel bir köprü zamanla aşınır ama tek bir köprüdür; çatlak başka köprülere sıçramaz. Yazılım ise fiziksel olarak aşınmaz fakat sürekli değişir ve kopyalanması bedavadır. Bedava olan yalnızca kopya değildir: içindeki tek bir hata da aynı anda bütün kopyalara birebir taşınır.',
          'Yazılım mühendisliği bu riski yönetmek için işi altı aşamalı Yazılım Yaşam Döngüsü (SDLC) ile düzenler: Gereksinim → Tasarım → Gerçekleştirme (Kodlama) → Test → Kurulum → Bakım. Bir yanlış ne kadar geç yakalanırsa düzeltme bedeli o kadar katlanır. Örneğin Halı Saha uygulamasında “maça 6 saatten az kala iptalde kapora yanar” kuralı gereksinimde eksik bırakılırsa: gereksinim aşamasında 1 cümle değişir; tasarımda 2 kalem (cümle + çizim); kodlamadan sonra 4 kalem (cümle + çizim + kod + test); canlı kullanıcıda bulunursa 8 kalem (önceki 4 kaleme ek olarak geri verilmiş kaporalar, boş kalmış sahalar, şikâyet eden işletmeler ve her telefona yeni sürüm) gerekir.',
          'Bir hata milyonlarca insanı etkileyebildiği için mühendislik sorumluluğu kodun ötesine geçer. ACM ve IEEE Bilgisayar Topluluğu’nun ortak Yazılım Mühendisliği Etik Kodu sekiz ilke üzerine kuruludur (Kamu, Müşteri ve İşveren, Ürün, Muhakeme, Yönetim, Meslek, Meslektaşlar, Kişinin Kendisi) ve birinci ilke daima şudur: Kamu yararına uygun davranmak.',
        ],
        caseStudy: {
          title: 'CrowdStrike Falcon Güncelleme Kesintisi',
          yearOrDate: '19 Temmuz 2024',
          summary:
            'Hatalı bir yapılandırma dosyası güncellemesi aynı saatlerde dünya genelinde yaklaşık 8,5 milyon Windows bilgisayarını mavi ekrana düşürdü; uçuşlar, hastaneler ve bankalar durdu.',
          engineeringLesson:
            'Yazılımın kopyası bedava olduğundan test edilmemiş tek bir güncelleme küresel ölçekte anında arızaya dönüşür.',
        },
        keyPoints: [
          '6 Aşama: Gereksinim → Tasarım → Gerçekleştirme → Test → Kurulum → Bakım.',
          'Hata yakalama maliyeti aşamalar ilerledikçe 1 → 2 → 4 → 8 kalem şeklinde katlanır.',
          'ACM/IEEE Etik Kodu’nun ilk ve en üst ilkesi: Kamu yararına uygun davranmak.',
        ],
      },
    ],
    summaryPoints: [
      'Yazılım ürünü; büyüklük, ekip, uzun ömür ve sürekli değişen istekler bakımından basit programdan ayrılır.',
      '1968 NATO konferansı, yazılım geliştirmenin teorik temelli mühendislik disiplinine dönüşmesini başlattı.',
      'Kopyası bedava olan yazılımda tek hata milyonlarca cihaza yayılır; bu yüzden erken doğrulama ve etik sorumluluk yaşamsaldır.',
    ],
    questions: [
      {
        id: 'se-0-q1',
        number: 1,
        type: 'mcq',
        prompt: '1968’de Garmisch’teki NATO konferansının adı neden "yazılım mühendisliği" olarak seçildi?',
        options: [
          { key: 'A', text: 'Yazılım üretiminin de köklü mühendislik dalları gibi teoriye ve disipline dayanması gerektiğini vurgulamak için' },
          { key: 'B', text: 'Yazılım mühendisliğinin o yıllarda olgunlaşmış bir meslek olduğunu duyurmak için' },
          { key: 'C', text: 'İnşaat mühendislerinin yazılım projelerini yönetmeye başladığını göstermek için' },
          { key: 'D', text: 'NATO’nun askerî yazılım projelerine ortak bir ad vermek için' },
        ],
        correctKey: 'A',
        explanation:
          'Ad bilerek kışkırtıcı seçildi: yazılım üretiminin de köklü mühendislik dalları gibi teorik temellere ve uygulama disiplinine dayanması gerektiğini söylüyordu. Raporun editörlerinden Brian Randell’in dediği gibi ad o gün bir gerçeği değil, bir ihtiyacı anlatıyordu.',
      },
      {
        id: 'se-0-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Mahalledeki tek bir sahanın listesini tutan programı yazan kişi, programın başında yıllarca kendisi kalır. Bütün ülkedeki sahalara hizmet eden halı saha uygulamasında ise kodu yazan ekipten ayrılır, başkası devralır. Bu, program ile ürün arasındaki dört farktan hangisidir?',
        options: [
          { key: 'A', text: 'Büyüklük' },
          { key: 'B', text: 'Ekip' },
          { key: 'C', text: 'Değişen istek' },
          { key: 'D', text: 'Ömür' },
        ],
        correctKey: 'D',
        explanation:
          'Ürün bir hafta değil yıllarca yaşar; bu sürede kodu yazan gider, başkası devralır. Bu ömür farkıdır. Büyüklük parçaların sayısı, ekip aynı anda çalışan kişi sayısı, değişen istek ise her ay gelen yeni kurallardır.',
      },
      {
        id: 'se-0-q3',
        number: 3,
        type: 'mcq',
        prompt:
          'Halı saha uygulamasının yeni sürümü telefonlara ve sunucuya gönderiliyor. Bu, yaşam döngüsünün hangi aşamasıdır?',
        options: [
          { key: 'A', text: 'Gerçekleştirme' },
          { key: 'B', text: 'Kurulum' },
          { key: 'C', text: 'Bakım' },
          { key: 'D', text: 'Test' },
        ],
        correctKey: 'B',
        explanation:
          'Uygulamanın telefonlara ve sunucuya gitmesi kurulumdur. Kod gerçekleştirmede yazılır, testte denenir; bakım ise kurulumdan sonra yıllarca süren düzeltme ve değişikliklerdir.',
      },
      {
        id: 'se-0-q4',
        number: 4,
        type: 'mcq',
        prompt:
          'Bir köprüdeki çatlak tek bir köprüyü etkiler. Bir yazılımdaki hata ise 19 Temmuz 2024’te olduğu gibi milyonlarca bilgisayarı aynı anda etkileyebilir. Bu farkın nedeni hangisidir?',
        options: [
          { key: 'A', text: 'Yazılım zamanla köprüden daha hızlı aşınır.' },
          { key: 'B', text: 'Yazılımın her kopyası ayrı ayrı yazılır.' },
          { key: 'C', text: 'Yazılımın kopyası bedavadır ve içindeki hata her kopyaya aynen gider.' },
          { key: 'D', text: 'Köprü hiç değişmez, yazılım ise hiç güncellenmez.' },
        ],
        correctKey: 'C',
        explanation:
          'Yazılım aşınmaz; milyonuncu kopyası bedavadır. Bedava olan yalnız kopya değildir: içindeki hata da her kopyaya aynen gider. 19 Temmuz 2024’te aynı ayar dosyası aynı saatlerde her bilgisayara gitti.',
      },
      {
        id: 'se-0-q5',
        number: 5,
        type: 'input',
        prompt:
          'OS/360 için en az 5.000 kişi-yılı emek harcandı. Bu emek, 2.500 kişilik bir ekibin kaç yıllık bütün mesaisine eşittir? Sayıyı yaz.',
        placeholder: 'Örn: 2',
        acceptedAnswers: ['2'],
        displayAnswer: '2',
        explanation: 'Kişi-yılı, bir kişinin bir yıllık bütün mesaisidir. 5.000 kişi-yılı ÷ 2.500 kişi = 2 yıl.',
      },
      {
        id: 'se-0-q6',
        number: 6,
        type: 'input',
        prompt:
          'Linux çekirdeğinin 6.17 sürümü 28 Eylül 2025’te, 6.18 sürümü 30 Kasım 2025’te çıktı. İki sürüm arasında kaç hafta var? Sayıyı yaz.',
        placeholder: 'Örn: 9',
        acceptedAnswers: ['9'],
        displayAnswer: '9',
        explanation: '28 Eylül’den 30 Eylül’e 2 gün, ekimde 31, kasımda 30 gün: 2 + 31 + 30 = 63 gün. 63 ÷ 7 = 9 hafta.',
      },
      {
        id: 'se-0-q7',
        number: 7,
        type: 'input',
        prompt:
          'Halı saha uygulamasında iptal kuralı gereksinime eksik yazıldı. Bu yanlış kod yazıldıktan sonra bulunursa cümle, çizim, kod ve testler elden geçer. Kullanıcıda bulunursa listeye kaç kalem daha eklenir? Sayıyı yaz.',
        placeholder: 'Örn: 4',
        acceptedAnswers: ['4'],
        displayAnswer: '4',
        explanation:
          'Kullanıcıda bulunan yanlışın listesi 8 kalemdir: cümle, çizim, kod ve testlerin yanına geri verilmiş kaporalar, boş kalmış sahalar, şikâyet eden işletmeler ve her telefona yeni bir sürüm eklenir. 8 − 4 = 4.',
      },
      {
        id: 'se-0-q8',
        number: 8,
        type: 'mcq',
        prompt:
          'ACM ve IEEE Bilgisayar Topluluğu’nun ortak Yazılım Mühendisliği Etik Kodu’ndaki sekiz ilkeden ilki hangisidir?',
        options: [
          { key: 'A', text: 'Ürünü en yüksek kalitede yapmak' },
          { key: 'B', text: 'Kamu yararına uygun davranmak' },
          { key: 'C', text: 'Müşterinin ve işverenin çıkarını gözetmek' },
          { key: 'D', text: 'Meslektaşlarla adil davranmak' },
        ],
        correctKey: 'B',
        explanation:
          'Sekiz ilke kamu, müşteri ve işveren, ürün, muhakeme, yönetim, meslek, meslektaşlar ve kişinin kendisi üstünedir; ilki kamu yararına uygun davranmaktır.',
      },
    ],
  },

  // ================= BÖLÜM 1 =================
  {
    id: 'se-ch-1',
    number: 1,
    title: 'Süreç Modelleri',
    subtitle: 'Şelale (Waterfall), V-Modeli, Artımlı, Yinelemeli, Prototip ve Spiral Model',
    overview:
      'Bir yazılım projesi köprü gibi baştan sona sırayla mı yapılır, yoksa riskleri azaltarak tur tur mu büyütülür? Winston Royce’un 1970 makalesinden V-Modeli’ne, ISO 26262 otomotiv güvenliğinden Barry Boehm’un Spiral modeline tüm süreç modellerini karşılaştırıyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-1-1',
        title: 'Köprü Gibi mi? — Şelale (Waterfall) Modeli',
        leadQuestion:
          'Winston Royce 1970 makalesinde basamak basamak ilerleyen Şelale modelini kusursuz mu buldu?',
        paragraphs: [
          'Şelale (Waterfall) modeli işi yedi ardışık basamakta yürütür: Sistem Gereksinimleri → Yazılım Gereksinimleri → Analiz → Program Tasarımı → Kodlama → Test → İşletme. Güçlü yanı nettir: her aşama yazılı belge bırakır, hangi işin ne zaman biteceği baştan öngörülebilir.',
          'Zayıf yanı ise büyüktür: müşteri çalışan ürünü ancak en sonda görür. Eğer halı saha işletme sahibi bir yıl sonra “oyuncular sahayı bütün sezon her salı aynı saate tutar” derse, gereksinim, tasarım, kod ve test baştan açılır; süre ve maliyet %100’ü aşabilir.',
          'Yaygın kanının aksine Winston Royce 1970 IEEE WESCON makalesinde yalın şelaleyi önermedi. Çizimin altına açıkça “Bu fikre inanıyorum, ama böyle uygulanması riskli ve başarısızlığa davetiye çıkarıyor” yazıp beş ek önerdi: işi iki kez yap (30 ay sürecek proje için yaklaşık 10 aylık küçük prova), tasarımı baştan belgele, testi planla, müşteriyi işin içine kat.',
        ],
      },
      {
        id: 'se-1-2',
        title: 'Test Ne Zaman Yazılır? — V-Modeli',
        leadQuestion:
          'Şelale sırasını bozmadan eksik bir gereksinimi daha tek satır kod yazmadan nasıl yakalarsın?',
        paragraphs: [
          'V-Modeli, Şelale’nin iki kol hâlinde bükülmüş sürümüdür: sol kolda aşağı doğru tasarım yapılırken aynı seviyedeki testler de o anda yazılır; sağ kolda yukarı çıkarken bu testler çalıştırılır.',
          'Seviye eşleşmeleri kesindir: Gereksinim ↔ Kabul Testi, Mimari ↔ Entegrasyon Testi, Birim Tasarımı ↔ Birim Testi. Örneğin `kaporaIadeMi(kalanSaat)` metodunun birim testi daha kodlama başlamadan yazıldığı için, iptal süresi gereksinimde unutulduysa eksik hemen yakalanır. Bu titizlik nedeniyle V-Modeli, otomotiv güvenliği standardı ISO 26262 gibi hata toleransı sıfır alanlarda tercih edilir.',
        ],
        codeSnippet: {
          title: 'V-Modeli Birim Tasarımı & İptal Kuralı (Java)',
          subtitle: 'Kural: kalanSaat ≥ 6 ise iade edilir, 6 saatten az ise kapora yanar',
          languageId: 'java',
          code: `boolean kaporaIadeMi(int kalanSaat) {
    return kalanSaat >= 6;
}

// Sol kolda (koddan önce) tasarlanan birim test vakaları:
// kaporaIadeMi(6) -> true  (tam sınırda iade)
// kaporaIadeMi(5) -> false (kapora yanar)
// kaporaIadeMi(8) -> true  (iade edilir)`,
          expectedOutput: 'kalanSaat = 5 için false (kapora yanar)',
        },
      },
      {
        id: 'se-1-3',
        title: 'Tek Seferde mi? — Artımlı, Yinelemeli, Prototip ve Spiral',
        leadQuestion:
          'İsteklerin baştan net olmadığı bir projede en büyük riski batmadan önce nasıl sınarsın?',
        paragraphs: [
          'Artımlı (Incremental) geliştirme ürünü çalışır dilimler hâlinde teslim eder: 1. sürümde saat listeleme ve rezervasyon, 2. sürümde kapora ödeme, 3. sürümde maç hatırlatma. Yinelemeli (Iterative) geliştirme ise aynı parçayı turdan tura iyileştirir: önce kaba saat listesi, ikinci turda haftalık takvim, üçüncü turda saha fotoğrafları.',
          'Prototip iki türlüdür: Atılan (Throwaway) prototip müşteriye ekranı gösterip gereksinimi netleştirdikten sonra kenara konur ve asıl ürün baştan temiz yazılır; Büyütülen (Evolutionary) prototip ise giderek asıl ürüne dönüşür.',
          'Barry Boehm’un 1986’da ortaya koyduğu Spiral Model, her turda dört adımdan geçer: (1) Hedefi belirle, (2) Riskleri bul ve azalt, (3) Geliştir ve dene, (4) Sonraki turu planla. Her turda önce projeyi en çok batırabilecek risk çözülür — örneğin halı saha projesinde en büyük belirsizlik ödeme servisi entegrasyonu ise ilk turda tüm ekranlar değil yalnızca kapora ödemesi denenir.',
        ],
        table: {
          caption: 'Süreç Modelleri Karşılaştırması',
          headers: ['Model', 'Çalışma Biçimi', 'Güçlü Yanı', 'Ne Zaman Seçilir?'],
          rows: [
            ['Şelale', 'Tek seferde ardışık 7 basamak', 'Güçlü belge ve öngörülebilirlik', 'Gereksinimler baştan %100 net ve sabitse'],
            ['V-Modeli', 'Sol kolda tasarım+test yazımı, sağda koşum', 'Eksik gereksinim koddan önce yakalanır', 'Otomotiv (ISO 26262), medikal, havacılık'],
            ['Artımlı / Yinelemeli', 'Dilim dilim teslim veya tur tur iyileştirme', 'Erken geri bildirim, düşük sürpriz', 'Kullanıcı arayüzü ve kurallar zamanla netleşiyorsa'],
            ['Spiral (Boehm)', '4 adımlı risk odaklı turlar', 'En büyük riski en başta ucuzca dener', 'Yüksek teknik/mali riskli büyük projeler'],
          ],
        },
      },
    ],
    summaryPoints: [
      'Royce yalın şelaleyi riskli buldu; işi iki kez yapmak (30 ayda ~10 ay prova) ve müşteriyi sürece katmak dâhil 5 ek önerdi.',
      'V-Modeli’nde testler sol kolda tasarımla birlikte yazılır; Gereksinim↔Kabul, Mimari↔Entegrasyon, Birim↔Birim eşleşir.',
      'Spiral Model her turda önce en büyük riski azaltır; istekler belirsizleştikçe Şelale’den Yinelemeli/Spiral/Çevik yaklaşıma geçilir.',
    ],
    questions: [
      {
        id: 'se-1-q1',
        number: 1,
        type: 'mcq',
        prompt: 'Winston Royce 1970 makalesinde basamak basamak ilerleyen modeli nasıl değerlendirdi?',
        options: [
          { key: 'A', text: 'Kusursuz buldu ve olduğu gibi uygulanmasını önerdi.' },
          { key: 'B', text: 'Tamamen yanlış buldu ve kullanılmamasını istedi.' },
          { key: 'C', text: 'Fikre inandı, ama yalın hâliyle uygulanmasını riskli buldu ve beş ek önerdi.' },
          { key: 'D', text: 'Yalnız küçük programlar için uygun buldu.' },
        ],
        correctKey: 'C',
        explanation:
          'Royce çizimin altına "Bu fikre inanıyorum, ama böyle uygulanması riskli ve başarısızlığa davetiye çıkarıyor" diye yazdı; işi iki kez yapmak ve müşteriyi katmak gibi beş ek önerdi.',
      },
      {
        id: 'se-1-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Halı saha uygulaması şelale modeliyle yapıldı. Bir yıl sonra işletme sahibi, oyuncuların sahayı bütün sezon boyunca her salı aynı saate tuttuğunu ve bunun uygulamada olmadığını söyledi. Bu, şelale modelinin hangi zayıf yanından doğar?',
        options: [
          { key: 'A', text: 'Müşteri ürünü ancak en sonda görür.' },
          { key: 'B', text: 'Aşamalar belge bırakmaz.' },
          { key: 'C', text: 'Hangi işin ne zaman biteceği plana yazılamaz.' },
          { key: 'D', text: 'Kodlama, gereksinimden önce başlar.' },
        ],
        correctKey: 'A',
        explanation:
          'Şelalede müşteri çalışan ürünü ancak en sonda görür; eksik gereksinim de o zaman ortaya çıkar ve gereksinim, tasarım, kod ve test yeniden açılır.',
      },
      {
        id: 'se-1-q3',
        number: 3,
        type: 'mcq',
        prompt: 'V modelinde mimari aşamasının karşısında hangi test durur?',
        options: [
          { key: 'A', text: 'Kabul testi' },
          { key: 'B', text: 'Birim testi' },
          { key: 'C', text: 'Entegrasyon testi' },
          { key: 'D', text: 'Gereksinim testi' },
        ],
        correctKey: 'C',
        explanation:
          'V modelinde aynı seviyedeki aşamalar eşleşir: gereksinim ↔ kabul testi, mimari ↔ entegrasyon testi, birim tasarımı ↔ birim testi.',
      },
      {
        id: 'se-1-q4',
        number: 4,
        type: 'input',
        prompt:
          'Halı saha uygulamasında kural şudur: maça 6 saatten az kala iptal edilirse kapora yanar. Bir oyuncu maça 5 saat kala iptal ediyor. Kaporası iade mi edilir, yanar mı? Tek sözcükle yaz.',
        placeholder: 'Örn: yanar',
        acceptedAnswers: ['yanar'],
        displayAnswer: 'yanar',
        explanation: 'Kural kalanSaat ≥ 6 ise iade, değilse kapora yanar der. 5 saat 6 saatten azdır, bu yüzden kapora yanar.',
      },
      {
        id: 'se-1-q5',
        number: 5,
        type: 'input',
        prompt:
          'Royce’un "işi iki kez yap" önerisinde 30 ay sürecek bir iş için küçük prova yaklaşık kaç ayda yapılır? Sayıyı yaz.',
        placeholder: 'Örn: 10',
        acceptedAnswers: ['10'],
        displayAnswer: '10',
        explanation:
          'Royce önce bütün sürecin küçük bir provasının yapılmasını önerdi; 30 ay sürecek bir iş için yaklaşık 10 ay. Müşteriye teslim edilen ürün böylece aslında ikinci sürüm olur.',
      },
      {
        id: 'se-1-q6',
        number: 6,
        type: 'mcq',
        prompt: 'V modelinin şelaleye göre asıl kazancı nedir?',
        options: [
          { key: 'A', text: 'Müşteri çalışan ürünü ilk haftalarda görür.' },
          { key: 'B', text: 'Testler tasarımla birlikte yazıldığı için eksik bir gereksinim daha kod yazılmadan fark edilir.' },
          { key: 'C', text: 'Aşamalar sırayla ilerlemek zorunda kalmaz.' },
          { key: 'D', text: 'Testlere hiç gerek kalmaz, çünkü tasarım kanıtlanmış olur.' },
        ],
        correctKey: 'B',
        explanation:
          'V modelinde testler sol kolda, tasarımla birlikte yazılır, sağ kolda yalnız çalıştırılır. İptal süresi yazılmamışsa iptal testi de yazılamaz; eksik böylece kod yazılmadan bulunur.',
      },
      {
        id: 'se-1-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Rezervasyon ekranı önce kaba bir saat listesi olarak yapıldı; oyuncuların söylediklerine göre ikinci turda haftalık takvime döndü, üçüncü turda sahanın fotoğrafları eklendi. Bu hangi yaklaşımdır?',
        options: [
          { key: 'A', text: 'Şelale modeli' },
          { key: 'B', text: 'Atılan prototip' },
          { key: 'C', text: 'V modeli' },
          { key: 'D', text: 'Yinelemeli geliştirme' },
        ],
        correctKey: 'D',
        explanation:
          'Aynı parçanın turdan tura yeniden ele alınıp iyileştirilmesi yinelemeli geliştirmedir. Atılan prototipte ise ekranlar gösterildikten sonra kenara konur ve asıl ürün baştan yazılır.',
      },
      {
        id: 'se-1-q8',
        number: 8,
        type: 'mcq',
        prompt:
          'Halı saha uygulaması spiral modelle yapılıyor ve projeyi en çok batırabilecek belirsizlik ödeme servisi. İlk turda ne yapılır?',
        options: [
          { key: 'A', text: 'Bütün ekranlar tamamlanır, ödeme en sona bırakılır.' },
          { key: 'B', text: 'Yalnız kapora ödemesi denenir, ekranlar sonraki turlara kalır.' },
          { key: 'C', text: 'Bütün gereksinimler yazılıp onaylanmadan hiçbir şey denenmez.' },
          { key: 'D', text: 'Önce hatırlatma bildirimi yapılır, çünkü en kolay iş odur.' },
        ],
        correctKey: 'B',
        explanation:
          'Spiral modelde her turda önce en büyük risk çözülür; risk ödeme servisiyse ilk tur yalnız kapora ödemesini dener, ekranlar sonraya kalır.',
      },
    ],
  },

  // ================= BÖLÜM 2 =================
  {
    id: 'se-ch-2',
    number: 2,
    title: 'Çevik Yöntemler (Agile, Scrum & Kanban)',
    subtitle: 'Çevik Manifesto, XP, Scrum rolleri ve toplantıları, Kullanıcı Hikâyesi ve Kanban WIP',
    overview:
      'Altı ay kapalı kapılar ardında geliştirip sonunda müşterinin istemediği ürünü çıkarmak yerine iki haftalık çalışan dilimlerle ilerleyen Çevik (Agile) dünyayı; Scrum çerçevesini, Kullanıcı Hikâyelerini ve Kanban akış matematiğini öğreniyoruz.',
    labKind: 'kanban-flow',
    topics: [
      {
        id: 'se-2-1',
        title: 'Altı Ay Sonra — Çevik Manifesto ve XP',
        leadQuestion:
          'Çevik Manifesto belgeleri ve planlamayı tamamen reddeder mi?',
        paragraphs: [
          'Şubat 2001’de 17 yazılımcı Utah Snowbird’de buluşarak Çevik Manifesto’yu yayımladı. Manifesto dört değer çifti koyar ve hemen ardından kritik bir cümle ekler: “Sağdaki maddelerin de değeri vardır, ama biz soldakilere daha çok değer veriyoruz.” Yani belge ve plan çöpe atılmaz; fakat çalışan yazılım kapsamlı belgeden, değişime cevap vermek katı plana bağlı kalmaktan öne geçer.',
          'Manifestodan iki yıl önce (1999) Kent Beck’in ortaya koyduğu Aşırı Programlama (XP — Extreme Programming) bu kültürü teknik pratiklere döktü: çift programlama (pair programming), küçük sık sürümler ve test güdümlü geliştirme (TDD). Çeviklik plansızlık değildir; kısa aralıklarla yeniden planlama disiplinidir.',
        ],
        table: {
          caption: 'Çevik Manifesto’nun 4 Temel Değer Çifti',
          headers: ['Daha Çok Değer Verilen (Sol)', 'Değeri Olan Ama İkincil (Sağ)'],
          rows: [
            ['Bireyler ve etkileşimler', 'Süreçler ve araçlar'],
            ['Çalışan yazılım', 'Kapsamlı dokümantasyon'],
            ['Müşteriyle iş birliği', 'Sözleşme pazarlığı'],
            ['Değişime cevap vermek', 'Bir plana bağlı kalmak'],
          ],
        },
      },
      {
        id: 'se-2-2',
        title: 'İki Haftada Bir — Scrum Çerçevesi',
        leadQuestion:
          'Scrum’da sprint ortasında müşteriden yeni bir istek gelirse ekip ne yapar?',
        paragraphs: [
          'Temeli Takeuchi & Nonaka’nın 1986 makalesine dayanan ve Ken Schwaber ile Jeff Sutherland tarafından biçimlendirilen Scrum, genellikle 10 veya daha az kişiden oluşan ekiplere 3 net sorumluluk verir: Ürün Sahibi (Product Owner — neyin önce yapılacağına karar verir ve Ürün İş Listesini [Product Backlog] sıraya koyar), Scrum Master (kuralları ve engelleri gözetir), Geliştiriciler (nasıl yapılacağına karar verir ve ürünü inşa eder).',
          'İşler en fazla 1 ay (genellikle 2 hafta) süren Sprintlere bölünür. Sprint boyunca hedef değiştirilmez; yeni gelen istek Ürün İş Listesine eklenir ve sonraki sprintte sırasını bekler. Her sprint 4 buluşma içerir: Sprint Planlama, her gün 15 dakikalık Günlük Scrum (Daily), ürünün çalışır hâlde gösterildiği Sprint Gözden Geçirme (Review) ve ekibin kendi çalışma biçimini tartıştığı Geriye Bakış (Retrospective).',
          'Bitti Tanımı (Definition of Done) tavizsizdir: örneğin “kod gözden geçirildi, testler geçti, sunucuya kuruldu” maddelerinden biri bile eksikse iş bitmiş sayılmaz ve Sprint Gözden Geçirmede gösterilmez.',
        ],
      },
      {
        id: 'se-2-3',
        title: 'Bir Kart, Bir Pano — Kullanıcı Hikâyesi ve Kanban',
        leadQuestion:
          'Aynı hızla çalışan bir Kanban ekibi, açık iş (WIP) sınırını 12’den 4’e düşürürse bir kart ne kadar hızlı biter?',
        paragraphs: [
          'Kullanıcı Hikâyesi (User Story) ihtiyacı kullanıcının gözünden tek cümlede yazar: “Bir oyuncu olarak boş saatleri görmek istiyorum, böylece telefonla aramadan rezervasyon yaparım.” Hikâyenin bittiğini anlamak için denenebilir Kabul Kriterleri (Acceptance Criteria) eklenir — “ekran güzel görünür” değil, “dolu saat gri görünür ve seçilemez”.',
          'Kökeni 1950’lerde Toyota üretim bandına dayanan Kanban’da sprint yoktur; iş panodaki sütunlardan (Yapılacak → Yapılıyor → İnceleme → Bitti) sürekli akar. Kilit kural Devam Eden İş (WIP) Sınırıdır: “Yapılıyor” sütununun sınırı 3 ise ve 3 kart varsa boşa çıkan kişi yeni kart çekmez, takılan kartı bitirmeye yardım eder.',
          'Little Yasası (Akış Formülü) matematiksel olarak kanıtlar: Ortalama Süre = Açık İş (WIP) ÷ Haftada Biten İş. Haftada 4 iş bitiren bir ekipte 12 açık kart varsa bir kart ortalama 12 ÷ 4 = 3 hafta bekler. WIP sınırı 4’e indirildiğinde ekip hiç hızlanmadan bir kartı ortalama 4 ÷ 4 = 1 haftada teslim eder.',
        ],
      },
    ],
    summaryPoints: [
      'Çevik Manifesto planı ve belgeyi reddetmez; çalışan yazılımı ve müşteri iş birliğini öne alır.',
      'Scrum’da Ürün Sahibi neyi, Geliştiriciler nasıl yapılacağını belirler; Retroda ekip ürünü değil kendi çalışma biçimini iyileştirir.',
      'Kanban’da WIP sınırı dolunca yeni iş başlatılmaz; Ortalama Süre = Açık İş ÷ Haftada Biten İş.',
    ],
    questions: [
      {
        id: 'se-2-q1',
        number: 1,
        type: 'mcq',
        prompt: 'Çevik Manifesto’ya göre aşağıdakilerden hangisi doğrudur?',
        options: [
          { key: 'A', text: 'Belge değersizdir, hiç yazılmamalıdır' },
          { key: 'B', text: 'Plan yapılmaz, her gün yeniden karar verilir' },
          { key: 'C', text: 'Kapsamlı belge de değerlidir, ama çalışan yazılım daha değerlidir' },
          { key: 'D', text: 'Sözleşme pazarlığı müşteriyle iş birliğinden daha değerlidir' },
        ],
        correctKey: 'C',
        explanation:
          'Manifesto dört değerin her birinde soldakini daha değerli sayar ve hemen ardından "sağdakilerin de değeri var" der. Belge ve plan atılmaz; çalışan yazılım öne geçer.',
      },
      {
        id: 'se-2-q2',
        number: 2,
        type: 'input',
        prompt:
          'Halı saha ekibinde işletmenin isteklerini dinleyen, ürün iş listesini sıraya koyan ve neyin önce yapılacağına karar veren kişinin Scrum’daki sorumluluğunun adını yaz.',
        placeholder: 'Örn: ürün sahibi',
        acceptedAnswers: ['ürün sahibi', 'urun sahibi', 'product owner'],
        displayAnswer: 'ürün sahibi',
        explanation:
          'Neyin önce yapılacağına ürün sahibi (product owner) karar verir; en değerli iş listenin en üstüne konur. Scrum Master kuralları ve engelleri gözetir, nasıl yapılacağına geliştiriciler karar verir.',
      },
      {
        id: 'se-2-q3',
        number: 3,
        type: 'mcq',
        prompt: 'Sprintin sonundaki geriye bakış (retro) toplantısında ekip asıl neyi konuşur?',
        options: [
          { key: 'A', text: 'Kendi çalışma biçimini: neyin iyi gittiğini ve sonraki sprintte neyi değiştireceğini' },
          { key: 'B', text: 'Yapılan işi işletme sahibine çalışır hâlde göstermeyi' },
          { key: 'C', text: 'Ürün iş listesinin sırasını yeniden belirlemeyi' },
          { key: 'D', text: 'Gün içinde takılan işleri 15 dakikada gözden geçirmeyi' },
        ],
        correctKey: 'A',
        explanation:
          'Retroda ekip ürünü değil kendi çalışma biçimini konuşur. Yapılan işi göstermek sprint gözden geçirmenin, sırayı koymak ürün sahibinin, günlük durum ise 15 dakikalık günlük toplantının işidir.',
      },
      {
        id: 'se-2-q4',
        number: 4,
        type: 'mcq',
        prompt:
          '"Bir oyuncu olarak boş saatleri görmek istiyorum, böylece telefonla aramadan rezervasyon yaparım." hikâyesi için hangisi denenebilir bir kabul kriteridir?',
        options: [
          { key: 'A', text: 'Saat ekranı güzel görünür' },
          { key: 'B', text: 'Oyuncular uygulamayı sever' },
          { key: 'C', text: 'Saat listesi kullanışlı olur' },
          { key: 'D', text: 'Dolu saat gri görünür ve seçilemez' },
        ],
        correctKey: 'D',
        explanation:
          'Kabul kriteri, doğru mu yanlış mı olduğu denenerek görülebilen bir cümledir: dolu bir saati seçmeyi deneriz, seçilemiyorsa kriter sağlanmıştır. "Güzel", "kullanışlı" ya da "sever" özneldir.',
      },
      {
        id: 'se-2-q5',
        number: 5,
        type: 'mcq',
        prompt:
          'İki haftalık sprintin ilk haftasında işletme sahibi yeni bir istek getiriyor: takımı eksik kalan oyuncular uygulamadan oyuncu arayabilsin. Scrum’a göre ne olur?',
        options: [
          { key: 'A', text: 'Geliştiriciler sprint hedefini hemen bu isteğe göre değiştirir' },
          { key: 'B', text: 'İstek ürün iş listesine eklenir, ürün sahibi sıraya koyar; sprint hedefi değişmez' },
          { key: 'C', text: 'Scrum Master isteği reddeder, istek bir daha ele alınmaz' },
          { key: 'D', text: 'Sprint durdurulur ve hemen yenisi planlanır' },
        ],
        correctKey: 'B',
        explanation:
          'Sprint boyunca hedef değişmez. Yeni istek ürün iş listesine girer; ürün sahibi onu öteki işlerle birlikte sıraya koyar ve uygun görülürse sonraki sprint planlamada seçilir.',
      },
      {
        id: 'se-2-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Ekibin bitti tanımı: kodu bir başkası gözden geçirdi, testleri geçti, sunucuya kuruldu. "Kapora ödemek" işinin kodu gözden geçirildi ve testleri geçti, ama sunucuya kurulmadı. Sprint gözden geçirmede ne olur?',
        options: [
          { key: 'A', text: 'Testleri geçtiği için bitmiş sayılır ve gösterilir' },
          { key: 'B', text: 'Ürün sahibi isterse bitmiş sayılır' },
          { key: 'C', text: 'Bitmiş sayılmaz ve gösterilmez' },
          { key: 'D', text: 'Yarısı bittiği için yarım puanla gösterilir' },
        ],
        correctKey: 'C',
        explanation:
          'Bitti tanımındaki maddelerin hepsi sağlanmadıkça iş bitmiş sayılmaz; çalışıyor gibi görünse de sprint sonunda gösterilmez.',
      },
      {
        id: 'se-2-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Kanban panosunda "Yapılıyor" sütununun sınırı 3 ve sütunda 3 kart var. Bir geliştiricinin elindeki iş bitti. Kanban’a göre ne yapmalı?',
        options: [
          { key: 'A', text: 'Sütundaki takılan bir kartı bitirmeye yardım etmeli' },
          { key: 'B', text: '"Yapılacak" sütunundan yeni bir kart alıp başlatmalı' },
          { key: 'C', text: 'Sınırı 4’e çıkarıp yeni iş başlatmalı' },
          { key: 'D', text: 'Sprint bitene kadar beklemeli' },
        ],
        correctKey: 'A',
        explanation:
          'Sınır doluyken yeni iş başlatılmaz; boşa çıkan kişi takılan kartı bitirmeye yardım eder. Sınırı her dolduğunda büyütmek kuralı anlamsız kılar.',
      },
      {
        id: 'se-2-q8',
        number: 8,
        type: 'input',
        prompt:
          'Bir Kanban ekibi haftada ortalama 4 iş bitiriyor ve panoda aynı anda 12 açık iş var. Akış kararlıysa bir kart panoda ortalama kaç hafta geçirir? Yalnız sayıyı yaz.',
        placeholder: 'Örn: 3',
        acceptedAnswers: ['3'],
        displayAnswer: '3',
        explanation:
          'Kararlı akışta bir kartın panoda geçirdiği ortalama süre = Açık İş ÷ Haftada Biten İş = 12 ÷ 4 = 3 hafta.',
      },
    ],
  },

  // ================= BÖLÜM 3 =================
  {
    id: 'se-ch-3',
    number: 3,
    title: 'Gereksinim ve Kullanım Senaryoları',
    subtitle: 'İşlevsel/işlevsel olmayan gereksinimler, çıkarma teknikleri, SRS, Doğrulama/Geçerleme ve UML Use Case',
    overview:
      '“Hızlı olsun” bir gereksinim değil, ölçüsüz bir dilektir. Gereksinimleri nasıl çıkarıp tek anlamlı ve test edilebilir yazdığımızı, Mars Climate Orbiter kazasını, izlenebilirlik tablolarını ve UML Kullanım Senaryosu (Use Case) diyagramlarını inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-3-1',
        title: 'Hızlı Olsun — İşlevsel ve İşlevsel Olmayan Gereksinimler',
        leadQuestion:
          'Bir isteğin ölçüsüz bir dilek olmaktan çıkıp gerçek bir gereksinime dönüşmesi için ne gerekir?',
        paragraphs: [
          'İşlevsel (Functional) gereksinim sistemin NE yapacağını söyler (“Oyuncu boş saati seçip kapora ödeyerek rezervasyon yapar”). İşlevsel Olmayan (Non-Functional) gereksinim ise o işi NASIL yapacağını tanımlar: Performans, Güvenlik, Kullanılabilirlik, Ölçeklenebilirlik.',
          'İyi bir gereksinim dört ölçütü sağlar: (1) Ölçülebilir ve test edilebilir (“Cuma akşamı aynı anda 5.000 oyuncu saat ararken de isteklerin %95’inde 2 saniyenin altında açılır”), (2) Tek anlamlı (“maça yakın bir saatte” belirsizdir; “maçtan 3 saat önce” tek anlamlıdır), (3) Tutarlı, (4) Eksiksiz.',
        ],
      },
      {
        id: 'se-3-2',
        title: 'Söylenen ve Gereken — 4 Gereksinim Çıkarma Tekniği',
        leadQuestion:
          'Müşteri görüşmede hiç söz etmediği bir iş kuralını neden söylemez ve bunu nasıl yakalarsın?',
        paragraphs: [
          'Gereksinim çıkarırken tek bir yöntem yetmez; dört teknik birbirini tamamlar:',
          '• Görüşme: “Neden?” sorusuyla işin arkasındaki sebebi anlamak için kullanılır.\n• Gözlem: Müşterinin kendisi için sıradan olduğu için hiç dile getirmediği kuralları sahada izlerken yakalar (ör. yağmur yağınca açık sahadaki maçı kapalı sahaya taşımak veya her maçtan sonra 15 dakika temizlik boşluğu bırakmak).\n• Anket: Çok sayıda oyuncudan/işletmeden çoğunluğun tercihini toplar.\n• Prototip: İnsanlar ekranda kaba taslağı görünce unuttuğu ihtiyacı hatırlar (“sahayı ortadan bölüp iki yarım saha kiralamak”).',
        ],
      },
      {
        id: 'se-3-3',
        title: 'Yazılı Bir Kural — Mars Climate Orbiter, Doğrulama/Geçerleme ve SRS',
        leadQuestion:
          'Arayüz belgesi metrik birim yazdığı hâlde 327,6 milyon dolarlık uzay aracı Mars atmosferinde neden yandı?',
        paragraphs: [
          'Barry Boehm’un klasik ayrımı her yazılımcının ezberinde olmalıdır: Doğrulama (Verification) = “Ürünü doğru mu yapıyoruz?” (yazılı gereksinime ve belgeye uyuyor mu?), Geçerleme (Validation) = “Doğru ürünü mü yapıyoruz?” (kullanıcının gerçek işini görüyor mu?).',
          'Tüm gereksinimler ISO/IEC/IEEE 29148 standardına uygun SRS (Yazılım Gereksinimleri Belirtimi) belgesinde toplanır. Her gereksinim G–1, G–2 diye numaralanır ve İzlenebilirlik Tablosu (Traceability Matrix) ile tasarım, kod ve testlere bağlanır. Test hücresi boş kalan her gereksinim anında göze batar.',
        ],
        caseStudy: {
          title: 'NASA Mars Climate Orbiter Kazası',
          yearOrDate: '23 Eylül 1999',
          summary:
            'Arayüz belgesi itme verisini metrik newton-saniye (N·s) istemişti; yer yazılımı İngiliz birimi libre-kuvvet-saniye (lbf·s) üretti. 4,45 kat fark nedeniyle araç 226 km yerine 57 km’ye dalıp (80 km sınırının altında) 327,6 milyon dolarla birlikte yok oldu.',
          engineeringLesson:
            'Gereksinim belgede yazılıydı ancak uçtan uca doğrulama testi yapılmadığı için birim uyuşmazlığı canlı görevde felakete dönüştü.',
        },
      },
      {
        id: 'se-3-4',
        title: 'Rezervasyon Yap — UML Kullanım Senaryosu (Use Case)',
        leadQuestion:
          'UML Use Case diyagramında «include» ile «extend» oklarının farkı ve yönü nedir?',
        paragraphs: [
          'UML Kullanım Senaryosu Diyagramı sistemin dışından bakarak Aktörleri (Oyuncu, İşletme, Ödeme Servisi), Sistem Sınırını (dikdörtgen çerçeve) ve işleri (elipsler) gösterir.',
          '• «include» (İçerme): Her seferinde zorunlu yapılan ortak alt iştir; ok temel senaryodan içerilen senaryoya gider (“Rezervasyon yap” ──«include»──▶ “Kapora öde”; “Rezervasyonu iptal et” ──«include»──▶ “Kapora durumunu hesapla”).\n• «extend» (Genişletme): Yalnız belirli bir koşulda isteğe bağlı devreye giren ek iştir; ok ek senaryodan temel senaryoya çizilir.\n• Senaryo Metni: Ön koşul, numaralı Ana Akış (ör. 6 adım), dallanan Alternatif Akışlar (3a saat dolmuş, 5a kapora reddedildi) ve Son Koşuldan oluşur. Ana akış + her alternatif akış ayrı birer test durumudur.',
        ],
      },
    ],
    summaryPoints: [
      'İşlevsel gereksinim NE yapılacağını, işlevsel olmayan gereksinim NASIL (hız, güvenlik, ölçek) yapılacağını ölçülü sayılarla tanımlar.',
      'Gözlem söylenmeyen kuralları, prototip ise görünce hatırlanan ihtiyaçları ortaya çıkarır.',
      'Doğrulama = belgeye uygunluk (ürünü doğru yapmak); Geçerleme = ihtiyaca uygunluk (doğru ürünü yapmak).',
      'UML Use Case’te «include» her seferinde zorunlu, «extend» yalnızca koşula bağlı akıştır.',
    ],
    questions: [
      {
        id: 'se-3-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Halı saha uygulaması için şu gereksinim yazıldı: "Cuma akşamı aynı anda 5.000 oyuncu saat ararken de saat listesi isteklerin %95’inde 2 saniyenin altında açılır." Bu hangi tür gereksinimdir?',
        options: [
          { key: 'A', text: 'İşlevsel gereksinim' },
          { key: 'B', text: 'İşlevsel olmayan gereksinim' },
          { key: 'C', text: 'Gereksinim değil, ölçüsüz bir dilek' },
          { key: 'D', text: 'Kullanım senaryosu' },
        ],
        correctKey: 'B',
        explanation:
          'Cümle sistemin yeni bir iş yapmasını değil, var olan işi (saat listesini açmayı) nasıl yapacağını söylüyor: performans ve ölçeklenebilirlik, yani işlevsel olmayan gereksinim. Ölçüsü olduğu için dilek değildir.',
      },
      {
        id: 'se-3-q2',
        number: 2,
        type: 'input',
        prompt:
          'Gereksinim: "Saat listesi, isteklerin %95’inde 2 saniyenin altında açılır." Yük testinde 2.000 istek gönderiliyor. Gereksinimin karşılanmış sayılması için 2 saniyeyi en çok kaç istek aşabilir? Yalnız sayıyı yaz.',
        placeholder: 'Örn: 100',
        acceptedAnswers: ['100'],
        displayAnswer: '100',
        explanation:
          '2.000 isteğin %95’i 1.900 eder; en az 1.900 istek 2 saniyenin altında kalmalı. Geriye 2.000 − 1.900 = 100 istek kalır.',
      },
      {
        id: 'se-3-q3',
        number: 3,
        type: 'mcq',
        prompt: 'Aşağıdaki gereksinimlerden hangisi tek anlamlı değildir?',
        options: [
          { key: 'A', text: 'Maça 6 saatten az kala yapılan iptalde kapora yanar.' },
          { key: 'B', text: 'Hatırlatma maçtan 3 saat önce gönderilir.' },
          { key: 'C', text: 'Oyuncu en çok 3 saatlik rezervasyon yapabilir.' },
          { key: 'D', text: 'Hatırlatma maça yakın bir saatte gönderilir.' },
        ],
        correctKey: 'D',
        explanation:
          '"Yakın" herkese başka bir süre söyler: biri 1 saat, biri 1 gün anlar. Öteki üç cümlede süre sayıyla verildiği için tek anlamlıdır.',
      },
      {
        id: 'se-3-q4',
        number: 4,
        type: 'mcq',
        prompt:
          'Ekip bir cuma akşamı sahada bekliyor ve sahibin her maçtan sonra sahayı 15 dakika temizlettiğini, bu yüzden iki maç arasında boşluk bıraktığını görüyor. Görüşmede bundan hiç söz edilmemişti. Ekip gereksinimi hangi yolla buldu?',
        options: [
          { key: 'A', text: 'Görüşme' },
          { key: 'B', text: 'Anket' },
          { key: 'C', text: 'Gözlem' },
          { key: 'D', text: 'Prototip' },
        ],
        correctKey: 'C',
        explanation:
          'İşin yerinde nasıl yürüdüğünü izlemek gözlemdir. Gözlem, müşterinin kendisi için sıradan olduğu için hiç söylemediği şeyi ortaya çıkarır.',
      },
      {
        id: 'se-3-q5',
        number: 5,
        type: 'mcq',
        prompt:
          'Mars Climate Orbiter’ın soruşturma raporuna göre itme verisinin birimiyle ilgili durum hangisiydi?',
        options: [
          { key: 'A', text: 'Belge metrik birimi yazmıştı; yer programı uymadı ve bu uyum baştan sona denenmedi.' },
          { key: 'B', text: 'Arayüz belgesinde birim hiç yazılmamıştı.' },
          { key: 'C', text: 'Belge İngiliz birimini yazmıştı, seyir yazılımı yanlışlıkla metrik kullandı.' },
          { key: 'D', text: 'Birimler doğruydu; araç motor arızası yüzünden kayboldu.' },
        ],
        correctKey: 'A',
        explanation:
          'Arayüz belgesi newton-saniye istiyordu; yer programı libre-kuvvet-saniye yazdı ve seyir yazılımı itmeleri 4,45 kat küçük gördü. Eksik olan doğrulama testiydi.',
      },
      {
        id: 'se-3-q6',
        number: 6,
        type: 'input',
        prompt:
          'İzlenebilirlik tablosunda gereksinimlerin karşısına şu testler yazılmış: G–1: T–1; G–2: T–2 ve T–5; G–3: boş; G–4: T–3; G–5: boş; G–6: T–4. Kaç gereksinimin hiç testi yok? Yalnız sayıyı yaz.',
        placeholder: 'Örn: 2',
        acceptedAnswers: ['2'],
        displayAnswer: '2',
        explanation:
          'Test hücresi boş kalan G–3 ve G–5’tir: 2 gereksinim. İzlenebilirlik tablosu testi olmayan gereksinimleri hemen görünür kılar.',
      },
      {
        id: 'se-3-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Her iptalde sistem kaporanın geri verilip verilmeyeceğini hesaplar. Bu iş "Kapora durumunu hesapla" adlı ayrı bir senaryo olarak çizilecek. "Rezervasyonu iptal et" ile nasıl bağlanır?',
        options: [
          { key: 'A', text: '"Kapora durumunu hesapla"dan "Rezervasyonu iptal et"e «extend» oku' },
          { key: 'B', text: '"Rezervasyonu iptal et"ten "Kapora durumunu hesapla"ya «include» oku' },
          { key: 'C', text: '"Kapora durumunu hesapla"dan "Rezervasyonu iptal et"e «include» oku' },
          { key: 'D', text: 'İki senaryo arasına kalıtım çizgisi' },
        ],
        correctKey: 'B',
        explanation:
          'İş her iptalde zorunlu yapılıyor: bu içermedir («include») ve ok temel senaryodan içerilen senaryoya çizilir.',
      },
      {
        id: 'se-3-q8',
        number: 8,
        type: 'input',
        prompt:
          '"Rezervasyon yap" senaryosunda 3a (saat dolmuş) ve 5a (kapora reddedildi) akışlarına üçüncü bir alternatif akış eklendi: 6a, onay mesajı gönderilemezse. Ana akış ve her alternatif akış ayrı bir test durumu olacaksa en az kaç test durumu yazılır? Yalnız sayıyı yaz.',
        placeholder: 'Örn: 4',
        acceptedAnswers: ['4'],
        displayAnswer: '4',
        explanation: '1 ana akış + 3 alternatif akış (3a, 5a, 6a) = 4 test durumu.',
      },
    ],
  },

  // ================= BÖLÜM 4 =================
  {
    id: 'se-ch-4',
    number: 4,
    title: 'Alan Modeli (Domain Model)',
    subtitle: 'İsim/fiil çıkarma, kavramsal sınıf diyagramı, Bilgi Uzmanı kuralı ve CRC Kartları',
    overview:
      'Müşteriyle yapılan görüşme metinlerinden yazılımın sınıflarına nasıl ulaşırız? Gereksiz isimleri eleme kurallarını, çokluk (multiplicity) işaretlerini, Craig Larman’ın Bilgi Uzmanı ilkesini ve Kent Beck & Ward Cunningham’ın CRC kartlarını inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-4-1',
        title: 'Konuşmadan Sınıfa — İsim Çıkarma ve Kavramsal Sınıf Diyagramı',
        leadQuestion:
          'Metindeki 11 isimden neden yalnızca 4 tanesi alan modelinde kutu (kavram) olur?',
        paragraphs: [
          'Analiz “alanda hangi kavramlar var?” sorusunu yanıtlar; Tasarım ise “bu kavramları kodda nasıl kuracağız?” sorusunu çözer. Alan modeli analiz aşamasının çıktısıdır: kutularda yalnızca kavram adı ve öznitelikler durur; metotlar, Java veri tipleri veya erişim belirleyiciler (+ / −) çizilmez.',
          'Halı saha cümlelerinden çıkarılan 11 isim üç elemeden geçirilir: (1) Eşanlamlıları teke indir (“ödeme” ile “kapora” aynı paradır; müşterinin kullandığı “kapora” kalır), (2) Sistemin dışındakileri çıkar (“ödeme servisi” bizim yazmadığımız dış sistemdir), (3) Kendi alt bilgileri olmayan tek değerleri kavram değil öznitelik yap (“gün”, “başlangıç saati” Rezervasyon’un özniteliği olur). Geriye 4 temel kavram kalır: Oyuncu, Saha, Rezervasyon, Kapora.',
          'Kavramlar arasındaki bağlara çokluk (multiplicity) yazılır: bir sahanın hiç ya da birçok rezervasyonu olabildiği için Rezervasyon ucuna `0..*`, her rezervasyon tek sahada yapıldığı için Saha ucuna `1` yazılır.',
        ],
      },
      {
        id: 'se-4-2',
        title: 'Kim Karar Verir? — Bilgi Uzmanı ve CRC Kartları',
        leadQuestion:
          '“Bir saatin dolu olup olmadığını söylemek” ve “kaporanın yanıp yanmayacağını hesaplamak” hangi sınıflara verilmelidir?',
        paragraphs: [
          'Craig Larman’ın 1997’de formüle ettiği Bilgi Uzmanı (Information Expert) kuralı son derece yalındır: Bir işi yapma sorumluluğunu, o işi yapmak için gereken bilgiyi tutan sınıfa ver.',
          'Bir saatin dolu olup olmadığı sahanın rezervasyonlarından anlaşılır; kendi rezervasyonlarını tutan sınıf `Saha` olduğu için bu iş `Saha`nın sorumluluğudur. Kaporanın yanıp yanmayacağı ise maçın başlangıç saatine bağlıdır; o bilgi `Rezervasyon`da olduğu için `kaporaYanarMi` metodu `Rezervasyon` sınıfına yazılır.',
          '1989’da Kent Beck ve Ward Cunningham’ın geliştirdiği CRC Kartları (Class – Responsibility – Collaboration) sınıf tasarımını masada kağıt kartlarla denemeyi sağlar: üstte Sınıf adı, sol yarıda Sorumluluklar, sağ yarıda İş Birliği yaptığı diğer sınıflar yazılır.',
        ],
        codeSnippet: {
          title: 'Bilgi Uzmanı: Rezervasyon.kaporaYanarMi (Java)',
          subtitle: 'Maç saatini bilen Rezervasyon sınıfı kendi iptal kuralını hesaplar',
          languageId: 'java',
          code: `import java.time.Duration;
import java.time.LocalDateTime;

public class Rezervasyon {
    private static final Duration IPTAL_SINIRI = Duration.ofHours(6);
    private final LocalDateTime baslangic;

    public Rezervasyon(LocalDateTime baslangic) {
        this.baslangic = baslangic;
    }

    public boolean kaporaYanarMi(LocalDateTime iptalAni) {
        Duration kalan = Duration.between(iptalAni, baslangic);
        return kalan.compareTo(IPTAL_SINIRI) < 0;
    }
}`,
          expectedOutput: 'Maç 20.00, iptal 13.30 (6 sa 30 dk kaldı) → false (kapora yanmaz)',
        },
      },
    ],
    summaryPoints: [
      'Alan modeli kavram haritasıdır: metot, görünürlük işareti ve dil tipi içermez.',
      'İsim elemesinde eşanlamlılar (ödeme), dış sistemler (ödeme servisi) ve tek değerler (başlangıç saati) kutu olmaz.',
      'Bilgi Uzmanı kuralı gereği sorumluluk ilgili veriyi tutan sınıfa verilir; CRC kartları Sınıf, Sorumluluk ve İş Birliğini gösterir.',
    ],
    questions: [
      {
        id: 'se-4-q1',
        number: 1,
        type: 'mcq',
        prompt: 'Halı saha uygulamasının alan modelindeki Rezervasyon kutusunda aşağıdakilerden hangisi bulunmaz?',
        options: [
          { key: 'A', text: 'tarih' },
          { key: 'B', text: 'başlangıç saati' },
          { key: 'C', text: 'kaporaYanarMi metodu' },
          { key: 'D', text: 'süre (saat)' },
        ],
        correctKey: 'C',
        explanation:
          'Alan modeli kavram haritasıdır: kutularda yalnız öznitelikler durur. Metot, görünürlük işareti ve Java tipi çizilmez.',
      },
      {
        id: 'se-4-q2',
        number: 2,
        type: 'mcq',
        prompt: '"Ödeme servisi ödemeyi onaylar" cümlesindeki ödeme servisi alan modeline neden girmez?',
        options: [
          { key: 'A', text: 'Kaporanın ikinci adı olduğu için' },
          { key: 'B', text: 'Sistemin dışında kaldığı, onu biz yazmadığımız için' },
          { key: 'C', text: 'Yalnız bir değer olduğu için' },
          { key: 'D', text: 'Bir fiil olduğu için' },
        ],
        correctKey: 'B',
        explanation:
          'Ödeme servisi kaporayı tahsil eden dış bir sistemdir; onu biz yazmayız. Sistemin dışındaki varlık alan modelinden elenir.',
      },
      {
        id: 'se-4-q3',
        number: 3,
        type: 'mcq',
        prompt: '"Oyuncu kaporayı öder; ödeme servisi ödemeyi onaylar." Bu iki cümlede hangi isim, aynı şeyin ikinci adı olduğu için elenir?',
        options: [
          { key: 'A', text: 'kapora' },
          { key: 'B', text: 'oyuncu' },
          { key: 'C', text: 'ödeme servisi' },
          { key: 'D', text: 'ödeme' },
        ],
        correctKey: 'D',
        explanation: 'Ödeme ile kapora aynı paradır. Müşterinin kullandığı "kapora" kalır; "ödeme" elenir.',
      },
      {
        id: 'se-4-q4',
        number: 4,
        type: 'mcq',
        prompt: 'Aşağıdakilerden hangisi alan modelinde ayrı bir kavram değil, bir kavramın özniteliği olur?',
        options: [
          { key: 'A', text: 'başlangıç saati' },
          { key: 'B', text: 'Saha' },
          { key: 'C', text: 'Kapora' },
          { key: 'D', text: 'Oyuncu' },
        ],
        correctKey: 'A',
        explanation:
          'Başlangıç saati tek bir bilgidir (ör. 20.00); rezervasyonun özniteliği olur. Kapora ise kendi bilgilerine (tutar, ödeme anı, durum) sahip olduğu için kavramdır.',
      },
      {
        id: 'se-4-q5',
        number: 5,
        type: 'mcq',
        prompt:
          'Bir sahada birçok rezervasyon olabilir, hiç olmayabilir de. Saha ile Rezervasyon arasındaki çizginin Rezervasyon ucuna hangi çokluk yazılır?',
        options: [
          { key: 'A', text: '1' },
          { key: 'B', text: '0..1' },
          { key: 'C', text: '0..*' },
          { key: 'D', text: '1..*' },
        ],
        correctKey: 'C',
        explanation: 'Bir sahanın hiç ya da birçok rezervasyonu olabildiği için Rezervasyon ucuna 0..* yazılır.',
      },
      {
        id: 'se-4-q6',
        number: 6,
        type: 'mcq',
        prompt: 'Bilgi uzmanı kuralına göre "bir saatin dolu olup olmadığını söylemek" hangi sınıfın sorumluluğu olur?',
        options: [
          { key: 'A', text: 'Oyuncu' },
          { key: 'B', text: 'Saha' },
          { key: 'C', text: 'Kapora' },
          { key: 'D', text: 'Ödeme servisi' },
        ],
        correctKey: 'B',
        explanation:
          'İş, onu yapmak için gereken bilgiyi tutan sınıfa verilir. Kendi rezervasyonlarını bilen sınıf Saha olduğu için sorumluluk Saha’dadır.',
      },
      {
        id: 'se-4-q7',
        number: 7,
        type: 'input',
        prompt:
          'Bir CRC kartının üç alanı sınıf, sorumluluk ve bir alan daha. Kartın sağ yarısına yazılan bu üçüncü alanın adını yaz.',
        placeholder: 'Örn: iş birliği',
        acceptedAnswers: ['iş birliği', 'is birligi', 'işbirliği', 'isbirligi', 'collaboration'],
        displayAnswer: 'iş birliği',
        explanation:
          'CRC, Class-Responsibility-Collaboration’ın kısaltmasıdır: üstte sınıf adı, solda sorumluluklar, sağda iş birliği yaptığı sınıflar yazılır.',
      },
      {
        id: 'se-4-q8',
        number: 8,
        type: 'input',
        prompt:
          'Maç saat 20.00’de başlıyor ve oyuncu 13.30’da iptal ediyor. Rezervasyon sınıfındaki kaporaYanarMi metodu bu iptal anı için ne döndürür? Programın yazdığı değeri yaz.',
        placeholder: 'Örn: false',
        acceptedAnswers: ['false'],
        displayAnswer: 'false',
        explanation:
          'Maça 6 saat 30 dakika kalmıştır. Süre 6 saatlik IPTAL_SINIRI’ndan kısa olmadığı için metot false döndürür; kapora yanmaz.',
      },
    ],
  },

  // ================= BÖLÜM 5 =================
  {
    id: 'se-ch-5',
    number: 5,
    title: 'Yazılım Mimarisi',
    subtitle: 'Kalite özellikleri, 3 katmanlı mimari, MVC, Bileşen/Dağıtım diyagramları, Monolit vs Mikroservisler ve Conway Yasası',
    overview:
      'Mimari karar neden yazılımın en pahalı kararıdır? Erişilebilirlik SLA hesaplarını, 3 katmanlı mimari ve MVC’yi, UML Bileşen & Dağıtım diyagramlarını, Netflix ve Amazon Prime Video vaka analizlerini, mesaj kuyruklarını ve Conway Yasasını öğreniyoruz.',
    labKind: 'sla-architecture',
    topics: [
      {
        id: 'se-5-1',
        title: 'En Pahalı Karar — Kalite Özellikleri ve 3 Katmanlı Mimari',
        leadQuestion:
          '%99,9 ile %99,99 erişilebilirlik arasında yılda kaç saat kesinti farkı vardır?',
        paragraphs: [
          'Yazılım mimarisi, sistemin büyük yapı taşlarını ve bunların iletişim biçimini belirler; temel bir binanın kolonları gibi sonradan değiştirmesi en pahalı karardır. Mimariyi belirleyen dört kalite özelliği vardır: Ölçeklenebilirlik (artan yükü karşılama), Erişilebilirlik (sistemin ayakta kalma oranı), Güvenlik (yetkisiz erişimden koruma) ve Değiştirilebilirlik (bir değişikliğin kaç parçaya dokunduğu).',
          '365 günlük bir yılda 525.600 dakika vardır. %99,9 erişilebilirlik yılda 525,6 dakika (≈ 8 saat 46 dakika) kesintiye izin verirken, %99,99 erişilebilirlik bunu yılda yalnızca ~53 dakikaya indirir — ama yedekli sunucu maliyeti katlanır.',
          '3 Katmanlı Mimari sorumlulukları dikey ayırır: Sunum Katmanı (ekran/API), İş Mantığı Katmanı (kurallar — ör. kapora iptal sınırı), Veri Katmanı (veritabanı sorguları). İptal sınırı değiştiğinde yalnızca İş Mantığı katmanı değişir; sunum ve veri katmanı etkilenmez.',
        ],
      },
      {
        id: 'se-5-2',
        title: 'İş Nerede Yapılır? — İstemci-Sunucu, MVC, UML Bileşen/Dağıtım ve C4',
        leadQuestion:
          'Telefondaki saat listesi ekranı haftalık takvime dönüşürse MVC mimarisinde hangi parça hiç değişmez?',
        paragraphs: [
          'İstemci-Sunucu mimarisinde telefon veya tarayıcı (istemci) istek gönderir, sunucu kuralları işletip yanıtlar. Arayüz tarafında 1979’da Trygve Reenskaug (Xerox PARC) tarafından tasarlanan MVC (Model–Görünüm–Denetleyici) veriyi (Model) ekrandan (Görünüm) ayırır. Görünüm baştan tasarlansa bile veriyi tutan Model yerinde kalır.',
          'Mimariyi çizmek için iki UML diyagramı kullanılır: Bileşen Diyagramı yazılım parçalarını ve sundukları/gereksindikleri arayüzleri gösterir; Dağıtım (Deployment) Diyagramı ise her cihazı/sunucuyu 3B düğüm (`«device»`) olarak çizer, içine çalışan dosyayı (`«artifact»`) koyar ve ağ bağlantılarını gösterir. Simon Brown’un C4 Modeli ise mimariyi harita gibi 4 yaklaştırma düzeyinde anlatır: Bağlam, Konteyner, Bileşen, Kod.',
        ],
      },
      {
        id: 'se-5-3',
        title: 'Tek Program mı? — Monolit, Mikroservisler, Olay Güdümlü Mimari ve Conway Yasası',
        leadQuestion:
          'Mikroservislerin getirdiği üç gizli bedel nedir ve Amazon Prime Video neden 2023’te tekrar tek parçaya döndü?',
        paragraphs: [
          'Monolit (tek parça) uygulamada tüm modüller tek süreçte ve genelde tek veritabanında çalışır: kurulumu, hata ayıklaması ve veri tutarlılığı kolaydır. Mikroservisler ise sistemi bağımsız servislere (Rezervasyon, Ödeme, Bildirim) böler ama üç ağır bedel getirir: (1) Ağ gecikmesi ve kesintisi, (2) Dağıtık Tutarlılık (ödeme alındı ama rezervasyon servisi çöktüyse çelişki doğar), (3) İşletme yükü (onlarca servisi kurmak ve izlemek).',
          'Olay Güdümlü (Event-Driven) mimaride servisler birbirini doğrudan beklemek yerine olayları bir Mesaj Kuyruğuna (Message Queue) bırakır. Bildirim servisi 10 dakika kapansa bile olaylar kuyrukta bekler ve açılınca işlenir.',
          'Melvin Conway’in 1968 Yasası çarpıcıdır: “Sistem tasarlayan kurumlar, kendi iletişim yapılarının kopyası olan tasarımlar üretmeye mahkûmdur.” Aralarında seyrek iletişim kuran 3 ayrı ekip (mobil, sunucu, ödeme) büyük olasılıkla 3 ana parçalı bir mimari çıkarır.',
        ],
        caseStudy: {
          title: 'Netflix (2008→2016) ve Amazon Prime Video (2023)',
          yearOrDate: '2008 – 2023',
          summary:
            'Netflix 2008’deki büyük veritabanı kesintisinden sonra yıllar içinde yüzlerce mikroservise geçerek dev ölçeği yönetti. Buna karşılık Amazon Prime Video ses/görüntü izleme ekibi 2023’te dağıtık mikroservislerini tekrar tek bir monolit süreçte birleştirerek altyapı maliyetini %90 düşürdü.',
          engineeringLesson:
            'Mikroservis her proje için otomatik olarak “daha iyi” değildir; mimari seçim her zaman ekip büyüklüğü, yük ve maliyet dengesiyle yapılır.',
        },
      },
    ],
    summaryPoints: [
      'Erişilebilirlik kesinti süresi = 525.600 × (1 − SLA). %99,95 için yılda en çok 262,8 dakika kesinti vardır.',
      '3 Katmanlı mimari kuralları İş Mantığı katmanına kapatır; MVC ekran değişirken Model’i korur.',
      'Mikroservislerin 3 bedeli: Ağ, Tutarlılık ve İşletme yükü. Conway Yasası organizasyon şemasının mimariye yansıdığını söyler.',
    ],
    questions: [
      {
        id: 'se-5-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Halı saha uygulaması için şu istek yazıldı: "Ödeme servisi başka bir firmayla değiştirilirse yalnız tek bir parçaya dokunulsun." Bu istek hangi kalite özelliğiyle ilgilidir?',
        options: [
          { key: 'A', text: 'Ölçeklenebilirlik' },
          { key: 'B', text: 'Erişilebilirlik' },
          { key: 'C', text: 'Değiştirilebilirlik' },
          { key: 'D', text: 'Güvenlik' },
        ],
        correctKey: 'C',
        explanation: 'Değiştirilebilirlik, bir değişikliğin kaç parçaya dokunduğuyla ölçülür.',
      },
      {
        id: 'se-5-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Halı saha uygulamasının sunucusu katmanlı mimariyle yazılmış: sunum, iş mantığı, veri. İşletme, kaporanın yanma sınırını değiştirmek istiyor. Hangi katman değişir?',
        options: [
          { key: 'A', text: 'Sunum katmanı' },
          { key: 'B', text: 'İş mantığı katmanı' },
          { key: 'C', text: 'Veri katmanı' },
          { key: 'D', text: 'Üç katman birden' },
        ],
        correctKey: 'B',
        explanation:
          'İptalde kaporanın yanıp yanmayacağı bir iş kuralıdır; kuralları iş mantığı katmanı uygular, değişiklik tek kata kapanır.',
      },
      {
        id: 'se-5-q3',
        number: 3,
        type: 'input',
        prompt:
          '365 günlük bir yılda 525.600 dakika var. %99,95 erişilebilirlik sözü veren bir sistem yılda en çok kaç dakika kesintiye izin verir? Sonucu ondalığıyla yaz.',
        placeholder: 'Örn: 262,8',
        acceptedAnswers: ['262,8', '262.8'],
        displayAnswer: '262,8',
        explanation:
          'Ayakta olmadığı pay %100 − %99,95 = %0,05 = 0,0005. 525.600 × 0,0005 = 262,8 dakika (≈ 4 saat 23 dakika).',
      },
      {
        id: 'se-5-q4',
        number: 4,
        type: 'mcq',
        prompt:
          'Telefondaki saat listesi ekranı haftalık takvim görünümüne çevriliyor. Uygulama MVC ile yazılmışsa hangi parça yerinde kalır?',
        options: [
          { key: 'A', text: 'Görünüm' },
          { key: 'B', text: 'Hiçbiri; üçü de yeniden yazılır' },
          { key: 'C', text: 'Görünüm ile denetleyici' },
          { key: 'D', text: 'Model' },
        ],
        correctKey: 'D',
        explanation:
          'Model veriyi tutar (hangi saatler boş, hangisi seçildi). Ekran baştan değişse de Model yerinde kalır.',
      },
      {
        id: 'se-5-q5',
        number: 5,
        type: 'mcq',
        prompt:
          'Yeni katılan bir yazılımcı "Veritabanı hangi makinede çalışıyor, telefondaki uygulama hangi sunucuya bağlanıyor?" diye soruyor. Bu soruya hangi UML diyagramı cevap verir?',
        options: [
          { key: 'A', text: 'Dağıtım diyagramı' },
          { key: 'B', text: 'Bileşen diyagramı' },
          { key: 'C', text: 'Sınıf diyagramı' },
          { key: 'D', text: 'Kullanım senaryosu diyagramı' },
        ],
        correctKey: 'A',
        explanation:
          'Dağıtım diyagramı her cihazı/ortamı 3B düğüm olarak çizer, içine çalışan dosyayı koyar ve ağ bağlantılarıyla birleştirir.',
      },
      {
        id: 'se-5-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Halı saha uygulaması mikroservislere bölündü. Bir akşam ödeme servisi kaporayı onayladı, ama rezervasyon servisi o an çöktüğü için saat kaydedilmedi: oyuncunun parası alındı, saat boş görünüyor. Bu, mikroservislerin hangi bedelidir?',
        options: [
          { key: 'A', text: 'İşletme yükü' },
          { key: 'B', text: 'Ölçeklenebilirlik' },
          { key: 'C', text: 'Tutarlılık' },
          { key: 'D', text: 'Erişilebilirlik' },
        ],
        correctKey: 'C',
        explanation:
          'İş iki servise yayıldığında biri başarılı olup diğeri çökerse veriler birbiriyle çelişir; bu tutarlılık bedelidir.',
      },
      {
        id: 'se-5-q7',
        number: 7,
        type: 'mcq',
        prompt:
          'Olay güdümlü mimaride rezervasyon servisi "rezervasyon onaylandı" olayını mesaj kuyruğuna bırakıyor. Bildirim servisi 10 dakika kapalı kalırsa bu sürede bırakılan olaylara ne olur?',
        options: [
          { key: 'A', text: 'Kaybolur; o maçlar için hatırlatma kurulmaz.' },
          { key: 'B', text: 'Kuyrukta bekler; bildirim servisi açılınca işlenir.' },
          { key: 'C', text: 'Rezervasyon servisi bildirim servisi açılana kadar bekler.' },
          { key: 'D', text: 'Rezervasyon servisi hatırlatmayı kendisi kurar.' },
        ],
        correctKey: 'B',
        explanation:
          'Rezervasyon servisi olayı kuyruğa bırakıp devam eder; olay kuyrukta saklanır ve bildirim servisi açılınca işlenir.',
      },
      {
        id: 'se-5-q8',
        number: 8,
        type: 'input',
        prompt:
          'Bir şirkette telefon uygulaması, sunucu ve ödeme olmak üzere üç ekip ayrı çalışıyor; ekipler birbiriyle yalnız haftalık toplantıda konuşuyor. Conway yasasına göre bu şirketin çıkaracağı sistem büyük olasılıkla kaç ana parçadan oluşur? Sayıyı yaz.',
        placeholder: 'Örn: 3',
        acceptedAnswers: ['3'],
        displayAnswer: '3',
        explanation:
          'Conway yasasına göre kurumlar kendi iletişim yapılarının kopyası olan tasarımlar üretir: üç ayrı ekip büyük olasılıkla üç ana parça çıkarır.',
      },
    ],
  },

  // ================= BÖLÜM 6 =================
  {
    id: 'se-ch-6',
    number: 6,
    title: 'Davranış Diyagramları',
    subtitle: 'UML Sıralama (Sequence), Durum (State Machine) ve Etkinlik (Activity) Diyagramları',
    overview:
      'Sınıf diyagramı yapıyı dondurulmuş bir fotoğraf gibi gösterir; peki sistem çalışırken mesajlar hangi sırayla akar, bir rezervasyon hangi durumlardan geçer ve paralel işler nasıl birleşir? Üç temel UML davranış diyagramını ve Java durum makinesi kodunu inceliyoruz.',
    labKind: 'halisaha-lifecycle',
    topics: [
      {
        id: 'se-6-1',
        title: 'Rezervasyon Yap — UML Sıralama (Sequence) Diyagramı',
        leadQuestion:
          'Sıralama diyagramında ucu dolu üçgen ok ile ucu açık ok arasındaki çalışma farkı nedir?',
        paragraphs: [
          'Sıralama diyagramı zamanın yukarıdan aşağıya aktığı etkileşimi gösterir. Her nesnenin altında kesikli Yaşam Çizgisi (`:Saha`, `:OdemeServisi`) iner.',
          'Üç temel ok türü vardır: (1) Düz çizgi + ucu dolu üçgen = Eşzamanlı (senkron) mesaj: gönderen cevap gelene kadar bekler. (2) Kesik çizgi = Dönüş (cevap) oku. (3) Düz çizgi + ucu açık ok = Eşzamansız (asenkron) mesaj: gönderen cevabı beklemeden yoluna devam eder (ör. onay bildirimi yollamak).',
          'Akış kontrolü çerçevelerle çizilir: `alt` (if/else — yalnız koşulu doğru bölme yürür, ör. ödeme [onay] vs [ret]), `opt` (isteğe bağlı if), `loop` (döngü). Altın kural: Yaşam çizgisine gelen her mesaj, oku ALAN sınıfta bir metot olur (`doluMu(saat)` oku `:Saha`ya geliyorsa metot `Saha` sınıfındadır).',
        ],
      },
      {
        id: 'se-6-2',
        title: 'Dünkü Maç — UML Durum (State Machine) Diyagramı',
        leadQuestion:
          'Oynanmış bir maça iptal isteği gelirse durum makinesi ve Java kodu ne yapmalıdır?',
        paragraphs: [
          'Durum diyagramı tek bir nesnenin (ör. `Rezervasyon`) tüm yaşamı boyunca bulunabileceği durumları (`BEKLEMEDE`, `ONAYLI`, `IPTAL`, `OYNANDI`) ve bunlar arasındaki geçişleri gösterir. Her geçiş şu biçimde yazılır: `olay [koruma koşulu] / eylem`.',
          'Örneğin `ONAYLI` durumundan `IPTAL` durumuna iki geçiş vardır: `iptal et [kalan >= 6 saat] / kapora iade et` ve `iptal et [kalan < 6 saat] / kapora yanar`. Diyagramda `OYNANDI` kutusundan `IPTAL` kutusuna ok yoksa, bu geçiş yasaktır: kod bunu sessizce yutmaz, `IllegalStateException` fırlatarak reddeder.',
        ],
        codeSnippet: {
          title: 'Rezervasyon Durum Makinesi ve İptal Geçişi (Java)',
          subtitle: 'Geçersiz durum geçişini engelleyen koruma koşulu ve eylem',
          languageId: 'java',
          code: `public enum Durum { BEKLEMEDE, ONAYLI, IPTAL, OYNANDI }

public void iptalEt(LocalDateTime simdi) {
    if (durum != Durum.ONAYLI) {
        throw new IllegalStateException(durum + " rezervasyon iptal edilemez");
    }
    this.kaporaYandi = kaporaYanarMi(simdi);
    this.durum = Durum.IPTAL;
}`,
          expectedOutput: 'OYNANDI iken IllegalStateException; 20.00 maçı 14.30 iptalde isKaporaYandi() → true',
        },
      },
      {
        id: 'se-6-3',
        title: 'Üç Taraf, Tek İş — UML Etkinlik (Activity) Diyagramı',
        leadQuestion:
          'İki paralel kol (oyuncunun gelmesi ve sahanın hazırlanması) farklı saatlerde biterse birleşme çubuğu akışı ne zaman ilerletir?',
        paragraphs: [
          'Etkinlik diyagramı bir iş sürecinin adım adım akışını çizer. İş birden fazla tarafı ilgilendiriyorsa (Oyuncu, Sistem, İşletme) her taraf ayrı bir Kulvara (Swimlane) yerleştirilir.',
          'Aynı anda yürüyebilen işler kalın bir Çatallanma (Fork) çubuğuyla paralel kollara ayrılır; işlerin yeniden buluşması gereken yerde Birleşme (Join) çubuğu bulunur. Birleşme çubuğu, kendisine giren TÜM kollar tamamlanmadan akışı ilerletmez: oyuncu 20.40’ta sahaya gelse bile işletme sahayı 20.55’te hazırlıyorsa maç en erken 20.55’te başlayabilir.',
        ],
        table: {
          caption: 'Dört Temel UML Diyagramı Ne Soruyu Yanıtlar?',
          headers: ['UML Diyagramı', 'Yanıtladığı Temel Soru'],
          rows: [
            ['Kullanım Senaryosu (Use Case)', 'Sistem dışarıdan kullanıcıya hangi işleri sunar?'],
            ['Sınıf Diyagramı', 'Hangi kavramlar/sınıflar var ve birbirine nasıl bağlı?'],
            ['Sıralama / Durum Diyagramı', 'Nesneler hangi sırayla konuşur; tek nesne hangi durumlardan geçer?'],
            ['Etkinlik Diyagramı', 'Birden çok tarafın katıldığı iş süreci paralel ve sıralı nasıl akar?'],
          ],
        },
      },
    ],
    summaryPoints: [
      'Sıralama diyagramında dolu üçgen = eşzamanlı (bekler), açık uç = eşzamansız (beklemez), kesik ok = dönüş cevabı.',
      'Bir mesaj oku hangi nesnenin yaşam çizgisine geliyorsa, ilgili metot o nesnenin sınıfına yazılır.',
      'Durum diyagramında olmayan ok yasak geçiştir (IllegalStateException); Etkinlik diyagramında Birleşme çubuğu tüm paralel kolların bitmesini bekler.',
    ],
    questions: [
      {
        id: 'se-6-q1',
        number: 1,
        type: 'mcq',
        prompt:
          'Bir sıralama diyagramında ekrandan servise giden mesaj düz çizgili ve ucu dolu üçgen bir okla çizilmiş. Bu ok ne anlatır?',
        options: [
          { key: 'A', text: 'Servis, işi bitince cevabını ekrana geri gönderiyor.' },
          { key: 'B', text: 'Ekran mesajı gönderiyor ve cevap gelene kadar bekliyor.' },
          { key: 'C', text: 'Ekran mesajı gönderiyor ve cevabı beklemeden devam ediyor.' },
          { key: 'D', text: 'Mesaj yalnız bir koşul doğruysa gönderiliyor.' },
        ],
        correctKey: 'B',
        explanation: 'Ucu dolu üçgen olan düz ok eşzamanlı mesajdır: gönderen cevap gelene kadar bekler.',
      },
      {
        id: 'se-6-q2',
        number: 2,
        type: 'mcq',
        prompt:
          'Rezervasyon onaylanınca servis, bildirim servisine onay mesajını gönderiyor ve oyuncunun ekranı bildirimin gitmesini beklememeli. Bu mesaj sıralama diyagramında nasıl çizilir?',
        options: [
          { key: 'A', text: 'Kesik çizgi, ucu açık ok' },
          { key: 'B', text: 'Düz çizgi, ucu dolu üçgen' },
          { key: 'C', text: 'Düz çizgi, ucu açık ok' },
          { key: 'D', text: 'Kesik çizgi, ucu dolu üçgen' },
        ],
        correctKey: 'C',
        explanation: 'Gönderenin cevap beklemediği eşzamansız mesaj düz çizgi ve ucu açık okla çizilir.',
      },
      {
        id: 'se-6-q3',
        number: 3,
        type: 'mcq',
        prompt:
          'Rezervasyon yap diyagramında servis, ödeme servisine kapora al der ve cevap ret gelir. alt çerçevesinin hangi bölmesi yürür ve ekrana ne döner?',
        options: [
          { key: 'A', text: 'Üst bölme; ekrana "onaylandı" döner.' },
          { key: 'B', text: 'İki bölme de sırayla yürür; önce "onaylandı", sonra "ödeme geçmedi" döner.' },
          { key: 'C', text: 'Hiçbir bölme yürümez; servis ekrana cevap vermez.' },
          { key: 'D', text: 'Alt bölme; servis hiçbir şey kaydetmez, ekrana "ödeme geçmedi" döner.' },
        ],
        correctKey: 'D',
        explanation:
          'alt çerçevesinde yalnızca koşulu doğru olan bölme yürür: [ret] bölmesi çalışır, rezervasyon kaydedilmez ve ekrana "ödeme geçmedi" döner.',
      },
      {
        id: 'se-6-q4',
        number: 4,
        type: 'input',
        prompt:
          'Bir sıralama diyagramında servisten Saha yaşam çizgisine doluMu(saat) mesajı geliyor. doluMu metodu hangi sınıfa yazılır? Sınıfın adını yaz.',
        placeholder: 'Örn: Saha',
        acceptedAnswers: ['saha'],
        displayAnswer: 'Saha',
        explanation:
          'Yaşam çizgisine gelen her mesaj, oku alan nesnenin sınıfında bir metottur: ok Saha’ya geldiği için doluMu metodu Saha sınıfındadır.',
      },
      {
        id: 'se-6-q5',
        number: 5,
        type: 'mcq',
        prompt:
          'Onaylı bir rezervasyona maça 8 saat kala iptal et olayı geliyor. Durum diyagramına göre rezervasyon hangi duruma geçer ve geçişte hangi eylem yapılır?',
        options: [
          { key: 'A', text: 'iptal; kapora iade edilir.' },
          { key: 'B', text: 'iptal; kapora yanar.' },
          { key: 'C', text: 'beklemede; kapora yeniden beklenir.' },
          { key: 'D', text: 'Geçiş olmaz; rezervasyon onaylı kalır.' },
        ],
        correctKey: 'A',
        explanation: '8 saat ≥ 6 saat olduğu için koruma koşulu iadeyi seçer: rezervasyon iptal olur ve kapora iade edilir.',
      },
      {
        id: 'se-6-q6',
        number: 6,
        type: 'mcq',
        prompt:
          'Oynandı durumundaki bir rezervasyona iptal et mesajı geliyor. Durum diyagramında oynandı kutusundan iptale giden bir ok yok. Ne olur?',
        options: [
          { key: 'A', text: 'Rezervasyon iptal olur, kapora yanar.' },
          { key: 'B', text: 'Rezervasyon iptal olur, kapora iade edilir.' },
          { key: 'C', text: 'Geçiş yoktur; rezervasyon oynandı kalır, kod iptali hata fırlatarak reddeder.' },
          { key: 'D', text: 'Rezervasyon beklemede durumuna döner.' },
        ],
        correctKey: 'C',
        explanation:
          'Diyagramda olmayan ok yasak geçiştir: oynanmış maç iptal edilemez, kod IllegalStateException fırlatır.',
      },
      {
        id: 'se-6-q7',
        number: 7,
        type: 'input',
        prompt:
          'Maçı 20.00’de başlayan onaylı bir rezervasyon için iptalEt aynı gün 14.30’da çağrılıyor. Ardından isKaporaYandi() ne döndürür? Java’daki değeri yaz.',
        placeholder: 'Örn: true',
        acceptedAnswers: ['true'],
        displayAnswer: 'true',
        explanation:
          '14.30’dan 20.00’ye 5 saat 30 dakika kalmıştır; 6 saatten az olduğu için kapora yanar ve metot true döndürür.',
      },
      {
        id: 'se-6-q8',
        number: 8,
        type: 'input',
        prompt:
          'Bir etkinlik diyagramında çatallanmadan sonra oyuncu kolu (sahaya gel) 20.40’ta, işletme kolu (sahayı hazırla) 20.55’te birleşme çubuğuna varıyor. Akış birleşmeden en erken saat kaçta ilerler?',
        placeholder: 'Örn: 20.55',
        acceptedAnswers: ['20.55', '20:55'],
        displayAnswer: '20.55',
        explanation:
          'Birleşme çubuğu gelen kolların hepsi bitmeden akışı ilerletmez; oyuncu 20.40’ta gelse de saha 20.55’te hazır olduğu için maç en erken 20.55’te başlar.',
      },
    ],
  },
];
