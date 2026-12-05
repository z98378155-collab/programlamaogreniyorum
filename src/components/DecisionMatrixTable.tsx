import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Compass,
  Filter,
  Search,
  Sparkles,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import {
  DECISION_MATRIX_CATEGORIES,
  DECISION_MATRIX_ROWS,
  GOAL_RECOMMENDATIONS,
  MATRIX_GOALS,
  type MatrixDifficulty,
  type MatrixGoalId,
  type MatrixItemKind,
} from '../data/decisionMatrix';

export const DecisionMatrixTable: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState<MatrixGoalId>('all');
  const [kindFilter, setKindFilter] = useState<'all' | MatrixItemKind>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | MatrixDifficulty>('all');
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DECISION_MATRIX_ROWS.filter((row) => {
      if (selectedGoal !== 'all' && !row.goals.includes(selectedGoal)) return false;
      if (kindFilter !== 'all' && row.kind !== kindFilter) return false;
      if (difficultyFilter !== 'all' && row.difficulty !== difficultyFilter) return false;
      if (!q) return true;
      const hay = [
        row.name,
        row.categoryTitle,
        row.learningPriority,
        row.purpose,
        row.whoShouldLearn,
        ...row.advantages,
        ...row.disadvantages,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedGoal, kindFilter, difficultyFilter, query]);

  const groupedCategories = useMemo(() => {
    return DECISION_MATRIX_CATEGORIES.map((cat) => ({
      ...cat,
      rows: filteredRows.filter((r) => r.categoryId === cat.id),
    })).filter((g) => g.rows.length > 0);
  }, [filteredRows]);

  const activeRecommendation =
    selectedGoal !== 'all' ? GOAL_RECOMMENDATIONS[selectedGoal] : null;

  const difficultyTone = (diff: MatrixDifficulty) => {
    if (diff === 'Başlangıç') return 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]';
    if (diff === 'Orta') return 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]';
    return 'bg-[#FDF2F8] text-[#9D174D] border-[#FBCFE8]';
  };

  return (
    <div className="space-y-6">
      {/* Interactive Career Goal Selector (Decision Helper) */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D174D] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Karar Yardımcısı · Hangi Hedef İçin Öğreniyorsun?</span>
            </span>
            <p className="text-xs sm:text-sm text-[#5A4B5E]">
              Kariyer veya proje hedefini seç; sana en uygun dil ve araç önerisini görüp aşağıdaki
              karşılaştırma tablosunu anında filtrele.
            </p>
          </div>
          <span className="font-mono text-xs text-[#6B5A70] tabular-nums">
            {filteredRows.length} / {DECISION_MATRIX_ROWS.length} öğe listeleniyor
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Öğrenme hedefi filtresi">
          {MATRIX_GOALS.map((goal) => {
            const active = selectedGoal === goal.id;
            return (
              <button
                key={goal.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedGoal(goal.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#9D174D] text-white border-[#9D174D]'
                    : 'bg-white text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D] hover:text-[#231926]'
                }`}
              >
                {goal.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Recommendation Banner when a specific goal is chosen */}
        {activeRecommendation && (
          <div className="p-5 rounded-xl bg-white border border-[#FBCFE8] space-y-3 shadow-[0_4px_18px_rgba(157,23,77,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#881337]">
                <Sparkles className="w-3.5 h-3.5 text-[#9D174D]" aria-hidden="true" />
                <span>Önerilen Yol · {activeRecommendation.label}</span>
              </span>
              <span className="text-xs text-[#6B5A70]">{activeRecommendation.headline}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#FDF2F8]/70 border border-[#FBCFE8]/70">
                <span className="text-[#881337] font-semibold block mb-0.5">
                  Öncelikli Programlama Dilleri
                </span>
                <span className="text-[#1F1622] font-medium">
                  {activeRecommendation.recommendedLanguages}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
                <span className="text-[#6B5A70] font-semibold block mb-0.5">
                  Öncelikli Geliştirme Araçları
                </span>
                <span className="text-[#1F1622] font-medium">
                  {activeRecommendation.recommendedTools}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#2D2231] leading-relaxed">
              {activeRecommendation.rationale}
            </p>
          </div>
        )}
      </div>

      {/* Secondary Filters: Type (Language / Tool), Difficulty, Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#EFE5EC]">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F9] border border-[#E6D7E1]">
            {[
              { id: 'all' as const, label: 'Tümü' },
              { id: 'language' as const, label: 'Diller (11)' },
              { id: 'tool' as const, label: 'Araçlar (11)' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setKindFilter(item.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  kindFilter === item.id
                    ? 'bg-[#9D174D] text-white'
                    : 'text-[#5A4B5E] hover:text-[#231926]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-[#8E7A93]" aria-hidden="true" />
            {(['all', 'Başlangıç', 'Orta', 'İleri'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  difficultyFilter === diff
                    ? 'bg-[#FDF2F8] text-[#881337] border-[#9D174D]'
                    : 'bg-white text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
                }`}
              >
                {diff === 'all' ? 'Tüm Seviyeler' : diff}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#8E7A93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Python, C++, Docker, avantaj ara..."
            aria-label="Karşılaştırma tablosunda ara"
            className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] text-xs text-[#231926] placeholder:text-[#8E7A93] focus:outline-none focus:border-[#9D174D]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E7A93] hover:text-[#231926] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Categorized Comparison Tables */}
      {groupedCategories.length === 0 ? (
        <div className="p-10 rounded-2xl border border-[#E6D7E1] bg-[#FAF7F9] text-center space-y-2">
          <p className="text-sm font-medium text-[#231926]">
            Seçtiğin filtrelerle eşleşen dil veya araç bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedGoal('all');
              setKindFilter('all');
              setDifficultyFilter('all');
              setQuery('');
            }}
            className="text-xs font-semibold text-[#9D174D] hover:underline cursor-pointer"
          >
            Tüm filtreleri sıfırla
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedCategories.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#E6D7E1] bg-white overflow-hidden shadow-[0_6px_24px_rgba(35,25,38,0.03)]"
            >
              {/* Category Header Strip */}
              <div className="px-5 py-4 bg-[#FAF7F9] border-b border-[#E6D7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1F1622]">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[#6B5A70]">{group.subtitle}</p>
                </div>
                <span className="font-mono text-[11px] text-[#9D174D] tabular-nums shrink-0">
                  {group.rows.length} seçenek
                </span>
              </div>

              {/* Responsive Scannable Matrix Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px] text-left border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="border-b border-[#EFE5EC] bg-white text-[#6B5A70]">
                      <th className="py-3 px-4 font-semibold w-[17%]">Dil / Araç & Seviye</th>
                      <th className="py-3 px-4 font-semibold w-[17%]">Ne İşe Yarar?</th>
                      <th className="py-3 px-4 font-semibold w-[24%] text-[#047857]">
                        Avantajları (+)
                      </th>
                      <th className="py-3 px-4 font-semibold w-[22%] text-[#9D174D]">
                        Dezavantajları (−)
                      </th>
                      <th className="py-3 px-4 font-semibold w-[20%]">
                        Kimler Öğrenmeli?
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE5EC] align-top">
                    {group.rows.map((row) => (
                      <tr key={row.id} className="hover:bg-[#FAF7F9]/75 transition-colors">
                        {/* Column 1: Name, Kind & Level */}
                        <td className="py-4 px-4 space-y-2">
                          <div className="font-semibold text-sm text-[#1F1622] leading-snug">
                            {row.name}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#5A4B5E] bg-[#FAF7F9] border border-[#E6D7E1] px-1.5 py-0.5 rounded">
                              {row.kind === 'language' ? (
                                <Code2 className="w-3 h-3 text-[#9D174D]" aria-hidden="true" />
                              ) : (
                                <Wrench className="w-3 h-3 text-[#9D174D]" aria-hidden="true" />
                              )}
                              <span>{row.kind === 'language' ? 'Dil' : 'Araç'}</span>
                            </span>
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${difficultyTone(
                                row.difficulty
                              )}`}
                            >
                              {row.difficulty}
                            </span>
                          </div>
                          <span className="text-[11px] font-medium text-[#881337] block">
                            {row.learningPriority}
                          </span>
                        </td>

                        {/* Column 2: Purpose */}
                        <td className="py-4 px-4 text-[#2D2231] leading-relaxed">
                          {row.purpose}
                        </td>

                        {/* Column 3: Advantages */}
                        <td className="py-4 px-4">
                          <ul className="space-y-1.5 text-[#1F2937]">
                            {row.advantages.map((adv, idx) => (
                              <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{adv}</span>
                              </li>
                            ))}
                          </ul>
                        </td>

                        {/* Column 4: Disadvantages */}
                        <td className="py-4 px-4">
                          <ul className="space-y-1.5 text-[#2D2231]">
                            {row.disadvantages.map((dis, idx) => (
                              <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                                <XCircle
                                  className="w-3.5 h-3.5 text-[#9D174D] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{dis}</span>
                              </li>
                            ))}
                          </ul>
                        </td>

                        {/* Column 5: Decision Guidance */}
                        <td className="py-4 px-4">
                          <div className="p-3 rounded-xl bg-[#FDF2F8]/60 border border-[#FBCFE8]/75 text-[#231926] leading-relaxed">
                            {row.whoShouldLearn}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
