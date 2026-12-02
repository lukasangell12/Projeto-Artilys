import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Lock, Play, X } from 'lucide-react';
import {
  TutorialAccess,
  TutorialLesson,
  TutorialLevel,
} from '../types/artlys';
import { MediaFrame } from './MediaFrame';

interface TutoriaisViewProps {
  tutorials: TutorialLesson[];
  onUnlockTutorial: (tutorialId: string) => void;
  onInspectProfile: (userId: string) => void;
  onOpenChatWithUser: (userId: string, contextLabel: string) => void;
}

const LEVELS: Array<'Todos' | TutorialLevel> = [
  'Todos',
  'Iniciante',
  'Intermediário',
  'Avançado',
];

const ACCESS_FILTERS: Array<'Todos' | TutorialAccess> = [
  'Todos',
  'Gratuito',
  'Pago',
];

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const TutoriaisView: React.FC<TutoriaisViewProps> = ({
  tutorials,
  onUnlockTutorial,
  onInspectProfile,
  onOpenChatWithUser,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedLevel, setSelectedLevel] = useState<'Todos' | TutorialLevel>(
    'Todos'
  );
  const [selectedAccess, setSelectedAccess] = useState<'Todos' | TutorialAccess>(
    'Todos'
  );
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(tutorials.map((t) => t.category)));
    return ['Todas', ...cats];
  }, [tutorials]);

  const filtered = useMemo(() => {
    return tutorials.filter((t) => {
      const catOk =
        selectedCategory === 'Todas' || t.category === selectedCategory;
      const lvlOk = selectedLevel === 'Todos' || t.level === selectedLevel;
      const accOk = selectedAccess === 'Todos' || t.access === selectedAccess;
      return catOk && lvlOk && accOk;
    });
  }, [tutorials, selectedCategory, selectedLevel, selectedAccess]);

  const activeLesson = useMemo(
    () => tutorials.find((t) => t.id === activeLessonId) ?? null,
    [tutorials, activeLessonId]
  );

  const hasAccess = (lesson: TutorialLesson) =>
    lesson.access === 'Gratuito' || Boolean(lesson.unlocked);

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#7D746B]">
            Aprendizado &amp; Ofícios · Vídeoaulas e Guias Práticos
          </p>
          <h1
            className="font-display text-3xl font-semibold text-[#1B1815] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Tutoriais para Aperfeiçoar seu Ofício
          </h1>
          <p className="text-sm text-[#5C554E] leading-relaxed">
            Conteúdos estruturados por técnica, nível de dificuldade e regras de
            acesso para que artesãos compartilhem conhecimento e criem novas
            fontes de renda.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#F2EFE9] p-1 rounded-lg">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-white text-[#1B1815] shadow-xs'
                  : 'text-[#5C554E] hover:text-[#1B1815]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-[#F2EFE9] p-1 rounded-lg">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedLevel === lvl
                    ? 'bg-white text-[#1B1815] shadow-xs'
                    : 'text-[#5C554E] hover:text-[#1B1815]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-[#F2EFE9] p-1 rounded-lg">
            {ACCESS_FILTERS.map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => setSelectedAccess(acc)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedAccess === acc
                    ? 'bg-white text-[#1B1815] shadow-xs'
                    : 'text-[#5C554E] hover:text-[#1B1815]'
                }`}
              >
                {acc}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-10 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-[#7D746B] mx-auto" />
          <p className="font-display text-lg font-medium text-[#1B1815]">
            Nenhum tutorial corresponde aos filtros
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((lesson) => {
            const unlocked = hasAccess(lesson);
            return (
              <article
                key={lesson.id}
                className="group bg-white border border-[#E5E0D8] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLessonId(lesson.id);
                      setActiveStepIdx(0);
                    }}
                    className="relative block w-full text-left"
                  >
                    <MediaFrame
                      src={lesson.imageUrl}
                      alt={lesson.title}
                      illustrationKey={lesson.illustrationKey}
                      aspectClass="aspect-[16/9]"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#1B1815] text-xs font-semibold shadow-sm">
                        {unlocked ? (
                          <>
                            <Play className="w-3.5 h-3.5 fill-[#1B1815]" />
                            Assistir Aula
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            Ver Programa
                          </>
                        )}
                      </span>
                    </div>
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7D746B]">
                      <span>
                        {lesson.category} · {lesson.level} ·{' '}
                        <span className="tabular-nums">
                          {lesson.durationTotal}
                        </span>
                      </span>
                      <span
                        className={`font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                          unlocked ? 'text-[#15803D]' : 'text-[#B45309]'
                        }`}
                      >
                        {lesson.access === 'Gratuito'
                          ? 'Gratuito'
                          : lesson.unlocked
                          ? 'Desbloqueado'
                          : formatBRL(lesson.price ?? 0)}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-[#1B1815] leading-snug">
                      {lesson.title}
                    </h2>

                    <p className="text-sm text-[#5C554E] leading-relaxed">
                      {lesson.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#F1EDE6] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onInspectProfile(lesson.instructorId)}
                    className="text-xs font-medium text-[#5C554E] hover:text-[#1B1815] hover:underline truncate"
                  >
                    Instrutor: {lesson.instructorName}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveLessonId(lesson.id);
                      setActiveStepIdx(0);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B1815] hover:bg-[#332E29] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    {unlocked ? (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Abrir Aula
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        Acessar Conteúdo
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tutorial Player & Access Modal */}
      {activeLesson && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLesson.title}
        >
          <div className="bg-white border border-[#E5E0D8] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#7D746B]">
                  {activeLesson.category} · {activeLesson.level} ·{' '}
                  {activeLesson.durationTotal}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#1B1815]">
                  {activeLesson.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveLessonId(null)}
                aria-label="Fechar tutorial"
                className="p-2 rounded-lg text-[#5C554E] hover:bg-[#F2EFE9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {hasAccess(activeLesson) ? (
              <div className="space-y-6">
                {/* Interactive Lesson Stage */}
                <div className="bg-[#1B1815] text-white rounded-xl overflow-hidden">
                  <div className="relative h-56 sm:h-64">
                    <MediaFrame
                      src={activeLesson.imageUrl}
                      alt={activeLesson.title}
                      illustrationKey={activeLesson.illustrationKey}
                      aspectClass="h-full w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6">
                      <p className="text-xs text-white/75 tabular-nums">
                        Capítulo {activeStepIdx + 1} de{' '}
                        {activeLesson.steps.length} ·{' '}
                        {activeLesson.steps[activeStepIdx]?.duration}
                      </p>
                      <h3 className="font-display text-xl font-medium mt-1">
                        {activeLesson.steps[activeStepIdx]?.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5 bg-[#24201C] text-sm text-[#EAE4DC] leading-relaxed">
                    {activeLesson.steps[activeStepIdx]?.detail}
                  </div>
                </div>

                {/* Chapters & Materials */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-2.5">
                    <h4 className="text-xs font-semibold text-[#7D746B] uppercase tracking-wider">
                      Etapas da Vídeoaula
                    </h4>
                    {activeLesson.steps.map((step, idx) => (
                      <button
                        key={step.title}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                          idx === activeStepIdx
                            ? 'bg-[#FDF2EE] border-[#C84B20] text-[#1B1815]'
                            : 'bg-[#FAF9F7] border-[#E5E0D8] text-[#4A443E] hover:bg-[#F2EFE9]'
                        }`}
                      >
                        <span className="text-sm font-medium">{step.title}</span>
                        <span className="text-xs text-[#7D746B] tabular-nums shrink-0">
                          {step.duration}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="md:col-span-5 space-y-3">
                    <h4 className="text-xs font-semibold text-[#7D746B] uppercase tracking-wider">
                      Lista de Materiais
                    </h4>
                    <ul className="space-y-2 text-sm text-[#4A443E]">
                      {activeLesson.materialsList.map((mat) => (
                        <li key={mat} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveLessonId(null);
                        onOpenChatWithUser(
                          activeLesson.instructorId,
                          `Dúvida · ${activeLesson.title}`
                        );
                      }}
                      className="w-full mt-2 px-4 py-2 rounded-lg border border-[#DED8CE] hover:bg-[#FAF9F7] text-xs font-semibold text-[#1B1815]"
                    >
                      Tirar dúvida com {activeLesson.instructorName}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Paid Access Gate */
              <div className="space-y-5">
                <MediaFrame
                  src={activeLesson.imageUrl}
                  alt={activeLesson.title}
                  illustrationKey={activeLesson.illustrationKey}
                  aspectClass="aspect-[16/9] rounded-xl"
                />
                <div className="p-6 bg-[#FAF9F7] border border-[#E5E0D8] rounded-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#1B1815]">
                        Conteúdo Exclusivo para Membros ({activeLesson.steps.length}{' '}
                        capítulos em vídeo)
                      </p>
                      <p className="text-xs text-[#5C554E]">
                        Inclui apostila de materiais, acesso vitalício e contato
                        direto com {activeLesson.instructorName}.
                      </p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <span className="block text-xl font-semibold text-[#1B1815] tabular-nums">
                        {formatBRL(activeLesson.price ?? 0)}
                      </span>
                      <span className="text-xs text-[#7D746B]">
                        Acesso imediato
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#E5E0D8] pt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#5C554E]">
                      Prévia do conteúdo: {activeLesson.steps[0]?.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUnlockTutorial(activeLesson.id)}
                      className="px-5 py-2.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      Desbloquear Tutorial Agora
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
