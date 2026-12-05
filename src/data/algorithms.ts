import type { LanguageId } from './languages';

export interface TraceVariable {
  name: string;
  value: string;
}

export interface AlgorithmTraceStep {
  line: number;
  explanation: string;
  array?: (number | string)[];
  highlights?: Record<number, 'active' | 'found' | 'compared' | 'muted'>;
  pointers?: Record<number, string>;
  variables: TraceVariable[];
}

export interface AlgorithmLesson {
  id: string;
  languageId: LanguageId;
  title: string;
  difficulty: 'Temel' | 'Orta' | 'İleri';
  timeComplexity: string;
  spaceComplexity: string;
  problemSummary: string;
  engineeringTip: string;
  code: string[];
  steps: AlgorithmTraceStep[];
}

export const ALGORITHMS: AlgorithmLesson[] = [
  // ==================== C ====================
  {
    id: 'c-binary-search',
    languageId: 'c',
    title: 'İkili Arama (Binary Search)',
    difficulty: 'Temel',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'Sıralı bir C dizisinde hedef elemanı her adımda arama alanını yarıya indirerek bulur.',
    engineeringTip:
      'Orta indeks için `(sol + sag) / 2` yerine `sol + (sag - sol) / 2` yazmak, büyük dizilerde 32-bit tamsayı taşmasını (integer overflow) önler.',
    code: [
      'int ikiliAra(int dizi[], int n, int hedef) {',
      '    int sol = 0, sag = n - 1;',
      '    while (sol <= sag) {',
      '        int orta = sol + (sag - sol) / 2;',
      '        if (dizi[orta] == hedef) return orta;',
      '        if (dizi[orta] < hedef) sol = orta + 1;',
      '        else sag = orta - 1;',
      '    }',
      '    return -1;',
      '}',
    ],
    steps: [
      {
        line: 2,
        explanation: 'Arama sınırları dizinin ilk (0) ve son (6) indeksine ayarlanır. Hedef değer: 23.',
        array: [4, 8, 15, 16, 23, 42, 56],
        highlights: {},
        pointers: { 0: 'sol', 6: 'sag' },
        variables: [
          { name: 'hedef', value: '23' },
          { name: 'sol', value: '0' },
          { name: 'sag', value: '6' },
        ],
      },
      {
        line: 4,
        explanation: 'Orta indeks hesaplanır: 0 + (6 - 0) / 2 = 3. `dizi[3]` değeri 16 olarak okunur.',
        array: [4, 8, 15, 16, 23, 42, 56],
        highlights: { 3: 'compared' },
        pointers: { 0: 'sol', 3: 'orta', 6: 'sag' },
        variables: [
          { name: 'orta', value: '3' },
          { name: 'dizi[orta]', value: '16' },
          { name: 'hedef', value: '23' },
        ],
      },
      {
        line: 6,
        explanation: '16 < 23 olduğundan sol yarı elenir; `sol = orta + 1 = 4` yapılır.',
        array: [4, 8, 15, 16, 23, 42, 56],
        highlights: { 0: 'muted', 1: 'muted', 2: 'muted', 3: 'muted' },
        pointers: { 4: 'sol', 6: 'sag' },
        variables: [
          { name: 'sol', value: '4' },
          { name: 'sag', value: '6' },
        ],
      },
      {
        line: 4,
        explanation: 'Yeni orta indeks: 4 + (6 - 4) / 2 = 5. `dizi[5]` değeri 42 > 23 olduğundan sağ sınır daraltılır.',
        array: [4, 8, 15, 16, 23, 42, 56],
        highlights: { 0: 'muted', 1: 'muted', 2: 'muted', 3: 'muted', 5: 'compared' },
        pointers: { 4: 'sol', 5: 'orta', 6: 'sag' },
        variables: [
          { name: 'orta', value: '5' },
          { name: 'dizi[orta]', value: '42' },
          { name: 'yeni sag', value: '4' },
        ],
      },
      {
        line: 5,
        explanation: 'Yeni orta indeks 4’tür ve `dizi[4] == 23` sağlanır! Algoritma yalnızca 3 karşılaştırmada indeks 4’ü döndürür.',
        array: [4, 8, 15, 16, 23, 42, 56],
        highlights: { 0: 'muted', 1: 'muted', 2: 'muted', 3: 'muted', 4: 'found', 5: 'muted', 6: 'muted' },
        pointers: { 4: 'bulundu' },
        variables: [
          { name: 'orta', value: '4' },
          { name: 'dönüş', value: '4' },
        ],
      },
    ],
  },
  {
    id: 'c-bubble-sort',
    languageId: 'c',
    title: 'Kabarcık Sıralama ve Yerinde Takas',
    difficulty: 'Temel',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'Komşu elemanları karşılaştırarak büyük değerleri her geçişte dizinin sonuna taşır; erken çıkış bayrağı ile sıralı dizilerde O(n) performans verir.',
    engineeringTip:
      'Ek dizi ayırmadığı için O(1) bellek kullanır; bellek kısıtlı mikrodenetleyicilerde küçük veri setleri için öngörülebilir çalışır.',
    code: [
      'void bubbleSort(int a[], int n) {',
      '    for (int i = 0; i < n - 1; i++) {',
      '        int takas = 0;',
      '        for (int j = 0; j < n - 1 - i; j++) {',
      '            if (a[j] > a[j + 1]) {',
      '                int gecici = a[j];',
      '                a[j] = a[j + 1]; a[j + 1] = gecici;',
      '                takas = 1;',
      '            }',
      '        }',
      '        if (!takas) break;',
      '    }',
      '}',
    ],
    steps: [
      {
        line: 5,
        explanation: 'İlk geçişte j=0 için `a[0]=14` ve `a[1]=5` karşılaştırılır. 14 > 5 olduğundan yer değiştirilir.',
        array: [14, 5, 12, 3, 9],
        highlights: { 0: 'compared', 1: 'compared' },
        pointers: { 0: 'j', 1: 'j+1' },
        variables: [
          { name: 'i', value: '0' },
          { name: 'j', value: '0' },
          { name: 'takas', value: '1' },
        ],
      },
      {
        line: 7,
        explanation: 'Takas sonrası dizi `[5, 14, 12, 3, 9]` olur. Şimdi j=1 için 14 ile 12 karşılaştırılıp takas edilir.',
        array: [5, 14, 12, 3, 9],
        highlights: { 1: 'active', 2: 'active' },
        pointers: { 1: 'j', 2: 'j+1' },
        variables: [
          { name: 'gecici', value: '14' },
          { name: 'j', value: '1' },
        ],
      },
      {
        line: 7,
        explanation: '14 sayısı adım adım sona taşınır. İlk dış tur sonunda en büyük eleman (14) kesin konumuna yerleşir.',
        array: [5, 12, 3, 9, 14],
        highlights: { 4: 'found' },
        pointers: { 4: 'sabit' },
        variables: [
          { name: 'i', value: '0 bitti' },
          { name: 'sabitlenen', value: '14' },
        ],
      },
      {
        line: 11,
        explanation: 'Sonraki geçişlerde 12, 9 ve 5 yerlerine oturur; takas yapılmayan turda `if (!takas) break;` ile algoritma sonlanır.',
        array: [3, 5, 9, 12, 14],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found', 4: 'found' },
        variables: [
          { name: 'takas', value: '0' },
          { name: 'durum', value: 'Sıralandı' },
        ],
      },
    ],
  },
  {
    id: 'c-pointer-reverse',
    languageId: 'c',
    title: 'İşaretçi (Pointer) ile Dizi Ters Çevirme',
    difficulty: 'Orta',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'İki bellek işaretçisini dizinin başından ve sonundan merkeze doğru yürüterek ek bellek harcamadan diziyi ters çevirir.',
    engineeringTip:
      'C’de `bas++` ve `son--` işlemleri, işaretçinin türüne göre otomatik olarak `sizeof(int)` bayt kadar adres kaydırır.',
    code: [
      'void tersCevir(int *dizi, int n) {',
      '    int *bas = dizi;',
      '    int *son = dizi + n - 1;',
      '    while (bas < son) {',
      '        int gecici = *bas;',
      '        *bas = *son;',
      '        *son = gecici;',
      '        bas++; son--;',
      '    }',
      '}',
    ],
    steps: [
      {
        line: 3,
        explanation: '`bas` ilk elemanın adresini, `son` son elemanın adresini (`dizi + 4`) işaret eder.',
        array: [10, 20, 30, 40, 50],
        highlights: { 0: 'active', 4: 'active' },
        pointers: { 0: '*bas', 4: '*son' },
        variables: [
          { name: '*bas', value: '10' },
          { name: '*son', value: '50' },
        ],
      },
      {
        line: 7,
        explanation: '10 ve 50 değerleri bellek üzerinden takas edilir, ardından `bas++` ve `son--` ile içe kayılır.',
        array: [50, 20, 30, 40, 10],
        highlights: { 0: 'found', 1: 'compared', 3: 'compared', 4: 'found' },
        pointers: { 1: '*bas', 3: '*son' },
        variables: [
          { name: '*bas', value: '20' },
          { name: '*son', value: '40' },
        ],
      },
      {
        line: 4,
        explanation: '20 ile 40 yer değiştirir. İşaretçiler indeks 2’de buluştuğunda `bas < son` yanlış olur ve döngü biter.',
        array: [50, 40, 30, 20, 10],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found', 4: 'found' },
        pointers: { 2: 'bas == son' },
        variables: [
          { name: 'durum', value: 'Tamamlandı' },
        ],
      },
    ],
  },
  {
    id: 'c-digit-extraction',
    languageId: 'c',
    title: 'Sayıyı Basamaklarına Ayırma ve Basamak Toplamı',
    difficulty: 'Temel',
    timeComplexity: 'O(log₁₀ n)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'Mod (`% 10`) operatörüyle son basamağı alıp `/ 10` tamsayı bölmesiyle sayıyı her adımda küçülterek tüm basamakları ayrıştırır ve toplamını hesaplar.',
    engineeringTip:
      'C’de `sayi /= 10` tamsayı bölmesi ondalık kısmı otomatik kestiği için her turda tam olarak bir basamak sağdan silinir.',
    code: [
      'int basamakToplami(int sayi) {',
      '    int toplam = 0;',
      '    while (sayi > 0) {',
      '        int basamak = sayi % 10;',
      '        toplam += basamak;',
      '        sayi /= 10;',
      '    }',
      '    return toplam;',
      '}',
    ],
    steps: [
      {
        line: 4,
        explanation: 'Başlangıç `sayi = 472`. `472 % 10 = 2` birler basamağı alınır; `toplam = 2`, `472 / 10 = 47` olur.',
        array: [4, 7, 2],
        highlights: { 2: 'active' },
        pointers: { 2: '% 10' },
        variables: [
          { name: 'basamak', value: '2' },
          { name: 'toplam', value: '2' },
          { name: 'kalan sayi', value: '47' },
        ],
      },
      {
        line: 5,
        explanation: 'İkinci turda `47 % 10 = 7` alınır; `toplam = 2 + 7 = 9`, `47 / 10 = 4` olur.',
        array: [4, 7, 2],
        highlights: { 1: 'active', 2: 'found' },
        pointers: { 1: '% 10' },
        variables: [
          { name: 'basamak', value: '7' },
          { name: 'toplam', value: '9' },
          { name: 'kalan sayi', value: '4' },
        ],
      },
      {
        line: 8,
        explanation: 'Son turda `4 % 10 = 4` eklenir (`toplam = 13`), `4 / 10 = 0` olunca döngü biter ve `13` döner.',
        array: [4, 7, 2],
        highlights: { 0: 'found', 1: 'found', 2: 'found' },
        variables: [
          { name: 'kalan sayi', value: '0' },
          { name: 'dönüş', value: '13' },
        ],
      },
    ],
  },

  // ==================== C++ ====================
  {
    id: 'cpp-two-pointers',
    languageId: 'cpp',
    title: 'İki İşaretçi ile Hedef Toplam (Two Pointers)',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'Sıralı bir `std::vector<int>` içinde toplamı hedef değere eşit olan çifti iç içe döngü kurmadan doğrusal sürede bulur.',
    engineeringTip:
      'Parametreyi `const std::vector<int>&` şeklinde referansla almak tüm vektörün kopyalanmasını önler ve belleği korur.',
    code: [
      'std::pair<int,int> ikiToplam(const std::vector<int>& v, int hedef) {',
      '    int l = 0, r = static_cast<int>(v.size()) - 1;',
      '    while (l < r) {',
      '        int toplam = v[l] + v[r];',
      '        if (toplam == hedef) return {l, r};',
      '        if (toplam < hedef) l++;',
      '        else r--;',
      '    }',
      '    return {-1, -1};',
      '}',
    ],
    steps: [
      {
        line: 2,
        explanation: '`v.size()` `size_t` (işaretsiz) döndürdüğü için `static_cast<int>` ile güvenli biçimde `r` sınırına atanır. Hedef: 19.',
        array: [2, 5, 7, 11, 14, 21],
        highlights: { 0: 'compared', 5: 'compared' },
        pointers: { 0: 'l', 5: 'r' },
        variables: [
          { name: 'hedef', value: '19' },
          { name: 'toplam', value: '2 + 21 = 23' },
        ],
      },
      {
        line: 7,
        explanation: '23 > 19 olduğundan toplamı küçültmek için sağ indeks sola kaydırılır (`r--`, r = 4).',
        array: [2, 5, 7, 11, 14, 21],
        highlights: { 0: 'compared', 4: 'compared', 5: 'muted' },
        pointers: { 0: 'l', 4: 'r' },
        variables: [
          { name: 'l', value: '0' },
          { name: 'r', value: '4' },
          { name: 'toplam', value: '2 + 14 = 16' },
        ],
      },
      {
        line: 6,
        explanation: '16 < 19 olduğundan toplamı büyütmek için sol indeks sağa kaydırılır (`l++`, l = 1).',
        array: [2, 5, 7, 11, 14, 21],
        highlights: { 0: 'muted', 1: 'found', 4: 'found', 5: 'muted' },
        pointers: { 1: 'l', 4: 'r' },
        variables: [
          { name: 'toplam', value: '5 + 14 = 19' },
          { name: 'sonuç', value: '{1, 4}' },
        ],
      },
    ],
  },
  {
    id: 'cpp-quicksort-partition',
    languageId: 'cpp',
    title: 'Hızlı Sıralama Bölme Adımı (Lomuto Partition)',
    difficulty: 'Orta',
    timeComplexity: 'O(n log n) ort.',
    spaceComplexity: 'O(log n)',
    problemSummary:
      'Bir pivot eleman seçerek küçük elemanları sola, büyük elemanları sağa ayırır ve pivotu kesin sırasına yerleştirir.',
    engineeringTip:
      '`std::swap` kullanarak kod okunabilirliğini artırın; modern derleyiciler bunu tek bir register takasına optimize eder.',
    code: [
      'int bol(std::vector<int>& v, int dusuk, int yuksek) {',
      '    int pivot = v[yuksek];',
      '    int i = dusuk - 1;',
      '    for (int j = dusuk; j < yuksek; j++) {',
      '        if (v[j] <= pivot) {',
      '            i++;',
      '            std::swap(v[i], v[j]);',
      '        }',
      '    }',
      '    std::swap(v[i + 1], v[yuksek]);',
      '    return i + 1;',
      '}',
    ],
    steps: [
      {
        line: 2,
        explanation: 'Son eleman (10) pivot olarak seçilir. `i = -1` küçükler bölgesinin sınırını tutar.',
        array: [15, 7, 19, 8, 10],
        highlights: { 4: 'active' },
        pointers: { 0: 'j', 4: 'pivot' },
        variables: [
          { name: 'pivot', value: '10' },
          { name: 'i', value: '-1' },
        ],
      },
      {
        line: 7,
        explanation: 'j=0 (15 > 10) atlanır. j=1 için 7 <= 10 sağlanır; `i` 0 olur ve `v[0]` ile `v[1]` takas edilir.',
        array: [7, 15, 19, 8, 10],
        highlights: { 0: 'found', 1: 'compared', 4: 'active' },
        pointers: { 0: 'i', 1: 'j', 4: 'pivot' },
        variables: [
          { name: 'i', value: '0' },
          { name: 'j', value: '1' },
        ],
      },
      {
        line: 7,
        explanation: 'j=2 (19 > 10) atlanır. j=3 için 8 <= 10 sağlanır; `i` 1 olur ve 15 ile 8 yer değiştirir.',
        array: [7, 8, 19, 15, 10],
        highlights: { 0: 'found', 1: 'found', 4: 'active' },
        pointers: { 1: 'i', 3: 'j', 4: 'pivot' },
        variables: [
          { name: 'i', value: '1' },
          { name: 'j', value: '3' },
        ],
      },
      {
        line: 10,
        explanation: 'Döngü biter; pivot (10), `v[i + 1]` (19) ile takas edilerek indeks 2’deki kesin yerine oturur.',
        array: [7, 8, 10, 15, 19],
        highlights: { 0: 'muted', 1: 'muted', 2: 'found', 3: 'muted', 4: 'muted' },
        pointers: { 2: 'pivot son' },
        variables: [
          { name: 'pivot indeksi', value: '2' },
        ],
      },
    ],
  },
  {
    id: 'cpp-frequency-map',
    languageId: 'cpp',
    title: 'STL Harita ile Frekans Analizi',
    difficulty: 'Orta',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    problemSummary:
      '`std::unordered_map` hash tablosu ile sensör veya dizi verilerindeki tekrar sıklıklarını ortalama O(1) erişimle hesaplar.',
    engineeringTip:
      'Sıralı anahtar çıktısı gerekiyorsa `std::map` (O(log n)), maksimum hız gerekiyorsa `std::unordered_map` (ortalama O(1)) seçilmelidir.',
    code: [
      'int enSikEleman(const std::vector<int>& veri) {',
      '    std::unordered_map<int, int> sayac;',
      '    int enIyi = veri[0], maks = 0;',
      '    for (int x : veri) {',
      '        int adet = ++sayac[x];',
      '        if (adet > maks) { maks = adet; enIyi = x; }',
      '    }',
      '    return enIyi;',
      '}',
    ],
    steps: [
      {
        line: 4,
        explanation: 'İlk üç eleman taranır: `sayac[4]=1`, `sayac[2]=1`, `sayac[4]=2` olur ve lider 4 seçilir.',
        array: [4, 2, 4, 7, 4, 2],
        highlights: { 0: 'found', 1: 'muted', 2: 'found' },
        pointers: { 2: 'x' },
        variables: [
          { name: 'sayac[4]', value: '2' },
          { name: 'sayac[2]', value: '1' },
          { name: 'enIyi', value: '4' },
        ],
      },
      {
        line: 5,
        explanation: 'Dizi sonuna kadar tek geçişte tüm frekanslar güncellenir; 4 üç kez görülerek en sık eleman seçilir.',
        array: [4, 2, 4, 7, 4, 2],
        highlights: { 0: 'found', 2: 'found', 4: 'found' },
        pointers: { 4: 'maks' },
        variables: [
          { name: 'maks', value: '3' },
          { name: 'enIyi', value: '4' },
        ],
      },
    ],
  },

  // ==================== C# ====================
  {
    id: 'csharp-stack-brackets',
    languageId: 'csharp',
    title: 'Yığın (Stack) ile Parantez Denge Kontrolü',
    difficulty: 'Orta',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'Derleyicilerin sözdizimi çözümleyicilerinde olduğu gibi `Stack<char>` kullanarak iç içe parantezlerin doğru kapandığını denetler.',
    engineeringTip:
      'C#’ta `TryPop` kullanmak boş yığın hatasını (InvalidOperationException) tek satırda güvenli biçimde önler.',
    code: [
      'bool DengeliMi(string ifade) {',
      '    var yigin = new Stack<char>();',
      '    foreach (char c in ifade) {',
      '        if (c == \'(\' || c == \'[\') yigin.Push(c);',
      '        else if (c == \')\' || c == \']\') {',
      '            if (!yigin.TryPop(out char acik)) return false;',
      '            if ((c == \')\' && acik != \'(\') || (c == \']\' && acik != \'[\')) return false;',
      '        }',
      '    }',
      '    return yigin.Count == 0;',
      '}',
    ],
    steps: [
      {
        line: 4,
        explanation: 'İlk iki karakter `(` ve `[` açılış parantezidir; sırayla yığına (LIFO) eklenir.',
        array: ['(', '[', ']', ')'],
        highlights: { 0: 'active', 1: 'active' },
        pointers: { 1: 'c' },
        variables: [
          { name: 'yigin', value: '[ (, [ ]' },
          { name: 'Count', value: '2' },
        ],
      },
      {
        line: 6,
        explanation: '`]` geldiğinde yığının tepesindeki `[` çıkarılır (`TryPop`). Eşleşme doğrudur!',
        array: ['(', '[', ']', ')'],
        highlights: { 1: 'found', 2: 'found' },
        pointers: { 2: 'c' },
        variables: [
          { name: 'acik', value: "'['" },
          { name: 'yigin', value: '[ ( ]' },
        ],
      },
      {
        line: 10,
        explanation: '`)` ile tepedeki `(` eşleşir. Döngü sonunda `yigin.Count == 0` olduğu için `true` döner.',
        array: ['(', '[', ']', ')'],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found' },
        variables: [
          { name: 'Count', value: '0' },
          { name: 'sonuç', value: 'true' },
        ],
      },
    ],
  },
  {
    id: 'csharp-merge-sorted',
    languageId: 'csharp',
    title: 'İki Sıralı Diziyi Birleştirme (Merge Adımı)',
    difficulty: 'Orta',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(n + m)',
    problemSummary:
      'Merge Sort algoritmasının temel yapı taşı olan iki sıralı diziyi tek geçişte birleştirerek yeni bir sıralı dizi üretir.',
    engineeringTip:
      'Hedef diziyi baştan `new int[a.Length + b.Length]` boyutunda ayırmak dinamik yeniden boyutlandırma maliyetini ortadan kaldırır.',
    code: [
      'int[] Birlestir(int[] a, int[] b) {',
      '    int[] sonuc = new int[a.Length + b.Length];',
      '    int i = 0, j = 0, k = 0;',
      '    while (i < a.Length && j < b.Length) {',
      '        sonuc[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];',
      '    }',
      '    while (i < a.Length) sonuc[k++] = a[i++];',
      '    while (j < b.Length) sonuc[k++] = b[j++];',
      '    return sonuc;',
      '}',
    ],
    steps: [
      {
        line: 5,
        explanation: 'A=[2, 9] ve B=[4, 7] karşılaştırılır. 2 <= 4 olduğundan 2 sonuç dizisine yazılır.',
        array: [2, 0, 0, 0],
        highlights: { 0: 'found' },
        pointers: { 0: 'k' },
        variables: [
          { name: 'a[i]', value: '2 (i=0)' },
          { name: 'b[j]', value: '4 (j=0)' },
        ],
      },
      {
        line: 5,
        explanation: 'Şimdi a[1]=9 ile b[0]=4 karşılaştırılır; 4 küçük olduğu için ikinci sıraya yerleşir, sonra 7 eklenir.',
        array: [2, 4, 7, 0],
        highlights: { 0: 'found', 1: 'found', 2: 'active' },
        pointers: { 2: 'k' },
        variables: [
          { name: 'i', value: '1' },
          { name: 'j', value: '2 (bitti)' },
        ],
      },
      {
        line: 7,
        explanation: 'B dizisi tükendiği için A’da kalan 9 değeri son sıraya kopyalanır ve `[2, 4, 7, 9]` döner.',
        array: [2, 4, 7, 9],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found' },
        variables: [
          { name: 'sonuc', value: '[2, 4, 7, 9]' },
        ],
      },
    ],
  },
  {
    id: 'csharp-linq-pipeline',
    languageId: 'csharp',
    title: 'LINQ ile Filtreleme ve Sıralama Akışı',
    difficulty: 'Temel',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'C# LINQ sorgusu ile eşik üzerindeki notları gecikmeli değerlendirme (deferred execution) kullanarak filtreler ve azalan sırada listeler.',
    engineeringTip:
      'LINQ sorgusu `ToList()` çağrılana kadar çalışmaz; bu sayede gereksiz ara listeler oluşturulmaz.',
    code: [
      'List<int> BasariliNotlar(int[] notlar, int esik) {',
      '    return notlar',
      '        .Where(n => n >= esik)',
      '        .OrderByDescending(n => n)',
      '        .ToList();',
      '}',
    ],
    steps: [
      {
        line: 3,
        explanation: '`Where(n => n >= 70)` filtresi 55 ve 62 değerlerini eler; 88, 74 ve 95 geçer.',
        array: [55, 88, 62, 74, 95],
        highlights: { 0: 'muted', 1: 'active', 2: 'muted', 3: 'active', 4: 'active' },
        variables: [
          { name: 'esik', value: '70' },
          { name: 'geçenler', value: '88, 74, 95' },
        ],
      },
      {
        line: 4,
        explanation: '`OrderByDescending` elemanları büyükten küçüğe sıralar ve `ToList()` sonucu belleğe somutlaştırır.',
        array: [95, 88, 74],
        highlights: { 0: 'found', 1: 'found', 2: 'found' },
        variables: [
          { name: 'sonuç', value: '[95, 88, 74]' },
        ],
      },
    ],
  },

  // ==================== PHP ====================
  {
    id: 'php-palindrome',
    languageId: 'php',
    title: 'Metin Normalizasyonu ve Palindrom Kontrolü',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'Boşluk ve harf büyüklüğü farklarını temizleyerek bir metnin baştan ve sondan aynı okunup okunmadığını doğrular.',
    engineeringTip:
      'Türkçe karakterler çok baytlı (UTF-8) olduğundan `strtolower` yerine daima `mb_strtolower(..., "UTF-8")` kullanın.',
    code: [
      '<?php',
      'declare(strict_types=1);',
      'function palindromMu(string $metin): bool {',
      '    $temiz = preg_replace("/[^a-z0-9]/", "", strtolower($metin));',
      '    $sol = 0; $sag = strlen($temiz) - 1;',
      '    while ($sol < $sag) {',
      '        if ($temiz[$sol] !== $temiz[$sag]) return false;',
      '        $sol++; $sag--;',
      '    }',
      '    return true;',
      '}',
    ],
    steps: [
      {
        line: 4,
        explanation: '`"Radar"` metni küçük harfe çevrilip temizlenir: `"radar"`.',
        array: ['r', 'a', 'd', 'a', 'r'],
        highlights: { 0: 'compared', 4: 'compared' },
        pointers: { 0: '$sol', 4: '$sag' },
        variables: [
          { name: '$sol', value: '0' },
          { name: '$sag', value: '4' },
        ],
      },
      {
        line: 7,
        explanation: '`"r" === "r"` eşleşir; işaretçiler merkeze kayar ve `"a" === "a"` kontrol edilir.',
        array: ['r', 'a', 'd', 'a', 'r'],
        highlights: { 0: 'found', 1: 'compared', 3: 'compared', 4: 'found' },
        pointers: { 1: '$sol', 3: '$sag' },
        variables: [
          { name: '$temiz[1]', value: '"a"' },
          { name: '$temiz[3]', value: '"a"' },
        ],
      },
      {
        line: 10,
        explanation: 'Tüm simetrik çiftler sıkı eşitlikle (`===`) doğrulandı; fonksiyon `true` döndürür.',
        array: ['r', 'a', 'd', 'a', 'r'],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found', 4: 'found' },
        variables: [
          { name: 'dönüş', value: 'true' },
        ],
      },
    ],
  },
  {
    id: 'php-assoc-group',
    languageId: 'php',
    title: 'İlişkisel Dizi ile Veri Gruplama ve Toplama',
    difficulty: 'Orta',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    problemSummary:
      'PHP’nin sıralı hash haritası yapısını kullanarak kategori bazlı satış/puan toplamlarını tek geçişte hesaplar.',
    engineeringTip:
      'Null birleştirme operatörü (`?? 0`) tanımsız anahtar uyarısını (Undefined array key) temiz biçimde engeller.',
    code: [
      'function kategoriTopla(array $kayitlar): array {',
      '    $toplamlar = [];',
      '    foreach ($kayitlar as $k) {',
      '        $ad = $k["alan"];',
      '        $toplamlar[$ad] = ($toplamlar[$ad] ?? 0) + (float)$k["puan"];',
      '    }',
      '    arsort($toplamlar);',
      '    return $toplamlar;',
      '}',
    ],
    steps: [
      {
        line: 5,
        explanation: 'İlk iki kayıt işlenir: `Yazılım` (40) ve `Veri` (35) anahtarları oluşturulur.',
        array: ['Yazılım: 40', 'Veri: 35'],
        highlights: { 0: 'active', 1: 'active' },
        variables: [
          { name: 'adım', value: '2 / 3 kayıt' },
        ],
      },
      {
        line: 7,
        explanation: 'Üçüncü kayıt (`Veri: 25`) mevcut değere eklenir (`Veri: 60`). `arsort` değerlere göre büyükten küçüğe sıralar.',
        array: ['Veri: 60', 'Yazılım: 40'],
        highlights: { 0: 'found', 1: 'found' },
        variables: [
          { name: 'lider', value: 'Veri (60)' },
        ],
      },
    ],
  },
  {
    id: 'php-bfs-queue',
    languageId: 'php',
    title: 'Kuyruk (Queue) ile Genişlik Öncelikli Gezinme (BFS)',
    difficulty: 'İleri',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    problemSummary:
      'Ağırlıksız bir grafta en kısa adım mesafesini bulmak için düğümleri seviye seviye ziyaret eder.',
    engineeringTip:
      'Büyük kuyruklarda `array_shift` O(n) maliyetli olduğundan, yüksek performans için `SplQueue` sınıfı tercih edilir.',
    code: [
      'function bfsGez(array $graf, string $baslangic): array {',
      '    $kuyruk = new SplQueue();',
      '    $kuyruk->enqueue($baslangic);',
      '    $ziyaret = [$baslangic => true];',
      '    $sira = [];',
      '    while (!$kuyruk->isEmpty()) {',
      '        $dugum = $kuyruk->dequeue();',
      '        $sira[] = $dugum;',
      '        foreach ($graf[$dugum] ?? [] as $komsu) {',
      '            if (!isset($ziyaret[$komsu])) {',
      '                $ziyaret[$komsu] = true; $kuyruk->enqueue($komsu);',
      '            }',
      '        }',
      '    }',
      '    return $sira;',
      '}',
    ],
    steps: [
      {
        line: 3,
        explanation: 'Başlangıç düğümü `A` kuyruğa eklenir ve ziyaret edildi olarak işaretlenir.',
        array: ['A'],
        highlights: { 0: 'active' },
        pointers: { 0: 'kuyruk' },
        variables: [
          { name: '$sira', value: '[]' },
        ],
      },
      {
        line: 11,
        explanation: '`A` kuyruktan çıkarılır, komşuları `B` ve `C` sırayla kuyruğa eklenir.',
        array: ['A', 'B', 'C'],
        highlights: { 0: 'found', 1: 'active', 2: 'active' },
        variables: [
          { name: 'işlenen', value: 'A' },
          { name: 'kuyruk', value: 'B, C' },
        ],
      },
      {
        line: 15,
        explanation: '`B` ardından `C` ve komşusu `D` işlenir; seviye sırası `[A, B, C, D]` olarak döner.',
        array: ['A', 'B', 'C', 'D'],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found' },
        variables: [
          { name: '$sira', value: '[A, B, C, D]' },
        ],
      },
    ],
  },

  // ==================== PYTHON ====================
  {
    id: 'python-sliding-window',
    languageId: 'python',
    title: 'Kayan Pencere (Sliding Window) En Yüksek Toplam',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'Ardışık `k` elemanın en yüksek toplamını, her adımda pencereden çıkan elemanı düşüp yeni gireni ekleyerek O(n) sürede bulur.',
    engineeringTip:
      'Her pencerede `sum(dizi[i:i+k])` çağırmak O(n·k) maliyet doğurur; kayan toplam tek çıkarma ve tek toplama ile sabit zamanda güncellenir.',
    code: [
      'def en_yuksek_pencere(dizi: list[int], k: int) -> int:',
      '    pencere = sum(dizi[:k])',
      '    en_iyi = pencere',
      '    for i in range(k, len(dizi)):',
      '        pencere += dizi[i] - dizi[i - k]',
      '        en_iyi = max(en_iyi, pencere)',
      '    return en_iyi',
    ],
    steps: [
      {
        line: 2,
        explanation: 'İlk k=3 elemanlık pencere `[3, 7, 2]` toplanır: `pencere = 12`, `en_iyi = 12`.',
        array: [3, 7, 2, 9, 5, 1],
        highlights: { 0: 'active', 1: 'active', 2: 'active' },
        pointers: { 0: 'baş', 2: 'son' },
        variables: [
          { name: 'pencere', value: '12' },
          { name: 'en_iyi', value: '12' },
        ],
      },
      {
        line: 5,
        explanation: 'Pencere bir sağa kayar: giren `9` eklenir, çıkan `3` çıkarılır → `12 + 9 - 3 = 18`.',
        array: [3, 7, 2, 9, 5, 1],
        highlights: { 0: 'muted', 1: 'found', 2: 'found', 3: 'found' },
        pointers: { 1: 'baş', 3: 'i' },
        variables: [
          { name: 'pencere', value: '18' },
          { name: 'en_iyi', value: '18' },
        ],
      },
      {
        line: 6,
        explanation: 'Sonraki pencereler `[2, 9, 5] = 16` ve `[9, 5, 1] = 15` olur. Rekor `18` olarak korunur.',
        array: [3, 7, 2, 9, 5, 1],
        highlights: { 1: 'found', 2: 'found', 3: 'found', 4: 'muted', 5: 'muted' },
        variables: [
          { name: 'dönüş', value: '18' },
        ],
      },
    ],
  },
  {
    id: 'python-two-sum-dict',
    languageId: 'python',
    title: 'Sözlük (Dict) ile İki Toplam (O(n) Arama)',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'Sırasız bir listede toplamı hedefe eşit olan iki sayının indekslerini hash tablosu (`dict`) ile tek geçişte bulur.',
    engineeringTip:
      '`enumerate(sayilar)` hem indeksi hem değeri temiz biçimde verir; `gorulen` sözlüğünde arama ortalama O(1) sürer.',
    code: [
      'def iki_toplam(sayilar: list[int], hedef: int) -> tuple[int, int]:',
      '    gorulen: dict[int, int] = {}',
      '    for i, sayi in enumerate(sayilar):',
      '        eksik = hedef - sayi',
      '        if eksik in gorulen:',
      '            return (gorulen[eksik], i)',
      '        gorulen[sayi] = i',
      '    return (-1, -1)',
    ],
    steps: [
      {
        line: 7,
        explanation: 'Hedef 13. i=0 için `sayi=6`, `eksik=7` sözlükte yok; `gorulen[6] = 0` kaydedilir.',
        array: [6, 11, 7, 2],
        highlights: { 0: 'active' },
        pointers: { 0: 'i' },
        variables: [
          { name: 'eksik', value: '7' },
          { name: 'gorulen', value: '{6: 0}' },
        ],
      },
      {
        line: 7,
        explanation: 'i=1 için `sayi=11`, `eksik=2` henüz görülmedi; `gorulen[11] = 1` kaydedilir.',
        array: [6, 11, 7, 2],
        highlights: { 0: 'muted', 1: 'active' },
        pointers: { 1: 'i' },
        variables: [
          { name: 'eksik', value: '2' },
          { name: 'gorulen', value: '{6: 0, 11: 1}' },
        ],
      },
      {
        line: 6,
        explanation: 'i=2 için `sayi=7`, `eksik=6` sözlükte bulundu! `(0, 2)` anında döndürülür.',
        array: [6, 11, 7, 2],
        highlights: { 0: 'found', 2: 'found' },
        pointers: { 0: 'eşleşti', 2: 'i' },
        variables: [
          { name: 'sonuç', value: '(0, 2)' },
        ],
      },
    ],
  },
  {
    id: 'python-dp-fibonacci',
    languageId: 'python',
    title: 'Dinamik Programlama ile Fibonacci (Tabulation)',
    difficulty: 'Orta',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'Üstel O(2ⁿ) özyineleme yerine alt problemleri bir kez hesaplayıp tabloda saklayarak doğrusal sürede sonuç üretir.',
    engineeringTip:
      'Yalnızca son iki değer gerektiğinden üretimde `a, b = b, a + b` ile alan karmaşıklığı O(1)’e indirilebilir.',
    code: [
      'def fibonacci_dp(n: int) -> int:',
      '    if n <= 1: return n',
      '    dp = [0] * (n + 1)',
      '    dp[1] = 1',
      '    for i in range(2, n + 1):',
      '        dp[i] = dp[i - 1] + dp[i - 2]',
      '    return dp[n]',
    ],
    steps: [
      {
        line: 4,
        explanation: 'n=5 için tablo başlatılır: `dp[0] = 0`, `dp[1] = 1`.',
        array: [0, 1, 0, 0, 0, 0],
        highlights: { 0: 'found', 1: 'found' },
        variables: [
          { name: 'n', value: '5' },
        ],
      },
      {
        line: 6,
        explanation: 'i=2 ve i=3 hesaplanır: `dp[2] = 1 + 0 = 1`, `dp[3] = 1 + 1 = 2`.',
        array: [0, 1, 1, 2, 0, 0],
        highlights: { 2: 'active', 3: 'active' },
        pointers: { 3: 'i' },
        variables: [
          { name: 'dp[2]', value: '1' },
          { name: 'dp[3]', value: '2' },
        ],
      },
      {
        line: 7,
        explanation: '`dp[4] = 3` ve `dp[5] = 5` tamamlanır. Tekrarlı çağrı olmadan sonuç `5` döner.',
        array: [0, 1, 1, 2, 3, 5],
        highlights: { 0: 'muted', 1: 'muted', 2: 'muted', 3: 'muted', 4: 'muted', 5: 'found' },
        pointers: { 5: 'sonuç' },
        variables: [
          { name: 'dp[5]', value: '5' },
        ],
      },
    ],
  },

  // ==================== JAVA ====================
  {
    id: 'java-anagram-map',
    languageId: 'java',
    title: 'Frekans Dizisi ile Anagram Kontrolü',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    problemSummary:
      'İki kelimenin aynı harflerden oluşup oluşmadığını sabit boyutlu 26 elemanlık `int[]` sayacıyla tek geçişte doğrular.',
    engineeringTip:
      'ASCII küçük harfler için `HashMap` yerine `int[26]` dizisi kullanmak nesne kutulama (autoboxing) maliyetini tamamen ortadan kaldırır.',
    code: [
      'boolean anagramMi(String a, String b) {',
      '    if (a.length() != b.length()) return false;',
      '    int[] sayac = new int[26];',
      '    for (int i = 0; i < a.length(); i++) {',
      '        sayac[a.charAt(i) - \'a\']++;',
      '        sayac[b.charAt(i) - \'a\']--;',
      '    }',
      '    for (int adet : sayac) if (adet != 0) return false;',
      '    return true;',
      '}',
    ],
    steps: [
      {
        line: 2,
        explanation: '`"kale"` ve `"elak"` uzunlukları eşit (4). 26 elemanlı sayaç dizisi sıfırlarla başlatılır.',
        array: ['a:0', 'e:0', 'k:0', 'l:0'],
        highlights: {},
        variables: [
          { name: 'a', value: '"kale"' },
          { name: 'b', value: '"elak"' },
        ],
      },
      {
        line: 5,
        explanation: 'i=0: `a[0]=\'k\'` (+1), `b[0]=\'e\'` (-1). i=1: `a[1]=\'a\'` (+1), `b[1]=\'l\'` (-1).',
        array: ['a:+1', 'e:-1', 'k:+1', 'l:-1'],
        highlights: { 0: 'active', 1: 'compared', 2: 'active', 3: 'compared' },
        variables: [
          { name: 'i', value: '0..1' },
        ],
      },
      {
        line: 8,
        explanation: 'Kalan harfler işlendiğinde tüm sayaçlar tekrar `0` olur; metinler kesinlikle anagramdır (`true`).',
        array: ['a:0', 'e:0', 'k:0', 'l:0'],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found' },
        variables: [
          { name: 'sonuç', value: 'true' },
        ],
      },
    ],
  },
  {
    id: 'java-two-pointer-intersection',
    languageId: 'java',
    title: 'İki Sıralı Dizinin Kesişimi (Two Pointers)',
    difficulty: 'Orta',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(min(n, m))',
    problemSummary:
      'Sıralı iki Java dizisinde ortak elemanları iç içe döngü kurmadan doğrusal zamanda `ArrayList` içine toplar.',
    engineeringTip:
      'Her adımda küçük değere sahip olan işaretçiyi ilerletmek hiçbir ortak elemanın kaçırılmamasını garanti eder.',
    code: [
      'List<Integer> kesisim(int[] a, int[] b) {',
      '    List<Integer> ortak = new ArrayList<>();',
      '    int i = 0, j = 0;',
      '    while (i < a.length && j < b.length) {',
      '        if (a[i] == b[j]) { ortak.add(a[i]); i++; j++; }',
      '        else if (a[i] < b[j]) i++;',
      '        else j++;',
      '    }',
      '    return ortak;',
      '}',
    ],
    steps: [
      {
        line: 6,
        explanation: 'A=[2, 6, 9, 14], B=[4, 6, 14]. `a[0]=2 < b[0]=4` olduğu için `i++` yapılır.',
        array: [2, 6, 9, 14],
        highlights: { 0: 'muted', 1: 'compared' },
        pointers: { 1: 'i' },
        variables: [
          { name: 'b[j]', value: '4 (j=0)' },
          { name: 'ortak', value: '[]' },
        ],
      },
      {
        line: 5,
        explanation: '`j` 1 olduğunda `a[1]==b[1]==6` eşleşir! `6` listeye eklenir, iki işaretçi de ilerler.',
        array: [2, 6, 9, 14],
        highlights: { 0: 'muted', 1: 'found' },
        pointers: { 1: 'eşleşti' },
        variables: [
          { name: 'ortak', value: '[6]' },
        ],
      },
      {
        line: 9,
        explanation: '`a[2]=9 < b[2]=14` atlanır, ardından `14 == 14` eklenir ve `[6, 14]` döner.',
        array: [2, 6, 9, 14],
        highlights: { 0: 'muted', 1: 'found', 2: 'muted', 3: 'found' },
        pointers: { 3: 'eşleşti' },
        variables: [
          { name: 'sonuç', value: '[6, 14]' },
        ],
      },
    ],
  },
  {
    id: 'java-arraydeque-stack',
    languageId: 'java',
    title: 'ArrayDeque ile Yığın Tabanlı Ters Çevirme',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'Modern Java’da eski senkronize `Stack` sınıfı yerine önerilen `ArrayDeque` kullanarak LIFO sırasıyla veri işler.',
    engineeringTip:
      'Java dokümantasyonu `java.util.Stack` yerine daha hızlı ve kilit maliyeti olmayan `Deque<T> = new ArrayDeque<>()` kullanımını önerir.',
    code: [
      'String tersCevir(String metin) {',
      '    Deque<Character> yigin = new ArrayDeque<>();',
      '    for (char c : metin.toCharArray()) yigin.push(c);',
      '    StringBuilder sb = new StringBuilder();',
      '    while (!yigin.isEmpty()) sb.append(yigin.pop());',
      '    return sb.toString();',
      '}',
    ],
    steps: [
      {
        line: 3,
        explanation: '`"KOD"` karakterleri sırayla `push` edilir; tepe eleman son giren `\'D\'` olur.',
        array: ['K', 'O', 'D'],
        highlights: { 2: 'active' },
        pointers: { 2: 'tepe' },
        variables: [
          { name: 'yigin', value: '[D, O, K]' },
        ],
      },
      {
        line: 5,
        explanation: '`pop()` ile karakterler sondan başa çekilip `StringBuilder` içine O(n) sürede eklenir.',
        array: ['D', 'O', 'K'],
        highlights: { 0: 'found', 1: 'found', 2: 'found' },
        variables: [
          { name: 'sonuç', value: '"DOK"' },
        ],
      },
    ],
  },

  // ==================== JAVASCRIPT ====================
  {
    id: 'js-map-two-sum',
    languageId: 'javascript',
    title: 'Map ile İki Toplam (O(n) Hash Çözümü)',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'ES6 `Map` veri yapısıyla hedef toplamı veren iki indeksi tek döngüde ve prototip çakışması riski olmadan bulur.',
    engineeringTip:
      'Düz nesne (`{}`) yerine `new Map()` kullanmak sayısal anahtarların stringe zorlanmasını (coercion) önler ve O(1) performans sunar.',
    code: [
      'function ikiToplam(dizi, hedef) {',
      '  const gorulen = new Map();',
      '  for (let i = 0; i < dizi.length; i++) {',
      '    const eksik = hedef - dizi[i];',
      '    if (gorulen.has(eksik)) return [gorulen.get(eksik), i];',
      '    gorulen.set(dizi[i], i);',
      '  }',
      '  return [-1, -1];',
      '}',
    ],
    steps: [
      {
        line: 6,
        explanation: 'Hedef 15. i=0 (`4`): `eksik = 11` haritada yok; `gorulen.set(4, 0)` kaydedilir.',
        array: [4, 9, 11, 2],
        highlights: { 0: 'active' },
        pointers: { 0: 'i' },
        variables: [
          { name: 'eksik', value: '11' },
          { name: 'Map', value: '4 => 0' },
        ],
      },
      {
        line: 6,
        explanation: 'i=1 (`9`): `eksik = 6` yok; `gorulen.set(9, 1)` eklenir.',
        array: [4, 9, 11, 2],
        highlights: { 0: 'muted', 1: 'active' },
        pointers: { 1: 'i' },
        variables: [
          { name: 'Map', value: '4 => 0, 9 => 1' },
        ],
      },
      {
        line: 5,
        explanation: 'i=2 (`11`): `eksik = 4` Map içinde bulundu! `[0, 2]` doğrudan döndürülür.',
        array: [4, 9, 11, 2],
        highlights: { 0: 'found', 2: 'found' },
        pointers: { 0: 'eşleşti', 2: 'i' },
        variables: [
          { name: 'dönüş', value: '[0, 2]' },
        ],
      },
    ],
  },
  {
    id: 'js-sliding-unique',
    languageId: 'javascript',
    title: 'Kayan Pencere ile Tekrarsız En Uzun Alt Dize',
    difficulty: 'Orta',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    problemSummary:
      'Bir `Set` ve iki işaretçi (`sol`, `sag`) kullanarak içinde tekrar eden karakter bulunmayan en uzun alt dize uzunluğunu hesaplar.',
    engineeringTip:
      'Tekrar görüldüğünde tüm pencereyi sıfırlamak yerine yalnızca `sol` işaretçisini çakışma çözülene kadar kaydırmak O(n) süreyi korur.',
    code: [
      'function enUzunTekrarsiz(metin) {',
      '  const kume = new Set();',
      '  let sol = 0, enUzun = 0;',
      '  for (let sag = 0; sag < metin.length; sag++) {',
      '    while (kume.has(metin[sag])) kume.delete(metin[sol++]);',
      '    kume.add(metin[sag]);',
      '    enUzun = Math.max(enUzun, sag - sol + 1);',
      '  }',
      '  return enUzun;',
      '}',
    ],
    steps: [
      {
        line: 6,
        explanation: '`"koda"` karakterleri benzersizdir; pencere 4 uzunluğuna ulaşır.',
        array: ['k', 'o', 'd', 'a', 'd'],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found' },
        pointers: { 0: 'sol', 3: 'sag' },
        variables: [
          { name: 'enUzun', value: '4' },
        ],
      },
      {
        line: 5,
        explanation: 'sag=4 (`\'d\'`) kümede zaten var! `sol` 3’e kaydırılarak `k, o, d` çıkarılır; en iyi skor `4` olarak kalır.',
        array: ['k', 'o', 'd', 'a', 'd'],
        highlights: { 0: 'muted', 1: 'muted', 2: 'muted', 3: 'active', 4: 'active' },
        pointers: { 3: 'sol', 4: 'sag' },
        variables: [
          { name: 'pencere', value: '"ad" (2)' },
          { name: 'enUzun', value: '4' },
        ],
      },
    ],
  },
  {
    id: 'js-reduce-aggregate',
    languageId: 'javascript',
    title: 'Fonksiyonel reduce ile Kategori Özetleme',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    problemSummary:
      'Veri dizisini mutasyona uğratmadan tek geçişte kategori bazlı toplamlara indirger.',
    engineeringTip:
      '`reduce` içinde her adımda `{ ...acc }` kopyalamak O(n²) maliyet yaratır; yerel biriktiriciyi doğrudan güncellemek O(n) hız sağlar.',
    code: [
      'function kategoriOzetle(kalemler) {',
      '  return kalemler.reduce((ozet, urun) => {',
      '    const key = urun.tur;',
      '    ozet[key] = (ozet[key] ?? 0) + Number(urun.tutar);',
      '    return ozet;',
      '  }, {});',
      '}',
    ],
    steps: [
      {
        line: 4,
        explanation: 'İlk iki kayıt işlenir: `Donanım: 120`, `Yazılım: 80` olarak biriktirilir.',
        array: ['Donanım: 120', 'Yazılım: 80'],
        highlights: { 0: 'active', 1: 'active' },
        variables: [
          { name: 'adım', value: '2 / 3' },
        ],
      },
      {
        line: 5,
        explanation: 'Üçüncü kayıt (`Donanım: "30"`) `Number()` ile sayıya çevrilip eklenir → `Donanım: 150`.',
        array: ['Donanım: 150', 'Yazılım: 80'],
        highlights: { 0: 'found', 1: 'found' },
        variables: [
          { name: 'sonuç', value: '{ Donanım: 150, Yazılım: 80 }' },
        ],
      },
    ],
  },

  // ==================== SQL ====================
  {
    id: 'sql-window-rank',
    languageId: 'sql',
    title: 'Pencere Fonksiyonu (RANK() OVER) ile Sıralama',
    difficulty: 'Orta',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    problemSummary:
      'Satırları `GROUP BY` ile daraltmadan her bölüm içindeki en yüksek notlu öğrencileri kendi grubu içinde derecelendirir.',
    engineeringTip:
      '`RANK()` eşit puanlarda sıra atlar (1, 1, 3), `DENSE_RANK()` atlamadan devam eder (1, 1, 2), `ROW_NUMBER()` her satıra benzersiz numara verir.',
    code: [
      'SELECT ad, bolum, puan,',
      '       DENSE_RANK() OVER (',
      '         PARTITION BY bolum',
      '         ORDER BY puan DESC',
      '       ) AS sira',
      'FROM ogrenciler;',
    ],
    steps: [
      {
        line: 3,
        explanation: '`PARTITION BY bolum` kayıtları `Bilgisayar` ve `Elektrik` pencerelerine ayırır; satır sayısı korunur.',
        array: ['Ada (BM: 94)', 'Ece (BM: 88)', 'Can (EE: 91)'],
        highlights: { 0: 'active', 1: 'active', 2: 'compared' },
        variables: [
          { name: 'pencere 1', value: 'BM (2 satır)' },
          { name: 'pencere 2', value: 'EE (1 satır)' },
        ],
      },
      {
        line: 4,
        explanation: 'Her pencere kendi içinde `puan DESC` sıralanır ve `DENSE_RANK()` sıra numarasını atar.',
        array: ['Ada → #1', 'Ece → #2', 'Can → #1'],
        highlights: { 0: 'found', 1: 'found', 2: 'found' },
        variables: [
          { name: 'BM lideri', value: 'Ada (#1)' },
          { name: 'EE lideri', value: 'Can (#1)' },
        ],
      },
    ],
  },
  {
    id: 'sql-group-having',
    languageId: 'sql',
    title: 'WHERE, GROUP BY ve HAVING Yürütme Sırası',
    difficulty: 'Temel',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    problemSummary:
      'Aktif siparişleri kategoriye göre gruplayıp yalnızca toplamı belirli eşiği geçen kategorileri analitik olarak filtreler.',
    engineeringTip:
      'SQL yürütme sırası `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY` şeklindedir; ham satır filtresi `WHERE`, grup filtresi `HAVING` ile yapılır.',
    code: [
      'SELECT kategori,',
      '       ROUND(AVG(tutar::NUMERIC), 2) AS ortalama',
      'FROM siparisler',
      'WHERE iptal_edildi = FALSE',
      'GROUP BY kategori',
      'HAVING COUNT(*) >= 2;',
    ],
    steps: [
      {
        line: 4,
        explanation: 'Önce `WHERE` iptal edilmiş satırları eler; böylece gruplamaya yalnızca geçerli kayıtlar girer.',
        array: ['Kitap: 120', 'Kitap: 180', 'Lab: 90'],
        highlights: { 0: 'active', 1: 'active', 2: 'compared' },
        variables: [
          { name: 'kalan satır', value: '3' },
        ],
      },
      {
        line: 6,
        explanation: '`GROUP BY` sonrası `HAVING COUNT(*) >= 2` yalnızca en az 2 siparişi olan `Kitap` grubunu geçirir.',
        array: ['Kitap → Ort: 150.00'],
        highlights: { 0: 'found' },
        variables: [
          { name: 'elenen', value: 'Lab (1 kayıt)' },
          { name: 'sonuç', value: 'Kitap (150.00)' },
        ],
      },
    ],
  },
  {
    id: 'sql-recursive-cte',
    languageId: 'sql',
    title: 'Özyinelemeli CTE (WITH RECURSIVE) ile Ağaç Gezinme',
    difficulty: 'İleri',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    problemSummary:
      'Kategoriler veya mühendislik ekip hiyerarşisi gibi kendi kendine başvuran tablolarda tüm alt düğümleri tek SQL sorgusuyla çıkarır.',
    engineeringTip:
      'Özyinelemeli CTE iki bölümden oluşur: başlangıç sorgusu (anchor) ve `UNION ALL` ile bağlanan yinelemeli adım. Döngü riskine karşı derinlik sınırı eklenmelidir.',
    code: [
      'WITH RECURSIVE agac AS (',
      '  SELECT id, ad, 1 AS seviye FROM birimler WHERE ust_id IS NULL',
      '  UNION ALL',
      '  SELECT b.id, b.ad, a.seviye + 1',
      '  FROM birimler b JOIN agac a ON b.ust_id = a.id',
      ')',
      'SELECT * FROM agac ORDER BY seviye;',
    ],
    steps: [
      {
        line: 2,
        explanation: 'Başlangıç (Anchor) sorgusu kök düğümü bulur: `Mühendislik (seviye 1)`.',
        array: ['Mühendislik (S1)'],
        highlights: { 0: 'active' },
        variables: [
          { name: 'seviye', value: '1' },
        ],
      },
      {
        line: 5,
        explanation: 'Yinelemeli JOIN kökün çocuklarını ekler: `Yazılım (S2)` ve `Veri (S2)`, ardından `Yapay Zeka (S3)`.',
        array: ['Mühendislik (S1)', 'Yazılım (S2)', 'Veri (S2)', 'Yapay Zeka (S3)'],
        highlights: { 0: 'found', 1: 'found', 2: 'found', 3: 'found' },
        variables: [
          { name: 'toplam düğüm', value: '4' },
        ],
      },
    ],
  },
];
