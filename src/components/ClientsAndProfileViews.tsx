import React, { useState } from 'react';
import {
  LogOut,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import {
  ClientContact,
  CraftPost,
  OrderRecord,
  OrderStatus,
  PublicationStatus,
  SupplyItem,
  TutorialLesson,
  UserProfile,
  UserRole,
} from '../types/artlys';
import { AgendaView } from './AgendaView';
import { MediaFrame } from './MediaFrame';

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

/* ------------------------------------------------------------------ */
/* Meus Clientes + Agenda Virtual                                      */
/* ------------------------------------------------------------------ */
interface MeusClientesViewProps {
  clients: ClientContact[];
  orders: OrderRecord[];
  posts: CraftPost[];
  currentUser: UserProfile;
  onAddClient: (client: Omit<ClientContact, 'id'>) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdatePostStatus: (postId: string, status: PublicationStatus) => void;
  onOpenNewOrderModal: () => void;
  onOpenChatWithUser: (userId: string, contextLabel: string) => void;
}

export const MeusClientesView: React.FC<MeusClientesViewProps> = ({
  clients,
  orders,
  posts,
  currentUser,
  onAddClient,
  onUpdateOrderStatus,
  onUpdatePostStatus,
  onOpenNewOrderModal,
  onOpenChatWithUser,
}) => {
  const [showAddClient, setShowAddClient] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Recife, PE');
  const [roleTag, setRoleTag] = useState('Consumidor');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddClient({
      name: name.trim(),
      city: city.trim() || 'Recife, PE',
      roleTag,
      phone: phone.trim() || '(81) 99999-0000',
      notes: notes.trim() || 'Contato adicionado manualmente.',
    });
    setName('');
    setPhone('');
    setNotes('');
    setShowAddClient(false);
  };

  return (
    <div className="space-y-12">
      {/* Meus Clientes Directory */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#7D746B]">
              Relacionamento · Rede de Contatos
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#1B1815]">
              Meus Clientes e Parceiros
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowAddClient(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B1815] hover:bg-[#332E29] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Adicione mais um cliente
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {clients.map((client) => (
            <article
              key={client.id}
              className="bg-white border border-[#E5E0D8] rounded-xl p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#7D746B]">
                  {client.roleTag} · {client.city}
                </p>
                <h2 className="font-display text-lg font-semibold text-[#1B1815]">
                  {client.name}
                </h2>
                <p className="text-xs text-[#5C554E] leading-relaxed">
                  {client.notes}
                </p>
              </div>
              <div className="pt-3 border-t border-[#F1EDE6] flex items-center justify-between text-xs text-[#5C554E] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  {client.phone}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Integrated Agenda Virtual de Encomendas */}
      <AgendaView
        orders={orders}
        posts={posts}
        currentUser={currentUser}
        onUpdateOrderStatus={onUpdateOrderStatus}
        onUpdatePostStatus={onUpdatePostStatus}
        onOpenNewOrderModal={onOpenNewOrderModal}
        onOpenChatWithUser={onOpenChatWithUser}
      />

      {showAddClient && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Adicionar cliente"
        >
          <div className="bg-white border border-[#E5E0D8] rounded-xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#1B1815]">
                Adicionar Novo Cliente
              </h2>
              <button
                type="button"
                onClick={() => setShowAddClient(false)}
                className="p-1.5 rounded-lg text-[#5C554E] hover:bg-[#F2EFE9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4A443E]">
                  Nome completo ou empresa
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Mariana Albuquerque"
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#4A443E]">
                    Cidade / UF
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#4A443E]">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(81) 99999-0000"
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4A443E]">
                  Tipo de vínculo
                </label>
                <select
                  value={roleTag}
                  onChange={(e) => setRoleTag(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg bg-white"
                >
                  <option value="Consumidor">Consumidor</option>
                  <option value="Cliente comercial">Cliente comercial</option>
                  <option value="Artesã parceira">Artesã parceira</option>
                  <option value="Fornecedor">Fornecedor</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4A443E]">
                  Preferências / observações
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anotações de encomendas ou preferências..."
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddClient(false)}
                  className="px-4 py-2 rounded-lg border border-[#DED8CE] text-sm font-medium text-[#5C554E]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold"
                >
                  Salvar Cliente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Minhas Postagens                                                    */
/* ------------------------------------------------------------------ */
interface MyPostsViewProps {
  posts: CraftPost[];
  currentUser: UserProfile;
  onChangePostStatus: (postId: string, status: PublicationStatus) => void;
  onNewPostClick: () => void;
}

export const MyPostsView: React.FC<MyPostsViewProps> = ({
  posts,
  currentUser,
  onChangePostStatus,
  onNewPostClick,
}) => {
  const ownPosts = posts.filter((p) => p.artisanId === currentUser.id);
  const displayPosts = ownPosts.length > 0 ? ownPosts : posts;

  return (
    <div className="space-y-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#7D746B]">
            Gestão de Vitrine · {currentUser.name}
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#1B1815]">
            Minhas Postagens
          </h1>
        </div>
        <button
          type="button"
          onClick={onNewPostClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-xs font-semibold whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Nova Postagem
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <MediaFrame
                src={post.imageUrl}
                alt={post.title}
                illustrationKey={post.illustrationKey}
                aspectClass="aspect-[4/3]"
              />
              <div className="p-5 space-y-2">
                <p className="text-xs text-[#7D746B]">
                  {post.category} · {post.createdAt}
                </p>
                <h2 className="font-display text-lg font-semibold text-[#1B1815]">
                  {post.title}
                </h2>
                <p className="text-sm font-semibold text-[#1B1815] tabular-nums">
                  {formatBRL(post.price)}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[#F1EDE6] flex items-center justify-between gap-3">
              <span className="text-xs text-[#5C554E] tabular-nums">
                {post.likes} curtidas · {post.comments.length} coment.
              </span>
              <select
                aria-label={`Alterar status de ${post.title}`}
                value={post.status}
                onChange={(e) =>
                  onChangePostStatus(
                    post.id,
                    e.target.value as PublicationStatus
                  )
                }
                className="px-2.5 py-1.5 text-xs font-medium bg-[#FAF9F7] border border-[#DED8CE] rounded-md text-[#1B1815]"
              >
                <option value="Publicado">Publicado</option>
                <option value="Sob Encomenda">Sob Encomenda</option>
                <option value="Esgotado">Esgotado</option>
                <option value="Rascunho">Rascunho</option>
              </select>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Perfil Completo (Inline View)                                       */
/* ------------------------------------------------------------------ */
interface InlineProfileViewProps {
  profile: UserProfile;
  posts: CraftPost[];
  supplies: SupplyItem[];
  tutorials: TutorialLesson[];
  onEditInSettings: () => void;
  onOpenChat: (userId: string, contextLabel: string) => void;
}

export const InlineProfileView: React.FC<InlineProfileViewProps> = ({
  profile,
  posts,
  supplies,
  tutorials,
  onEditInSettings,
  onOpenChat,
}) => {
  const userPosts = posts.filter((p) => p.artisanId === profile.id);
  const userSupplies = supplies.filter((s) => s.supplierId === profile.id);
  const userTutorials = tutorials.filter((t) => t.instructorId === profile.id);

  return (
    <div className="space-y-8">
      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-medium text-[#7D746B]">
            {profile.roleLabel} · {profile.handle}
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#1B1815]">
            {profile.storeName
              ? `${profile.storeName} — ${profile.name}`
              : profile.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C554E]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {profile.city}
            </span>
            <span className="tabular-nums">
              {profile.followers ?? 120} seguidores
            </span>
            <span className="tabular-nums">
              {profile.yearsActive} anos de atuação
            </span>
            {profile.verified && (
              <span className="inline-flex items-center gap-1 text-[#15803D] font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                Perfil verificado
              </span>
            )}
          </div>
          <p className="text-sm text-[#4A443E] leading-relaxed pt-1">
            {profile.bio}
          </p>
          {profile.deliveryPolicy && (
            <p className="text-xs text-[#7D746B]">
              Envio e entrega: {profile.deliveryPolicy}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onEditInSettings}
            className="px-4 py-2 rounded-lg border border-[#DED8CE] hover:bg-[#FAF9F7] text-xs font-semibold text-[#1B1815]"
          >
            Editar / Trocar Conta
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenChat(
                profile.id,
                `Contato · ${profile.storeName ?? profile.name}`
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-xs font-semibold"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Abrir Mensagens
          </button>
        </div>
      </section>

      {userPosts.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#1B1815]">
            Peças Publicadas ({userPosts.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userPosts.map((p) => (
              <article
                key={p.id}
                className="bg-white border border-[#E5E0D8] rounded-xl overflow-hidden"
              >
                <MediaFrame
                  src={p.imageUrl}
                  alt={p.title}
                  illustrationKey={p.illustrationKey}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-4 space-y-1">
                  <p className="text-xs text-[#7D746B]">
                    {p.category} · {p.status}
                  </p>
                  <p className="font-display font-semibold text-[#1B1815]">
                    {p.title}
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-[#C84B20]">
                    {formatBRL(p.price)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {userSupplies.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#1B1815]">
            Catálogo Comercial de Insumos ({userSupplies.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userSupplies.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-[#E5E0D8] rounded-xl p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-[#7D746B]">
                    {s.category} · {s.stockStatus}
                  </p>
                  <p className="font-semibold text-[#1B1815]">{s.name}</p>
                </div>
                <span className="font-semibold text-[#1B1815] tabular-nums shrink-0">
                  {formatBRL(s.unitPrice)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {userTutorials.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#1B1815]">
            Vídeoaulas e Tutoriais ({userTutorials.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userTutorials.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-[#E5E0D8] rounded-xl p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-[#7D746B]">
                    {t.category} · {t.level} · {t.durationTotal}
                  </p>
                  <p className="font-semibold text-[#1B1815]">{t.title}</p>
                </div>
                <span className="text-xs font-semibold text-[#15803D] shrink-0">
                  {t.access === 'Gratuito'
                    ? 'Gratuito'
                    : formatBRL(t.price ?? 0)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Configurações (Role Switcher, Onboarding/Login Trigger, Reset)      */
/* ------------------------------------------------------------------ */
interface SettingsViewProps {
  currentUser: UserProfile;
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  onOpenAuthFlow: () => void;
  onResetDemo: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  currentUser,
  currentRole,
  onChangeRole,
  onOpenAuthFlow,
  onResetDemo,
}) => {
  return (
    <div className="max-w-3xl space-y-8">
      <section className="pb-5 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium text-[#7D746B]">
          Preferências da Conta
        </p>
        <h1 className="font-display text-3xl font-semibold text-[#1B1815] mt-1">
          Configurações
        </h1>
      </section>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[#1B1815]">
            Perfil Ativo na Demonstração
          </h2>
          <p className="text-sm text-[#5C554E]">
            Alterne entre os papéis da plataforma Artilys para experimentar a
            experiência completa de cada usuário.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(
            [
              { role: 'artesao', label: 'Artesão' },
              { role: 'consumidor', label: 'Consumidor' },
              { role: 'fornecedor', label: 'Fornecedor' },
              { role: 'instrutor', label: 'Instrutor' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.role}
              type="button"
              onClick={() => onChangeRole(opt.role)}
              className={`px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                currentRole === opt.role
                  ? 'bg-[#C84B20] border-[#C84B20] text-white'
                  : 'bg-[#FAF9F7] border-[#DED8CE] text-[#1B1815] hover:border-[#C84B20]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              {opt.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-[#7D746B]">
          Conectado agora como <strong>{currentUser.name}</strong> (
          {currentUser.roleLabel} · {currentUser.city}).
        </p>
      </section>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[#1B1815]">
            Telas de Login e Cadastro em 3 Etapas
          </h2>
          <p className="text-sm text-[#5C554E]">
            Abra o fluxo completo de entrada e criação de conta (Conta →
            Endereço → Perfil) para testar um novo cadastro.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAuthFlow}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B1815] hover:bg-[#332E29] text-white text-xs font-semibold whitespace-nowrap shrink-0"
        >
          <LogOut className="w-4 h-4" />
          Abrir Login / Cadastro
        </button>
      </section>

      <section className="bg-white border border-[#E5E0D8] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[#1B1815]">
            Dados de Demonstração
          </h2>
          <p className="text-sm text-[#5C554E]">
            Restaure todas as postagens, encomendas, clientes, insumos e
            conversas originais.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDemo}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DED8CE] hover:bg-[#FAF9F7] text-xs font-semibold text-[#1B1815] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Restaurar Dados
        </button>
      </section>
    </div>
  );
};
