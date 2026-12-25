import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, FileText, Printer, X } from 'lucide-react';
import { toast } from 'sonner';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import { LESSON_CHAPTERS } from '../data/lessons';
import { TYPE_CONVERSION_GUIDES } from '../data/typeConversionGuides';
import { highlightCodeLine } from '../lib/syntaxHighlight';

type ExtraSheetId = 'git' | 'docker' | 'mongodb';
type CheatSheetId = LanguageId | ExtraSheetId;

interface ExtraSheetSpec {
  id: ExtraSheetId;
  name: string;
  subtitle: string;
  badge: string;
  cards: { label: string; value: string }[];
  rows: { op: string; cmd: string; ex: string; note: string }[];
  rules: string[];
  pitfalls: string[];
  codeTitle: string;
  codeExample: string;
}

const EXTRA_SHEETS: Record<ExtraSheetId, ExtraSheetSpec> = {
  git: {
    id: 'git',
    name: 'Git',
    subtitle: 'Git Sürüm Kontrolü, Dallanma & Uzak Depo Özeti',
    badge: 'Dağıtık VCS · Working → Staging → Repo',
    cards: [
      { label: 'Model', value: 'Dağıtık Sürüm Kontrol Sistemi (yerel + remote tam geçmiş)' },
      { label: 'Temel Döngü', value: 'Working Tree → git add → Staging Area → git commit' },
      { label: 'Güvenlik', value: '.gitignore (.env), SSH/PAT ve .git klasörünü sunucuda gizle' },
    ],
    rows: [
      { op: 'Kurulum & Başlat', cmd: 'git config / git init', ex: 'git init', note: 'Gizli .git deposu oluşturur' },
      { op: 'Ekle & Kaydet', cmd: 'git add . / commit -am', ex: 'git commit -am "feat"', note: 'Takip edilen dosyaları tek adımda kaydeder' },
      { op: 'Dosya & Geri Al', cmd: 'git rm / mv / reset HEAD', ex: 'git checkout <id> -- .', note: 'Staging veya eski commit’e döner' },
      { op: 'Dal (Branch)', cmd: 'git branch (-m / -D)', ex: 'git checkout -b feat', note: 'Yeni dal açıp hemen geçiş yapar' },
      { op: 'Birleştir (Merge)', cmd: 'git merge <dal>', ex: 'git merge yeniKopya', note: 'Aktif hedef dala değişiklikleri birleştirir' },
      { op: 'Uzak Depo', cmd: 'clone / remote / push', ex: 'git push --all', note: 'fetch indirir, pull indirip merge eder' },
      { op: 'Hızlı Ara & Audit', cmd: 'grep / ls-files / blame', ex: 'git blame dosya.ts', note: 'Satır bazlı son yazar & kod arama' },
      { op: 'Tag / Stash / Arşiv', cmd: 'tag / stash / archive', ex: 'git archive --output y.zip main', note: '.git olmadan temiz dağıtım zip’i' },
    ],
    rules: [
      'İlk kurulumda --global user.name ve user.email ayarlanır; aksi halde tek projeye uygulanır.',
      'git diff <id1> <id2> ile iki commit veya branch arası farklar doğrulanır.',
      'git fetch uzak güncellemeleri kontrol etmeni sağlar; git pull indirme + birleştirmeyi tek adımda yapar.',
      '.env ve node_modules için daima .gitignore kullan; .git klasörünü web sunucusunda yayınlama.',
    ],
    pitfalls: [
      'Aktif dal silinemez: git branch -D öncesi başka bir dala geçiş yapılmalıdır.',
      'Secret geçmişe girdiyse silmek yetmez: Commit tarihçesinde kalır, anahtarı hemen rotate et.',
    ],
    codeTitle: 'Tam Git Ekip Akışı (Branch → Stash → Merge → Tag)',
    codeExample: `git config --global user.name "Ad Soyad"
git checkout -b feature/jwt-guard
git add . && git commit -m "feat: add PKCE & BOLA check"
git stash push -m "yarim-is" && git stash pop
git checkout main && git merge feature/jwt-guard
git tag -m "v1.0.0 Yayın" v1.0.0 && git push --all`,
  },
  docker: {
    id: 'docker',
    name: 'Docker',
    subtitle: 'Docker Konteyner Yaşam Döngüsü & Sertleştirme Özeti',
    badge: 'OCI Konteyner · Multi-Stage & Non-Root',
    cards: [
      { label: 'Mantık', value: 'Host OS çekirdeğini paylaşarak hafif izolasyon sağlar (VM’den hızlı)' },
      { label: 'Temel Yapı', value: 'Dockerfile → docker build → Image → docker run → Container' },
      { label: 'Güvenlik', value: 'Multi-stage, node:22-alpine pin, USER node, HEALTHCHECK & Trivy' },
    ],
    rows: [
      { op: 'Sistem Kontrol', cmd: 'docker version / info', ex: 'docker info', note: 'Daemon, sürücü ve kaynak özeti' },
      { op: 'İmaj Çek / Listele', cmd: 'docker pull / images', ex: 'docker pull node:22-alpine', note: 'Yerel imaj deposunu yönetir' },
      { op: 'Derle (Build)', cmd: 'docker build -t ad:tag .', ex: 'docker build -t app:1.0 .', note: 'Dockerfile katmanlarını oluşturur' },
      { op: 'Çalıştır (-d -p)', cmd: 'docker run -d -p 3000:3000', ex: 'docker run --rm -it sh', note: '-d arka plan, --rm çıkınca siler' },
      { op: 'İzleme & Debug', cmd: 'ps -a / logs / stats', ex: 'docker exec -it app sh', note: 'inspect & top ile canlı süreç takibi' },
      { op: 'Temizlik & Tarama', cmd: 'system prune / trivy', ex: 'trivy image app:1.0', note: 'Kullanılmayan imaj & zafiyet temizliği' },
    ],
    rules: [
      'FROM node:22-alpine gibi sabit sürüm etiketi kullan; production’da :latest kullanma.',
      'Multi-stage build ile build araçlarını final imajdan çıkararak saldırı yüzeyini küçült.',
      'COPY package*.json önce alınarak npm ci katman önbelleği hızlandırılır; .dockerignore ile .env dışlanır.',
      'USER node (non-root) ve HEALTHCHECK tanımla; gizli anahtarları ENV ile imaja gömme.',
    ],
    pitfalls: [
      'Root olarak çalışan konteynerde RCE oluşursa host riski büyür: her zaman USER node kullan.',
      'Dockerfile içinde ENV SECRET=... veya .env COPY etmek imaj katmanlarında sızıntı bırakır.',
    ],
    codeTitle: 'Üretim Güvenli Multi-Stage Dockerfile Özeti',
    codeExample: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci && npm run build

FROM node:22-alpine AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`,
  },
  mongodb: {
    id: 'mongodb',
    name: 'MongoDB',
    subtitle: 'MongoDB CRUD, Operatörler, İndeks & Yedekleme Özeti',
    badge: 'NoSQL Doküman (BSON) · $lookup & AppSec',
    cards: [
      { label: 'Veri Modeli', value: 'database → collection → document (JSON/BSON) → field (_id)' },
      { label: '4 NoSQL Türü', value: 'Doküman (MongoDB), Anahtar-Değer (Redis), Grafik (Neo4j), Sütun (Cassandra)' },
      { label: 'Güvenlik', value: 'Zod string doğrulama ($ne engeli), BOLA ownerId, $where kapalı' },
    ],
    rows: [
      { op: 'Ekleme & Capped', cmd: 'insertOne / insertMany', ex: 'db.k.insertOne({ad:"Y"})', note: 'createCollection({capped:true})' },
      { op: 'Listele & Sayfala', cmd: 'find / sort / skip / limit', ex: 'db.k.find().skip(2).limit(3)', note: 'pretty(), count(), _id.getTimestamp()' },
      { op: 'Operatör & Proj.', cmd: '$lt..$ne / $or / $and', ex: 'find({m:{$lt:9}},{_id:0,ad:1})', note: 'Yalnızca gerekli alanları döndür' },
      { op: 'Güncelleme', cmd: 'updateOne / updateMany', ex: '{$set:{ad:"Yeni"}, $inc:{m:10}}', note: '$unset ile alan silinir' },
      { op: 'Silme & Drop', cmd: 'deleteOne / deleteMany', ex: 'db.k.drop()', note: 'deleteMany({}) tüm kayıtları siler!' },
      { op: 'İzleme & İndeks', cmd: 'mongostat / top / explain', ex: 'db.k.createIndex({ad:1})', note: 'explain("executionStats") → IXSCAN' },
      { op: 'Yedek & Yükleme', cmd: 'mongodump / restore', ex: 'mongoimport --jsonArray', note: 'Yedekleri şifreli alanda tut' },
    ],
    rules: [
      'Güncellemede mutlaka $set kullan; operatörsüz replaceOne diğer tüm alanları silebilir.',
      'explain("executionStats") ile COLLSCAN yerine IXSCAN (indeks kullanımı) doğrula; getIndexes/dropIndex ile yönet.',
      'mongostat anlık işlemleri, mongotop ise koleksiyon bazlı okuma/yazma sürelerini canlı izler.',
      'Kullanıcı girdisini find(req.body) içine direkt verme; Zod ile NoSQL ($ne/$where) enjeksiyonunu engelle.',
    ],
    pitfalls: [
      'deleteMany({}) filtresiz çalıştırılırsa tüm koleksiyon verisi tek anda silinir.',
      '$set: req.body gibi doğrulamasız nesne ataması role: "admin" yetki yükseltmeye (Mass Assignment) yol açar.',
    ],
    codeTitle: 'MongoDB CRUD, İndeks & Güvenli Sorgu Akışı',
    codeExample: `db.kisiler.insertOne({ adi: "Yusuf", maas: 1000 });
db.kisiler.find({ maas: { $lt: 1500 } }, { _id: 0, adi: 1 }).sort({ adi: 1 });
db.kisiler.updateMany({ adi: "Yusuf" }, { $set: { unvan: "Mühendis" }, $inc: { maas: 250 } });
db.kisiler.createIndex({ adi: 1 });
db.kisiler.find({ adi: "Yusuf" }).explain("executionStats");`,
  },
};

const EXTRA_ORDER: ExtraSheetId[] = ['git', 'docker', 'mongodb'];

function isExtraSheet(id: CheatSheetId): id is ExtraSheetId {
  return id === 'git' || id === 'docker' || id === 'mongodb';
}

interface CheatSheetModalProps {
  open: boolean;
  initialLanguage: LanguageId;
  onClose: () => void;
}

function buildCheatSheetMarkdown(sheetId: CheatSheetId): string {
  if (isExtraSheet(sheetId)) {
    const spec = EXTRA_SHEETS[sheetId];
    const table = spec.rows
      .map((r) => `| ${r.op} | \`${r.cmd}\` | \`${r.ex}\` | ${r.note} |`)
      .join('\n');
    return `# KodAtölyesi — ${spec.name} Mühendislik Özet Kartı

- **Özet:** ${spec.subtitle}
${spec.cards.map((c) => `- **${c.label}:** ${c.value}`).join('\n')}

## 1. Hızlı Komut Tablosu
| İşlem | Komut | Örnek | Not |
| --- | --- | --- | --- |
${table}

## 2. Temel Kurallar
${spec.rules.map((r) => `- ${r}`).join('\n')}

## 3. Kritik Tuzaklar
${spec.pitfalls.map((p) => `- ${p}`).join('\n')}

## 4. ${spec.codeTitle}
\`\`\`
${spec.codeExample}
\`\`\`
`;
  }

  const profile = LANGUAGES[sheetId];
  const guide = TYPE_CONVERSION_GUIDES[sheetId];
  const chapters = LESSON_CHAPTERS.filter((c) => c.languageId === sheetId);

  const rulesTable = profile.conversionRules
    .map(
      (r) =>
        `| ${r.fromType} -> ${r.toType} | ${r.kind} | \`${r.syntax}\` | ${r.exampleIn} -> ${r.exampleOut} |`
    )
    .join('\n');

  const keyRules = chapters
    .slice(0, 6)
    .map((c) => `- **${c.title}:** ${c.keyTakeaways[0] ?? c.subtitle}`)
    .join('\n');

  const pitfalls = guide.pitfallPoints
    .map((p) => `- **${p.label}:** ${p.detail}`)
    .join('\n');

  return `# KodAtölyesi — ${profile.name} Mühendislik Özet Kartı

- **Paradigma:** ${profile.paradigm}
- **Tip Sistemi:** ${profile.typingSystem}
- **Bellek Modeli:** ${profile.memoryModel}
- **Mühendislik Odağı:** ${profile.engineeringFocus}

## 1. Tür Dönüşümü Özeti
> ${guide.simpleAnalogy}

| Dönüşüm | Yöntem | Sözdizimi | Örnek |
| --- | --- | --- | --- |
${rulesTable}

## 2. Kritik Tuzaklar
${pitfalls}

## 3. Temel Konu Kuralları
${keyRules}

## 4. Referans Kod Örneği
\`\`\`${sheetId}
${guide.codeExample}
\`\`\`
`;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({
  open,
  initialLanguage,
  onClose,
}) => {
  const [selectedSheet, setSelectedSheet] = useState<CheatSheetId>(initialLanguage);
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    setSelectedSheet(initialLanguage);
  }, [initialLanguage, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const extraSpec = isExtraSheet(selectedSheet) ? EXTRA_SHEETS[selectedSheet] : null;
  const profile = !extraSpec ? LANGUAGES[selectedSheet as LanguageId] : null;
  const guide = !extraSpec ? TYPE_CONVERSION_GUIDES[selectedSheet as LanguageId] : null;
  const chapters = !extraSpec
    ? LESSON_CHAPTERS.filter((c) => c.languageId === (selectedSheet as LanguageId))
    : [];
  const activeTitleName = extraSpec ? extraSpec.name : (profile?.name ?? '');

  const handleCopyMarkdown = async () => {
    try {
      const md = buildCheatSheetMarkdown(selectedSheet);
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      toast.success(`${activeTitleName} özet kartı Markdown olarak kopyalandı`);
      window.setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      toast.error('Panoya kopyalama başarısız oldu');
    }
  };

  const handleDownloadMarkdown = () => {
    const md = buildCheatSheetMarkdown(selectedSheet);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kodatolyesi-${selectedSheet}-ozet-karti.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success(`${activeTitleName} özet kartı (.md) indirildi`);
  };

  const handlePrintPdf = () => {
    toast.info('Yazdırma penceresinde "PDF olarak kaydet" seçeneğini kullanabilirsin');
    window.setTimeout(() => window.print(), 180);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#160F19]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeTitleName} Özet Kartı`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-[#E6D7E1] shadow-[0_24px_60px_rgba(22,15,25,0.32)] overflow-hidden">
        {/* Top Action Bar (Hidden in Print) */}
        <div className="px-5 py-4 border-b border-[#EFE5EC] bg-[#FAF7F9] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#9D174D] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-medium text-[#231926]">
              Hızlı Kopyalanabilir Özet Kartı (Cheat Sheet)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#231926] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedMd ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                  <span className="text-[#047857]">Kopyalandı ✓</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Markdown Kopyala</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-white text-xs font-medium text-[#231926] hover:border-[#9D174D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>.md İndir</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#9D174D] text-white text-xs font-medium hover:bg-[#831843] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF / Yazdır</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="p-1.5 rounded-lg text-[#6B5A70] hover:text-[#231926] hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Language & DevOps/NoSQL Tabs */}
        <div className="px-5 py-2.5 border-b border-[#EFE5EC] flex flex-wrap items-center gap-1.5 bg-white">
          {LANGUAGE_ORDER.map((lid) => {
            const active = lid === selectedSheet;
            return (
              <button
                key={lid}
                type="button"
                onClick={() => setSelectedSheet(lid)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#9D174D] text-white'
                    : 'text-[#5A4B5E] hover:bg-[#FAF7F9] hover:text-[#231926]'
                }`}
              >
                {LANGUAGES[lid].name}
              </button>
            );
          })}
          <span className="h-4 w-px bg-[#E6D7E1] mx-1" aria-hidden="true" />
          {EXTRA_ORDER.map((eid) => {
            const active = eid === selectedSheet;
            return (
              <button
                key={eid}
                type="button"
                onClick={() => setSelectedSheet(eid)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#9D174D] text-white'
                    : 'text-[#881337] bg-[#FDF2F8] hover:bg-[#FCE7F3]'
                }`}
              >
                {EXTRA_SHEETS[eid].name}
              </button>
            );
          })}
        </div>

        {/* Printable 1-Page Cheat Sheet Content */}
        {extraSpec ? (
          <div id="cheat-sheet-printable" className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="pb-4 border-b border-[#EFE5EC] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#9D174D]">
                  KodAtölyesi · Tek Sayfalık Teknoloji Özeti
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#231926] mt-1">
                  {extraSpec.subtitle}
                </h3>
              </div>
              <span className="text-xs font-mono text-[#6B5A70]">{extraSpec.badge}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {extraSpec.cards.map((c) => (
                <div key={c.label} className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                  <span className="block text-[11px] font-semibold text-[#9D174D]">{c.label}</span>
                  <span className="block text-xs text-[#231926] mt-1">{c.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h4 className="font-display text-base font-medium text-[#231926]">
                Temel Komutlar & Kullanım Özeti
              </h4>
              <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-[#5A4B5E]">
                      <th className="py-2.5 px-3">İşlem</th>
                      <th className="py-2.5 px-3">Komut</th>
                      <th className="py-2.5 px-3">Örnek</th>
                      <th className="py-2.5 px-3">Not</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE5EC]">
                    {extraSpec.rows.map((row) => (
                      <tr key={row.op}>
                        <td className="py-2 px-3 font-medium text-[#231926] whitespace-nowrap">{row.op}</td>
                        <td className="py-2 px-3 font-mono text-[#9D174D] whitespace-nowrap">{row.cmd}</td>
                        <td className="py-2 px-3 font-mono text-[#231926] whitespace-nowrap">{row.ex}</td>
                        <td className="py-2 px-3 text-[#4A3D4F]">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
                <h4 className="font-display text-base font-medium text-[#231926]">
                  Altın Kurallar
                </h4>
                <ul className="space-y-2 text-xs text-[#3E3143] leading-relaxed">
                  {extraSpec.rules.map((r, i) => (
                    <li key={i}>• {r}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-[#FDF2F8]/70 border border-[#E6D7E1] space-y-2.5">
                <h4 className="font-display text-base font-medium text-[#881337]">
                  Güvenlik & Dikkat Edilecek Tuzaklar
                </h4>
                <ul className="space-y-2 text-xs text-[#3E3143] leading-relaxed">
                  {extraSpec.pitfalls.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-base font-medium text-[#231926]">
                {extraSpec.codeTitle}
              </h4>
              <pre className="rounded-xl bg-[#1F1622] p-4 overflow-x-auto font-mono text-xs leading-6 text-[#FCEAF2]">
                {extraSpec.codeExample}
              </pre>
            </div>
          </div>
        ) : (
          profile &&
          guide && (
            <div id="cheat-sheet-printable" className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#EFE5EC] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#9D174D]">
                    KodAtölyesi · Tek Sayfalık Dil Özeti
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#231926] mt-1">
                    {profile.name} Sözdizimi ve Tür Dönüşümü Özeti
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#6B5A70]">{profile.typingSystem}</span>
              </div>

              {/* 3-Item Quick Identity Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                  <span className="block text-[11px] font-semibold text-[#9D174D]">Paradigma</span>
                  <span className="block text-xs text-[#231926] mt-1">{profile.paradigm}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                  <span className="block text-[11px] font-semibold text-[#9D174D]">Bellek Modeli</span>
                  <span className="block text-xs text-[#231926] mt-1">{profile.memoryModel}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
                  <span className="block text-[11px] font-semibold text-[#9D174D]">Özet Mantık</span>
                  <span className="block text-xs text-[#231926] mt-1">{guide.simpleAnalogy}</span>
                </div>
              </div>

              {/* Compact Type Conversion Table */}
              <div className="space-y-2.5">
                <h4 className="font-display text-base font-medium text-[#231926]">
                  Temel Tür Dönüşümü Kuralları
                </h4>
                <div className="overflow-x-auto border border-[#E6D7E1] rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#FAF7F9] border-b border-[#E6D7E1] text-[#5A4B5E]">
                        <th className="py-2.5 px-3">Dönüşüm</th>
                        <th className="py-2.5 px-3">Sözdizimi</th>
                        <th className="py-2.5 px-3">Örnek</th>
                        <th className="py-2.5 px-3">Not</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE5EC]">
                      {profile.conversionRules.map((rule, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 font-mono font-semibold text-[#231926] whitespace-nowrap">
                            {rule.fromType} → {rule.toType}
                          </td>
                          <td className="py-2 px-3 font-mono text-[#9D174D] whitespace-nowrap">
                            {rule.syntax}
                          </td>
                          <td className="py-2 px-3 font-mono text-[#231926] whitespace-nowrap">
                            {rule.exampleIn} → {rule.exampleOut}
                          </td>
                          <td className="py-2 px-3 text-[#4A3D4F]">{rule.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Key Rules + Pitfalls Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-2.5">
                  <h4 className="font-display text-base font-medium text-[#231926]">
                    Temel Konu Özeti ({chapters.length} Modül)
                  </h4>
                  <ul className="space-y-2 text-xs text-[#3E3143] leading-relaxed">
                    {chapters.slice(0, 6).map((ch) => (
                      <li key={ch.id}>
                        <span className="font-semibold text-[#231926]">{ch.title}:</span>{' '}
                        {ch.keyTakeaways[0] ?? ch.subtitle}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#FDF2F8]/70 border border-[#E6D7E1] space-y-2.5">
                  <h4 className="font-display text-base font-medium text-[#881337]">
                    Dikkat Edilecek Kritik Tuzaklar
                  </h4>
                  <ul className="space-y-2 text-xs text-[#3E3143] leading-relaxed">
                    {guide.pitfallPoints.map((pt, idx) => (
                      <li key={idx}>
                        <span className="font-semibold text-[#9D174D]">{pt.label}:</span> {pt.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Syntax-Highlighted Reference Snippet */}
              <div className="space-y-2">
                <h4 className="font-display text-base font-medium text-[#231926]">
                  {guide.codeTitle}
                </h4>
                <div className="rounded-xl bg-[#1F1622] p-4 overflow-x-auto font-mono text-xs leading-6">
                  {guide.codeExample.split('\n').map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="select-none w-5 text-right text-[#87748E] tabular-nums shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="whitespace-pre">
                        {highlightCodeLine(line, selectedSheet as LanguageId)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
