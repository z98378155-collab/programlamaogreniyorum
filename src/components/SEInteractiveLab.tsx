import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import type { SELabKind } from '../data/softwareEngineering';

interface SEInteractiveLabProps {
  defaultLab: SELabKind;
}

const LAB_TABS: { id: SELabKind; label: string }[] = [
  { id: 'halisaha-lifecycle', label: 'Halı Saha İptal & Durum Makinesi' },
  { id: 'kanban-flow', label: 'Kanban WIP & Akış' },
  { id: 'sla-architecture', label: 'Erişilebilirlik (SLA)' },
  { id: 'project-metrics', label: 'Brooks · PERT · COCOMO' },
  { id: 'quality-cmmi', label: 'Denetim · PUKÖ · CMMI' },
];

type ReservationState = 'BEKLEMEDE' | 'ONAYLI' | 'IPTAL' | 'OYNANDI';

export const SEInteractiveLab: React.FC<SEInteractiveLabProps> = ({ defaultLab }) => {
  const [activeLab, setActiveLab] = useState<SELabKind>(defaultLab);

  useEffect(() => {
    setActiveLab(defaultLab);
  }, [defaultLab]);

  // Lab 1: Halı Saha Cancellation Boundary & State Machine
  const [matchMinute, setMatchMinute] = useState<number>(20 * 60); // 20:00
  const [cancelMinute, setCancelMinute] = useState<number>(14 * 60); // 14:00 (exact 6h boundary)
  const [depositAmount, setDepositAmount] = useState<number>(500);
  const [resState, setResState] = useState<ReservationState>('ONAYLI');
  const [stateLog, setStateLog] = useState<string>(
    'Durum: ONAYLI — İptal testi veya maç oynandı geçişi dene.'
  );

  // Lab 2: Kanban Little's Law
  const [wipCards, setWipCards] = useState<number>(12);
  const [throughput, setThroughput] = useState<number>(4);

  // Lab 3: SLA Downtime
  const [slaPercent, setSlaPercent] = useState<number>(99.95);

  // Lab 4: Brooks, PERT, COCOMO, Risk
  const [teamSize, setTeamSize] = useState<number>(8);
  const [pertO, setPertO] = useState<number>(6);
  const [pertM, setPertM] = useState<number>(10);
  const [pertP, setPertP] = useState<number>(20);
  const [kloc, setKloc] = useState<number>(5);
  const [riskProb, setRiskProb] = useState<number>(20);
  const [riskImpact, setRiskImpact] = useState<number>(5);

  // Lab 5: Audit, PDCA, CMMI
  const [auditTotal, setAuditTotal] = useState<number>(40);
  const [auditPassed, setAuditPassed] = useState<number>(34);
  const [pdcaBeforeDefects, setPdcaBeforeDefects] = useState<number>(5);
  const [pdcaAfterDefects, setPdcaAfterDefects] = useState<number>(2);
  const [pdcaChanges, setPdcaChanges] = useState<number>(25);

  const fmtTime = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, '0')}.${String(m).padStart(2, '0')}`;
  };

  const remainingMins = matchMinute - cancelMinute;
  const forfeitDeposit = remainingMins < 360; // < 6 hours (360 min)
  const refundAmount = forfeitDeposit ? 0 : depositAmount;

  const triggerStateEvent = (event: 'odeme_onay' | 'iptal' | 'mac_bitti' | 'sifirla') => {
    if (event === 'sifirla') {
      setResState('BEKLEMEDE');
      setStateLog('Yeni rezervasyon oluşturuldu → Durum: BEKLEMEDE');
      return;
    }
    if (event === 'odeme_onay') {
      if (resState !== 'BEKLEMEDE') {
        setStateLog(`IllegalStateException: ${resState} durumundaki rezervasyon tekrar onaylanamaz.`);
        return;
      }
      setResState('ONAYLI');
      setStateLog('Kapora onaylandı → Durum: ONAYLI');
      return;
    }
    if (event === 'mac_bitti') {
      if (resState !== 'ONAYLI') {
        setStateLog(`IllegalStateException: Yalnız ONAYLI maç OYNANDI durumuna geçebilir.`);
        return;
      }
      setResState('OYNANDI');
      setStateLog('Maç tamamlandı → Durum: OYNANDI (Artık iptal oku yoktur!)');
      return;
    }
    if (event === 'iptal') {
      if (resState !== 'ONAYLI') {
        setStateLog(
          `IllegalStateException: ${resState} rezervasyon iptal edilemez! (Durum diyagramında ok yok)`
        );
        return;
      }
      setResState('IPTAL');
      setStateLog(
        forfeitDeposit
          ? `IPTAL edildi (${fmtTime(cancelMinute)} — maça ${Math.floor(remainingMins / 60)} sa ${remainingMins % 60} dk var): kaporaYanarMi = true → İade: 0 TL`
          : `IPTAL edildi (${fmtTime(cancelMinute)} — maça ${Math.floor(remainingMins / 60)} sa ${remainingMins % 60} dk var): kaporaYanarMi = false → İade: ${depositAmount} TL`
      );
    }
  };

  // Calculations
  const cycleWeeks = throughput > 0 ? wipCards / throughput : 0;
  const downtimeMinutes = 525600 * (1 - slaPercent / 100);
  const downtimeHours = Math.floor(downtimeMinutes / 60);
  const downtimeRemMin = Math.round(downtimeMinutes % 60);

  const brooksChannels = (teamSize * (teamSize - 1)) / 2;
  const pertExpected = (pertO + 4 * pertM + pertP) / 6;
  const cocomoEffort = 2.4 * Math.pow(kloc, 1.05);
  const riskExpectedCost = (riskProb / 100) * riskImpact;

  const auditRate = auditTotal > 0 ? (auditPassed / auditTotal) * 100 : 0;
  const pdcaBeforeRate = pdcaChanges > 0 ? (pdcaBeforeDefects / pdcaChanges) * 100 : 0;
  const pdcaAfterRate = pdcaChanges > 0 ? (pdcaAfterDefects / pdcaChanges) * 100 : 0;
  const pdcaDrop = pdcaBeforeRate - pdcaAfterRate;

  return (
    <div className="space-y-5">
      {/* Lab Switcher */}
      <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#EFE5EC]">
        {LAB_TABS.map((tab) => {
          const active = activeLab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveLab(tab.id)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#9D174D] text-white border-[#9D174D]'
                  : 'bg-white text-[#5A4B5E] border-[#E6D7E1] hover:border-[#9D174D]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* LAB 1: HALI SAHA 6-HOUR BOUNDARY & STATE MACHINE */}
      {activeLab === 'halisaha-lifecycle' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sınır Değer Testi (6 Saat Kuralı)</span>
              </span>
              <h4 className="font-display text-lg font-semibold text-[#1F1622]">
                Halı Saha İptal ve Kapora Hesaplayıcı
              </h4>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-medium text-[#231926]">
                  <span>Maç Başlangıç Saati</span>
                  <span className="font-mono tabular-nums text-[#9D174D]">
                    {fmtTime(matchMinute)}
                  </span>
                </div>
                <input
                  type="range"
                  min={18 * 60}
                  max={23 * 60}
                  step={30}
                  value={matchMinute}
                  onChange={(e) => {
                    const nextMatch = Number(e.target.value);
                    setMatchMinute(nextMatch);
                    if (cancelMinute > nextMatch) setCancelMinute(nextMatch - 60);
                  }}
                  className="w-full accent-[#9D174D]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-medium text-[#231926]">
                  <span>İptal Edilen Saat</span>
                  <span className="font-mono tabular-nums text-[#9D174D]">
                    {fmtTime(cancelMinute)}
                  </span>
                </div>
                <input
                  type="range"
                  min={8 * 60}
                  max={matchMinute}
                  step={1}
                  value={cancelMinute}
                  onChange={(e) => setCancelMinute(Number(e.target.value))}
                  className="w-full accent-[#9D174D]"
                />
              </div>

              {/* Boundary Value Quick Presets */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-[#6B5A70] mr-1">Sınır Değerleri Dene:</span>
                {[
                  { label: '5 sa 59 dk (Yanar)', mins: matchMinute - 359 },
                  { label: '6 sa 00 dk (İade)', mins: matchMinute - 360 },
                  { label: '6 sa 01 dk (İade)', mins: matchMinute - 361 },
                  { label: '13.30 (Ders Örneği)', mins: 13 * 60 + 30 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setCancelMinute(Math.max(480, Math.min(matchMinute, preset.mins)))}
                    className="px-2 py-1 rounded-md border border-[#E6D7E1] bg-[#FAF7F9] hover:border-[#9D174D] text-[11px] font-mono text-[#5A4B5E] cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EFE5EC]">
                <label htmlFor="kapora-tutar" className="font-medium text-[#231926]">
                  Kapora Tutarı (TL)
                </label>
                <input
                  id="kapora-tutar"
                  type="number"
                  min={100}
                  max={5000}
                  step={50}
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(Math.max(0, Number(e.target.value)))}
                  className="w-24 px-2.5 py-1 rounded-lg border border-[#E6D7E1] font-mono text-right tabular-nums text-[#1F1622]"
                />
              </div>
            </div>

            <div
              className={`p-4 rounded-xl border space-y-1.5 ${
                forfeitDeposit
                  ? 'bg-[#FDF2F8] border-[#FBCFE8]'
                  : 'bg-[#ECFDF5] border-[#A7F3D0]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className={forfeitDeposit ? 'text-[#9D174D]' : 'text-[#047857]'}>
                  {forfeitDeposit ? 'kaporaYanarMi() → true' : 'kaporaYanarMi() → false'}
                </span>
                <span className="font-mono tabular-nums text-[#231926]">
                  Kalan: {Math.floor(remainingMins / 60)} sa {remainingMins % 60} dk
                </span>
              </div>
              <p className="text-sm font-semibold text-[#1F1622] tabular-nums">
                İade Tutarı: {refundAmount} TL ({forfeitDeposit ? 'Kapora yanar' : 'Tam iade'})
              </p>
            </div>
          </div>

          {/* Interactive UML State Machine Tester */}
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>UML Durum Makinesi Simülatörü</span>
              </span>
              <h4 className="font-display text-lg font-semibold text-[#1F1622]">
                Rezervasyon Durum Geçişleri
              </h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-xs">
              {(['BEKLEMEDE', 'ONAYLI', 'IPTAL', 'OYNANDI'] as ReservationState[]).map((st) => {
                const active = resState === st;
                return (
                  <div
                    key={st}
                    className={`py-2.5 px-2 rounded-xl border transition-all ${
                      active
                        ? 'bg-[#9D174D] text-white border-[#9D174D] font-semibold'
                        : 'bg-[#FAF7F9] text-[#6B5A70] border-[#E6D7E1]'
                    }`}
                  >
                    {st}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => triggerStateEvent('odeme_onay')}
                className="px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] hover:border-[#9D174D] text-xs font-medium text-[#231926] cursor-pointer"
              >
                1. Ödeme Onayla
              </button>
              <button
                type="button"
                onClick={() => triggerStateEvent('iptal')}
                className="px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] hover:border-[#9D174D] text-xs font-medium text-[#231926] cursor-pointer"
              >
                2. iptalEt({fmtTime(cancelMinute)})
              </button>
              <button
                type="button"
                onClick={() => triggerStateEvent('mac_bitti')}
                className="px-3 py-1.5 rounded-lg border border-[#E6D7E1] bg-[#FAF7F9] hover:border-[#9D174D] text-xs font-medium text-[#231926] cursor-pointer"
              >
                3. Maçı Tamamla
              </button>
              <button
                type="button"
                onClick={() => triggerStateEvent('sifirla')}
                className="px-3 py-1.5 rounded-lg border border-[#9D174D]/30 bg-[#FDF2F8] text-xs font-medium text-[#881337] cursor-pointer"
              >
                Sıfırla
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#1F1622] text-[#FBCFE8] font-mono text-xs leading-relaxed">
              {stateLog}
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: KANBAN LITTLE'S LAW */}
      {activeLab === 'kanban-flow' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E6D7E1] space-y-5">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D]">
              Kanban Akış Matematiği · Little Yasası
            </span>
            <h4 className="font-display text-xl font-semibold text-[#1F1622]">
              Ortalama Süre = Açık İş (WIP) ÷ Haftada Biten İş
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Panodaki Açık İş Sayısı (WIP)</span>
                  <span className="font-mono text-[#9D174D] tabular-nums">{wipCards} kart</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={24}
                  value={wipCards}
                  onChange={(e) => setWipCards(Number(e.target.value))}
                  className="w-full accent-[#9D174D]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Haftada Biten İş (Throughput)</span>
                  <span className="font-mono text-[#9D174D] tabular-nums">{throughput} iş/hafta</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={throughput}
                  onChange={(e) => setThroughput(Number(e.target.value))}
                  className="w-full accent-[#9D174D]"
                />
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] flex flex-col justify-center space-y-2">
              <span className="text-xs text-[#6B5A70]">Bir Kartın Panoda Geçirdiği Ortalama Süre</span>
              <p className="font-display text-3xl font-semibold text-[#9D174D] tabular-nums">
                {cycleWeeks.toFixed(2)} hafta
              </p>
              <p className="text-xs text-[#5A4B5E] leading-relaxed">
                Ekip hızını hiç artırmadan yalnız WIP sınırını yarıya indirmek, her kartın müşteriye
                ulaşma süresini doğrudan yarıya indirir.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: AVAILABILITY SLA */}
      {activeLab === 'sla-architecture' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E6D7E1] space-y-5">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mimari Kalite Özelliği · Erişilebilirlik Hesabı</span>
            </span>
            <h4 className="font-display text-xl font-semibold text-[#1F1622]">
              Yıllık İzin Verilen Kesinti Süresi (365 gün = 525.600 dk)
            </h4>
          </div>

          <div className="flex flex-wrap gap-2">
            {[99, 99.5, 99.9, 99.95, 99.99].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setSlaPercent(val)}
                className={`px-3 py-1.5 rounded-lg border font-mono text-xs tabular-nums cursor-pointer ${
                  slaPercent === val
                    ? 'bg-[#9D174D] text-white border-[#9D174D]'
                    : 'bg-[#FAF7F9] text-[#231926] border-[#E6D7E1] hover:border-[#9D174D]'
                }`}
              >
                %{val.toString().replace('.', ',')}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
              <span className="text-xs text-[#6B5A70] block">Erişilebilirlik Hedefi</span>
              <span className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                %{slaPercent.toString().replace('.', ',')}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8]">
              <span className="text-xs text-[#881337] block">Yıllık Kesinti (Dakika)</span>
              <span className="font-display text-2xl font-semibold text-[#9D174D] tabular-nums">
                {downtimeMinutes.toFixed(1).replace('.', ',')} dk
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1]">
              <span className="text-xs text-[#6B5A70] block">Saat & Dakika Karşılığı</span>
              <span className="font-display text-2xl font-semibold text-[#1F1622] tabular-nums">
                ≈ {downtimeHours} sa {downtimeRemMin} dk
              </span>
            </div>
          </div>
        </div>
      )}

      {/* LAB 4: PROJECT METRICS (BROOKS, PERT, COCOMO, RISK) */}
      {activeLab === 'project-metrics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Brooks */}
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Brooks Yasası · İletişim Yolları</span>
            </span>
            <div className="flex justify-between text-xs font-medium">
              <span>Ekip Büyüklüğü (n)</span>
              <span className="font-mono text-[#9D174D] tabular-nums">{teamSize} kişi</span>
            </div>
            <input
              type="range"
              min={2}
              max={20}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-[#9D174D]"
            />
            <p className="text-sm font-semibold text-[#1F1622] tabular-nums">
              n(n − 1) / 2 = <span className="text-[#9D174D]">{brooksChannels} iletişim yolu</span>
            </p>
          </div>

          {/* COCOMO */}
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D]">
              Temel COCOMO · Emek = 2,4 × (KLOC)^1,05
            </span>
            <div className="flex justify-between text-xs font-medium">
              <span>Kod Büyüklüğü (Bin Satır / KLOC)</span>
              <span className="font-mono text-[#9D174D] tabular-nums">{kloc} KLOC</span>
            </div>
            <input
              type="range"
              min={1}
              max={50}
              value={kloc}
              onChange={(e) => setKloc(Number(e.target.value))}
              className="w-full accent-[#9D174D]"
            />
            <p className="text-sm font-semibold text-[#1F1622] tabular-nums">
              Tahmini Emek:{' '}
              <span className="text-[#9D174D]">
                {cocomoEffort.toFixed(1).replace('.', ',')} adam-ay (≈ {Math.round(cocomoEffort)})
              </span>
            </p>
          </div>

          {/* PERT */}
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D]">
              PERT Süre Tahmini · (O + 4M + P) / 6
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">En İyi (O)</span>
                <input
                  type="number"
                  min={1}
                  value={pertO}
                  onChange={(e) => setPertO(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">En Olası (M)</span>
                <input
                  type="number"
                  min={1}
                  value={pertM}
                  onChange={(e) => setPertM(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">En Kötü (P)</span>
                <input
                  type="number"
                  min={1}
                  value={pertP}
                  onChange={(e) => setPertP(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
            </div>
            <p className="text-sm font-semibold text-[#1F1622] tabular-nums">
              Beklenen Süre:{' '}
              <span className="text-[#9D174D]">
                {pertExpected.toFixed(2).replace('.', ',')} hafta
              </span>
            </p>
          </div>

          {/* Risk Expected Cost */}
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Risk Beklenen Bedeli · Olasılık × Etki</span>
            </span>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">Olasılık (%)</span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={riskProb}
                  onChange={(e) => setRiskProb(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">Etki (Hafta)</span>
                <input
                  type="number"
                  min={1}
                  value={riskImpact}
                  onChange={(e) => setRiskImpact(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
            </div>
            <p className="text-sm font-semibold text-[#1F1622] tabular-nums">
              Beklenen Bedel:{' '}
              <span className="text-[#9D174D]">
                {riskExpectedCost.toFixed(2).replace('.', ',')} hafta
              </span>
            </p>
          </div>
        </div>
      )}

      {/* LAB 5: QUALITY AUDIT, PDCA & CMMI */}
      {activeLab === 'quality-cmmi' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kalite Güvencesi Denetim Ölçeri</span>
            </span>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">İncelenen Değişiklik</span>
                <input
                  type="number"
                  min={1}
                  value={auditTotal}
                  onChange={(e) => setAuditTotal(Math.max(1, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">Kurala Uyan Kayıt</span>
                <input
                  type="number"
                  min={0}
                  max={auditTotal}
                  value={auditPassed}
                  onChange={(e) =>
                    setAuditPassed(Math.max(0, Math.min(auditTotal, Number(e.target.value))))
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF7F9] border border-[#E6D7E1] flex items-center justify-between">
              <span className="text-xs text-[#5A4B5E]">
                Kural Uyum Oranı ({auditTotal - auditPassed} bulgu)
              </span>
              <span className="font-display text-2xl font-semibold text-[#9D174D] tabular-nums">
                %{auditRate.toFixed(1).replace('.', ',')}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E6D7E1] space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#047857] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PUKÖ (PDCA) İyileştirme Ölçümü</span>
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">Toplam İş</span>
                <input
                  type="number"
                  min={1}
                  value={pdcaChanges}
                  onChange={(e) => setPdcaChanges(Math.max(1, Number(e.target.value)))}
                  className="w-full px-2 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">Önce Hatalı</span>
                <input
                  type="number"
                  min={0}
                  value={pdcaBeforeDefects}
                  onChange={(e) => setPdcaBeforeDefects(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#6B5A70] block">Sonra Hatalı</span>
                <input
                  type="number"
                  min={0}
                  value={pdcaAfterDefects}
                  onChange={(e) => setPdcaAfterDefects(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2 py-1.5 rounded-lg border border-[#E6D7E1] font-mono tabular-nums"
                />
              </label>
            </div>
            <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-between">
              <span className="text-xs text-[#065F46] tabular-nums">
                %{pdcaBeforeRate.toFixed(0)} → %{pdcaAfterRate.toFixed(0)}
              </span>
              <span className="font-display text-xl font-semibold text-[#047857] tabular-nums">
                {pdcaDrop >= 0 ? `−${pdcaDrop.toFixed(1)}` : `+${Math.abs(pdcaDrop).toFixed(1)}`}{' '}
                yüzde puan
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
