import React, { useMemo, useState } from 'react';
import {
  Heart,
  MessageCircle,
  Search,
  ShoppingBag,
  ArrowUpRight,
  Check,
  X,
  Send,
} from 'lucide-react';
import {
  CraftCategory,
  CraftPost,
  PublicationStatus,
  UserProfile,
} from '../types/artlys';
import { HERO_WORKSHOP_IMAGE } from '../data/seedData';
import { MediaFrame } from './MediaFrame';

interface VitrineViewProps {
  posts: CraftPost[];
  currentUser: UserProfile;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onCreateOrderFromPost: (post: CraftPost, quantity: number, notes: string) => void;
  onOpenChatWithUser: (userId: string, contextLabel: string) => void;
  onInspectProfile: (userId: string) => void;
  onChangePostStatus: (postId: string, status: PublicationStatus) => void;
  onNavigateTab: (tab: 'insumos' | 'tutoriais' | 'agenda') => void;
}

const CATEGORIES: Array<'Todas' | Exclude<CraftCategory, 'Matéria-Prima'>> = [
  'Todas',
  'Cerâmica',
  'Têxtil & Macramê',
  'Biojoias',
  'Xilogravura',
  'Cestaria',
];

const STATUS_FILTERS: Array<'Todos' | 'Publicado' | 'Sob Encomenda'> = [
  'Todos',
  'Publicado',
  'Sob Encomenda',
];

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const VitrineView: React.FC<VitrineViewProps> = ({
  posts,
  currentUser,
  onToggleLike,
  onAddComment,
  onCreateOrderFromPost,
  onOpenChatWithUser,
  onInspectProfile,
  onChangePostStatus,
  onNavigateTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<CraftPost | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [orderQty, setOrderQty] = useState(1);
  const [orderNotes, setOrderNotes] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const visiblePosts = useMemo(() => {
    return posts.filter((post) => {
      if (post.status === 'Rascunho' && post.artisanId !== currentUser.id) {
        return false;
      }
      const matchesCat =
        selectedCategory === 'Todas' || post.category === selectedCategory;
      const matchesStatus =
        statusFilter === 'Todos' || post.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.artisanName.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.city.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesQuery;
    });
  }, [posts, selectedCategory, statusFilter, searchQuery, currentUser.id]);

  // Keep modal synced with updated likes/comments
  const syncedActivePost = useMemo(() => {
    if (!activePost) return null;
    return posts.find((p) => p.id === activePost.id) ?? activePost;
  }, [activePost, posts]);

  const handleOpenPost = (post: CraftPost) => {
    setActivePost(post);
    setOrderQty(1);
    setOrderNotes('');
    setOrderSubmitted(false);
    setCommentInput('');
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!syncedActivePost || !commentInput.trim()) return;
    onAddComment(syncedActivePost.id, commentInput.trim());
    setCommentInput('');
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!syncedActivePost) return;
    onCreateOrderFromPost(syncedActivePost, orderQty, orderNotes.trim());
    setOrderSubmitted(true);
  };

  return (
    <div className="space-y-12">
      {/* Editorial Storefront Hero — 2-column balanced split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E5E0D8] rounded-xl overflow-hidden">
        <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#7D746B]">
              Artesão do Lírio · Recife &amp; Região
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-tight text-[#1B1815]"
              style={{ textWrap: 'balance' }}
            >
              Conectar quem cria, quem procura e quem fornece.
            </h1>
            <p className="text-[15px] leading-relaxed text-[#5C554E] max-w-[54ch]">
              Uma vitrine dedicada à economia criativa manual: descubra peças
              autorais com preço transparente, encomende direto com o ateliê,
              encontre insumos regionais e aperfeiçoe sua técnica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#catalogo-vitrine"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Explorar Vitrine
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigateTab('agenda')}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#D8D1C7] bg-[#FAF9F7] hover:bg-[#F1EDE6] text-[#1B1815] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Abrir Agenda Virtual
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px]">
          <img
            src={HERO_WORKSHOP_IMAGE}
            alt="Artesã trabalhando em peças de cerâmica no Ateliê Lírio de Barro em Recife"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-6 sm:p-8">
            <div className="text-white space-y-1">
              <p className="text-xs text-white/80">
                Destaque da Comunidade · Cerâmica Utilitária
              </p>
              <p className="font-display text-lg font-medium">
                Ateliê Lírio de Barro — Bairro do Recife, PE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section id="catalogo-vitrine" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F2EFE9] p-1 rounded-lg">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#1B1815] shadow-xs'
                      : 'text-[#5C554E] hover:text-[#1B1815]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 bg-[#F2EFE9] p-1 rounded-lg">
              {STATUS_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === st
                      ? 'bg-white text-[#1B1815] shadow-xs'
                      : 'text-[#5C554E] hover:text-[#1B1815]'
                  }`}
                >
                  {st === 'Publicado' ? 'Pronta Entrega' : st}
                </button>
              ))}
            </div>

            <div className="relative min-w-[230px] flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-[#7D746B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar peça, artesão ou cidade..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
              />
            </div>
          </div>
        </div>

        {/* Product / Visual Feed Grid */}
        {visiblePosts.length === 0 ? (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-12 text-center space-y-3">
            <p className="font-display text-lg font-medium text-[#1B1815]">
              Nenhuma peça encontrada com esses filtros
            </p>
            <p className="text-sm text-[#5C554E]">
              Limpe os filtros de categoria ou pesquise por outro termo artesanal.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todas');
                setStatusFilter('Todos');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 rounded-lg bg-[#C84B20] text-white text-xs font-semibold hover:bg-[#A93C17] transition-colors"
            >
              Mostrar toda a vitrine
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visiblePosts.map((post) => {
              const isUnavailable = post.status === 'Esgotado';
              return (
                <article
                  key={post.id}
                  className="group bg-white border border-[#E5E0D8] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleOpenPost(post)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#C84B20]"
                    >
                      <MediaFrame
                        src={post.imageUrl}
                        alt={post.title}
                        illustrationKey={post.illustrationKey}
                        aspectClass="aspect-[4/3]"
                      />
                    </button>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7D746B]">
                        <span className="truncate">
                          {post.category} · {post.city}
                        </span>
                        <span
                          className={`font-medium whitespace-nowrap shrink-0 ${
                            post.status === 'Publicado'
                              ? 'text-[#15803D]'
                              : post.status === 'Sob Encomenda'
                              ? 'text-[#B45309]'
                              : 'text-[#7D746B]'
                          }`}
                        >
                          {post.status === 'Publicado'
                            ? 'Disponível'
                            : post.status}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenPost(post)}
                        className="block text-left w-full"
                      >
                        <h3 className="font-display text-lg font-semibold text-[#1B1815] leading-snug group-hover:text-[#C84B20] transition-colors">
                          {post.title}
                        </h3>
                      </button>

                      <p className="text-sm text-[#5C554E] line-clamp-2 leading-relaxed">
                        {post.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#F1EDE6] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProfile(post.artisanId)}
                        className="text-xs font-medium text-[#5C554E] hover:text-[#1B1815] underline-offset-4 hover:underline truncate"
                      >
                        Por {post.artisanName}
                      </button>
                      <span className="text-[15px] font-semibold text-[#1B1815] tabular-nums whitespace-nowrap shrink-0">
                        {formatBRL(post.price)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onToggleLike(post.id)}
                          aria-label={`Curtir ${post.title}`}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors py-1 ${
                            post.likedByMe
                              ? 'text-[#C84B20]'
                              : 'text-[#5C554E] hover:text-[#1B1815]'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              post.likedByMe ? 'fill-[#C84B20]' : ''
                            }`}
                          />
                          <span className="tabular-nums">{post.likes}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenPost(post)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C554E] hover:text-[#1B1815] transition-colors py-1"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span className="tabular-nums">
                            {post.comments.length}
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenPost(post)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isUnavailable
                            ? 'bg-[#F2EFE9] text-[#5C554E] hover:bg-[#E7E2D8]'
                            : 'bg-[#1B1815] text-white hover:bg-[#332E29]'
                        }`}
                      >
                        {isUnavailable ? 'Ver detalhes' : 'Encomendar'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Product / Post Detail, Comments & Direct Order Modal */}
      {syncedActivePost && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={syncedActivePost.title}
        >
          <div className="bg-white border border-[#E5E0D8] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 bg-[#F4F0EA] flex flex-col justify-between">
              <MediaFrame
                src={syncedActivePost.imageUrl}
                alt={syncedActivePost.title}
                illustrationKey={syncedActivePost.illustrationKey}
                aspectClass="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px]"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#7D746B]">
                    {syncedActivePost.category} · {syncedActivePost.city} ·{' '}
                    {syncedActivePost.status}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1B1815]">
                    {syncedActivePost.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Fechar detalhes"
                  className="p-2 rounded-lg text-[#5C554E] hover:bg-[#F2EFE9] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-baseline justify-between border-y border-[#F1EDE6] py-3">
                <span className="text-2xl font-semibold text-[#1B1815] tabular-nums">
                  {formatBRL(syncedActivePost.price)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    onInspectProfile(syncedActivePost.artisanId);
                  }}
                  className="text-sm font-medium text-[#C84B20] hover:underline"
                >
                  Ateliê: {syncedActivePost.artisanName}
                </button>
              </div>

              <div className="space-y-3 text-sm text-[#4A443E]">
                <p className="leading-relaxed">{syncedActivePost.description}</p>
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#5C554E]">
                  <div>
                    <span className="block text-[#7D746B]">Dimensões</span>
                    <span className="font-medium text-[#1B1815]">
                      {syncedActivePost.dimensions}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#7D746B]">Prazo médio</span>
                    <span className="font-medium text-[#1B1815] tabular-nums">
                      {syncedActivePost.productionDays} dias úteis
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[#7D746B]">Matéria-prima</span>
                    <span className="font-medium text-[#1B1815]">
                      {syncedActivePost.materials}
                    </span>
                  </div>
                </div>
              </div>

              {/* Owner Status Control */}
              {syncedActivePost.artisanId === currentUser.id && (
                <div className="p-3.5 bg-[#FAF9F7] border border-[#E5E0D8] rounded-lg space-y-2">
                  <p className="text-xs font-semibold text-[#1B1815]">
                    Controle de Status da Publicação
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        'Publicado',
                        'Sob Encomenda',
                        'Esgotado',
                        'Rascunho',
                      ] as PublicationStatus[]
                    ).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          onChangePostStatus(syncedActivePost.id, st)
                        }
                        className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                          syncedActivePost.status === st
                            ? 'bg-[#1B1815] text-white'
                            : 'bg-white border border-[#DED8CE] text-[#5C554E] hover:text-[#1B1815]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Order Registration Form */}
              {orderSubmitted ? (
                <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D]">
                    <Check className="w-4 h-4" />
                    Pedido registrado na Agenda Virtual
                  </div>
                  <p className="text-xs text-[#166534]">
                    Você pode acompanhar o andamento na aba Agenda ou conversar
                    diretamente com {syncedActivePost.artisanName}.
                  </p>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActivePost(null);
                        onNavigateTab('agenda');
                      }}
                      className="px-3 py-1.5 rounded-md bg-[#15803D] text-white text-xs font-semibold"
                    >
                      Ver na Agenda
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePost(null);
                        onOpenChatWithUser(
                          syncedActivePost.artisanId,
                          `Pedido · ${syncedActivePost.title}`
                        );
                      }}
                      className="px-3 py-1.5 rounded-md bg-white border border-[#BBF7D0] text-[#15803D] text-xs font-semibold"
                    >
                      Abrir Chat
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-medium text-[#5C554E] whitespace-nowrap">
                      Qtd:
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={orderQty}
                        onChange={(e) =>
                          setOrderQty(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="ml-2 w-16 px-2.5 py-1.5 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                      />
                    </label>
                    <input
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Observações (cor, tamanho, entrega)..."
                      className="flex-1 px-3 py-1.5 text-sm border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="submit"
                      disabled={syncedActivePost.status === 'Esgotado'}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] disabled:bg-[#D6CFC5] disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {syncedActivePost.status === 'Esgotado'
                        ? 'Peça Esgotada'
                        : `Registrar Encomenda (${formatBRL(
                            syncedActivePost.price * orderQty
                          )})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePost(null);
                        onOpenChatWithUser(
                          syncedActivePost.artisanId,
                          `Dúvida · ${syncedActivePost.title}`
                        );
                      }}
                      className="px-4 py-2.5 rounded-lg border border-[#DED8CE] hover:bg-[#FAF9F7] text-sm font-medium text-[#1B1815] whitespace-nowrap"
                    >
                      Conversar
                    </button>
                  </div>
                </form>
              )}

              {/* Comments Section */}
              <div className="pt-4 border-t border-[#F1EDE6] space-y-4">
                <h3 className="text-sm font-semibold text-[#1B1815]">
                  Comentários ({syncedActivePost.comments.length})
                </h3>

                {syncedActivePost.comments.length > 0 ? (
                  <ul className="space-y-3 max-h-44 overflow-y-auto pr-1">
                    {syncedActivePost.comments.map((c) => (
                      <li
                        key={c.id}
                        className="text-sm bg-[#FAF9F7] border border-[#EFECE6] rounded-lg p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs text-[#7D746B]">
                          <span className="font-semibold text-[#1B1815]">
                            {c.authorName} · {c.authorRole}
                          </span>
                          <span className="tabular-nums">{c.createdAt}</span>
                        </div>
                        <p className="text-[#4A443E]">{c.text}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#7D746B]">
                    Ainda sem comentários. Pergunte sobre acabamento ou prazos.
                  </p>
                )}

                <form onSubmit={handleCommentSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Escreva um comentário ou pergunta..."
                    className="flex-1 px-3 py-2 text-sm border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
                  />
                  <button
                    type="submit"
                    aria-label="Enviar comentário"
                    className="px-3.5 py-2 rounded-lg bg-[#1B1815] text-white hover:bg-[#332E29] transition-colors inline-flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Enviar
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
