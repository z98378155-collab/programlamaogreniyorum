import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { LANGUAGE_ORDER, LANGUAGES, type LanguageId } from '../data/languages';
import type { StudyNote } from '../lib/storage';

export interface NoteDraft {
  languageId: LanguageId;
  title: string;
  content: string;
  nonce: number;
}

interface StudyNotesSectionProps {
  activeLanguage: LanguageId;
  notes: StudyNote[];
  draftNote?: NoteDraft | null;
  onSaveNote: (note: StudyNote) => void;
  onDeleteNote: (id: string) => void;
}

export const StudyNotesSection: React.FC<StudyNotesSectionProps> = ({
  activeLanguage,
  notes,
  draftNote,
  onSaveNote,
  onDeleteNote,
}) => {
  const [filterLang, setFilterLang] = useState<'all' | LanguageId>('all');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<StudyNote['category']>('Algoritma');
  const [noteLang, setNoteLang] = useState<LanguageId>(activeLanguage);
  const [content, setContent] = useState('');

  useEffect(() => {
    setNoteLang(activeLanguage);
  }, [activeLanguage]);

  useEffect(() => {
    if (!draftNote) return;
    setNoteLang(draftNote.languageId);
    setTitle(draftNote.title);
    setContent(draftNote.content);
    setCategory('Genel');
  }, [draftNote]);

  const filteredNotes =
    filterLang === 'all' ? notes : notes.filter((n) => n.languageId === filterLang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle || !trimmedContent) return;

    const now = new Date().toISOString();
    const newNote: StudyNote = {
      id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      languageId: noteLang,
      category,
      title: trimmedTitle,
      content: trimmedContent,
      createdAt: now,
      updatedAt: now,
    };
    onSaveNote(newNote);
    setTitle('');
    setContent('');
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('tr-TR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section id="notlarim" className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#9D174D]">
              07. Mühendis Çalışma Defteri
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1622] [text-wrap:balance]">
              Algoritma ve Tür Dönüşümü Notların
            </h2>
            <p className="text-sm text-[#5A4B5E]">
              Önemli kuralları, karmaşıklık özetlerini ve kendi kod örneklerini dil bazlı olarak kaydet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3ECF1] rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setFilterLang('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filterLang === 'all'
                  ? 'bg-white text-[#1F1622] shadow-sm'
                  : 'text-[#5A4B5E] hover:text-[#1F1622]'
              }`}
            >
              Tümü ({notes.length})
            </button>
            {LANGUAGE_ORDER.map((lid) => (
              <button
                key={lid}
                type="button"
                onClick={() => setFilterLang(lid)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filterLang === lid
                    ? 'bg-white text-[#1F1622] shadow-sm'
                    : 'text-[#5A4B5E] hover:text-[#1F1622]'
                }`}
              >
                {LANGUAGES[lid].name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Add Note Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 p-6 rounded-2xl bg-[#FAF7F9] border border-[#E8DCE4] space-y-4"
          >
            <h3 className="font-display text-lg font-semibold text-[#1F1622]">
              Yeni Çalışma Notu Ekle
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="note-lang" className="block text-xs font-medium text-[#4A3D4F]">
                  Dil
                </label>
                <select
                  id="note-lang"
                  value={noteLang}
                  onChange={(e) => setNoteLang(e.target.value as LanguageId)}
                  className="w-full px-3 py-2 text-sm text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg focus:outline-none focus:border-[#9D174D]"
                >
                  {LANGUAGE_ORDER.map((lid) => (
                    <option key={lid} value={lid}>
                      {LANGUAGES[lid].name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="note-cat" className="block text-xs font-medium text-[#4A3D4F]">
                  Konu
                </label>
                <select
                  id="note-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as StudyNote['category'])}
                  className="w-full px-3 py-2 text-sm text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg focus:outline-none focus:border-[#9D174D]"
                >
                  <option value="Algoritma">Algoritma</option>
                  <option value="Tür Dönüşümü">Tür Dönüşümü</option>
                  <option value="Genel">Genel</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="note-title" className="block text-xs font-medium text-[#4A3D4F]">
                Başlık
              </label>
              <input
                id="note-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Next.js Server Actions yetki kontrolü veya Docker non-root USER"
                required
                className="w-full px-3.5 py-2.5 text-sm text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/15"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="note-content" className="block text-xs font-medium text-[#4A3D4F]">
                Not İçeriği
              </label>
              <textarea
                id="note-content"
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Hatırlamak istediğin kuralı, zaman karmaşıklığını veya kod kalıbını yaz..."
                required
                className="w-full px-3.5 py-2.5 text-sm text-[#1F1622] bg-white border border-[#DDD0D9] rounded-lg focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/15 resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#9D174D] rounded-lg hover:bg-[#831843] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Notu Kaydet</span>
            </button>
          </form>

          {/* Saved Notes List */}
          <div className="lg:col-span-7 space-y-4">
            {filteredNotes.length === 0 ? (
              <div className="p-10 rounded-2xl border border-dashed border-[#DDD0D9] text-center space-y-2">
                <p className="font-display text-lg font-semibold text-[#1F1622]">
                  Henüz bu filtrede kayıtlı notun yok
                </p>
                <p className="text-sm text-[#6B5A70] max-w-md mx-auto">
                  Öğrendiğin tür dönüşümü inceliklerini ve algoritma kalıplarını sol taraftan
                  ekleyerek kendi mühendislik arşivini oluşturabilirsin.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EFE6EC] border border-[#E8DCE4] rounded-2xl bg-white overflow-hidden">
                {filteredNotes.map((note) => (
                  <article key={note.id} className="p-5 flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5A70]">
                        <span className="font-semibold text-[#9D174D]">
                          {LANGUAGES[note.languageId]?.name ?? note.languageId}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{note.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatDate(note.updatedAt)}</span>
                      </div>
                      <h4 className="font-display text-lg font-semibold text-[#1F1622]">
                        {note.title}
                      </h4>
                      <p className="text-sm text-[#4A3D4F] leading-relaxed whitespace-pre-wrap">
                        {note.content}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label={`"${note.title}" notunu sil`}
                      className="p-2 text-[#7C6D80] hover:text-[#BE123C] rounded-lg hover:bg-[#FFF1F2] transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
