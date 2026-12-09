import type { ExtendedChapterContent } from './types';

export const JS_EXTENDED: Record<string, ExtendedChapterContent> = {
  'js-ch1': {
    page1ExtendedTheory: [
      'JavaScript tarayıcı ve Node.js ekosisteminin kalbidir. Eski `var` fonksiyon kapsamlı olduğu ve tanımdan önce `undefined` verip gizli hatalar doğurduğu için modern JS’de **`const`** ve **`let`** kullanılır. İkisi de yalnızca tanımlandığı `{ ... }` blok kapsamında yaşar ve tanımdan önce erişilirse Geçici Ölü Bölge (TDZ — `ReferenceError`) verir.',
      'Değişkenleri daima **`const`** ile başlat; yalnızca yeniden atama gerekecekse **`let`** seç. Unutma: `const liste = [1, 2]` dediğinde yeni dizi atayamazsın (`liste = []` hata verir), ama `liste.push(3)` içeriği değiştirebilir.',
      'Karşılaştırmalarda gevşek **`==`** (`"5" == 5` true) yerine daima hem türü hem değeri denetleyen **sıkı eşitlik (`===` ve `!==`)** kullanılır. Koşullarda yanlış (falsy) sayılan 6 değer yalnızca şunlardır: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Boş dizi `[]` ve boş nesne `{}` her zaman **truthy**’dir.',
    ],
    page1ArchitectureNotes: [
      'TDZ Koruması: `let`/`const` bloğun üstünde ayrılır ama tanımlandığı satıra gelene kadar kilitli tutularak erken erişimi engeller.',
      'İlkel vs Referans: `number, string, boolean, null, undefined, symbol, bigint` değer kopyalar; `object, array, function` adres paylaşır.',
      'IEEE 754 Kayan Nokta: `0.1 + 0.2 !== 0.3` çıkar; para hesabında kuruş tam sayı olarak (`1999`) tutulup sonunda `100`’e bölünür.',
      '`Number.isNaN(x)`: Global `isNaN("abc")` aksine yalnızca gerçek `NaN` için `true` döner.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`+` Operatörü Çift Davranışı: İki sayıyı toplar (`5 + 3 === 8`), ama taraflardan biri metinse yan yana yapıştırır (`"5" + 3 === "53"`). `-`, `*`, `/` ise metni sayıya çevirir (`"10" - 2 === 8`).',
      '`typeof null === "object"`: Tarihsel bir dil mirasıdır; `null` kontrolü daima `x === null` ile yapılmalıdır.',
    ],
    page2ReferenceRows: [
      {
        item: 'const · let · Blok Kapsamı',
        syntaxOrRule: 'const PI = 3.14; · let sayac = 0;',
        runtimeBehavior: 'Blok `{}` içinde yaşar; `const` yeniden atamayı reddeder.',
        engineeringNote: 'Eski `var` blok dışına taştığı için modern kodda kullanılmaz.',
      },
      {
        item: 'Sıkı Eşitlik (=== vs ==)',
        syntaxOrRule: '"5" === 5 (false) · Number("5") === 5 (true)',
        runtimeBehavior: 'Gizli tür dönüştürmesi yapmadan hem tip hem değer eşitliğini sınar.',
        engineeringNote: 'Tüm karşılaştırmalarda varsayılan olarak `===` ve `!==` kullanılır.',
      },
      {
        item: '6 Falsy Değer & Şablon Metni',
        syntaxOrRule: 'false, 0, "", null, undefined, NaN | `${ad}: ${tutar}`',
        runtimeBehavior: 'Diğer her değer koşulda doğru sayılır; ters tırnak içinde değişken gömülür.',
        engineeringNote: '`0` geçerli değerken `if (!x)` yerine `x === undefined` yaz.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Asla `==` veya `!=` kullanma; daima `===` ve `!==` yaz.',
      'Sıfırın geçerli olduğu alanlarda `if (!deger)` tuzağına düşme.',
      'Form girdilerini `Number(val)` + `Number.isFinite(val)` ile doğrula.',
      '`null` kontrolünü `x === null` ile yap.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Kuruş Güvenli Sepet ve Sıkı Tip Doğrulama',
    page3RealWorldScenarioBody: [
      'Metin olarak gelen adet değerini `Number.isInteger` ile kontrol edip kuruş tam sayı aritmetiğiyle faturayı kuruş hatası olmadan hesaplayalım.',
    ],
    page3SecondaryCodeTitle: 'Tür Korumalı Sepet ve Kuruş Hesabı',
    page3SecondaryCode: `function sepetHesapla(birimFiyatKurus, adetGirdisi, indirim = 0) {
  const adet = Number(adetGirdisi);
  if (!Number.isInteger(adet) || adet <= 0) return "Gecersiz adet!";
  const netKurus = Math.round(birimFiyatKurus * adet * (1 - indirim));
  return \`Adet: \${adet} | Toplam: \${(netKurus / 100).toFixed(2)} TL\`;
}
console.log(sepetHesapla(1990, "3", 0.1));
console.log("0.1 + 0.2 =", 0.1 + 0.2, "| Kurus guvenli:", (10 + 20) / 100);`,
    page3SecondaryOutput: `Adet: 3 | Toplam: 53.73 TL
0.1 + 0.2 = 0.30000000000000004 | Kurus guvenli: 0.3`,
    page3ThinkAnswerGuide: '`[]` ve `{}` referans nesneleri oldukları için koşulda her zaman `true` (truthy) kabul edilirler; boşluk kontrolü `dizi.length === 0` ile yapılmalıdır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `const obj = { a: 1 }; obj.a = 2;` neden hata vermez?',
        answer: '`const` değişkenin gösterdiği bellek referansının değişmesini yasaklar, iç özelliklerin güncellenmesini değil.',
      },
      {
        question: 'Soru 2: `let` ve `const` ile `var` arasındaki temel farklar nelerdir?',
        answer: '`let`/`const` blok kapsamlıdır ve TDZ nedeniyle tanımdan önce `ReferenceError` verir; `var` fonksiyon kapsamlıdır ve erken erişimde `undefined` döner.',
      },
    ],
  },
  'js-ch2': {
    page1ExtendedTheory: [
      'JavaScript’te fonksiyonlar **birinci sınıf vatandaş** nesnelerdir: değişkene atanır, parametre geçilir ve fonksiyondan döndürülürler. ES6 **Ok Fonksiyonları (Arrow Functions)** (`const kare = x => x * x;`) kısa yazım ve dış `this` bağlamını koruma avantajı sunar.',
      '**Kapanış (Closure):** Bir iç fonksiyon, dış fonksiyon çalışmasını bitirmiş olsa bile dış kapsamdaki değişkenleri bellekte tutarak hatırlamaya devam eder; özel sayıcılar ve React hook yapıları bu mantıkla çalışır.',
      'Dizileri orijinalini bozmadan işlemek için **`map`** (dönüştürme), **`filter`** (süzme) ve **`reduce`** (tek değere indirgeme) kullanılır. `.sort()` ise orijinal diziyi bozduğu için `[...dizi].sort(...)` ile kopya alınır.',
    ],
    page1ArchitectureNotes: [
      'Arrow vs `function`: Ok fonksiyonlarının kendi `this` ve `arguments` nesneleri yoktur, React bileşenleri için idealdir.',
      'Zincirleme: `.filter().map().reduce()` verinin dönüşümünü soldan sağa net biçimde gösterir.',
      'Mutasyon Koruması: `.sort()` ve `.splice()` diziyi yerinde değiştirir; kopya için `[...dizi]` kullan.',
      'Closure Ömrü: İç fonksiyon eriştiği sürece dış değişkenler GC tarafından silinmez.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`map` vs `forEach`: `forEach` `undefined` döndürür ve yan etki içindir; `map` yeni bir dönüşüm dizisi döndürür.',
      '`let` Döngüsü ve Closure: Döngüde `let i` her turda ayrı kapsam açtığı için zamanlayıcılar kendi sıradaki değerini korur.',
    ],
    page2ReferenceRows: [
      {
        item: 'Ok Fonksiyonu (Arrow)',
        syntaxOrRule: 'const f = x => ({ deger: x * 2 });',
        runtimeBehavior: 'Tek ifadede otomatik dönüş yapar; nesne döndürürken paranteze alınır.',
        engineeringNote: 'Sınıf metotlarında değil callback işlevlerinde tercih edilir.',
      },
      {
        item: 'Kapanış (Closure)',
        syntaxOrRule: 'function sayac() { let n = 0; return () => ++n; }',
        runtimeBehavior: 'Dış değişken `n`’i gizli durumda tutarak dış müdahaleyi engeller.',
        engineeringNote: 'Kapsülleme ve fonksiyon fabrikaları kurmada kullanılır.',
      },
      {
        item: 'map · filter · reduce · find',
        syntaxOrRule: 'd.filter(x => x > 0).reduce((acc, x) => acc + x, 0)',
        runtimeBehavior: 'Orijinal diziyi bozmadan süzme, dönüştürme ve toplama yapar.',
        engineeringNote: '`reduce` ikinci parametre olarak başlangıç değeri (`0`) ister.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Ok fonksiyonunda nesne döndürürken `x => ({ ... })` parantezini unutma.',
      '`reduce` içine daima başlangıç değeri ver.',
      '`.sort()` kullanmadan önce `[...dizi]` kopyası al ve sayısal karşılaştırıcı `(a, b) => a - b` yaz.',
      'React listelerinde `forEach` yerine `map` kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Closure Kupon Üretici ve map/filter/reduce Sipariş Özeti',
    page3RealWorldScenarioBody: [
      'Dışarıdan sıfırlanamayan bir Closure kampanya sayacı ile stoktaki ürünlerin KDV dahil toplamını hesaplayan fonksiyonel zinciri inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Closure ve Dizi Metotları Uygulaması',
    page3SecondaryCode: `function kampanyaSayaci(prefix) {
  let sira = 100;
  return () => \`\${prefix}-\${++sira}\`;
}
const kodUret = kampanyaSayaci("MUH");
const siparisler = [
  { urun: "Klavye", fiyat: 1200, stok: true },
  { urun: "Monitor", fiyat: 7500, stok: false },
  { urun: "Fare", fiyat: 650, stok: true },
];
const toplam = siparisler
  .filter((s) => s.stok)
  .map((s) => s.fiyat * 1.2)
  .reduce((acc, v) => acc + v, 0);

console.log("Kuponlar:", kodUret(), kodUret());
console.log("KDV Dahil Toplam:", toplam, "TL");`,
    page3SecondaryOutput: `Kuponlar: MUH-101 MUH-102
KDV Dahil Toplam: 2220 TL`,
    page3ThinkAnswerGuide: 'Dış fonksiyon dönse bile iç fonksiyonun `sira` değişkenine olan bağı devam ettiği için Closure kapsamı bellekte korunur.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `[10, 2, 1].sort()` neden `[1, 10, 2]` döndürür?',
        answer: 'Varsayılan `.sort()` elemanları alfabetik metin olarak sıralar; sayısal sıralama için `(a, b) => a - b` verilmelidir.',
      },
      {
        question: 'Soru 2: Closure nedir?',
        answer: 'Bir iç fonksiyonun, tanımlandığı dış fonksiyon sonlandıktan sonra da dış kapsamdaki değişkenlere erişebilmesidir.',
      },
    ],
  },
  'js-ch3': {
    page1ExtendedTheory: [
      '**Destructuring (Yapısal Parçalama)** ile nesne ve dizilerden tek satırda değişken çıkarılır (`const { ad, rol = "Uye" } = user;`).',
      'İç içe API verilerinde çökme önleyen iki operatör vardır: **Optional Chaining (`?.`)** yol üzerinde `null`/`undefined` görürse `undefined` döner; **Nullish Coalescing (`??`)** ise yalnızca sol taraf **`null` veya `undefined`** ise sağdaki varsayılanı alır (`0`, `false`, `""` değerlerini ezmez!).',
      '**`Map`** her tür anahtarı destekleyen sıralı sözlük, **`Set`** ise benzersiz değerler kümesidir (`[...new Set(dizi)]`).',
    ],
    page1ArchitectureNotes: [
      'Spread (`...`) Yüzeyseldir: `{ ...user }` sadece üst katmanı kopyalar; iç içe nesneler için `structuredClone()` kullanılır.',
      '`??` vs `||`: Skor `0` olduğunda `0 || 10` yanlışlıkla `10` dönerken, `0 ?? 10` doğru şekilde `0` döner.',
      'Computed Keys: `{ [alan]: deger }` form state güncellemelerini tek fonksiyonda toplar.',
      '`Object.entries` / `Object.fromEntries`: Nesneyi filtreleyip dönüştürmenin temiz yoludur.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Rest vs Spread: Atamanın solunda/parametrede toplayan `...` Rest, sağında yayan `...` Spread operatörüdür.',
      '`Set` Hızı: Büyük listelerde benzersizleştirme ve üyelik denetimi (`set.has(x)`) O(1) sürede çalışır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Destructuring & Rest',
        syntaxOrRule: 'const { parola, ...profil } = user;',
        runtimeBehavior: 'Hassas alanları ayırıp kalan özellikleri yeni nesnede toplar.',
        engineeringNote: 'Fonksiyon parametrelerinde varsayılan değerlerle birlikte çok temizdir.',
      },
      {
        item: 'Optional Chaining (?.) & Nullish (??)',
        syntaxOrRule: 'const limit = user?.ayar?.limit ?? 10;',
        runtimeBehavior: 'Eksik zincirde hata vermeden varsayılanı seçer; `0` ve `""` değerini korur.',
        engineeringNote: 'Dizi ve metot çağrılarında da (`liste?.[0]`, `fn?.()`) çalışır.',
      },
      {
        item: 'Map & Set Koleksiyonları',
        syntaxOrRule: '[...new Set(dizi)] · map.set(k, v) / map.get(k)',
        runtimeBehavior: 'Tekrarsız küme ve yüksek hızlı sıralı anahtar-değer eşlemesi sağlar.',
        engineeringNote: 'Sık ekleme/silme yapılan sözlüklerde `Map` tercih edilir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`null` gelebilecek nesneyi `const { a } = obj ?? {}` şeklinde parçala.',
      'Sayısal `0` veya `false` anlamlıysa `||` değil `??` kullan.',
      'Derin bağımsız kopya için `structuredClone()` seç.',
      'Kopyaları temizlemek için `[...new Set(dizi)]` kalıbını kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Güvenli API Profil Çözümleme ve Etiket Tekilleştirme',
    page3RealWorldScenarioBody: [
      'Parola alanını Rest ile ayırıp `?.`, `??` ve `Set` kullanarak temiz bir kullanıcı özeti oluşturalım.',
    ],
    page3SecondaryCodeTitle: 'Destructuring, ?., ?? ve Set Örneği',
    page3SecondaryCode: `const apiUser = {
  id: 42, ad: "Nehir", parola: "hash",
  ayar: { limit: 0 }, etiketler: ["JS", "SQL", "JS", "Python"],
};
const { parola, ayar, etiketler, ...profil } = apiUser;
const sehir = apiUser?.adres?.sehir ?? "Belirtilmedi";
const limit = ayar?.limit ?? 10;
console.log(profil.ad, "| Sehir:", sehir, "| Limit:", limit);
console.log("Benzersiz:", [...new Set(etiketler)]);`,
    page3SecondaryOutput: `Nehir | Sehir: Belirtilmedi | Limit: 0
Benzersiz: [ 'JS', 'SQL', 'Python' ]`,
    page3ThinkAnswerGuide: '`??` yalnızca `null` ve `undefined` durumlarında sağdaki yedeği seçer; `ayar.limit` değeri `0` olduğu için korunmuştur.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `||` ile `??` arasındaki fark nedir?',
        answer: '`||` tüm falsy değerlerde (`0`, `""`, `false`) sağa geçer; `??` yalnızca `null` ve `undefined` olduğunda sağa geçer.',
      },
      {
        question: 'Soru 2: Spread `{ ...obj }` derin kopya yapar mı?',
        answer: 'Hayır, sadece ilk katmanı kopyalar (shallow copy); iç içe nesneler için `structuredClone` gerekir.',
      },
    ],
  },
  'js-ch4': {
    page1ExtendedTheory: [
      'JavaScript **tek iş parçacıklıdır (single-threaded)** ama ağ istekleri ve zamanlayıcıları **Olay Döngüsü (Event Loop)** ile yönettiği için ekranı dondurmaz. `Promise` (`pending`, `fulfilled`, `rejected`) ve **`async / await`** asenkron kodu senkronmuş gibi okunaklı yazar.',
      'Ağ isteklerinde iki altın kural vardır: (1) `await` çağrılarını **`try / catch`** içine al ve `fetch` için mutlaka `if (!res.ok) throw new Error(...)` yaz. (2) Bağımsız istekleri art arda beklemek yerine **`Promise.all([...])`** ile paralel başlat.',
    ],
    page1ArchitectureNotes: [
      'Microtask vs Macrotask: `Promise.then` ve `await` devamları (`Microtask`) daima `setTimeout` (`Macrotask`) kuyruğundan önce çalışır.',
      '`fetch` 404 Davranışı: `fetch` sadece ağ koparsa reject eder; HTTP 404/500 hata kodları `res.ok` ile yakalanmalıdır.',
      '`Promise.all` vs `allSettled`: Biri hata verirse hepsini iptal etmek için `all`, diğerlerini korumak için `allSettled` seçilir.',
      'İstek İptali: Sekme geçişlerinde eski isteği durdurmak için `AbortController` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Çalışma Sırası: Önce senkron `Call Stack`, ardından tüm `Microtask` kuyruğu, en son `Macrotask` (`setTimeout`) yürütülür.',
      'Paralel Kazanç: 3 bağımsız 200ms’lik isteği `Promise.all` ile çalıştırmak 600ms yerine ~200ms sürer.',
    ],
    page2ReferenceRows: [
      {
        item: 'Event Loop Kuyrukları',
        syntaxOrRule: 'Call Stack -> Microtask (Promise) -> Macrotask (setTimeout)',
        runtimeBehavior: 'Önce senkron satırları, sonra bekleyen Promise devamlarını, en son zamanlayıcıları çalıştırır.',
        engineeringNote: '`setTimeout(fn, 0)` bile Promise.resolve()’dan sonra çalışır.',
      },
      {
        item: 'async / await + fetch + Promise.all',
        syntaxOrRule: 'const [a, b] = await Promise.all([f1(), f2()]);',
        runtimeBehavior: 'Bağımsız istekleri eşzamanlı yürütür; `try/catch` hataları toplar.',
        engineeringNote: '`if (!res.ok)` kontrolü olmadan 404 hatası catch’e düşmez.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`async` fonksiyon çağırırken `await` koymayı unutma.',
      '`fetch` yanıtında mutlaka `if (!res.ok)` kontrolü ekle.',
      'Bağımsız `await` çağrılarını `Promise.all` içinde birleştir.',
      'Yükleme göstergesini `finally` bloğunda kapat.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Paralel Promise.all Veri Yükleme ve Event Loop Sırası',
    page3RealWorldScenarioBody: [
      'Senkron, Microtask ve Macrotask sırası ile paralel `Promise.all` yönetimini tek örnekte görelim.',
    ],
    page3SecondaryCodeTitle: 'Event Loop ve Promise.all Örneği',
    page3SecondaryCode: `const getir = (ad, ms) => new Promise((res) => setTimeout(() => res(ad + " hazir"), ms));
async function yukle() {
  const [p, n] = await Promise.all([getir("Profil", 20), getir("Notlar", 20)]);
  console.log("Paralel:", p, "&", n);
}
console.log("1. Senkron");
setTimeout(() => console.log("4. setTimeout"), 0);
Promise.resolve().then(() => console.log("3. Microtask"));
console.log("2. Senkron Son");
yukle();`,
    page3SecondaryOutput: `1. Senkron
2. Senkron Son
3. Microtask
4. setTimeout
Paralel: Profil hazir & Notlar hazir`,
    page3ThinkAnswerGuide: '`Promise` Microtask kuyruğundadır; Event Loop `setTimeout` (Macrotask) aşamasına geçmeden önce tüm Microtask’ları bitirir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `fetch` 404 yanıtında neden otomatik `catch`’e düşmez?',
        answer: '404 geçerli bir HTTP yanıtıdır, ağ kopması değildir; `if (!res.ok) throw new Error(...)` yazılmalıdır.',
      },
      {
        question: 'Soru 2: `Promise.all` ile `Promise.allSettled` farkı nedir?',
        answer: '`all` ilk hatada tüm grubu reddeder; `allSettled` tüm Promise’lerin sonucunu durumlarıyla birlikte döndürür.',
      },
    ],
  },
  'js-ch5': {
    page1ExtendedTheory: [
      'Büyük projelerde kodlar **ES Modülleri (`import / export`)** ile bölünür; kullanılmayan dışa aktarmalar **Tree-Shaking** ile elenir. Durum yönetiminde **Saf Fonksiyonlar** ve **Değişmezlik (Immutability)** hataları önler.',
      'Ön yüzde en kritik güvenlik kuralı **XSS (Cross-Site Scripting)** savunmasıdır: Kullanıcı metnini asla `innerHTML` ile basma; otomatik kaçış sağlayan **`textContent`** veya JSX `{degisken}` kullan ve linklerde `https://` protokolünü doğrula.',
    ],
    page1ArchitectureNotes: [
      'Tree-Shaking: Adlandırılmış `export` kullanımı paket boyutunu küçültür.',
      'Immutable State: React ekran yenilemesi için dizileri `.push()` değil `[...liste, yeni]` ile güncelle.',
      'DOM Güvenliği: `textContent` HTML çalıştırmaz; `innerHTML` XSS açığı doğurur.',
      'Gizli Anahtarlar: Tarayıcı tarafındaki JS dosyalarında asla gizli veritabanı/API anahtarı tutulmaz.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Live Binding: ES Modülleri değer kopyalamak yerine dışa aktarılan değişkene canlı salt-okunur bağ kurar.',
      'Çerez vs `localStorage`: Hassas oturum jetonları `HttpOnly` sunucu çerezlerinde saklandığında XSS ile okunamaz.',
    ],
    page2ReferenceRows: [
      {
        item: 'ES Modules (export / import)',
        syntaxOrRule: 'export function f() {} · import { f } from "./mod.js"',
        runtimeBehavior: 'Bağımlılık grafiğini statik çözer ve gereksiz kodu paketten atar.',
        engineeringNote: 'Döngüsel bağımlılıklardan kaçınılmalıdır.',
      },
      {
        item: 'XSS Savunması & Saf Güncelleme',
        syntaxOrRule: 'el.textContent = yorum; · liste.map(x => ...)',
        runtimeBehavior: 'Betik enjeksiyonunu engeller ve yan etkisiz durum dönüşümü üretir.',
        engineeringNote: 'Kullanıcı URL’lerinde `javascript:` protokolü engellenmelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Kullanıcı girdilerini `innerHTML` değil `textContent` ile bas.',
      'Linklerde `https://` / `http://` protokol kontrolü yap.',
      'Döngüsel `import` bağımlılığı kurma.',
      'State güncellerken `.push()` yerine `[...dizi]` / `.map()` seç.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: HTML Kaçış Temizleyici ve Immutable Görev Güncelleme',
    page3RealWorldScenarioBody: [
      'Tehlikeli `<script>` etiketlerini etkisizleştiren saf temizleyici ve orijinal listeyi bozmayan görev güncelleyiciyi inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'XSS Kaçış Fonksiyonu ve Değişmez State',
    page3SecondaryCode: `const guvenliMetin = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const tamamla = (liste, id) => liste.map((g) => (g.id === id ? { ...g, ok: true } : g));

const ilk = [{ id: 1, baslik: "API", ok: false }];
const yeni = tamamla(ilk, 1);
console.log("Temiz:", guvenliMetin('<script>xss()</script>'));
console.log("Ilk:", ilk[0].ok, "| Yeni:", yeni[0].ok);`,
    page3SecondaryOutput: `Temiz: &lt;script&gt;xss()&lt;/script&gt;
Ilk: false | Yeni: true`,
    page3ThinkAnswerGuide: '`textContent` karakterleri HTML etiketi olarak ayrıştırmaz; düz metin basarak `<script>` veya `onerror` saldırısını önler.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: XSS nedir ve temel ön yüz savunması nasıl yapılır?',
        answer: 'Zararlı JS kodunun sayfaya enjekte edilmesidir; `innerHTML` yerine `textContent` ve `HttpOnly` çerezlerle önlenir.',
      },
      {
        question: 'Soru 2: Tree-Shaking nasıl çalışır?',
        answer: 'ES Modüllerinin statik `import/export` yapısı sayesinde hiç kullanılmayan fonksiyonlar derleme sırasında paketten çıkarılır.',
      },
    ],
  },
};
