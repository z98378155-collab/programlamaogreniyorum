import type { LanguageId } from './languages';

export type BugHuntLanguage = Extract<LanguageId, 'c' | 'java' | 'python' | 'javascript' | 'sql'>;

export interface BugFixOption {
  id: 'A' | 'B' | 'C';
  code: string;
  note: string;
}

export interface BugHuntChallenge {
  id: string;
  languageId: BugHuntLanguage;
  languageLabel: string;
  title: string;
  category: string;
  difficulty: 'Temel' | 'Orta' | 'Zor';
  scenario: string;
  expectedBehavior: string;
  actualBug: string;
  codeLines: string[];
  buggyLineIndex: number; // 0-based index into codeLines
  hint: string;
  fixOptions: BugFixOption[];
  correctFixId: 'A' | 'B' | 'C';
  explanation: string;
}

export const BUG_HUNT_LANGUAGES: { id: 'all' | BugHuntLanguage; label: string }[] = [
  { id: 'all', label: 'Tümü (15)' },
  { id: 'c', label: 'C (3)' },
  { id: 'java', label: 'Java (3)' },
  { id: 'python', label: 'Python (3)' },
  { id: 'javascript', label: 'JavaScript (3)' },
  { id: 'sql', label: 'SQL (3)' },
];

export const BUG_HUNT_CHALLENGES: BugHuntChallenge[] = [
  // ==================== C ====================
  {
    id: 'bug-c-1',
    languageId: 'c',
    languageLabel: 'C',
    title: 'Tamsayı Bölmesi ile Kaybolan Ortalama',
    category: 'Tür Dönüşümü',
    difficulty: 'Temel',
    scenario: 'İki sınav notunun (7 ve 2) gerçek ondalıklı ortalamasını hesaplayan fonksiyon.',
    expectedBehavior: '3.50 yazdırmalı',
    actualBug: '3.00 yazdırıyor (ondalık kısım kayboluyor)',
    codeLines: [
      '#include <stdio.h>',
      'int main(void) {',
      '    int toplam = 7, adet = 2;',
      '    double ortalama = toplam / adet;',
      '    printf("Ortalama: %.2f\\n", ortalama);',
      '    return 0;',
      '}',
    ],
    buggyLineIndex: 3,
    hint: 'Bölme işlemi her iki tarafı da int olduğu için double değişkene atanmadan önce tam sayı bölmesi olarak yapılır.',
    fixOptions: [
      { id: 'A', code: '    double ortalama = (double)(toplam / adet);', note: 'Bölmeden sonra cast eder' },
      { id: 'B', code: '    double ortalama = (double)toplam / adet;', note: 'Bölmeden önce türü yükseltir' },
      { id: 'C', code: '    float ortalama = toplam / adet;', note: 'Sadece hedef değişken tipini değiştirir' },
    ],
    correctFixId: 'B',
    explanation:
      'C’de iki int bölündüğünde sonuç önce int (3) olarak hesaplanır, sonra double’a (3.0) çevrilir. `(double)toplam / adet` yazıldığında `toplam` double olur ve Olağan Aritmetik Dönüşümler gereği `adet` de örtük olarak double’a yükselerek 3.50 üretir.',
  },
  {
    id: 'bug-c-2',
    languageId: 'c',
    languageLabel: 'C',
    title: 'İşaretli / İşaretsiz (Signed/Unsigned) Karşılaştırma Tuzağı',
    category: 'Bellek & Tip Sistemi',
    difficulty: 'Zor',
    scenario: 'Stok borcu (-1) olan ürünün minimum stok sınırından (10) küçük olup olmadığını kontrol eder.',
    expectedBehavior: '"Stok kritik" yazdırmalı',
    actualBug: '"Stok yeterli" yazdırıyor',
    codeLines: [
      '#include <stdio.h>',
      'int main(void) {',
      '    int bakiye = -1;',
      '    unsigned int sinir = 10;',
      '    if (bakiye < sinir) {',
      '        printf("Stok kritik\\n");',
      '    } else { printf("Stok yeterli\\n"); }',
      '    return 0;',
      '}',
    ],
    buggyLineIndex: 4,
    hint: 'Negatif bir `int` ile `unsigned int` karşılaştırıldığında C derleyicisi negatif sayıyı çok büyük pozitif bir sayıya çevirir.',
    fixOptions: [
      { id: 'A', code: '    if (bakiye < (int)sinir) {', note: 'Her iki tarafı işaretli int olarak kıyaslar' },
      { id: 'B', code: '    if ((unsigned int)bakiye < sinir) {', note: '-1 yine 4294967295 olur' },
      { id: 'C', code: '    if (bakiye <= sinir) {', note: 'Karşılaştırma türü değişmez' },
    ],
    correctFixId: 'A',
    explanation:
      'C’de `int` (-1) ile `unsigned int` (10) kıyaslandığında `-1`, örtük olarak `unsigned int` (ör. 4294967295) değerine dönüşür ve 10’dan büyük çıkar. Sınırı işaretli `(int)sinir` yapıp kıyaslamak doğru sonucu verir.',
  },
  {
    id: 'bug-c-3',
    languageId: 'c',
    languageLabel: 'C',
    title: 'Dizi Sınırı Taşması (Off-by-One)',
    category: 'Döngü & Bellek',
    difficulty: 'Orta',
    scenario: '5 elemanlı not dizisinin toplamını hesaplayan döngü.',
    expectedBehavior: '50 + 60 + 70 + 80 + 90 = 350 hesaplamalı',
    actualBug: 'Geçersiz bellek (notlar[5]) okuyarak rastgele hatalı toplam üretiyor',
    codeLines: [
      'int notlar[5] = {50, 60, 70, 80, 90};',
      'int toplam = 0;',
      'for (int i = 0; i <= 5; i++) {',
      '    toplam += notlar[i];',
      '}',
      'printf("Toplam: %d\\n", toplam);',
    ],
    buggyLineIndex: 2,
    hint: '5 elemanlı bir C dizisinin geçerli indeksleri 0, 1, 2, 3 ve 4’tür.',
    fixOptions: [
      { id: 'A', code: 'for (int i = 1; i <= 5; i++) {', note: 'İlk elemanı atlar ve yine 5. indekse taşar' },
      { id: 'B', code: 'for (int i = 0; i < 5; i++) {', note: '0’dan 4’e kadar tam 5 elemanı okur' },
      { id: 'C', code: 'for (int i = 0; i <= 4; i += 2) {', note: 'Eleman atlayarak ilerler' },
    ],
    correctFixId: 'B',
    explanation:
      'C dizileri 0 tabanlıdır ve sınır kontrolü yapmaz. `i <= 5` koşulu `notlar[5]` adresindeki çöp belleği okuyarak Tanımsız Davranışa (Undefined Behavior) yol açar; doğrusu `i < 5`’tir.',
  },

  // ==================== JAVA ====================
  {
    id: 'bug-java-1',
    languageId: 'java',
    languageLabel: 'Java',
    title: 'Halı Saha 6 Saat İptal Sınırı Hatası',
    category: 'Sınır Değer Mantığı',
    difficulty: 'Temel',
    scenario: 'Kural: Maça 6 saatten AZ kala iptal edilirse kapora yanar; tam 6 saat kala iade edilir.',
    expectedBehavior: 'kalanSaat = 6 iken false (kapora yanmaz) dönmeli',
    actualBug: 'Tam 6 saat kala iptal eden oyuncunun kaporasını yakıyor',
    codeLines: [
      'public class IptalKurali {',
      '    private static final int SINIR_SAAT = 6;',
      '    public boolean kaporaYanarMi(int kalanSaat) {',
      '        return kalanSaat <= SINIR_SAAT;',
      '    }',
      '}',
    ],
    buggyLineIndex: 3,
    hint: 'Sınır değer çözümlemesi: “6 saatten az” ifadesi 6’yı kapsar mı, kapsamaz mı?',
    fixOptions: [
      { id: 'A', code: '        return kalanSaat < SINIR_SAAT;', note: 'Yalnızca 6 saatten kesin küçükse true döner' },
      { id: 'B', code: '        return kalanSaat >= SINIR_SAAT;', note: 'Kuralı tamamen tersine çevirir' },
      { id: 'C', code: '        return kalanSaat == SINIR_SAAT;', note: 'Sadece tam 6 saatte yakar' },
    ],
    correctFixId: 'A',
    explanation:
      'Sınır değer hatalarının en klasiği `<` yerine `<=` yazmaktır. “6 saatten az” kuralı `kalanSaat < 6` demektir; böylece tam 6 saat kala iptalde `false` döner ve kapora iade edilir.',
  },
  {
    id: 'bug-java-2',
    languageId: 'java',
    languageLabel: 'Java',
    title: 'Java String Referans Eşitliği (==) Tuzağı',
    category: 'Nesne & Bellek',
    difficulty: 'Orta',
    scenario: 'Kullanıcının girdiği rol bilgisinin "ADMIN" olup olmadığını doğrular.',
    expectedBehavior: 'Yeni oluşturulan "ADMIN" metni için true dönmeli',
    actualBug: 'İçerik aynı olduğu hâlde false dönüyor',
    codeLines: [
      'public boolean yoneticiMi(String gelenRol) {',
      '    String yetkili = "ADMIN";',
      '    if (gelenRol == yetkili) {',
      '        return true;',
      '    }',
      '    return false;',
      '}',
    ],
    buggyLineIndex: 2,
    hint: 'Java’da nesneler arasında `==` içeriği değil bellek adresini (referansı) karşılaştırır.',
    fixOptions: [
      { id: 'A', code: '    if (yetkili.equals(gelenRol)) {', note: 'İçeriği kıyaslar ve null güvenli çalışır' },
      { id: 'B', code: '    if (gelenRol != yetkili) {', note: 'Ters referans kontrolü yapar' },
      { id: 'C', code: '    if (gelenRol.length() == yetkili.length()) {', note: 'Sadece harf uzunluğunu kıyaslar' },
    ],
    correctFixId: 'A',
    explanation:
      'Java’da `==` iki String’in aynı bellek nesnesi olup olmadığına bakar. Metin içeriğini kıyaslamak için `.equals()` gerekir; `yetkili.equals(gelenRol)` biçimi ayrıca `gelenRol` null gelse bile `NullPointerException` fırlatmaz.',
  },
  {
    id: 'bug-java-3',
    languageId: 'java',
    languageLabel: 'Java',
    title: 'Zune Benzeri Artık Yıl Sonsuz Döngüsü',
    category: 'Döngü & Kenar Durum',
    difficulty: 'Zor',
    scenario: 'Toplam gün sayısını yıla çeviren döngü (artık yılda 366 gün vardır).',
    expectedBehavior: 'gun = 366 ve artık yıl olduğunda döngü güvenli biçimde bitmeli',
    actualBug: 'gun = 366 iken gun hiç azalmadığı için program sonsuz döngüde donuyor',
    codeLines: [
      'while (gun > 365) {',
      '    if (artikYilMi(yil)) {',
      '        if (gun > 366) { gun -= 366; yil++; }',
      '    } else {',
      '        gun -= 365; yil++;',
      '    }',
      '}',
    ],
    buggyLineIndex: 2,
    hint: 'gun == 366 olduğunda `while (gun > 365)` doğru kalır, ama içteki `if (gun > 366)` yanlış olur ve döngüden çıkılmaz!',
    fixOptions: [
      { id: 'A', code: '        if (gun > 366) { gun -= 366; yil++; } else { break; }', note: '366. günde döngüyü sonlandırır' },
      { id: 'B', code: '        if (gun >= 365) { gun -= 366; yil++; }', note: '365. günü negatif yapar' },
      { id: 'C', code: '        yil++;', note: 'gun değerini hiç azaltmaz' },
    ],
    correctFixId: 'A',
    explanation:
      '31 Aralık 2008 Zune felaketinin birebir nedenidir! `gun == 366` ve artık yıl iken dış döngü devam eder, iç koşul çalışmaz ve sonsuz döngü oluşur. `else { break; }` eklemek 366. günü o yılın son günü olarak bırakıp döngüden çıkarır.',
  },

  // ==================== PYTHON ====================
  {
    id: 'bug-py-1',
    languageId: 'python',
    languageLabel: 'Python',
    title: 'Değiştirilebilir Varsayılan Argüman (Mutable Default) Tuzağı',
    category: 'Bellek & Referans',
    difficulty: 'Orta',
    scenario: 'Her çağrıda yeni bir sepet listesine tek ürün ekleyen yardımcı fonksiyon.',
    expectedBehavior: 'sepete_ekle("Kalem") ve sepete_ekle("Defter") ayrı listeler dönmeli',
    actualBug: 'İkinci çağrı ["Kalem", "Defter"] döndürerek önceki sepetle karışıyor',
    codeLines: [
      'def sepete_ekle(urun, sepet=[]):',
      '    sepet.append(urun)',
      '    return sepet',
      '',
      'ilk = sepete_ekle("Kalem")',
      'ikinci = sepete_ekle("Defter")',
    ],
    buggyLineIndex: 0,
    hint: 'Python varsayılan parametre değerini her çağrıda değil, fonksiyon tanımlandığı anda YALNIZCA BİR KEZ oluşturur.',
    fixOptions: [
      { id: 'A', code: 'def sepete_ekle(urun, sepet=None):  # icerde: if sepet is None: sepet = []', note: 'Her çağrıda taze liste oluşturur' },
      { id: 'B', code: 'def sepete_ekle(urun, sepet=list()):', note: 'list() de aynı şekilde bir kez oluşur' },
      { id: 'C', code: 'def sepete_ekle(urun, sepet=()):', note: 'Tuple değiştirilemez, append hata verir' },
    ],
    correctFixId: 'A',
    explanation:
      'Python’da `sepet=[]` fonksiyon tanımlandığında tek bir liste nesnesi olarak belleğe yazılır ve tüm çağrılar aynı listeyi paylaşır. Standart güvenli çözüm `sepet=None` kullanıp fonksiyon içinde `if sepet is None: sepet = []` yazmaktır.',
  },
  {
    id: 'bug-py-2',
    languageId: 'python',
    languageLabel: 'Python',
    title: 'İkili Kayan Nokta (Float 0.1 + 0.2) Eşitlik Hatası',
    category: 'Sayısal Hassasiyet',
    difficulty: 'Temel',
    scenario: 'İki küçük tutarın (0.10 TL + 0.20 TL) toplamının 0.30 TL’ye eşit olup olmadığını denetler.',
    expectedBehavior: '"Ödeme tamamlandı" yazdırmalı',
    actualBug: '"Tutar eksik!" yazdırıyor',
    codeLines: [
      'tutar = 0.1 + 0.2',
      'hedef = 0.3',
      'if tutar == hedef:',
      '    print("Ödeme tamamlandı")',
      'else:',
      '    print("Tutar eksik!")',
    ],
    buggyLineIndex: 2,
    hint: 'IEEE 754 kayan nokta gösteriminde `0.1 + 0.2` bellekte `0.30000000000000004` olarak saklanır.',
    fixOptions: [
      { id: 'A', code: 'if math.isclose(tutar, hedef):', note: 'Kayan nokta toleransıyla güvenli kıyaslar' },
      { id: 'B', code: 'if float(tutar) == float(hedef):', note: 'İkisi zaten float, fark değişmez' },
      { id: 'C', code: 'if int(tutar) == int(hedef):', note: 'İkisini de 0 yapar (0.9 == 0.1 gibi yanlış eşleşir)' },
    ],
    correctFixId: 'A',
    explanation:
      'İkili tabanda `0.1 + 0.2 = 0.30000000000000004` eder; doğrudan `==` kontrolü başarısız olur. Bilimsel hesaplarda `math.isclose()`, para hesaplarında ise `Decimal` veya tam kuruş (int) kullanılmalıdır.',
  },
  {
    id: 'bug-py-3',
    languageId: 'python',
    languageLabel: 'Python',
    title: 'Metin Girdisiyle Sayısal Çarpma Hatası',
    category: 'Tür Dönüşümü',
    difficulty: 'Temel',
    scenario: 'Kullanıcıdan alınan saatlik ücret (250) ile 3 saati çarpıp toplam ücreti bulur.',
    expectedBehavior: '750 yazdırmalı',
    actualBug: '"250250250" yazdırıyor!',
    codeLines: [
      'saatlik_ucret = input("Saatlik ücret: ")  # Kullanıcı "250" girer',
      'saat = 3',
      'toplam = saatlik_ucret * saat',
      'print("Toplam:", toplam)',
    ],
    buggyLineIndex: 0,
    hint: '`input()` fonksiyonu kullanıcı sayı yazsa bile her zaman `str` (metin) döndürür; Python’da `"250" * 3` metni 3 kez tekrarlar!',
    fixOptions: [
      { id: 'A', code: 'saatlik_ucret = int(input("Saatlik ücret: "))', note: 'Girdiyi tamsayıya dönüştürür' },
      { id: 'B', code: 'saatlik_ucret = str(input("Saatlik ücret: "))', note: 'Zaten str olduğu için sorunu çözmez' },
      { id: 'C', code: 'saatlik_ucret = input("Saatlik ücret: ").strip()', note: 'Boşluğu siler ama hâlâ str kalır' },
    ],
    correctFixId: 'A',
    explanation:
      'Python’da `input()` her zaman `str` döndürür ve bir metni tamsayıyla çarpmak o metni tekrarlar (`"250" * 3 == "250250250"`). Aritmetik işlem öncesi `int()` veya `float()` dönüşümü şarttır.',
  },

  // ==================== JAVASCRIPT ====================
  {
    id: 'bug-js-1',
    languageId: 'javascript',
    languageLabel: 'JavaScript',
    title: 'Form Değerinde "+" Birleştirme Tuzağı',
    category: 'Örtük Tür Dönüşümü',
    difficulty: 'Temel',
    scenario: 'Input kutusundan gelen fiyat ("120") üzerine 30 TL kargo ekler.',
    expectedBehavior: '150 döndürmeli',
    actualBug: '"12030" döndürüyor!',
    codeLines: [
      'function toplamHesapla(inputDegeri) {',
      '  const kargo = 30;',
      '  const toplam = inputDegeri + kargo;',
      '  return toplam;',
      '}',
      'console.log(toplamHesapla("120"));',
    ],
    buggyLineIndex: 2,
    hint: 'JavaScript’te `+` operatörünün bir tarafı `string` ise toplama değil metin birleştirme yapar.',
    fixOptions: [
      { id: 'A', code: '  const toplam = Number(inputDegeri) + kargo;', note: 'Metni açıkça sayıya çevirip toplar' },
      { id: 'B', code: '  const toplam = inputDegeri + String(kargo);', note: 'Yine "12030" üretir' },
      { id: 'C', code: '  const toplam = inputDegeri || kargo;', note: 'Toplama yapmaz, ilk truthy değeri döner' },
    ],
    correctFixId: 'A',
    explanation:
      'HTML form girdileri daima string gelir. `"120" + 30` ifadesinde JS 30’u metne zorlayıp `"12030"` üretir. `Number(inputDegeri)` ile açık dönüşüm yapmak hatayı tamamen engeller.',
  },
  {
    id: 'bug-js-2',
    languageId: 'javascript',
    languageLabel: 'JavaScript',
    title: 'Array.sort() Alfabetik Sıralama Hatası',
    category: 'Algoritma & API',
    difficulty: 'Orta',
    scenario: 'Fiyat listesini [100, 25, 5, 40] küçükten büyüğe sıralar.',
    expectedBehavior: '[5, 25, 40, 100] üretmeli',
    actualBug: '[100, 25, 40, 5] üretiyor!',
    codeLines: [
      'const fiyatlar = [100, 25, 5, 40];',
      'fiyatlar.sort();',
      'console.log("En ucuz:", fiyatlar[0]);',
    ],
    buggyLineIndex: 1,
    hint: 'JavaScript’te parametresiz `.sort()` tüm sayıları metne çevirip alfabetik ("100" < "25") sıralar!',
    fixOptions: [
      { id: 'A', code: 'fiyatlar.sort((a, b) => a - b);', note: 'Sayısal karşılaştırıcı ile küçükten büyüğe sıralar' },
      { id: 'B', code: 'fiyatlar.reverse();', note: 'Sadece mevcut sırayı ters çevirir' },
      { id: 'C', code: 'fiyatlar.sort((a, b) => a + b);', note: 'Her zaman pozitif döner, sıralama bozulur' },
    ],
    correctFixId: 'A',
    explanation:
      'JavaScript’te `Array.prototype.sort()` karşılaştırıcı fonksiyon verilmezse elemanları UTF-16 metin gibi sıralar (`"100"` `"25"`’ten önce gelir). Sayısal sıralama için her zaman `(a, b) => a - b` verilmelidir.',
  },
  {
    id: 'bug-js-3',
    languageId: 'javascript',
    languageLabel: 'JavaScript',
    title: 'Gevşek Eşitlik (==) ile Sıfır / Boş Metin Çakışması',
    category: 'Tür Zorlama (Coercion)',
    difficulty: 'Orta',
    scenario: 'Kullanıcının boş metin ("") gönderip göndermediğini kontrol eder; 0 geçerli bir puandır.',
    expectedBehavior: 'puan = 0 geldiğinde geçerli saymalı ("Puan kaydedildi")',
    actualBug: 'puan = 0 iken "Boş bırakılamaz!" hatası veriyor',
    codeLines: [
      'function puanKaydet(puan) {',
      '  if (puan == "") {',
      '    return "Boş bırakılamaz!";',
      '  }',
      '  return "Puan kaydedildi: " + puan;',
      '}',
    ],
    buggyLineIndex: 1,
    hint: 'JavaScript’te `0 == ""` ifadesi örtük dönüşüm yüzünden `true` döner!',
    fixOptions: [
      { id: 'A', code: '  if (puan === "" || puan === null || puan === undefined) {', note: 'Katı eşitlikle (===) türleri korur' },
      { id: 'B', code: '  if (!puan) {', note: '!0 da true olacağı için 0 yine reddedilir' },
      { id: 'C', code: '  if (puan == false) {', note: '0 == false da true döner' },
    ],
    correctFixId: 'A',
    explanation:
      'Gevşek eşitlik `==` boş metni `0` sayısına dönüştürdüğü için `0 == ""` doğrudur. Modern JavaScript’te beklenmedik tür dönüşümlerini önlemek için her zaman katı eşitlik (`===`) kullanılmalıdır.',
  },

  // ==================== SQL ====================
  {
    id: 'bug-sql-1',
    languageId: 'sql',
    languageLabel: 'SQL',
    title: 'SQL’de "= NULL" Boş Sonuç Tuzağı',
    category: 'Üç Değerli Mantık (3VL)',
    difficulty: 'Temel',
    scenario: 'Henüz ödeme yapmamış (odeme_tarihi boş olan) rezervasyonları listeler.',
    expectedBehavior: 'odeme_tarihi NULL olan tüm satırları döndürmeli',
    actualBug: 'Tabloda NULL kayıtlar olduğu hâlde 0 satır dönüyor',
    codeLines: [
      'SELECT id, oyuncu_adi, saha_id',
      'FROM rezervasyonlar',
      'WHERE odeme_tarihi = NULL',
      'ORDER BY id DESC;',
    ],
    buggyLineIndex: 2,
    hint: 'SQL’de NULL “bilinmeyen” demektir; `NULL = NULL` bile TRUE değil UNKNOWN döner.',
    fixOptions: [
      { id: 'A', code: 'WHERE odeme_tarihi IS NULL', note: 'NULL kontrolünün tek standart SQL operatörü' },
      { id: 'B', code: "WHERE odeme_tarihi = 'NULL'", note: 'Metin olarak "NULL" kelimesini arar' },
      { id: 'C', code: 'WHERE odeme_tarihi == NULL', note: 'SQL’de == operatörü geçersizdir' },
    ],
    correctFixId: 'A',
    explanation:
      'SQL üç değerli mantık (TRUE / FALSE / UNKNOWN) kullanır. Herhangi bir değerin `= NULL` ile kıyaslanması UNKNOWN döner ve WHERE filtresinden geçmez. Her zaman `IS NULL` veya `IS NOT NULL` kullanılmalıdır.',
  },
  {
    id: 'bug-sql-2',
    languageId: 'sql',
    languageLabel: 'SQL',
    title: 'WHERE İçinde Toplama Fonksiyonu (COUNT) Hatası',
    category: 'Gruplama & Sorgu Sırası',
    difficulty: 'Orta',
    scenario: '5’ten fazla rezervasyon alan popüler sahaları listeler.',
    expectedBehavior: 'Toplam rezervasyon sayısı > 5 olan saha_id’leri döndürmeli',
    actualBug: 'SQL sözdizimi / yürütme hatası veriyor (aggregate not allowed in WHERE)',
    codeLines: [
      'SELECT saha_id, COUNT(*) AS toplam_mac',
      'FROM rezervasyonlar',
      'WHERE COUNT(*) > 5',
      'GROUP BY saha_id;',
    ],
    buggyLineIndex: 2,
    hint: 'SQL yürütme sırasında `WHERE`, `GROUP BY`’dan ÖNCE çalışır; grup özetlerini filtrelemek için hangi yan tümce kullanılır?',
    fixOptions: [
      { id: 'A', code: 'GROUP BY saha_id HAVING COUNT(*) > 5;', note: 'Gruplamadan sonra HAVING ile filtreler' },
      { id: 'B', code: 'WHERE toplam_mac > 5', note: 'SELECT takma adı WHERE içinde tanınmaz' },
      { id: 'C', code: 'ORDER BY COUNT(*) > 5', note: 'Filtreleme değil sıralama yapar' },
    ],
    correctFixId: 'A',
    explanation:
      'SQL sorgu işleme sırası `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` şeklindedir. Satır düzeyinde filtre `WHERE`, gruplanmış `COUNT/SUM/AVG` sonuçlarına filtre ise `GROUP BY` sonrasındaki `HAVING` ile yazılır.',
  },
  {
    id: 'bug-sql-3',
    languageId: 'sql',
    languageLabel: 'SQL',
    title: 'INNER JOIN ile Rezervasyonsuz Sahaları Kaybetmek',
    category: 'Tablo Birleştirme',
    difficulty: 'Orta',
    scenario: 'Hiç rezervasyonu olmayan yeni sahalar dahil TÜM sahaların rezervasyon sayısını raporlar.',
    expectedBehavior: 'Rezervasyonu 0 olan sahalar da listede 0 olarak görünmeli',
    actualBug: 'Hiç rezervasyonu olmayan yeni sahalar rapordan tamamen kayboluyor',
    codeLines: [
      'SELECT s.saha_adi, COUNT(r.id) AS rez_sayisi',
      'FROM sahalar s',
      'INNER JOIN rezervasyonlar r ON r.saha_id = s.id',
      'GROUP BY s.saha_adi;',
    ],
    buggyLineIndex: 2,
    hint: '`INNER JOIN` yalnızca her iki tabloda da eşleşen kayıtları tutar; sol tablodaki tüm sahaları korumak için hangi JOIN gerekir?',
    fixOptions: [
      { id: 'A', code: 'LEFT JOIN rezervasyonlar r ON r.saha_id = s.id', note: 'Tüm sahaları korur, eşleşmeyenleri 0 sayar' },
      { id: 'B', code: 'RIGHT JOIN rezervasyonlar r ON r.saha_id = s.id', note: 'Yalnızca rezervasyonları korur' },
      { id: 'C', code: 'CROSS JOIN rezervasyonlar r', note: 'Kartezyen çarpım yaparak yanlış sayılar üretir' },
    ],
    correctFixId: 'A',
    explanation:
      '`INNER JOIN` eşleşmesi olmayan sahaları eler. `LEFT JOIN` kullanıldığında sol tablodaki (`sahalar`) her saha sonuçta kalır ve `COUNT(r.id)` NULL değerleri saymadığı için yeni sahalar doğru biçimde `0` görünür.',
  },
];
