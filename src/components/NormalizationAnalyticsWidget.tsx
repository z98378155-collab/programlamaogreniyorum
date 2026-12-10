import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Database, Layers, Activity, Cpu, CheckCircle2, TrendingUp, Sliders } from 'lucide-react';
import { RichProse } from './RichProse';

const NORMALIZATION_PERFORMANCE_DATA = [
  { level: 'Düzensiz (Unnormalized)', latencyMs: 240, redundancyPct: 85, storageMb: 420, ioOperations: 1250 },
  { level: '1. Normal Form (1NF)', latencyMs: 180, redundancyPct: 60, storageMb: 310, ioOperations: 920 },
  { level: '2. Normal Form (2NF)', latencyMs: 120, redundancyPct: 35, storageMb: 240, ioOperations: 640 },
  { level: '3. Normal Form (3NF)', latencyMs: 75, redundancyPct: 12, storageMb: 180, ioOperations: 380 },
  { level: 'BCNF (Boyce-Codd)', latencyMs: 50, redundancyPct: 3, storageMb: 150, ioOperations: 250 },
];

const ARCHITECTURE_LATENCY_DATA = [
  { loadReqSec: '100 req/s', monolith: 12, microservices: 22, distributedDb: 35 },
  { loadReqSec: '500 req/s', monolith: 28, microservices: 38, distributedDb: 52 },
  { loadReqSec: '1,000 req/s', monolith: 65, microservices: 55, distributedDb: 70 },
  { loadReqSec: '5,000 req/s', monolith: 190, microservices: 95, distributedDb: 98 },
  { loadReqSec: '10,000 req/s', monolith: 480, microservices: 140, distributedDb: 125 },
];

const STORAGE_BREAKDOWN_DATA = [
  { name: 'Asıl Veri (Payload)', value: 45, color: '#9D174D' },
  { name: 'Primary & Foreign Key', value: 20, color: '#C084FC' },
  { name: 'B-Tree İndeksler', value: 25, color: '#F472B6' },
  { name: 'İşlem Günlüğü (WAL/Redo)', value: 10, color: '#FBCFE8' },
];

