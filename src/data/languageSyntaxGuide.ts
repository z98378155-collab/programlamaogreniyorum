import type { LanguageId } from './languages';

export interface SyntaxRuleItem {
  title: string;
  rule: string;
  example: string;
  watchOut: string;
}

export interface OperatorRuleItem {
  symbol: string;
  category: 'Aritmetik' | 'Karşılaştırma' | 'Mantıksal' | 'Atama & Özel';
  meaning: string;
  writingRule: string;
  example: string;
}

export interface KeywordGuideItem {
  keyword: string;
  purpose: string;
  syntaxPattern: string;
  example: string;
}

export interface CodingRecipeItem {
  stepNumber: string;
  taskTitle: string;
  whenToUse: string;
  formula: string;
  workingCode: string;
  explanation: string;
}

export interface LanguageCodingGuideData {
  languageId: LanguageId;
  headline: string;
  intro: string;
  fileStructureNote: string;
  skeletonCode: string;
  goldenSyntaxRules: SyntaxRuleItem[];
  operators: OperatorRuleItem[];
  keywords: KeywordGuideItem[];
  recipes: CodingRecipeItem[];
}

export const LANGUAGE_CODING_GUIDES: Record<LanguageId, LanguageCodingGuideData> = {
  csharp: {
    languageId: 'csharp',
    headline: 'C# ile Kod Nasıl Yazılır?',
    intro:
      'C# güçlü tipli, nesne yönelimli ve kurumsal .NET backend geliştirmesinin ana dilidir. Her komut noktalı virgül (;) ile biter, kod blokları süslü parantez ({ }) içinde gruplanır.',
    fileStructureNote: 'Dosya uzantısı .cs · Üstte using bildirimleri, ardından namespace veya üst düzey ifadeler.',
    skeletonCode: `using System;

// 1. Değişken tanımla (Tip + isim = değer;)
string kullanici = "Zehra";
int yas = 22;

// 2. Koşul ve çıktı üret
if (yas >= 18)
{
    Console.WriteLine($"Hoş geldin {kullanici}, API erişimi açık.");
}`,
    goldenSyntaxRules: [
      {
        title: 'Noktalı Virgül (;) Zorunluluğu',
        rule: 'Her işlem satırının sonuna mutlaka ; konur; if/for/class blok başlıklarından sonra konmaz.',
        example: 'int toplam = 150;',
        watchOut: 'if (x > 5); yazmak koşulu boş bırakır ve alt satır her zaman çalışır.',
      },
      {
        title: 'Büyük/Küçük Harf Duyarlılığı',
        rule: 'Sınıf ve metot adları PascalCase (OrderService, GetById), yerel değişkenler camelCase (totalAmount) yazılır.',
        example: 'decimal totalAmount = 499.90m;',
        watchOut: 'string ile String aynı tiptir ancak Console.writeline() yazarsan derleme hatası alırsın.',
      },
      {
        title: 'Tip Güvenliği ve Metin Birleştirme',
        rule: 'Değişken tanımlarken önce veri tipini (int, string, decimal, bool) veya var yaz; metin içi değişken için $"..." kullan.',
        example: 'var mesaj = $"Sipariş #{orderId} onaylandı";',
        watchOut: 'Para hesabında double değil her zaman m son ekli decimal (120.50m) kullanılır.',
      },
      {
        title: 'Null Güvenliği (?, ??, ?.)',
        rule: 'Boş (null) olabilecek tiplerin sonuna ? ekle; null ise varsayılan değer vermek için ?? kullan.',
        example: 'string ad = musteri?.Ad ?? "Misafir";',
        watchOut: 'Null olabilecek nesnede doğrudan .Length çağırmak NullReferenceException fırlatır.',
      },
    ],
    operators: [
      {
        symbol: '+  -  *  /  %',
        category: 'Aritmetik',
        meaning: 'Toplama, çıkarma, çarpma, bölme ve mod (kalan)',
        writingRule: 'İki int bölünürse tam sayı çıkar; ondalık için en az biri double/decimal olmalıdır.',
        example: 'int kalan = 17 % 5; // 2',
      },
      {
        symbol: '==  !=  >  <  >=  <=',
        category: 'Karşılaştırma',
        meaning: 'Eşitlik, eşit değil ve büyüklük/küçüklük kontrolü',
        writingRule: 'Atama tek = ile, eşitlik testi her zaman çift == ile yapılır; sonuç bool döner.',
        example: 'bool yetkili = (rol == "Admin" && aktif == true);',
      },
      {
        symbol: '&&  ||  !',
        category: 'Mantıksal',
        meaning: 'VE (and), VEYA (or), DEĞİL (not)',
        writingRule: '&& ilk koşul false ise ikinciyi çalıştırmaz (kısa devre); parantezle okunurluk artır.',
        example: 'if (!string.IsNullOrEmpty(email) && yas >= 18)',
      },
      {
        symbol: '??  ?.  =>',
        category: 'Atama & Özel',
        meaning: 'Null birleştirme, güvenli erişim ve Lambda/Expression gövdesi',
        writingRule: 'LINQ sorgularında ve tek satırlık metotlarda => kullanılır.',
        example: 'var aktifler = liste.Where(u => u.Aktif).ToList();',
      },
    ],
    keywords: [
      {
        keyword: 'var / int / string / decimal / bool',
        purpose: 'Değişken tipi belirleme',
        syntaxPattern: 'tip degiskenAdi = deger;',
        example: 'decimal bakiye = 1250.75m;',
      },
      {
        keyword: 'if / else if / else',
        purpose: 'Koşullu karar dallanması',
        syntaxPattern: 'if (kosul) { ... } else { ... }',
        example: 'if (stok > 0) Onayla(); else HataVer();',
      },
      {
        keyword: 'foreach / for / while',
        purpose: 'Liste veya sayaç tabanlı döngü',
        syntaxPattern: 'foreach (var item in koleksiyon) { ... }',
        example: 'foreach (var u in urunler) Console.WriteLine(u.Ad);',
      },
      {
        keyword: 'public / private / class / record',
        purpose: 'Sınıf, DTO ve erişim kapsamı tanımlama',
        syntaxPattern: 'public record UserDto(int Id, string Email);',
        example: 'public record CreateOrderDto(int CustomerId, decimal Total);',
      },
      {
        keyword: 'async / await / Task<T>',
        purpose: 'Veritabanı ve HTTP çağrılarını kilitlemeden çalıştırma',
        syntaxPattern: 'public async Task<User?> GetAsync(int id)',
        example: 'var user = await _repo.FindByIdAsync(id);',
      },
      {
        keyword: 'try / catch / throw',
        purpose: 'Hata yakalama ve kontrollü istisna fırlatma',
        syntaxPattern: 'try { ... } catch (Exception ex) { ... }',
        example: 'if (user is null) throw new KeyNotFoundException("Bulunamadı");',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'Koşullu Karar & Erken Dönüş (Guard Clause) Yazma',
        whenToUse: 'Bir servis metoduna gelen isteği doğrularken iç içe if yığınından kaçınmak için.',
        formula: 'if (geçersizKoşul) return HataSonucu; // geçerliyse devam et',
        workingCode: `public string GirisKontrol(string? email, int denemeSayisi)
{
    if (string.IsNullOrWhiteSpace(email)) return "E-posta zorunludur.";
    if (denemeSayisi >= 5) return "Hesap geçici kilitlendi.";
    return "Doğrulama başarılı.";
}`,
        explanation: 'Hatalı durumları en başta return ile eleyerek ana iş mantığını düz ve okunabilir bırakırsın.',
      },
      {
        stepNumber: '02',
        taskTitle: 'Liste Üzerinde Filtreleme ve Toplam Alma (LINQ)',
        whenToUse: 'Veritabanından veya bellekten gelen kayıtları filtreleyip özetlerken.',
        formula: 'liste.Where(x => koşul).Sum(x => alan)',
        workingCode: `var fiyatlar = new List<decimal> { 120m, 450m, 80m, 600m };
var buyukToplam = fiyatlar
    .Where(f => f >= 100m)
    .Sum();
Console.WriteLine($"Toplam: {buyukToplam} TL"); // 1170 TL`,
        explanation: 'for döngüsüyle tek tek toplamak yerine LINQ operatörleriyle (=>) tek bakışta anlaşılır kod yazılır.',
      },
      {
        stepNumber: '03',
        taskTitle: 'Asenkron Backend Servis Metodu Yazma',
        whenToUse: 'EF Core / Dapper veritabanı sorgusu veya dış API çağrısı yaparken.',
        formula: 'public async Task<Tip> MetotAdiAsync(parametre) { return await ...; }',
        workingCode: `public async Task<decimal> BakiyeGetirAsync(int hesapId)
{
    await Task.Delay(10); // DB çağrısı simülasyonu
    decimal bakiye = 4850.00m;
    return bakiye;
}`,
        explanation: 'await anahtar kelimesi I/O beklenirken sunucu thread’ini serbest bırakarak yüksek eşzamanlılık sağlar.',
      },
    ],
  },

  python: {
    languageId: 'python',
    headline: 'Python ile Kod Nasıl Yazılır?',
    intro:
      'Python süslü parantez ({}) veya noktalı virgül (;) kullanmaz. Blok yapısı iki nokta üst üste (:) ve tam 4 boşlukluk girinti (indentation) ile belirlenir.',
    fileStructureNote: 'Dosya uzantısı .py · Girinti (4 boşluk) doğrudan sözdizimi kuralıdır.',
    skeletonCode: `# 1. Değişken tanımla (tip yazmak opsiyoneldir)
kullanici = "Zehra"
rol = "Backend"

# 2. İki nokta (:) ve 4 boşluk girinti ile blok aç
if rol == "Backend":
    print(f"Hoş geldin {kullanici}, servis hazır.")`,
    goldenSyntaxRules: [
      {
        title: 'İki Nokta (:) ve 4 Boşluk Girinti',
        rule: 'if, for, while, def, class satırları mutlaka : ile biter ve altındaki blok 4 boşluk içeriden başlar.',
        example: 'if bakiye > 0:\n    print("İşlem onaylandı")',
        watchOut: 'Tab ve boşluk (Space) karıştırmak IndentationError hatasına yol açar.',
      },
      {
        title: 'snake_case İsimlendirme Standardı',
        rule: 'Değişken ve fonksiyonlar küçük harf + alt çizgi (toplam_tutar, kullanici_bul), sınıflar PascalCase yazılır.',
        example: 'def siparis_hesapla(birim_fiyat: float, adet: int) -> float:',
        watchOut: 'Değişken adları rakamla başlayamaz ve Türkçe boşluk içeremez.',
      },
      {
        title: 'f-string ile Metin Formatlama',
        rule: 'Metnin başına f koyarak süslü parantez içinde doğrudan değişken veya hesaplama yazabilirsin.',
        example: 'print(f"Toplam: {tutar:.2f} TL")',
        watchOut: 'Metin ile sayıyı "Tutar: " + 50 şeklinde toplayamazsın; f-string veya str(50) kullan.',
      },
      {
        title: 'None Kontrolünde == Değil "is" Kullan',
        rule: 'Boş değer kontrolü Python’da her zaman "is None" veya "is not None" ile yazılır.',
        example: 'if kullanici is None:\n    return {"hata": "Bulunamadı"}',
        watchOut: 'Booleans büyük harfle başlar: True ve False (true/false değil!).',
      },
    ],
    operators: [
      {
        symbol: '+  -  *  /  //  %  **',
        category: 'Aritmetik',
        meaning: '/ ondalık böler, // tam sayı böler, ** üs alır',
        writingRule: '7 / 2 sonucu 3.5 iken 7 // 2 sonucu 3 döner.',
        example: 'sayfa_sayisi = (toplam + 9) // 10',
      },
      {
        symbol: '==  !=  <  >  <=  >=',
        category: 'Karşılaştırma',
        meaning: 'Değer karşılaştırmaları (zincirleme destekler)',
        writingRule: 'Python’da 18 <= yas <= 65 şeklinde zincirleme yazılabilir.',
        example: 'if 200 <= status_code < 300:',
      },
      {
        symbol: 'and  or  not',
        category: 'Mantıksal',
        meaning: '&& ve || yerine İngilizce kelimeler kullanılır',
        writingRule: 'Python’da && veya || geçersizdir; mutlaka and / or / not yazılır.',
        example: 'if aktif and not kilitli:',
      },
      {
        symbol: 'in  not in  is',
        category: 'Atama & Özel',
        meaning: 'Üyelik testi (liste/sözlükte var mı) ve kimlik testi',
        writingRule: 'Bir anahtarın dict içinde olup olmadığını "key in veri" ile kontrol et.',
        example: 'if "Authorization" in headers:',
      },
    ],
    keywords: [
      {
        keyword: 'def / return',
        purpose: 'Fonksiyon tanımlama ve sonuç döndürme',
        syntaxPattern: 'def fonksiyon_adi(param: tip) -> donus_tipi:',
        example: 'def kdv_ekle(fiyat: float) -> float:\n    return fiyat * 1.20',
      },
      {
        keyword: 'if / elif / else',
        purpose: 'Çoklu koşul dallanması (else if değil elif!)',
        syntaxPattern: 'if kosul1: ... elif kosul2: ... else: ...',
        example: 'if kod == 200: durum = "OK"\nelif kod == 404: durum = "Yok"',
      },
      {
        keyword: 'for ... in ...',
        purpose: 'Liste, sözlük veya range üzerinde döngü',
        syntaxPattern: 'for eleman in koleksiyon:',
        example: 'for u in urunler:\n    print(u["ad"])',
      },
      {
        keyword: 'try / except / finally',
        purpose: 'Hata yakalama (catch değil except!)',
        syntaxPattern: 'try: ... except ValueError as e: ...',
        example: 'try:\n    sayi = int(girdi)\nexcept ValueError:\n    sayi = 0',
      },
      {
        keyword: 'with ... as ...',
        purpose: 'Dosya veya DB bağlantısını otomatik kapatma',
        syntaxPattern: 'with open("log.txt", "r") as f:',
        example: 'with open("ayar.json") as f:\n    veri = f.read()',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'Sözlük (Dict / JSON) Verisi İşleme ve Güvenli Okuma',
        whenToUse: 'FastAPI/Django’ya gelen JSON gövdesinden alan okurken KeyError almamak için.',
        formula: 'sozluk.get("anahtar", varsayilan_deger)',
        workingCode: `istek = {"email": "zehra@kurumsal.io", "rol": "Admin"}
rol = istek.get("rol", "Misafir")
departman = istek.get("departman", "Genel")
print(f"{rol} - {departman}")`,
        explanation: 'istek["departman"] hata fırlatırken .get() anahtar yoksa güvenli varsayılan değeri döndürür.',
      },
      {
        stepNumber: '02',
        taskTitle: 'List Comprehension ile Tek Satırda Filtreleme',
        whenToUse: 'Bir listeden belirli şartı sağlayan kayıtları yeni listeye dönüştürürken.',
        formula: '[donusum for eleman in liste if kosul]',
        workingCode: `siparisler = [120, 850, 45, 1300]
yuksek = [tutar for tutar in siparisler if tutar >= 500]
print(yuksek)  # [850, 1300]`,
        explanation: 'Hem daha kısa hem de standart append döngüsüne göre daha hızlı çalışır.',
      },
    ],
  },

  javascript: {
    languageId: 'javascript',
    headline: 'JavaScript / Node.js ile Kod Nasıl Yazılır?',
    intro:
      'JavaScript hem tarayıcıda hem de Node.js backend servislerinde çalışır. Modern yazım kuralında var yerine const ve let, klasik fonksiyonlar yerine ok fonksiyonu (=>) ve async/await kullanılır.',
    fileStructureNote: 'Dosya uzantısı .js / .ts · ES Modules (import / export) standardı kullanılır.',
    skeletonCode: `// 1. Değişmeyecek değer için const, değişecek için let kullan
const kullanici = "Zehra";
let deneme = 1;

// 2. Arrow function ve şablon metin (\`...\`)
const selamla = (ad) => \`Merhaba \${ad}, deneme #\${deneme}\`;
console.log(selamla(kullanici));`,
    goldenSyntaxRules: [
      {
        title: 'Her Zaman const ile Başla, Gerekirse let Yap',
        rule: 'Eski var anahtar kelimesini kullanma; yeniden atanmayacak tüm değişken ve fonksiyonlarda const kullan.',
        example: 'const port = 3000;\nlet aktifKullaniciSayisi = 0;',
        watchOut: 'var blok kapsamına (block scope) uymaz ve beklenmeyen değişken sızıntısı üretir.',
      },
      {
        title: 'Her Zaman Üçlü Eşittir (=== ve !==) Kullan',
        rule: 'Çift == otomatik tip dönüştürür ("5" == 5 true olur!). Kesin eşitlik için daima === kullan.',
        example: 'if (statusCode === 200) { ... }',
        watchOut: '0 == "" veya null == undefined gibi tuzaklardan korunmanın tek yolu === kullanmaktır.',
      },
      {
        title: 'Template Literal (`...`) Kullanımı',
        rule: 'Metin içine değişken yerleştirirken ters tırnak (`) ve ${degisken} yazılır.',
        example: 'const url = `/api/v1/users/${userId}`;',
        watchOut: 'Normal tek tırnak içinde ${userId} çalışmaz, düz metin olarak görünür.',
      },
    ],
    operators: [
      {
        symbol: '===  !==  >  <  >=  <=',
        category: 'Karşılaştırma',
        meaning: 'Hem değer hem tip eşitliği kontrolü',
        writingRule: 'JavaScript’te eşitlik kontrolü daima === ile yazılır.',
        example: 'const onayli = (rol === "Admin" && aktif === true);',
      },
      {
        symbol: '&&  ||  !  ??',
        category: 'Mantıksal',
        meaning: 'VE, VEYA, DEĞİL ve Nullish Coalescing (??)',
        writingRule: '0 veya "" geçerli değerken yalnızca null/undefined durumunda varsayılan almak için ?? kullan.',
        example: 'const limit = req.query.limit ?? 20;',
      },
      {
        symbol: '?.  ...  =>',
        category: 'Atama & Özel',
        meaning: 'Optional Chaining, Spread kopyalama ve Arrow Function',
        writingRule: 'Nesne kopyalarken veya birleştirirken { ...eski, yeniAlan: 1 } şeklinde kullanılır.',
        example: 'const ad = user?.profile?.name ?? "Bilinmiyor";',
      },
    ],
    keywords: [
      {
        keyword: 'const / let',
        purpose: 'Blok kapsamlı sabit ve değişken tanımlama',
        syntaxPattern: 'const ad = deger; / let sayac = 0;',
        example: 'const apiUrl = "https://api.ornek.com";',
      },
      {
        keyword: 'async / await',
        purpose: 'Promise tabanlı API ve veritabanı çağrılarını okunaklı yazma',
        syntaxPattern: 'async function getir() { const res = await fetch(url); }',
        example: 'const data = await db.users.findMany();',
      },
      {
        keyword: 'import / export',
        purpose: 'Modüler dosya paylaşımı',
        syntaxPattern: 'export function hesapla() {} · import { hesapla } from "./math.js";',
        example: 'export const PORT = 3000;',
      },
      {
        keyword: 'try / catch / finally',
        purpose: 'Asenkron veya senkron hataları yakalama',
        syntaxPattern: 'try { await islem(); } catch (err) { console.error(err); }',
        example: 'catch (err) { res.status(500).json({ error: "Sunucu hatası" }); }',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'Dizi Metodları (.filter, .map, .reduce) ile Veri Dönüştürme',
        whenToUse: 'API yanıtını biçimlendirirken veya toplu kayıt hesaplarken.',
        formula: 'dizi.filter(x => kosul).map(x => yeniSekil)',
        workingCode: `const siparisler = [
  { id: 1, tutar: 500, odendi: true },
  { id: 2, tutar: 250, odendi: false },
  { id: 3, tutar: 900, odendi: true },
];
const toplamCiro = siparisler
  .filter((s) => s.odendi)
  .reduce((acc, s) => acc + s.tutar, 0);
console.log(toplamCiro); // 1400`,
        explanation: 'Orijinal diziyi bozmadan (immutable) temiz ve hatasız veri boru hattı kurarsın.',
      },
      {
        stepNumber: '02',
        taskTitle: 'Express Backend Endpoint ve Hata Yönetimi',
        whenToUse: 'Node.js ile JSON döndüren güvenli REST API yazarken.',
        formula: 'app.get("/yol", async (req, res) => { ... })',
        workingCode: `app.post("/api/v1/users", async (req, res) => {
  const { fullName, email } = req.body ?? {};
  if (!fullName || !email) {
    return res.status(400).json({ error: "Ad ve e-posta zorunludur." });
  }
  return res.status(201).json({ fullName, email });
});`,
        explanation: 'Destructuring ({ fullName, email }) ile gövdeden veri çekip erken return ile doğrulama yapılır.',
      },
    ],
  },

  php: {
    languageId: 'php',
    headline: 'PHP ile Backend Kodu Nasıl Yazılır?',
    intro:
      'PHP web sunucularında doğrudan çalışan güçlü bir backend dilidir. Tüm PHP kodları <?php etiketiyle başlar, her değişkenin başında dolar işareti ($) bulunur ve satırlar noktalı virgül (;) ile biter.',
    fileStructureNote: 'Dosya uzantısı .php · <?php ile açılır; salt PHP dosyasında kapanış ?> konmaz.',
    skeletonCode: `<?php
declare(strict_types=1);

// 1. Değişkenler her zaman $ ile başlar
$kullanici = "Zehra";
$yetkili = true;

// 2. Metin birleştirme nokta (.) ile yapılır
if ($yetkili) {
    echo "Hoş geldin " . $kullanici . "!";
}`,
    goldenSyntaxRules: [
      {
        title: 'Her Değişkenin Başında $ İşareti Zorunludur',
        rule: 'Değişken tanımlarken de kullanırken de başına mutlaka $ yazılır ($isim, $toplam).',
        example: '$fiyat = 240.50;\n$adet = 3;',
        watchOut: 'Değişken adları büyük/küçük harfe duyarlıdır ($Ad ile $ad farklıdır).',
      },
      {
        title: 'Metin Birleştirme + Değil Nokta (.) ile Yapılır',
        rule: 'PHP’de iki metni birleştirmek için . operatörü veya çift tırnak içinde değişken kullanılır.',
        example: '$tamAd = $ad . " " . $soyad;',
        watchOut: '"Merhaba " + "Dünya" yazmak PHP 8’de TypeError hatası verir!',
      },
      {
        title: 'Dizi Okuma ve Nesne Erişimi (=> ve ->)',
        rule: 'İlişkisel dizilerde anahtar-değer için =>, nesne metot/özellik erişiminde -> kullanılır.',
        example: '$user = ["ad" => "Zehra"];\n$stmt->execute([$id]);',
        watchOut: 'JS/C#’taki nokta (.) nesne erişimi PHP’de yoktur, daima -> kullanılır.',
      },
      {
        title: 'Veritabanında Her Zaman PDO Prepared Statement Kullan',
        rule: 'Kullanıcı girdisini asla SQL metnine doğrudan ekleme; ? veya :param yer tutucusu kullan.',
        example: '$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");\n$stmt->execute(["email" => $email]);',
        watchOut: 'Doğrudan "WHERE id = " . $_GET["id"] yazmak SQL Injection açığı oluşturur.',
      },
    ],
    operators: [
      {
        symbol: '.  .=',
        category: 'Atama & Özel',
        meaning: 'Metin birleştirme ve mevcut metne ekleme',
        writingRule: 'PHP’de string birleştirme her zaman nokta ile yapılır.',
        example: '$mesaj = "Sipariş #"; $mesaj .= $id;',
      },
      {
        symbol: '===  !==  ==  !=',
        category: 'Karşılaştırma',
        meaning: 'Tip + değer eşitliği (=== tercih edilir)',
        writingRule: 'Güvenli kıyaslama için her zaman === ve !== kullan.',
        example: 'if ($rol === "Admin") { ... }',
      },
      {
        symbol: '??  ->  =>  ::',
        category: 'Atama & Özel',
        meaning: 'Null birleştirme, nesne erişimi, dizi eşleme, statik erişim',
        writingRule: 'GET/POST verisini güvenle almak için $_POST["ad"] ?? "" kullanılır.',
        example: '$sayfa = (int)($_GET["page"] ?? 1);',
      },
    ],
    keywords: [
      {
        keyword: 'function / return',
        purpose: 'Tip tanımlı fonksiyon oluşturma',
        syntaxPattern: 'function hesapla(float $tutar): float { return ...; }',
        example: 'function kdv(float $f): float { return $f * 1.20; }',
      },
      {
        keyword: 'foreach ($dizi as $k => $v)',
        purpose: 'Dizi ve veritabanı satırları üzerinde dönme',
        syntaxPattern: 'foreach ($kayitlar as $satir) { ... }',
        example: 'foreach ($urunler as $u) { echo $u["ad"]; }',
      },
      {
        keyword: 'password_hash / password_verify',
        purpose: 'Parolaları güvenli biçimde şifreleme ve doğrulama',
        syntaxPattern: '$hash = password_hash($sifre, PASSWORD_DEFAULT);',
        example: 'if (password_verify($girilen, $dbHash)) { /* giriş OK */ }',
      },
      {
        keyword: 'json_encode / json_decode',
        purpose: 'PHP dizisini JSON API yanıtına çevirme',
        syntaxPattern: 'echo json_encode($veri, JSON_UNESCAPED_UNICODE);',
        example: 'header("Content-Type: application/json"); echo json_encode($user);',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'PDO ile Güvenli Veritabanı Sorgusu & JSON Çıktısı',
        whenToUse: 'PHP’de REST API endpoint’i geliştirirken.',
        formula: '$stmt = $pdo->prepare(SQL); $stmt->execute([param]); $rows = $stmt->fetchAll();',
        workingCode: `<?php
header('Content-Type: application/json; charset=utf-8');
$email = trim($_POST['email'] ?? '');

if ($email === '') {
    http_response_code(400);
    echo json_encode(['error' => 'E-posta zorunludur'], JSON_UNESCAPED_UNICODE);
    exit;
}

$stmt = $pdo->prepare('SELECT id, ad_soyad FROM kullanicilar WHERE email = :email');
$stmt->execute(['email' => $email]);
echo json_encode($stmt->fetch(PDO::FETCH_ASSOC), JSON_UNESCAPED_UNICODE);`,
        explanation: 'Parametreli sorgu + uygun HTTP durum kodu + Türkçe karakter dostu JSON yanıtı standart kurumsal kalıptır.',
      },
    ],
  },

  sql: {
    languageId: 'sql',
    headline: 'SQL Sorguları Hangi Sıra ve Kurallarla Yazılır?',
    intro:
      'SQL bildirimsel (declarative) bir veritabanı dilidir: "Nasıl döngü kuracağını" değil, "hangi tabloda hangi şartla ne istediğini" belli bir anahtar kelime sırasıyla yazarsın.',
    fileStructureNote: 'Standart yazım sırası: SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT;',
    skeletonCode: `-- Yazım sırası ASLA değişmez:
SELECT d.ad AS departman, COUNT(c.id) AS kisi_sayisi, AVG(c.maas) AS ort_maas
FROM calisanlar c
INNER JOIN departmanlar d ON c.departman_id = d.id
WHERE c.maas >= 60000
GROUP BY d.ad
HAVING COUNT(c.id) >= 1
ORDER BY ort_maas DESC
LIMIT 10;`,
    goldenSyntaxRules: [
      {
        title: 'Zorunlu Anahtar Kelime Sırası',
        rule: 'SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT sırası bozulursa sorgu hata verir.',
        example: 'SELECT ad FROM calisanlar WHERE maas > 70000 ORDER BY maas DESC;',
        watchOut: 'WHERE satırı asla GROUP BY’dan sonra yazılmaz; gruplama sonrası filtre için HAVING kullanılır.',
      },
      {
        title: 'Metinler Tek Tırnak (\'...\') İçinde Yazılır',
        rule: 'SQL standartında metin değerleri tek tırnak (\'İstanbul\') ile yazılır; sayılara tırnak konmaz.',
        example: "WHERE sehir = 'İstanbul' AND maas >= 80000",
        watchOut: 'Çift tırnak PostgreSQL gibi motorlarda sütun adı olarak algılanır, değer için tek tırnak kullan.',
      },
      {
        title: 'NULL Kontrolü = ile Değil IS NULL ile Yapılır',
        rule: 'NULL bilinmeyen değerdir; sutun = NULL her zaman boş döner. IS NULL veya IS NOT NULL yazılır.',
        example: 'SELECT * FROM siparisler WHERE iptal_tarihi IS NULL;',
        watchOut: 'WHERE telefon != NULL yazmak mantık hatasıdır; WHERE telefon IS NOT NULL yazmalısın.',
      },
      {
        title: 'UPDATE ve DELETE’te WHERE Olmazsa Tüm Tablo Etkilenir',
        rule: 'Güncelleme ve silme komutlarını çalıştırmadan önce aynı WHERE koşulunu SELECT ile test et.',
        example: 'UPDATE calisanlar SET maas = 95000 WHERE id = 4;',
        watchOut: 'WHERE unutulan bir DELETE FROM musteriler; komutu tüm müşteri tablosunu siler!',
      },
    ],
    operators: [
      {
        symbol: '=  <>  !=  >  <  >=  <=',
        category: 'Karşılaştırma',
        meaning: 'Eşitlik ve aralık karşılaştırması (SQL’de eşitlik tek = ile yapılır!)',
        writingRule: 'C#/JS’ten farklı olarak SQL’de eşitlik testi == değil tek = işaretidir.',
        example: "WHERE durum = 'Odendi' AND tutar >= 25000",
      },
      {
        symbol: 'AND  OR  NOT',
        category: 'Mantıksal',
        meaning: 'Koşulları birleştirme',
        writingRule: 'AND ve OR birlikte kullanıldığında mutlaka parantez ile grupla.',
        example: "WHERE (sehir = 'İstanbul' OR sehir = 'Ankara') AND aktif = 1",
      },
      {
        symbol: 'LIKE  IN  BETWEEN  IS NULL',
        category: 'Atama & Özel',
        meaning: 'Desen arama (% çok karakter), liste içi kontrol ve aralık',
        writingRule: "LIKE 'A%' A ile başlayanları, LIKE '%Tech%' içinde Tech geçenleri bulur.",
        example: "WHERE sirket LIKE '%FinTech%' AND yil BETWEEN 2025 AND 2026",
      },
    ],
    keywords: [
      {
        keyword: 'SELECT / AS / DISTINCT',
        purpose: 'Sütun seçme, takma ad verme ve tekrarları kaldırma',
        syntaxPattern: 'SELECT DISTINCT sehir AS lokasyon FROM musteriler;',
        example: 'SELECT ad_soyad, maas AS brut_maas FROM calisanlar;',
      },
      {
        keyword: 'INNER JOIN / LEFT JOIN ... ON',
        purpose: 'İki tabloyu Foreign Key / Primary Key üzerinden birleştirme',
        syntaxPattern: 'FROM tablo1 a INNER JOIN tablo2 b ON a.fk = b.pk',
        example: 'FROM musteriler m LEFT JOIN siparisler s ON m.id = s.musteri_id',
      },
      {
        keyword: 'GROUP BY / COUNT / SUM / AVG',
        purpose: 'Kategori bazlı özet ve istatistik hesaplama',
        syntaxPattern: 'SELECT kategori, COUNT(*) FROM tablo GROUP BY kategori;',
        example: 'SELECT seviye, AVG(maas) FROM calisanlar GROUP BY seviye;',
      },
      {
        keyword: 'CREATE INDEX',
        purpose: 'WHERE ve JOIN sütunlarını B-Tree indeksle hızlandırma',
        syntaxPattern: 'CREATE INDEX idx_ad ON tablo (sutun);',
        example: 'CREATE INDEX idx_siparis_musteri ON siparisler (musteri_id);',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'İki Tabloyu Birleştirip Özet Rapor Çıkarma',
        whenToUse: 'Müşteri bazlı toplam sipariş cirosunu hesaplamak istediğinde.',
        formula: 'SELECT ... FROM A INNER JOIN B ON A.id = B.a_id GROUP BY A.id ORDER BY toplam DESC;',
        workingCode: `SELECT m.sirket, COUNT(s.id) AS siparis_sayisi, SUM(s.tutar) AS toplam_ciro
FROM musteriler m
INNER JOIN siparisler s ON m.id = s.musteri_id
WHERE s.durum = 'Odendi'
GROUP BY m.sirket
ORDER BY toplam_ciro DESC;`,
        explanation: 'SELECT içindeki agregat olmayan her sütun (m.sirket) GROUP BY içinde de yer almalıdır.',
      },
    ],
  },

  java: {
    languageId: 'java',
    headline: 'Java ile Kurumsal Kod Nasıl Yazılır?',
    intro:
      'Java tamamen sınıf tabanlı, güçlü tipli ve Spring Boot ile kurumsal mikroservislerin bel kemiğidir. Her kod bir class içinde yaşar, satırlar ; ile biter.',
    fileStructureNote: 'Dosya adı içindeki public class adıyla birebir aynı olmalıdır (OrderService.java).',
    skeletonCode: `public class Main {
    public static void main(String[] args) {
        String kullanici = "Zehra";
        int yetkiSeviyesi = 3;

        if (yetkiSeviyesi >= 2) {
            System.out.println("Hoş geldin " + kullanici);
        }
    }
}`,
    goldenSyntaxRules: [
      {
        title: 'String Eşitliği == ile Değil .equals() ile Yapılır',
        rule: 'Java’da == nesne bellek adresini karşılaştırır; metin içeriği daima .equals() ile kontrol edilir.',
        example: 'if ("Admin".equals(rol)) { ... }',
        watchOut: 'rol == "Admin" çoğu zaman false döner; sabiti başa yazmak ("Admin".equals(rol)) NullPointerException’ı da önler.',
      },
      {
        title: 'Dosya Adı = Public Sınıf Adı',
        rule: 'public class PaymentService tanımladıysan dosya adı mutlaka PaymentService.java olmalıdır.',
        example: 'public record UserResponse(Long id, String email) {}',
        watchOut: 'Büyük/küçük harf farkı bile derleme hatası verir.',
      },
    ],
    operators: [
      {
        symbol: '==  !=  >  <  >=  <=',
        category: 'Karşılaştırma',
        meaning: 'İlkel tiplerde (int, double, boolean) değer karşılaştırması',
        writingRule: 'int/long için ==, String/Object için .equals() kullanılır.',
        example: 'boolean uygun = (yas >= 18 && "TR".equals(ulke));',
      },
      {
        symbol: '&&  ||  !',
        category: 'Mantıksal',
        meaning: 'Kısa devreli VE, VEYA ve DEĞİL operatörleri',
        writingRule: 'Null kontrolünü her zaman && operatörünün soluna yaz.',
        example: 'if (user != null && user.isActive())',
      },
      {
        symbol: '->  ::',
        category: 'Atama & Özel',
        meaning: 'Lambda ifadesi ve Metot Referansı (Stream API)',
        writingRule: 'Koleksiyon filtrelemede stream().filter(x -> ...).toList() kullanılır.',
        example: 'var aktifler = users.stream().filter(User::isActive).toList();',
      },
    ],
    keywords: [
      {
        keyword: 'public / private / final',
        purpose: 'Erişim kapsamı ve değiştirilemezlik (immutability)',
        syntaxPattern: 'private final UserRepository repo;',
        example: 'private final OrderRepository orderRepo;',
      },
      {
        keyword: 'class / interface / record',
        purpose: 'Sınıf, sözleşme ve DTO tanımı',
        syntaxPattern: 'public record OrderDto(Long id, BigDecimal total) {}',
        example: 'public interface PaymentGateway { boolean charge(BigDecimal amount); }',
      },
      {
        keyword: 'try / catch / throws',
        purpose: 'Checked/Unchecked istisna yönetimi',
        syntaxPattern: 'try { ... } catch (IllegalArgumentException e) { ... }',
        example: 'throw new IllegalArgumentException("Tutar pozitif olmalı");',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'Stream API ile Liste Filtreleme ve Dönüştürme',
        whenToUse: 'Entity listesini DTO listesine dönüştürürken.',
        formula: 'liste.stream().filter(x -> kosul).map(x -> donusum).toList()',
        workingCode: `List<Integer> tutarlar = List.of(120, 480, 90, 750);
int toplam = tutarlar.stream()
    .filter(t -> t >= 200)
    .mapToInt(Integer::intValue)
    .sum();
System.out.println("Toplam: " + toplam); // 1230`,
        explanation: 'Modern Java’da döngü karmaşası yerine Stream boru hattı standarttır.',
      },
    ],
  },

  cpp: {
    languageId: 'cpp',
    headline: 'C++ ile Yüksek Performanslı Kod Nasıl Yazılır?',
    intro:
      'C++ hem donanıma yakın bellek kontrolü hem de modern STL (vector, string, smart pointers) ile yüksek hızlı sistem ve oyun/motor backendleri geliştirmek için kullanılır.',
    fileStructureNote: 'Dosya uzantısı .cpp · Başlıklar #include <...> ile eklenir; giriş noktası int main().',
    skeletonCode: `#include <iostream>
#include <string>

int main() {
    std::string ad = "Zehra";
    int puan = 95;
    std::cout << "Merhaba " << ad << " · Puan: " << puan << "\\n";
    return 0;
}`,
    goldenSyntaxRules: [
      {
        title: 'Modern C++’ta Ham Dizi Yerine std::vector ve std::string Kullan',
        rule: 'Bellek taşması riskini azaltmak için sabit C dizileri yerine STL kapsayıcıları tercih et.',
        example: 'std::vector<int> sayilar = {10, 20, 30};',
        watchOut: 'Ham new/delete yerine std::unique_ptr kullanarak bellek sızıntısını önle.',
      },
      {
        title: 'Büyük Nesneleri const Referans (&) ile Geçir',
        rule: 'Fonksiyon parametrelerinde gereksiz kopyalamayı önlemek için const std::string& yazılır.',
        example: 'void yazdir(const std::string& mesaj) { std::cout << mesaj; }',
        watchOut: 'Değerle (by value) büyük vektör geçirmek her çağrıda tüm belleği kopyalar.',
      },
    ],
    operators: [
      {
        symbol: '<<  >>',
        category: 'Atama & Özel',
        meaning: 'Akış yazma (cout <<) ve akıştan okuma (cin >>)',
        writingRule: 'Birden fazla değer << ile art arda zincirlenir.',
        example: 'std::cout << "Sonuc: " << toplam << "\\n";',
      },
      {
        symbol: '::  ->  &  *',
        category: 'Atama & Özel',
        meaning: 'Ad alanı (std::), işaretçi erişimi, referans/adres ve dereference',
        writingRule: 'Kapsam çözünürlüğü için :: kullanılır (std::vector).',
        example: 'const auto& ilk = sayilar.front();',
      },
      {
        symbol: '==  !=  &&  ||',
        category: 'Karşılaştırma',
        meaning: 'Eşitlik ve mantıksal operatörler',
        writingRule: 'C/C#/Java ile aynı kurallarla parantez içinde yazılır.',
        example: 'if (!liste.empty() && liste.size() <= 100)',
      },
    ],
    keywords: [
      {
        keyword: 'auto / const / constexpr',
        purpose: 'Tip çıkarımı ve derleme zamanı sabiti',
        syntaxPattern: 'const auto boyut = veri.size();',
        example: 'constexpr int MAX_BAGLANTI = 128;',
      },
      {
        keyword: 'for (const auto& x : liste)',
        purpose: 'Modern aralık tabanlı (range-based) döngü',
        syntaxPattern: 'for (const auto& item : vectorAdi) { ... }',
        example: 'for (const auto& s : sayilar) toplam += s;',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'std::vector ile Güvenli Döngü ve Toplam Hesabı',
        whenToUse: 'Dinamik boyutlu sayısal veya nesne listelerini işlerken.',
        formula: 'for (const auto& x : vektor) { ... }',
        workingCode: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> sureler = {12, 18, 9, 25};
    int toplam = 0;
    for (int ms : sureler) {
        if (ms > 10) toplam += ms;
    }
    std::cout << "Toplam: " << toplam << " ms\\n";
}`,
        explanation: 'İndeks taşması (out-of-bounds) riski olmadan temiz ve yüksek hızlı iterasyon sağlar.',
      },
    ],
  },

  c: {
    languageId: 'c',
    headline: 'C ile Sistem Seviyesi Kod Nasıl Yazılır?',
    intro:
      'C tüm modern dillerin sözdizimi temelidir. Bellek, işaretçiler (pointers) ve veri tipleri tamamen geliştiricinin açık kontrolündedir.',
    fileStructureNote: 'Dosya uzantısı .c · Girdi/çıktı için #include <stdio.h> ve int main(void) kullanılır.',
    skeletonCode: `#include <stdio.h>

int main(void) {
    int yas = 22;
    double ortalama = 3.65;
    printf("Yas: %d | Ortalama: %.2f\\n", yas, ortalama);
    return 0;
}`,
    goldenSyntaxRules: [
      {
        title: 'printf / scanf Format Belirteçlerini Doğru Eşleştir',
        rule: 'int için %d, double için %f (%lf scanf’te), char için %c, metin için %s kullanılır.',
        example: 'printf("Toplam: %d\\n", toplam);',
        watchOut: 'scanf’te değişkenin önüne adres operatörü (&) koymayı unutma: scanf("%d", &sayi);',
      },
      {
        title: 'Diziler 0’dan Başlar ve Sınır Kontrolü Senin Sorumluluğundadır',
        rule: 'int dizi[5] için geçerli indeksler yalnızca 0, 1, 2, 3, 4’tür.',
        example: 'for (int i = 0; i < 5; i++) { ... }',
        watchOut: 'dizi[5] okumak/yazmak tanımsız davranış (Undefined Behavior) ve güvenlik açığı doğurur.',
      },
    ],
    operators: [
      {
        symbol: '&  *',
        category: 'Atama & Özel',
        meaning: '& değişkenin bellek adresini alır, * adresteki değere erişir',
        writingRule: 'İşaretçi tanımlarken int *ptr = &sayi; şeklinde yazılır.',
        example: 'int x = 10; int *p = &x; *p = 25; // x artık 25',
      },
      {
        symbol: '+  -  *  /  %  ++  --',
        category: 'Aritmetik',
        meaning: 'Temel matematik ve 1 artırma/azaltma',
        writingRule: 'İki int bölünürse küsurat atılır; ondalık için (double)a / b dönüşümü yapılır.',
        example: 'double ort = (double)toplam / adet;',
      },
      {
        symbol: '==  !=  &&  ||  !',
        category: 'Mantıksal',
        meaning: '0 yanlış (false), 0 dışı her sayı doğru (true) kabul edilir',
        writingRule: 'Eşitlik testi mutlaka == ile yapılır.',
        example: 'if (sayi > 0 && sayi % 2 == 0)',
      },
    ],
    keywords: [
      {
        keyword: 'int / double / char / void',
        purpose: 'Temel bellek veri tipleri',
        syntaxPattern: 'int sayac = 0; double oran = 0.18;',
        example: 'void selamla(void) { printf("Hazir\\n"); }',
      },
      {
        keyword: 'struct',
        purpose: 'İlgili alanları tek veri yapısında toplama',
        syntaxPattern: 'struct Ogrenci { int id; double notOrt; };',
        example: 'struct Ogrenci o1 = {101, 3.80};',
      },
    ],
    recipes: [
      {
        stepNumber: '01',
        taskTitle: 'Fonksiyon Yazma ve Dizide En Büyük Değeri Bulma',
        whenToUse: 'C’de modüler fonksiyon ve dizi parametresi kullanırken.',
        formula: 'donusTipi fonksiyonAdi(const int dizi[], int uzunluk)',
        workingCode: `#include <stdio.h>

int enBuyukBul(const int dizi[], int n) {
    int max = dizi[0];
    for (int i = 1; i < n; i++) {
        if (dizi[i] > max) max = dizi[i];
    }
    return max;
}

int main(void) {
    int notlar[] = {75, 92, 84, 98, 67};
    printf("En yuksek: %d\\n", enBuyukBul(notlar, 5));
    return 0;
}`,
        explanation: 'C’de dizi fonksiyona geçerken boyutunu bilmediği için uzunluk (n) ikinci parametre olarak verilir.',
      },
    ],
  },
};
