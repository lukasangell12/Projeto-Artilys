import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Heart,
  MessageCircle,
  Plus,
  Send,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  ClientContact,
  CraftPost,
  UserProfile,
} from '../types/artlys';
import { MediaFrame } from './MediaFrame';

interface CasaFeedViewProps {
  posts: CraftPost[];
  clients: ClientContact[];
  profiles: UserProfile[];
  currentUser: UserProfile;
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onToggleFollow: (profileId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onToggleCommentLike: (postId: string, commentId: string) => void;
  onOpenChatWithUser: (userId: string, contextLabel: string) => void;
  onCreateOrderFromPost: (post: CraftPost, quantity: number, notes: string) => void;
  onInspectProfile: (userId: string) => void;
  onAddClientClick: () => void;
  onNewPostClick: () => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const CasaFeedView: React.FC<CasaFeedViewProps> = ({
  posts,
  clients,
  profiles,
  currentUser,
  onToggleLike,
  onToggleSave,
  onToggleFollow,
  onAddComment,
  onToggleCommentLike,
  onOpenChatWithUser,
  onCreateOrderFromPost,
  onInspectProfile,
  onAddClientClick,
  onNewPostClick,
}) => {
  const [commentPostId, setCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [orderPost, setOrderPost] = useState<CraftPost | null>(null);
  const [orderQty, setOrderQty] = useState(1);
  const [orderNotes, setOrderNotes] = useState('');

  const visiblePosts = useMemo(
    () =>
      posts.filter(
        (p) => p.status !== 'Rascunho' || p.artisanId === currentUser.id
      ),
    [posts, currentUser.id]
  );

  const commentPost = useMemo(
    () => posts.find((p) => p.id === commentPostId) ?? null,
    [posts, commentPostId]
  );

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentPost || !commentText.trim()) return;
    onAddComment(commentPost.id, commentText.trim());
    setCommentText('');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderPost) return;
    onCreateOrderFromPost(orderPost, orderQty, orderNotes.trim());
    setOrderPost(null);
    setOrderQty(1);
    setOrderNotes('');
  };

  return (
    <div className="space-y-8">
      {/* Top Clients / Stories Strip (matching Figma Image 6) */}
      <section className="bg-white border border-[#E5E0D8] rounded-xl px-5 py-4 flex items-center justify-between gap-4 overflow-x-auto">
        <div className="flex items-center gap-5">
          {clients.slice(0, 5).map((client) => (
            <div
              key={client.id}
              className="flex flex-col items-center gap-1.5 shrink-0"
            >
              <div className="w-12 h-12 rounded-full bg-[#F3EDE5] border-2 border-[#C84B20] flex items-center justify-center text-xs font-semibold text-[#1B1815]">
                {getInitials(client.name)}
              </div>
              <span className="text-[11px] font-medium text-[#1B1815] max-w-[78px] truncate">
                {client.name}
              </span>
            </div>
          ))}

          <button
            type="button"
            onClick={onAddClientClick}
            className="flex items-center gap-3 group shrink-0 pr-2"
          >
            <div className="w-12 h-12 rounded-full bg-[#EFECE6] border border-dashed border-[#B8B0A4] group-hover:border-[#C84B20] flex items-center justify-center relative transition-colors">
              <Plus className="w-5 h-5 text-[#1B1815] group-hover:text-[#C84B20]" />
            </div>
            <span className="text-xs font-medium text-[#5C554E] group-hover:text-[#1B1815] whitespace-nowrap">
              Adicione mais um cliente
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onNewPostClick}
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Nova Postagem
        </button>
      </section>

