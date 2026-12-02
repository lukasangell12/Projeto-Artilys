import React, { useMemo, useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { ChatThread, UserProfile } from '../types/artlys';

interface MensagensViewProps {
  threads: ChatThread[];
  activeThreadId: string;
  currentUser: UserProfile;
  onSelectThread: (threadId: string) => void;
  onSendMessage: (threadId: string, text: string) => void;
  onInspectProfile: (userId: string) => void;
}

const QUICK_REPLIES = [
  'Podemos confirmar o prazo de entrega para esta semana?',
  'Enviei as dimensões e preferências de acabamento.',
  'Gostaria de solicitar um orçamento para lote.',
];

export const MensagensView: React.FC<MensagensViewProps> = ({
  threads,
  activeThreadId,
  currentUser,
  onSelectThread,
  onSendMessage,
  onInspectProfile,
}) => {
  const [draft, setDraft] = useState('');

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) ?? threads[0] ?? null,
    [threads, activeThreadId]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;
    onSendMessage(activeThread.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <section className="pb-5 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium text-[#7D746B]">
          Comunicação Direta · Chat Interno
        </p>
        <h1 className="font-display text-3xl font-semibold text-[#1B1815] tracking-tight mt-1">
          Mensagens da Comunidade
        </h1>
      </section>

      <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[540px]">
        {/* Thread Sidebar */}
        <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#E5E0D8] divide-y divide-[#F1EDE6]">
          {threads.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#7D746B]">
              Nenhuma conversa iniciada ainda.
            </div>
          ) : (
            threads.map((thread) => {
              const selected = activeThread?.id === thread.id;
              const lastMsg = thread.messages[thread.messages.length - 1];
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => onSelectThread(thread.id)}
                  className={`w-full text-left p-4 transition-colors space-y-1.5 ${
                    selected
                      ? 'bg-[#FDF2EE]'
                      : 'bg-white hover:bg-[#FAF9F7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#1B1815] truncate">
                      {thread.participantName}
                    </span>
                    <span className="text-xs text-[#7D746B] tabular-nums shrink-0">
                      {lastMsg?.timestamp ?? 'Agora'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-[#7D746B]">
                    <span className="truncate">
                      {thread.participantRole} · {thread.participantCity}
                    </span>
                    {thread.unreadCount > 0 && (
                      <span className="font-semibold text-[#C84B20] tabular-nums shrink-0">
                        {thread.unreadCount} nova
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-medium text-[#B85B36] truncate">
                    {thread.contextLabel}
                  </p>
                  {lastMsg && (
                    <p className="text-xs text-[#5C554E] line-clamp-1">
                      {lastMsg.text}
                    </p>
                  )}
                </button>
              );
            })
          )}
        </aside>

        {/* Conversation Panel */}
        <section className="md:col-span-8 flex flex-col justify-between bg-[#FAF9F7]/50">
          {activeThread ? (
            <>
              <div className="px-6 py-4 bg-white border-b border-[#E5E0D8] flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-lg font-semibold text-[#1B1815]">
                      {activeThread.participantName}
                    </h2>
                    <span className="text-xs text-[#7D746B]">
                      · {activeThread.participantRole}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C554E]">
                    {activeThread.contextLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectProfile(activeThread.participantId)}
                  className="px-3 py-1.5 rounded-lg border border-[#DED8CE] hover:bg-[#FAF9F7] text-xs font-medium text-[#1B1815] whitespace-nowrap shrink-0"
                >
                  Ver Perfil
                </button>
              </div>

              <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[360px]">
                {activeThread.messages.map((msg) => {
                  const isMine = msg.senderId === currentUser.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isMine ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                          isMine
                            ? 'bg-[#1B1815] text-white'
                            : 'bg-white border border-[#E5E0D8] text-[#1B1815]'
                        }`}
                      >
                        <p>{msg.text}</p>
                      </div>
                      <span className="text-[11px] text-[#7D746B] mt-1 tabular-nums">
                        {isMine ? 'Você' : msg.senderName} · {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-white border-t border-[#E5E0D8] space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REPLIES.map((qr) => (
                    <button
                      key={qr}
                      type="button"
                      onClick={() => setDraft(qr)}
                      className="px-2.5 py-1 rounded-md bg-[#FAF9F7] border border-[#E5E0D8] hover:border-[#C84B20] text-xs text-[#5C554E] hover:text-[#1B1815] transition-colors"
                    >
                      {qr}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Escrever para ${activeThread.participantName}...`}
                    className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    Enviar
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-2">
              <MessageCircle className="w-8 h-8 text-[#7D746B]" />
              <p className="text-sm text-[#5C554E]">
                Selecione uma conversa para trocar mensagens.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
