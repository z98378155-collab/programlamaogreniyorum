import type { ExtendedChapterContent } from './types';

export const PHP_EXTENDED: Record<string, ExtendedChapterContent> = {
  'php-ch1': {
    page1ExtendedTheory: [
      'PHP sunucu tarafında (`<?php ... ?>`) çalışan açık kaynaklı bir web dilidir. Tarayıcı asla PHP kodunu görmez; sunucu veritabanı/hesaplama işlemlerini yapıp yalnızca saf HTML veya JSON çıktısı gönderir. Her ifade `;` ile biter (`<?= $ad ?>` kısa `echo` yazımıdır). Yorumlar `//`, `#` veya `/* ... */` ile açılır.',
      'Tüm değişkenler **`$`** ile başlar ve büyük/küçük harf duyarlıdır (`$yas` ≠ `$Yas`). Tür ve boşluk incelemek için **`gettype($x)`**, **`var_dump($x)`**, **`isset($x)`** (tanımlı ve null değil mi) ve **`empty($x)`** (`0`, `"0"`, `""`, `null`, `false` için `true` döner!) kullanılır. Sabitler **`define("PI", 3.14)`** veya **`const SITE = "App"`** ile `$` olmadan tanımlanır.',
      'Metin birleştirme `+` değil nokta (**`.`**) ile yapılır (`"Merhaba " . $ad`). Çift tırnak `"Selam $ad"` içinde değişken okunurken tek tırnak `\'Selam $ad\'` olduğu gibi düz metin yazar.',
    ],
    page1ArchitectureNotes: [
      'İzole İstek Ömrü (Shared-Nothing): Her HTTP isteği temiz bellekle başlar ve yanıt bitince tüm değişken belleği tamamen sıfırlanır.',
      'Kapanış Etiketi Kuralı: Sadece PHP sınıf/fonksiyonu içeren dosyalarda sondaki `?>` konmaz; yanlışlıkla kalan boşluk HTTP header hatası üretir.',
      '`strict_types=1`: `declare(strict_types=1);` eklenerek yanlış tür aktarımları `TypeError` ile yakalanır.',
      'Tek Tırnak vs Çift Tırnak: Değişken gömülmeyen metinlerde tek tırnak ayrıştırmayı hızlandırır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`isset()` vs `empty()` Kritik Farkı: `$devamsizlik = 0` geçerli bir tamsayıdır; `isset(0)` `true` dönerken `empty(0)` değeri boş sanıp `true` döndürür!',
      '`+` vs `.` Operatörü: `"10" + "20"` PHP’de `30` (sayısal toplama), `"10" . "20"` ise `"1020"` (metin birleştirme) üretir.',
    ],
    page2ReferenceRows: [
      {
        item: 'Etiketler & Yorumlar',
        syntaxOrRule: '<?php ... ?> · <?= $x ?> · // # · /* ... */',
        runtimeBehavior: 'Sunucu kod bloklarını belirler ve hızlı HTML çıktısı üretir.',
        engineeringNote: 'Saf PHP dosyalarında sonda `?>` bırakılmaz.',
      },
      {
        item: 'Değişkenler ($) & Sabitler',
        syntaxOrRule: '$ad = "Elif"; · define("KDV", 0.2); · const MAX = 50;',
        runtimeBehavior: 'Değişkenler `$` alır; sabitler `$` almaz ve değiştirilemez.',
        engineeringNote: '`const` derleme anında, `define()` çalışma anında koşullu tanımlanabilir.',
      },
      {
        item: 'Tür & Durum Denetimi',
        syntaxOrRule: 'gettype($x) · var_dump($x) · isset($x) · empty($x)',
        runtimeBehavior: 'Tipi, içeriği ve değişkenin tanımlı/boş olup olmadığını denetler.',
        engineeringNote: '`0` değerini kaybetmemek için `isset($x) && $x !== ""` kullan.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Metin birleştirirken `+` değil `.` nokta kullan.',
      'Sabit çağırırken başına `$` koyma.',
      'Değişken adlarında Türkçe harf ve boşluk kullanma; büyük-küçük harfe dikkat et.',
      'Satır sonu `;` noktalı virgülünü unutma.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Sabitler, gettype ve isset(0) vs empty(0) Testi',
    page3RealWorldScenarioBody: [
      '`const`, `define`, `gettype` ve sıfır değerinde `isset()` vs `empty()` farkını inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Sabitler ve isset/empty Farkı Kodu',
    page3SecondaryCode: `<?php
declare(strict_types=1);
const KURS = "Yazilim Muhendisligi";
define("BARAJ", 60);
$devamsizlik = 0;

echo KURS . " | Baraj: " . BARAJ . "\\n";
echo "Tip: " . gettype($devamsizlik) . "\\n";
echo "isset(0): " . (isset($devamsizlik) ? "Evet" : "Hayir") . "\\n";
echo "empty(0): " . (empty($devamsizlik) ? "Bos sayildi!" : "Dolu") . "\\n";`,
    page3SecondaryOutput: `Yazilim Muhendisligi | Baraj: 60
Tip: integer
isset(0): Evet
empty(0): Bos sayildi!`,
    page3ThinkAnswerGuide: 'PHP’de `+` her zaman matematiksel toplama yapar; iki metni birleştirmek için daima `.` (nokta) kullanılır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `define()` ile `const` farkı nedir?',
        answer: '`const` derleme zamanında ve sınıflarda çalışır, `if` içinde yazılamaz; `define()` çalışma zamanında koşullu sabit oluşturabilir.',
      },
      {
        question: 'Soru 2: `echo` ile `print` arasındaki fark nedir?',
        answer: '`echo` değer döndürmez ve çoklu argüman alır; `print` daima `1` döndürür ve tek argüman alır.',
      },
    ],
  },
  'php-ch6': {
    page1ExtendedTheory: [
      'PHP’de karşılaştırmalarda gevşek `==` yerine daima tür ve değer denetleyen **`===` ve `!==`** ile Spaceship (`<=>`) operatörü kullanılır. Mantıksal bağlaçlarda **`&&` ve `||`** önceliği `and`/`or` kelimelerinden yüksektir (`$x = true and false` ifadesinde `$x` `true` kalır!).',
      'Karar yapılarında **`if ... elseif ... else`**, `break;` isteyen **`switch-case`** ve PHP 8+ ile gelen `===` kullanan, `break` gerektirmeyen değer döndüren **`match ($kod) { ... }`** kullanılır. Eksik anahtar koruması için **`$x = $veri ?? "Varsayilan"`** yazılır.',
      'Döngülerde **`while`**, **`do-while`** (en az 1 kez çalışır), **`for`** ve PHP dizilerini taşma riski olmadan gezen **`foreach ($dizi as $k => $v)`** yer alır; **`break`** döngüyü sonlandırır, **`continue`** o turu atlar.',
    ],
    page1ArchitectureNotes: [
      'PHP 8 `match`: `switch` gibi alta akmaz (no fall-through) ve sıkı `===` karşılaştırması yapar.',
      'Operatör Önceliği: `and`/`or` atamadan (`=`) sonra işlendiği için mutlaka `&&`/`||` seçilmelidir.',
      '`foreach` Referans Koruması: `foreach ($a as &$x)` sonrası hemen `unset($x);` çağrılmalıdır.',
      '`count()` Önbellekleme: Büyük `for` döngülerinde `count($dizi)` koşuldan önce değişkene alınabilir.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Null Coalescing (`??`) Güvenliği: `$_GET["sayfa"] ?? 1` anahtar yoksa `Undefined array key` uyarısı üretmeden `1` döner.',
      'Çoklu Döngü Çıkışı (`break 2`): İç içe iki döngüden tek komutla çıkmak için `break 2;` kullanılabilir.',
    ],
    page2ReferenceRows: [
      {
        item: '=== · <=> · ?? Operatörleri',
        syntaxOrRule: '$rol === "Admin" · $a <=> $b · $_GET["p"] ?? 1',
        runtimeBehavior: 'Sıkı eşitlik, 3 yönlü sıralama (`-1, 0, 1`) ve güvenli null varsayılanı sunar.',
        engineeringNote: 'Gevşek `==` kullanmak giriş formlarında güvenlik açığı doğurabilir.',
      },
      {
        item: 'if / elseif · switch · PHP 8 match',
        syntaxOrRule: '$harf = match (true) { $p >= 85 => "AA", default => "BB" };',
        runtimeBehavior: 'Koşula göre dallanır; `match` doğrudan değer üretir ve `break` gerektirmez.',
        engineeringNote: 'PSR-12 standardında `else if` yerine bitişik `elseif` yazılır.',
      },
      {
        item: 'while · do-while · for · foreach',
        syntaxOrRule: 'foreach ($notlar as $ad => $p) { ... }',
        runtimeBehavior: 'Sayaç veya koşul bazlı tekrarları güvenli biçimde yürütür.',
        engineeringNote: 'Aralıklı indekslere sahip dizilerde `for` değil `foreach` kullan.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Karşılaştırmalarda `===`, mantıkta `&&` / `||` kullan.',
      '`switch` içinde her `case` sonuna `break;` koy.',
      'Tanımsız dizi anahtarları için `??` operatörünü kullan.',
      '`foreach`’te `&` kullandıysan döngü ardından `unset()` yaz.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: PHP 8 match ve foreach Sınıf Puanlama Akışı',
    page3RealWorldScenarioBody: [
      'Eksik puanlarda `??` ve `continue` ile tur atlayıp geçerli notları PHP 8 `match` ile harflendirelim.',
    ],
    page3SecondaryCodeTitle: 'foreach, continue, ?? ve match Kullanımı',
    page3SecondaryCode: `<?php
$liste = [["ad" => "Zeynep", "not" => 92], ["ad" => "Mert", "not" => null], ["ad" => "Ece", "not" => 68]];
foreach ($liste as $o) {
    $p = $o["not"] ?? -1;
    if ($p < 0) { echo "{$o['ad']}: Girmedi (continue)\\n"; continue; }
    $harf = match (true) { $p >= 85 => "AA", $p >= 70 => "BB", default => "CC" };
    echo "{$o['ad']} ({$p}): {$harf}\\n";
}`,
    page3SecondaryOutput: `Zeynep (92): AA
Mert: Girmedi (continue)
Ece (68): CC`,
    page3ThinkAnswerGuide: '`foreach` dizinin dahili işaretçisiyle çalıştığından aradan eleman silinse bile indeks taşması yaşamaz; klasik `for ($i = 0; $i < count($d); $i++)` ise eksik anahtarda hata verir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `$x = true and false;` ifadesinde `$x` neden `true` çıkar?',
        answer: '`=` atama operatörü `and` kelimesinden öncelikli olduğu için `($x = true) and false` şeklinde çalışır; doğrusu `&&` yazmaktır.',
      },
      {
        question: 'Soru 2: `switch` ile `match` arasındaki 2 fark nedir?',
        answer: '`match` sıkı `===` kullanır ve `break;` gerekmeden doğrudan değer döndürür.',
      },
    ],
  },
  'php-ch2': {
    page1ExtendedTheory: [
      'PHP’de **`array`** hem sıralı liste hem de **`=>`** kullanan sıralı hash sözlüğüdür. Çok boyutlu veritabanı dizilerinde `count()`, `in_array($x, $d, true)` (3. parametre sıkı kontrol!), `array_key_exists()`, `array_map()`, `array_filter()`, `array_column()` ve sıralama fonksiyonları (`sort`, anahtarı koruyan `asort`, anahtara göre `ksort`, özel `usort`) kullanılır.',
    ],
    page1ArchitectureNotes: [
      'Copy-on-Write: `$b = $a;` bellekte değişiklik yapılana kadar veriyi kopyalamaz.',
      'Yerinde Sıralama: `sort()` ve `usort()` orijinal diziyi değiştirip `true` döner; sonucu başka değişkene atama!',
      '`array_filter` + JSON: İndeks boşluklarını temizleyip JSON dizisi üretmek için `array_values(array_filter(...))` yaz.',
      'Sıkı `in_array`: Her zaman 3. parametre `true` ile tip güvenli arama yap.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`array_key_exists` vs `isset`: Anahtarın değeri `null` ise `isset` `false`, `array_key_exists` ise `true` döner.',
      '`array_merge` vs `+`: Çakışan string anahtarlarda `array_merge` sağdakini, `+` soldakini korur.',
    ],
    page2ReferenceRows: [
      {
        item: 'İlişkisel Dizi & array_column',
        syntaxOrRule: '$adlar = array_column($uyeler, "ad", "id");',
        runtimeBehavior: 'Çok boyutlu diziden tek sütun veya `id => değer` haritası çıkarır.',
        engineeringNote: 'Döngüsüz indeksleme için en hızlı yoldur.',
      },
      {
        item: 'array_filter & array_values',
        syntaxOrRule: '$temiz = array_values(array_filter($d, fn($x) => $x > 0));',
        runtimeBehavior: 'Elemanları süzer ve JSON uyumlu `0, 1, 2` indekslerine sıfırlar.',
        engineeringNote: '`array_values` olmadan `json_encode` nesne (`{"1":...}`) üretebilir.',
      },
      {
        item: 'usort & Spaceship (<=>)',
        syntaxOrRule: 'usort($d, fn($a, $b) => $a["fiyat"] <=> $b["fiyat"]);',
        runtimeBehavior: 'Çok alanlı nesne dizilerini özel kurala göre yerinde sıralar.',
        engineeringNote: 'Sıralama sonrası dizi değişkeninin kendisi kullanılır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`$x = sort($d)` yazma; doğrudan `sort($d);` çağır.',
      '`array_filter` ardından `array_values()` uygula.',
      '`in_array($a, $d, true)` ile 3. parametreyi açık bırakma.',
      'Anahtar varlığında `null` ihtimali varsa `array_key_exists()` kullan.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Stok Kataloğu Filtreleme, usort ve JSON Harita Çıkarma',
    page3RealWorldScenarioBody: [
      '`array_filter`, `array_values`, `usort` ve `array_column` kullanarak temiz bir stok sıralama ve JSON haritası oluşturalım.',
    ],
    page3SecondaryCodeTitle: 'array_filter, array_values, usort ve array_column',
    page3SecondaryCode: `<?php
$urunler = [
    ["id" => 101, "ad" => "SSD 1TB", "fiyat" => 2400, "stok" => 5],
    ["id" => 102, "ad" => "Kasa Fan", "fiyat" => 450, "stok" => 0],
    ["id" => 103, "ad" => "RAM 16GB", "fiyat" => 1550, "stok" => 12],
];
$stoklu = array_values(array_filter($urunler, fn($u) => $u["stok"] > 0));
usort($stoklu, fn($a, $b) => $a["fiyat"] <=> $b["fiyat"]);
$harita = array_column($stoklu, "ad", "id");

echo "En ucuz: {$stoklu[0]['ad']} | Harita: " . json_encode($harita) . "\\n";`,
    page3SecondaryOutput: `En ucuz: RAM 16GB | Harita: {"103":"RAM 16GB","101":"SSD 1TB"}`,
    page3ThinkAnswerGuide: '`array_filter` eski indisleri koruduğu için `json_encode` çıktıyı dizi değil nesne yapabilir; `array_values` indisleri sıfırlayarak JSON dizisi formatını garanti eder.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `sort()` ile `asort()` arasındaki fark nedir?',
        answer: '`sort()` anahtarları sıfırlar; `asort()` ilişkisel `anahtar => değer` eşlemesini koruyarak değere göre sıralar.',
      },
      {
        question: 'Soru 2: `array_merge($a, $b)` ile `$a + $b` farkı nedir?',
        answer: 'Aynı string anahtarda `array_merge` `$b` değerini üstüne yazar; `+` ise `$a` değerini korur.',
      },
    ],
  },
  'php-ch8': {
    page1ExtendedTheory: [
      'PHP fonksiyonlarında tip bildirimi (`function kdv(float $t, float $o = 0.2): float`), `: void` dönüşü ve `int ...$sayilar` variadic argümanlar kodu sağlamlaştırır. Varsayılan olarak **Değer ile Aktarım** yapılır; dış değişkeni değiştirmek için **`&$degisken` (Referans)** konur.',
      'Kapsamda dış değişkenler fonksiyon içinde doğrudan görünmez (`global $x` yerine parametre geçilmelidir). **`static $sayac = 0;`** değişkenleri ise fonksiyon bitse bile değerini aynı HTTP isteği boyunca korur. HTML şablonlarda `foreach (...): ... endforeach;` ve XSS önleyici **`htmlspecialchars()`** kullanılır.',
    ],
    page1ArchitectureNotes: [
      'Ok Fonksiyonu Kapsamı: `fn($x) => $x * $vergi` dış değişkeni otomatik okur; `function () use ($vergi)` elle `use` ister.',
      'Named Arguments (PHP 8): `fonk(tutar: 500, oran: 0.15)` sırayı zorunlu kılmaz.',
      'Nullable & Union Types: `: ?string` veya `: int|float` esnek tip denetimi sağlar.',
      'XSS Koruması: Şablondaki her kullanıcı metni `htmlspecialchars($x, ENT_QUOTES, "UTF-8")` ile basılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      '`static` Ömrü: İstek boyunca ilk çağrıda oluşturulur ve önceki hesaplanan önbelleği veya sayacı korur.',
      'Alternatif Şablon Sözdizimi: HTML içinde `if/endif` ve `foreach/endforeach` okunabilirliği artırır.',
    ],
    page2ReferenceRows: [
      {
        item: 'Tip Bildirimi & Varsayılan Değer',
        syntaxOrRule: 'function hesapla(float $a, float $b = 1.0): float',
        runtimeBehavior: 'Parametre/dönüş tipini zorlar ve opsiyonel parametreyi sağda tutar.',
        engineeringNote: 'Varsayılan parametreler daima zorunlulardan sonra yazılır.',
      },
      {
        item: 'Referans (&) ve static Kapsam',
        syntaxOrRule: 'function artir(int &$b) { static $no = 0; $no++; $b++; }',
        runtimeBehavior: '`&` dış değişkeni doğrudan günceller; `static` çağrılar arası sayacı korur.',
        engineeringNote: 'Yan etkisiz tasarımda `&` yerine `return` ile değer döndürmek tercih edilir.',
      },
      {
        item: 'HTML Şablonlama & htmlspecialchars',
        syntaxOrRule: '<?= htmlspecialchars($ad, ENT_QUOTES, "UTF-8") ?>',
        runtimeBehavior: 'HTML etiketlerini düz yazıya çevirerek XSS saldırılarını durdurur.',
        engineeringNote: '`global $x` yerine veriyi parametre olarak geçmek test edilebilirliği korur.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Varsayılan parametreyi zorunlu parametreden önce yazma.',
      'Referans parametresine (`&$x`) sabit değer (`artir(5)`) gönderme; değişken ver.',
      'HTML çıktılarında `htmlspecialchars()` kullanmayı unutma.',
      'Dış değişkenlere `global` ile değil parametreyle eriş.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: static İşlem Sayacı, Referans Güncelleme ve Güvenli HTML',
    page3RealWorldScenarioBody: [
      '`static` değişkenin çağrılar arasında artmasını, `&` referansını ve `htmlspecialchars` korumasını inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'static, Referans (&) ve Güvenli HTML Kodu',
    page3SecondaryCode: `<?php
function islemLogla(string $ad, float &$bakiye, float $tutar): string {
    static $no = 0;
    $no++;
    $bakiye += $tutar;
    $temiz = htmlspecialchars($ad, ENT_QUOTES, "UTF-8");
    return "<li>#{$no} {$temiz}: {$bakiye} TL</li>";
}
$hesap = 100.0;
echo islemLogla("Eda <script>", $hesap, 50.0) . "\\n";
echo islemLogla("Eda", $hesap, 25.5) . "\\n";
echo "Dis bakiye: {$hesap} TL\\n";`,
    page3SecondaryOutput: `<li>#1 Eda &lt;script&gt;: 150 TL</li>
<li>#2 Eda: 175.5 TL</li>
Dis bakiye: 175.5 TL`,
    page3ThinkAnswerGuide: '`static $no = 0;` yalnızca ilk çağrıda çalışır; `&` ise `$hesap` adresini doğrudan taşıdığı için içerideki artışı dışarıya yansıtır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `static` yerel değişken ile normal yerel değişken farkı nedir?',
        answer: 'Normal değişken fonksiyon bitince sıfırlanır; `static` yalnızca o fonksiyondan erişilir ama değerini HTTP isteği bitene kadar çağrılar arasında saklar.',
      },
      {
        question: 'Soru 2: Neden `global $x;` yerine parametre geçilir?',
        answer: 'Gizli bağımlılık oluşturup birim testini zorlaştırdığı ve beklenmedik yan etkilere yol açtığı için.',
      },
    ],
  },
  'php-ch7': {
    page1ExtendedTheory: [
      'HTML formlarında **`method="GET"`** veriyi URL’de taşır (arama/sayfalama içindir); parola ve kayıt gibi işlemlerde HTTP gövdesini kullanan **`method="POST"`** (dosya yüklemede `enctype="multipart/form-data"`) zorunludur. Veriler `$_GET`, `$_POST` ve `$_FILES` üzerinden alınıp `trim()` + `filter_var()` ile doğrulanır.',
      'HTTP durumsuz olduğu için oturumlar sayfa başında `session_start()` açılan **`$_SESSION`** (sunucu) ve **`$_COOKIE`** (tarayıcı) ile sürdürülür; dosyaya kayıt ise `file_put_contents($yol, $veri, FILE_APPEND | LOCK_EX)` ile kilitli yazılır.',
    ],
    page1ArchitectureNotes: [
      'SESSION vs COOKIE: Kullanıcı ID ve rol gibi kritik veriler değiştirilemeyen sunucu `$_SESSION` alanında tutulur.',
      'Session Fixation: Giriş anında `session_regenerate_id(true);` çağırmak oturum çalma saldırısını önler.',
      'CSRF Koruması: Formlara gizli `$_SESSION["csrf_token"]` koyulup `hash_equals()` ile doğrulanır.',
      'PRG Deseni: Form POST bitiminde `header("Location: ..."); exit;` yazarak F5 ile çift gönderimi önle.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Headers Already Sent: `session_start()` veya `header()` öncesi tek karakterlik `echo`/boşluk basılırsa başlık gönderilemez hatası çıkar.',
      'Eşzamanlı Yazma Kilidi (`LOCK_EX`): Çoklu kullanıcı log yazarken dosya satırlarının birbirine karışmasını önler.',
    ],
    page2ReferenceRows: [
      {
        item: '$_GET · $_POST · filter_var',
        syntaxOrRule: '$mail = filter_var(trim($_POST["mail"] ?? ""), FILTER_VALIDATE_EMAIL);',
        runtimeBehavior: 'URL veya POST gövdesinden form verisini alır ve sunucu tarafında formatını doğrular.',
        engineeringNote: 'HTML `required` tek başına güvenilmez; doğrulama daima PHP’de yapılır.',
      },
      {
        item: '$_SESSION · $_COOKIE · Dosya Kilidi',
        syntaxOrRule: 'session_start(); · file_put_contents($f, $s, FILE_APPEND | LOCK_EX);',
        runtimeBehavior: 'Kullanıcı oturumunu sürdürür ve çakışmasız log dosyası yazar.',
        engineeringNote: 'Yönlendirmede `header("Location: ..."); exit;` asla ihmal edilmemelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      '`session_start()` komutunu HTML/echo başlamadan en üste koy.',
      'Dosya adlarında `basename()` kullanarak `../` dizin aşımı saldırılarını engelle.',
      '`header("Location: ...")` altında hemen `exit;` çağır.',
      'Dosya yüklemelerde uzantı yerine `finfo` ile gerçek MIME türünü denetle.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Doğrulamalı POST İşleyicisi, Session ve Kilitli Log Formatı',
    page3RealWorldScenarioBody: [
      '`trim`, `filter_var`, oturum kaydı ve `LOCK_EX` log formatını tek simülasyonda inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'Form Doğrulama ve Session Akışı',
    page3SecondaryCode: `<?php
$_POST = ["ad" => "  Elif Kaya  ", "eposta" => "elif@muhendislik.edu.tr"];
$session = [];
$ad = trim($_POST["ad"] ?? "");
$mail = filter_var(trim($_POST["eposta"] ?? ""), FILTER_VALIDATE_EMAIL);

if ($ad === "" || $mail === false) {
    echo "HATA: Gecerli ad ve e-posta gerekli.\\n";
} else {
    $session["uye"] = $ad;
    echo "Session aktif: {$session['uye']} | Log -> KAYIT | " . htmlspecialchars($ad) . " ({$mail})\\n";
}`,
    page3SecondaryOutput: `Session aktif: Elif Kaya | Log -> KAYIT | Elif Kaya (elif@muhendislik.edu.tr)`,
    page3ThinkAnswerGuide: 'GET verileri tarayıcı geçmişi ve sunucu günlüklerinde açık metin kalır; şifre/ödeme gibi hassas ve değiştirici işlemler daima POST ile yapılmalıdır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `header("Location: ...");` sonrası neden `exit;` yazılır?',
        answer: '`header()` betiği durdurmaz; `exit;` olmadan alttaki yetkili kodlar sunucuda çalışmaya devam eder.',
      },
      {
        question: 'Soru 2: Cookie ile Session arasındaki temel güvenlik farkı nedir?',
        answer: 'Cookie istemci tarayıcısında tutulup değiştirilebilir; Session verisi ise sunucuda güvende saklanır.',
      },
    ],
  },
  'php-ch3': {
    page1ExtendedTheory: [
      'PHP OOP’de `class` şablonundan `new` ile nesne üretilir; **`__construct()`** ilk ayarları yapar ve **`$this->`** nesne üyelerine erişir. Erişim belirleyiciler (**`public`**, **`protected`**, **`private`**) kapsülleme sağlar. PHP 8+ Constructor Property Promotion (`public function __construct(public readonly string $ad, private float $bakiye)`) kod tekrarını ortadan kaldırır.',
      '**Kalıtım (`extends` + `parent::__construct`)**, ortak sözleşme dayatan **`interface` (`implements`)** ve şablon sınıf **`abstract class`** modüler mimarinin temelidir.',
    ],
    page1ArchitectureNotes: [
      '`readonly` (PHP 8.1+): Kurucuda atandıktan sonra değiştirilemeyen güvenli özellikler oluşturur.',
      '`$this` vs `self::` vs `static::`: Nesne bağlamı, sınıf sabiti ve geç statik bağlama ayrımı.',
      'Composition over Inheritance: Derin miras ağaçları yerine küçük servisleri kurucuda enjekte etmek daha esnektir.',
      'Traits: PHP tek kalıtım destekler; yatay metot paylaşımı için `trait` + `use` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Constructor Promotion: Parametre içine yazılan `private`/`readonly` erişim belirteci otomatik özellik tanımı ve ataması üretir.',
      '`abstract` vs `interface`: Soyut sınıf gövdeli metot ve durum tutabilir; arayüz yalnızca çoklu sözleşme imzaları tanımlar.',
    ],
    page2ReferenceRows: [
      {
        item: 'Property Promotion & readonly',
        syntaxOrRule: 'public function __construct(public readonly string $ad, private float $b = 0)',
        runtimeBehavior: 'Kurucuda özelliği tanımlar, tipini denetler ve `readonly` ise yeniden atamayı engeller.',
        engineeringNote: 'Modern PHP 8+ sınıflarında standart sözdizimidir.',
      },
      {
        item: 'Kapsülleme & Kalıtım (extends)',
        syntaxOrRule: 'public · protected · private · parent::__construct(...)',
        runtimeBehavior: 'İç veriyi korur ve alt sınıflara kontrollü genişletme imkânı tanır.',
        engineeringNote: 'Kritik bakiye/stok alanları daima `private` tutulur.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Nesne içinde `$ozellik` değil `$this->ozellik` kullan.',
      'Alt sınıf kurucusunda `parent::__construct()` çağır.',
      '`readonly` özelliği kurucu dışında yeniden atama.',
      'Sınıfları Tek Sorumluluk İlkesine göre küçük tut.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Kapsüllenmiş Hesap ve Kalıtım (extends)',
    page3RealWorldScenarioBody: [
      '`private $bakiye` ile korunan ana `Hesap` ve ondan türeyen `VadeliHesap` sınıflarını çalıştıralım.',
    ],
    page3SecondaryCodeTitle: 'PHP 8 OOP, readonly ve extends Örneği',
    page3SecondaryCode: `<?php
class Hesap {
    public function __construct(public readonly string $sahip, private float $bakiye = 0.0) {}
    public function yatir(float $t): void {
        if ($t <= 0) throw new InvalidArgumentException("Pozitif tutar gerekli");
        $this->bakiye += $t;
    }
    public function bakiye(): float { return $this->bakiye; }
}
class VadeliHesap extends Hesap {
    public function faizEkle(float $oran): void { $this->yatir($this->bakiye() * $oran); }
}
$h = new VadeliHesap("Zeynep", 1000.0);
$h->yatir(500.0);
$h->faizEkle(0.10);
echo "{$h->sahip} Bakiye: {$h->bakiye()} TL\\n";`,
    page3SecondaryOutput: `Zeynep Bakiye: 1650 TL`,
    page3ThinkAnswerGuide: '`$bakiye` `private` olduğundan alt sınıf bile kuralsızca doğrudan değiştiremez; ana sınıfın doğrulamalı `yatir()` metodundan geçmek zorundadır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: `protected` ile `private` farkı nedir?',
        answer: '`private` sadece tanımlandığı sınıftan; `protected` ise hem sınıfından hem alt sınıflardan erişilebilir.',
      },
      {
        question: 'Soru 2: Constructor Property Promotion nedir?',
        answer: 'PHP 8’de `__construct` parametrelerinin başına `public/private/readonly` ekleyerek özelliği aynı anda tanımlama özelliğidir.',
      },
    ],
  },
  'php-ch4': {
    page1ExtendedTheory: [
      'SQL Injection’ı %100 önlemenin tek yolu sorgu metni birleştirmeyi bırakıp **PDO Prepared Statements** kullanmaktır: `$stmt = $pdo->prepare("SELECT * FROM uyeler WHERE eposta = :mail"); $stmt->execute([":mail" => $girdi]);`. Yapı önceden derlenip kilitlendiği için gelen veri SQL komutu olarak çalıştırılamaz.',
      'Güvenli PDO bağlantısında `ATTR_ERRMODE => ERRMODE_EXCEPTION`, `ATTR_DEFAULT_FETCH_MODE => FETCH_ASSOC` ve **`ATTR_EMULATE_PREPARES => false`** ayarlanır. Parolalar daima **`password_hash($s, PASSWORD_DEFAULT)`** ve **`password_verify()`** ile işlenir.',
    ],
    page1ArchitectureNotes: [
      '`ATTR_EMULATE_PREPARES => false`: Hazırlamayı PHP taklit etmek yerine gerçek veritabanı motoruna yaptırır.',
      'Tuzlu Hash (`password_hash`): Aynı şifre her kayıtta farklı bcrypt/argon2 özeti üretir.',
      'Hata Gizleme: `PDOException` mesajı tarayıcıya değil `error_log()` ile sunucuya yazılır.',
      'Transaction: Çoklu para/stok işlemlerinde `beginTransaction()` / `commit()` / `rollBack()` kullanılır.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Neden Geçirimsizdir?: `prepare()` sorgu ağacını (AST) kurar; `execute()` veriyi yalnızca bir değer yaprağına bağlar, sorgu yapısını değiştiremez.',
      'Dinamik `ORDER BY`: Sütun adları prepare parametresi olamayacağından mutlaka `in_array($col, ["ad", "fiyat"], true)` Whitelist ile korunur.',
    ],
    page2ReferenceRows: [
      {
        item: 'PDO & Prepared Statements',
        syntaxOrRule: '$s = $pdo->prepare("SELECT ... WHERE id = :id"); $s->execute([":id" => $id]);',
        runtimeBehavior: 'SQL yapısını kullanıcı verisinden ayırarak enjeksiyonu tamamen engeller.',
        engineeringNote: 'DSN içine `charset=utf8mb4` eklemek Türkçe harfleri korur.',
      },
      {
        item: 'password_hash & password_verify',
        syntaxOrRule: '$h = password_hash($s, PASSWORD_DEFAULT); password_verify($giris, $h)',
        runtimeBehavior: 'Rastgele tuzlu tek yönlü parola özeti üretir ve doğrular.',
        engineeringNote: 'Veritabanında özet sütunu `VARCHAR(255)` seçilmelidir.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'Hiçbir SQL sorgusuna `$degisken` yapıştırma; `:parametre` + `prepare()` kullan.',
      '`ORDER BY` sütun adlarını sabit Whitelist ile kontrol et.',
      'Parolalarda MD5/SHA1 kullanma; `password_hash()` kullan.',
      'Veritabanı hatalarını kullanıcıya basma, `error_log()` ile sakla.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: SQL Injection Korumalı PDO Giriş ve Parola Doğrulama',
    page3RealWorldScenarioBody: [
      'Saldırgan `\' OR \'1\'=\'1` gönderse bile `prepare()` ve `password_verify()` mekanizmasının nasıl koruma sağladığını görelim.',
    ],
    page3SecondaryCodeTitle: 'PDO Prepared Statement ve password_verify Simülasyonu',
    page3SecondaryCode: `<?php
$gercekSifre = "Muhendis2026!";
$dbHash = password_hash($gercekSifre, PASSWORD_DEFAULT);
$saldiri = "' OR '1'='1";

// prepare() sorgu yapisini kilitler; execute() veriyi duz string baglar
$sql = "SELECT id, hash FROM uyeler WHERE eposta = :eposta";
$eslesen = null; // E-postasi "' OR '1'='1" olan kayit yok
echo "Saldiri sonucu: " . ($eslesen ? "Girdi" : "ENGELLENDI") . "\\n";
echo "Gercek sifre dogrulama: " . (password_verify($gercekSifre, $dbHash) ? "ONAY" : "Red") . "\\n";`,
    page3SecondaryOutput: `Saldiri sonucu: ENGELLENDI
Gercek sifre dogrulama: ONAY`,
    page3ThinkAnswerGuide: '`prepare()` aşamasında SQL kalıbı sabitlendiği için `execute()` içinde gelen tırnaklı saldırı verisi yalnızca düz karakter dizisi olarak aranır.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: Prepared Statement neden kaçış karakteri (`escape`) kullanmaktan üstündür?',
        answer: 'SQL komutunu veriden protokol düzeyinde tamamen ayırır; karakter seti veya tırnaksız sayısal alan hatalarından etkilenmez.',
      },
      {
        question: 'Soru 2: `password_verify()` tuz (salt) parametresi neden istemez?',
        answer: '`password_hash()` ürettiği metnin içine algoritmayı, maliyeti ve tuzu gömdüğü için otomatik okur.',
      },
    ],
  },
  'php-ch5': {
    page1ExtendedTheory: [
      'Büyük projelerde **Composer** ve **PSR-4 Otomatik Yükleme** (`composer.json`: `"App\\\\": "src/"`) sayesinde sınıflar `namespace` yoluyla otomatik yüklenir (`require "vendor/autoload.php";`).',
      'Katmanlı **REST API** mimarisinde `Router -> Controller -> Service -> Repository` ayrımı izlenir. Yanıtlarda `header("Content-Type: application/json; charset=utf-8");`, uygun HTTP durum kodu (`200`, `201`, `400`, `401`, `404`, `422`) ve istemci JSON gövdesini okumak için `json_decode(file_get_contents("php://input"), true)` kullanılır.',
    ],
    page1ArchitectureNotes: [
      'PSR-4 Harf Uyumu: `namespace App\\Models` yolu Linux sunucuda `src/Models` klasörüyle birebir eşleşmelidir.',
      '`php://input`: `fetch()` JSON gönderdiğinde `$_POST` boş kalır; gövde `php://input` akışından okunur.',
      '`JSON_UNESCAPED_UNICODE`: Türkçe karakterlerin `\\u015f` şekline dönüşmesini önler.',
      '`composer.lock` vs `vendor/`: `composer.lock` Git’e eklenir; `vendor/` hariç tutulur.',
    ],
    page2RuntimeAndMemoryAnalysis: [
      'Doğru HTTP Semantiği: Yeni kayıt oluşturmada `201 Created`, doğrulama hatasında `422` veya `400` döndürmek ön yüzün `res.ok` kontrolünü doğru çalıştırır.',
      'Katman İzolasyonu: İş mantığını `Service`, SQL’i `Repository` katmanında tutmak birim testlerini veritabanı olmadan çalıştırmayı sağlar.',
    ],
    page2ReferenceRows: [
      {
        item: 'PSR-4 & JSON API Giriş/Çıkış',
        syntaxOrRule: '$body = json_decode(file_get_contents("php://input"), true);',
        runtimeBehavior: 'Sınıfları otomatik yükler, ham JSON gövdesini çözer ve standart HTTP koduyla JSON yanıtlar.',
        engineeringNote: '`json_last_error() !== JSON_ERROR_NONE` kontrolüyle bozuk JSON’a `400` dön.',
      },
      {
        item: 'HTTP Durum Kodları & Katmanlar',
        syntaxOrRule: '200 OK · 201 Created · 400 · 401 · 404 · 422',
        runtimeBehavior: 'İstemciye standart durum bildirimi yapar ve Controller/Service/Repo sorumluluklarını ayırır.',
        engineeringNote: 'Controller doğrudan SQL yazmamalıdır.',
      },
    ],
    page2EdgeCasesAndChecklist: [
      'JSON isteklerini `$_POST` yerine `file_get_contents("php://input")` ile oku.',
      'Türkçe metin için `JSON_UNESCAPED_UNICODE` bayrağı ekle.',
      'Üretim hatalarında stack trace yerine güvenli genel mesaj + `500` dön.',
      'Depoya `vendor/` değil `composer.json` ve `composer.lock` ekle.',
    ],
    page3RealWorldScenarioTitle: 'Gerçek Hayat Uygulaması: Katmanlı REST API Yanıt Yardımcıları ve JSON Doğrulama',
    page3RealWorldScenarioBody: [
      '`json_decode` ile gelen isteği doğrulayıp `201` / `422` HTTP kodu ve Türkçe JSON üreten yanıt akışını inceleyelim.',
    ],
    page3SecondaryCodeTitle: 'REST Controller JSON Doğrulama ve Yanıt Kodu',
    page3SecondaryCode: `<?php
function apiYanit(int $kod, array $veri): string {
    return json_encode(["status" => $kod, "data" => $veri], JSON_UNESCAPED_UNICODE);
}
$girdi = json_decode('{"baslik":"Algoritma Notu"}', true);
if (!is_array($girdi) || empty(trim($girdi["baslik"] ?? ""))) {
    echo apiYanit(422, ["hata" => "Baslik zorunlu"]) . "\\n";
} else {
    echo apiYanit(201, ["id" => 15, "baslik" => trim($girdi["baslik"])]) . "\\n";
}`,
    page3SecondaryOutput: `{"status":201,"data":{"id":15,"baslik":"Algoritma Notu"}}`,
    page3ThinkAnswerGuide: '`application/json` gövdesi PHP’de `$_POST` süper globalini doldurmaz; ham HTTP gövdesi yalnızca `file_get_contents("php://input")` ile alınabilir.',
    page3ExamAndInterviewQA: [
      {
        question: 'Soru 1: PSR-4 Autoloading ne sağlar?',
        answer: 'Sınıfın `namespace` adını klasör yapısına bağlayarak `require_once` karmaşasını kaldırır ve yalnızca kullanılan dosyayı yükler.',
      },
      {
        question: 'Soru 2: Kayıt eklemede `200` yerine `201` döndürmenin anlamı nedir?',
        answer: '`201 Created`, sunucuda kalıcı olarak yeni bir kaynak oluşturulduğunu kesin HTTP semantiğiyle bildirir.',
      },
    ],
  },
};