      {/* Social Craft Feed (matching Figma Image 6) */}
      <div className="max-w-2xl mx-auto space-y-8">
        {visiblePosts.map((post) => {
          const authorProfile = profiles.find((p) => p.id === post.artisanId);
          const isFollowing = authorProfile?.following ?? false;
          const isOwn = post.artisanId === currentUser.id;

          return (
            <article
              key={post.id}
              className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden"
            >
              {/* Post Header */}
              <div className="p-5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onInspectProfile(post.artisanId)}
                  className="flex items-center gap-3 text-left group min-w-0"
                >
                  <div className="w-11 h-11 rounded-full bg-[#241E1B] text-[#FAF9F7] flex items-center justify-center text-xs font-semibold shrink-0">
                    {getInitials(post.artisanName)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1B1815] group-hover:text-[#C84B20] truncate">
                      {post.artisanName}
                    </p>
                    <p className="text-xs text-[#7D746B] truncate">
                      {post.artisanRoleLabel} · {post.city}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  {!isOwn && (
                    <button
                      type="button"
                      onClick={() => onToggleFollow(post.artisanId)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        isFollowing
                          ? 'bg-[#241E1B] text-white hover:bg-[#3A322D]'
                          : 'border border-[#DED8CE] text-[#1B1815] hover:bg-[#FAF9F7]'
                      }`}
                    >
                      {isFollowing ? 'Seguindo' : 'Seguir'}
                    </button>
                  )}
                </div>
              </div>

              {/* Post Visual */}
              <MediaFrame
                src={post.imageUrl}
                alt={post.title}
                illustrationKey={post.illustrationKey}
                aspectClass="aspect-[4/3]"
              />

              {/* Interaction Bar & Details */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onToggleLike(post.id)}
                      aria-label={`Curtir ${post.title}`}
                      className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                        post.likedByMe
                          ? 'text-[#C84B20]'
                          : 'text-[#1B1815] hover:text-[#C84B20]'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          post.likedByMe ? 'fill-[#C84B20]' : ''
                        }`}
                      />
                      <span className="text-xs tabular-nums">{post.likes}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCommentPostId(post.id)}
                      aria-label={`Abrir comentários de ${post.title}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B1815] hover:text-[#C84B20] transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-xs tabular-nums">
                        {post.comments.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenChatWithUser(
                          post.artisanId,
                          `Publicação · ${post.title}`
                        )
                      }
                      aria-label={`Enviar mensagem sobre ${post.title}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B1815] hover:text-[#C84B20] transition-colors"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={post.status === 'Esgotado'}
                      onClick={() => {
                        setOrderPost(post);
                        setOrderQty(1);
                        setOrderNotes('');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] disabled:bg-[#D6CFC5] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {post.status === 'Esgotado'
                        ? 'Esgotado'
                        : `Encomendar · ${formatBRL(post.price)}`}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(post.id)}
                      aria-label={`Salvar ${post.title}`}
                      className={`p-1.5 rounded-md transition-colors ${
                        post.savedByMe
                          ? 'text-[#C84B20]'
                          : 'text-[#5C554E] hover:text-[#1B1815]'
                      }`}
                    >
                      <Bookmark
                        className={`w-5 h-5 ${
                          post.savedByMe ? 'fill-[#C84B20]' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="text-xs text-[#7D746B]">
                    {post.createdAt} · {post.category} · {post.status}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#1B1815]">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#4A443E] leading-relaxed">
                    {post.description}
                  </p>
                </div>

                {post.comments.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCommentPostId(post.id)}
                    className="text-xs font-medium text-[#7D746B] hover:text-[#1B1815]"
                  >
                    Ver todos os {post.comments.length} comentários
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Comments Drawer / Sheet (matching Figma Image 5 in ArtLys Espresso-Terracotta Palette) */}
      {commentPost && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Comentários em ${commentPost.title}`}
        >
          <div className="bg-[#241E1B] text-[#FAF9F7] border border-[#3B312C] rounded-t-2xl sm:rounded-2xl max-w-xl w-full max-h-[82vh] flex flex-col overflow-hidden">
            {/* Sheet Handle & Header */}
            <div className="pt-3 pb-4 px-6 border-b border-[#3B312C] flex items-center justify-between gap-4">
              <div>
                <div className="w-10 h-1 bg-[#7D746B] rounded-full mb-2 sm:hidden" />
                <p className="text-xs text-[#C7BEB5]">
                  Comentários · {commentPost.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCommentPostId(null)}
                aria-label="Fechar comentários"
                className="p-1.5 rounded-lg text-[#C7BEB5] hover:text-white hover:bg-[#332B27]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Comment List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {commentPost.comments.length === 0 ? (
                <p className="text-sm text-[#C7BEB5] text-center py-8">
                  Nenhum comentário ainda. Deixe o primeiro elogio ou dúvida!
                </p>
              ) : (
                commentPost.comments.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#C84B20] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                        {getInitials(c.authorName)}
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-white">
                            {c.authorName}
                          </span>
                          <span className="w-4 h-4 rounded-full bg-[#C84B20] text-white inline-flex items-center justify-center text-[10px] font-bold">
                            {c.authorRoleInitial}
                          </span>
                          <span className="text-[#C7BEB5]">{c.createdAt}</span>
                        </div>
                        <p className="text-sm text-[#FAF9F7]">{c.text}</p>
                        <button
                          type="button"
                          onClick={() =>
                            setCommentText(`@${c.authorName.split(' ')[0]} `)
                          }
                          className="text-xs text-[#C7BEB5] hover:text-white"
                        >
                          Responder
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleCommentLike(commentPost.id, c.id)
                      }
                      aria-label="Curtir comentário"
                      className={`inline-flex items-center gap-1 text-xs pt-1 ${
                        c.likedByMe
                          ? 'text-[#F37141]'
                          : 'text-[#C7BEB5] hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          c.likedByMe ? 'fill-[#F37141]' : ''
                        }`}
                      />
                      {c.likes > 0 && (
                        <span className="tabular-nums">{c.likes}</span>
                      )}
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Message Bar */}
            <form
              onSubmit={handleSendComment}
              className="p-4 bg-[#1B1614] border-t border-[#3B312C] flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-[#C84B20] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                {getInitials(currentUser.name)}
              </div>
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Mensagem"
                className="flex-1 px-4 py-2 text-sm bg-[#FAF9F7] text-[#1B1815] rounded-full focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Enviar comentário"
                className="w-9 h-9 rounded-full bg-[#FAF9F7] text-[#1B1815] hover:bg-[#F37141] hover:text-white flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Quick Encomenda Modal from Feed */}
      {orderPost && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Encomendar ${orderPost.title}`}
        >
          <div className="bg-white border border-[#E5E0D8] rounded-xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#7D746B]">
                  Encomenda direta · {orderPost.artisanName}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#1B1815] mt-0.5">
                  {orderPost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOrderPost(null)}
                className="p-1.5 rounded-lg text-[#5C554E] hover:bg-[#F2EFE9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmOrder} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#4A443E]">
                    Quantidade
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={orderQty}
                    onChange={(e) =>
                      setOrderQty(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-medium text-[#4A443E]">
                    Total estimado
                  </span>
                  <p className="px-3 py-2 text-sm font-semibold text-[#1B1815] bg-[#FAF9F7] border border-[#E5E0D8] rounded-lg tabular-nums">
                    {formatBRL(orderPost.price * orderQty)}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4A443E]">
                  Detalhes da encomenda
                </label>
                <textarea
                  rows={3}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Informe tamanho, cor ou preferência de entrega..."
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOrderPost(null)}
                  className="px-4 py-2 rounded-lg border border-[#DED8CE] text-sm font-medium text-[#5C554E]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold"
                >
                  Registrar na Agenda
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