export const NormalizationAnalyticsWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'normalization' | 'architecture' | 'simulator'>('normalization');
  const [simRows, setSimRows] = useState<number>(50000);
  const [simJoins, setSimJoins] = useState<number>(3);
  const [simIndexCount, setSimIndexCount] = useState<number>(2);

  // Dynamic simulation calculations
  const estimatedLatency = Math.round((simRows / 1000) * 0.8 + simJoins * 14 - simIndexCount * 9 + 25);
  const estimatedRedundancy = Math.max(2, Math.round(65 - simJoins * 15 + simRows / 10000));
  const estimatedIO = Math.round(simRows * 0.015 + simJoins * 45);

  return (
    <div className="rounded-2xl bg-white border border-[#E6D7E1] p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_rgba(35,25,38,0.04)]">
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#EFE5EC]">
        <div className="space-y-1">
          <span className="font-mono text-xs text-[#9D174D] uppercase tracking-wider inline-flex items-center gap-1.5">
            <Activity className="w-4 h-4" aria-hidden="true" />
            <span>Veri Tabanı Normalizasyon &amp; Mimari Analitiği</span>
          </span>
          <h3 className="font-display text-2xl font-semibold text-[#1F1622]">
            Etkileşimli Performans ve Optimizasyon Paneli
          </h3>
          <p className="text-sm text-[#5E5262]">
            1NF&apos;den BCNF&apos;ye normalizasyon adımlarının sorgu gecikmesi, veri tekrarı ve depolama maliyetine etkilerini Recharts ile canlı inceleyin.
          </p>
        </div>

        {/* Segmented Tab Switcher */}
        <div
          role="tablist"
          aria-label="Analitik sekmeleri"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F9] border border-[#E6D7E1] rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'normalization'}
            onClick={() => setActiveTab('normalization')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'normalization'
                ? 'bg-[#9D174D] text-white shadow-sm'
                : 'text-[#5A4B5E] hover:text-[#1F1622]'
            }`}
          >
            <Database className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Normalizasyon Analizi</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'architecture'}
            onClick={() => setActiveTab('architecture')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'architecture'
                ? 'bg-[#9D174D] text-white shadow-sm'
                : 'text-[#5A4B5E] hover:text-[#1F1622]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mimari &amp; Ölçek</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'simulator'}
            onClick={() => setActiveTab('simulator')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'simulator'
                ? 'bg-[#9D174D] text-white shadow-sm'
                : 'text-[#5A4B5E] hover:text-[#1F1622]'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Canlı Simülatör</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Normalization Performance Charts */}
      {activeTab === 'normalization' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Bar Chart: Latency & Redundancy by Normal Form */}
            <div className="lg:col-span-8 p-5 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#1F1622] inline-flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Normal Form Seviyelerine Göre Gecikme (ms) ve Veri Tekrarı (%)</span>
                </h4>
                <span className="font-mono text-xs text-[#6B5A70]">SQL &amp; RDBMS</span>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={NORMALIZATION_PERFORMANCE_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6D7E1" opacity={0.6} />
                    <XAxis
                      dataKey="level"
                      tick={{ fill: '#45384B', fontSize: 11 }}
                      interval={0}
                      angle={-15}
                      textAnchor="end"
                      height={40}
                    />
                    <YAxis tick={{ fill: '#45384B', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F1622',
                        borderColor: '#2D2231',
                        borderRadius: '12px',
                        color: '#F5EDF7',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                    <Bar dataKey="latencyMs" name="Sorgu Gecikmesi (ms)" fill="#9D174D" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="redundancyPct" name="Veri Tekrar Oranı (%)" fill="#F472B6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart: Storage Breakdown */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#1F1622] inline-flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                  <span>Veri Tabanı Depolama Dağılımı</span>
                </h4>
              </div>
              <div className="h-[220px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={STORAGE_BREAKDOWN_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name = '', percent = 0 }: { name?: string; percent?: number }) => `${name.split(' ')[0]} %${(percent * 100).toFixed(0)}`}
                      labelLine={false}
                    >
                      {STORAGE_BREAKDOWN_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F1622',
                        borderColor: '#2D2231',
                        borderRadius: '12px',
                        color: '#F5EDF7',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-[#5A4B5E] leading-relaxed text-center">
                3NF ve BCNF seviyesinde veriler ayrıştırılarak disk tekrarı minimuma indirilirken, indeks ve yabancı anahtarlar sorgu hızını optimize eder.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Architecture & Scalability Charts */}
      {activeTab === 'architecture' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-5 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-[#1F1622] inline-flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                <span>Eş Zamanlı İstek Altında Mimari Gecikme Karşılaştırması (ms)</span>
              </h4>
              <span className="font-mono text-xs text-[#6B5A70]">Monolith vs Mikroservis vs Dağıtık DB</span>
            </div>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ARCHITECTURE_LATENCY_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E6D7E1" opacity={0.6} />
                  <XAxis dataKey="loadReqSec" tick={{ fill: '#45384B', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#45384B', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F1622',
                      borderColor: '#2D2231',
                      borderRadius: '12px',
                      color: '#F5EDF7',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                  <Area type="monotone" dataKey="monolith" name="Monolitik Mimari (ms)" stroke="#9D174D" fill="#FDF2F8" strokeWidth={2} />
                  <Area type="monotone" dataKey="microservices" name="Mikroservis Mimarisi (ms)" stroke="#C084FC" fill="#FAF5FF" strokeWidth={2} />
                  <Area type="monotone" dataKey="distributedDb" name="Dağıtık DB Sharding (ms)" stroke="#047857" fill="#ECFDF5" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Interactive Query Cost Simulator */}
      {activeTab === 'simulator' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Control Sliders */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-[#FAF7F9] border border-[#E6D7E1] space-y-5">
              <h4 className="text-sm font-semibold text-[#1F1622] inline-flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                <span>Parametrik Sorgu ve Şema Parametreleri</span>
              </h4>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-[#45384B]">
                    <span>Tablo Satır Sayısı</span>
                    <span className="font-mono text-[#9D174D] font-semibold">{simRows.toLocaleString()} satır</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="500000"
                    step="5000"
                    value={simRows}
                    onChange={(e) => setSimRows(Number(e.target.value))}
                    className="w-full accent-[#9D174D] cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-[#45384B]">
                    <span>JOIN (Tablo Birleştirme) Sayısı</span>
                    <span className="font-mono text-[#9D174D] font-semibold">{simJoins} JOIN</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="8"
                    step="1"
                    value={simJoins}
                    onChange={(e) => setSimJoins(Number(e.target.value))}
                    className="w-full accent-[#9D174D] cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-[#45384B]">
                    <span>Aktif B-Tree İndeks Sayısı</span>
                    <span className="font-mono text-[#9D174D] font-semibold">{simIndexCount} İndeks</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    step="1"
                    value={simIndexCount}
                    onChange={(e) => setSimIndexCount(Number(e.target.value))}
                    className="w-full accent-[#9D174D] cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-2">
                <span className="text-xs font-semibold text-[#881337]">Mimari Tavsiye:</span>
                <p className="text-xs text-[#35283A] leading-relaxed">
                  {simJoins > 4
                    ? 'Çok fazla JOIN performansı düşürür. 3NF normalizasyonu gözden geçirin veya sorguyu materialized view ile optimize edin.'
                    : simIndexCount < 1
                    ? 'İndeks tanımlanmamış! Büyük tablolarda Full Table Scan (FTS) maliyeti yüksektir.'
                    : 'Şema yapısı ve indeksleme dengeli görünüyor.'}
                </p>
              </div>
            </div>

            {/* Results Card */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-[#FDF2F8]/60 border border-[#FBCFE8] space-y-6">
              <h4 className="text-sm font-semibold text-[#881337] inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#9D174D]" aria-hidden="true" />
                <span>Hesaplanan Performans ve Maliyet Ölçümleri</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-1 text-center">
                  <span className="text-[11px] text-[#6B5A70] block">Tahmini Gecikme</span>
                  <span className="font-display text-2xl font-semibold text-[#9D174D] tabular-nums">
                    {estimatedLatency} ms
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-1 text-center">
                  <span className="text-[11px] text-[#6B5A70] block">Veri Tekrarı</span>
                  <span className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                    %{estimatedRedundancy}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#E6D7E1] space-y-1 text-center">
                  <span className="text-[11px] text-[#6B5A70] block">Disk I/O Maliyeti</span>
                  <span className="font-display text-2xl font-semibold text-[#047857] tabular-nums">
                    {estimatedIO} op
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs text-[#35283A] leading-relaxed">
                    <strong className="text-[#1F1622]">Normalizasyon Seviyesi: </strong>
                    {simJoins >= 3 ? '3NF / BCNF (Yüksek Ayrıştırma)' : simJoins === 2 ? '2NF (Kısmi Ayrıştırma)' : '1NF (Tekrar Eden Alanlar)'}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs text-[#35283A] leading-relaxed">
                    <strong className="text-[#1F1622]">İndeks Verimliliği: </strong>
                    {simIndexCount >= 2 ? 'Optimal B-Tree İndeks Kapsamı' : 'Yetersiz İndeksleme — Disk Okuma Artabilir'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
