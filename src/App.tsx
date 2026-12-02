import React, { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  Home,
  LayoutGrid,
  LogIn,
  Menu,
  MessageCircle,
  Plus,
  Search,
  Settings,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import {
  ChatThread,
  ClientContact,
  CraftPost,
  OrderRecord,
  OrderStatus,
  PublicationStatus,
  SidebarTab,
  SupplyItem,
  TutorialLesson,
  UserProfile,
  UserRole,
} from './types/artlys';
import {
  SEED_CLIENTS,
  SEED_ORDERS,
  SEED_POSTS,
  SEED_PROFILES,
  SEED_SUPPLIES,
  SEED_THREADS,
  SEED_TUTORIALS,
} from './data/seedData';
import { ArtilysLogo } from './components/ArtilysLogo';
import { CasaFeedView } from './components/CasaFeedView';
import { VitrineView } from './components/VitrineView';
import { InsumosView } from './components/InsumosView';
import { TutoriaisView } from './components/TutoriaisView';
import { MensagensView } from './components/MensagensView';
import {
  InlineProfileView,
  MeusClientesView,
  MyPostsView,
  SettingsView,
} from './components/ClientsAndProfileViews';
import { ProfileModal, PublishModal } from './components/Modals';
import { AuthOnboardingView } from './components/AuthOnboardingView';

const STORAGE_KEY = 'artilys_platform_state_v2';

interface PersistedState {
  role: UserRole;
  profiles: UserProfile[];
  clients: ClientContact[];
  posts: CraftPost[];
  supplies: SupplyItem[];
  tutorials: TutorialLesson[];
  orders: OrderRecord[];
  threads: ChatThread[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (
        parsed.posts &&
        parsed.supplies &&
        parsed.tutorials &&
        parsed.orders &&
        parsed.threads &&
        parsed.profiles &&
        parsed.clients
      ) {
        return {
          role: parsed.role ?? 'artesao',
          profiles: parsed.profiles,
          clients: parsed.clients,
          posts: parsed.posts,
          supplies: parsed.supplies,
          tutorials: parsed.tutorials,
          orders: parsed.orders,
          threads: parsed.threads,
        };
      }
    }
  } catch {
    // Fallback to seed state
  }
  return {
    role: 'artesao',
    profiles: SEED_PROFILES,
    clients: SEED_CLIENTS,
    posts: SEED_POSTS,
    supplies: SEED_SUPPLIES,
    tutorials: SEED_TUTORIALS,
    orders: SEED_ORDERS,
    threads: SEED_THREADS,
  };
}

const NAV_ITEMS: Array<{
  id: SidebarTab;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'casa', label: 'Casa', Icon: Home },
  { id: 'pesquisa', label: 'Pesquisa', Icon: Search },
  { id: 'mensagens', label: 'Mensagens', Icon: MessageCircle },
  { id: 'clientes', label: 'Meus Clientes', Icon: Users },
  { id: 'postagens', label: 'Minhas Postagens', Icon: FileText },
  { id: 'produtos', label: 'Meus Produtos', Icon: LayoutGrid },
  { id: 'perfil', label: 'Perfil', Icon: UserCircle },
];

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());

  const [showAuthFlow, setShowAuthFlow] = useState(false);
  const [activeTab, setActiveTab] = useState<SidebarTab>('casa');
  const [pesquisaSubTab, setPesquisaSubTab] = useState<
    'vitrine' | 'insumos' | 'tutoriais'
  >('vitrine');
  const [produtosSubTab, setProdutosSubTab] = useState<
    'vitrine' | 'insumos' | 'tutoriais'
  >('insumos');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [currentRole, setCurrentRole] = useState<UserRole>(initial.role);
  const [profiles, setProfiles] = useState<UserProfile[]>(initial.profiles);
  const [clients, setClients] = useState<ClientContact[]>(initial.clients);
  const [posts, setPosts] = useState<CraftPost[]>(initial.posts);
  const [supplies, setSupplies] = useState<SupplyItem[]>(initial.supplies);
  const [tutorials, setTutorials] = useState<TutorialLesson[]>(initial.tutorials);
  const [orders, setOrders] = useState<OrderRecord[]>(initial.orders);
  const [threads, setThreads] = useState<ChatThread[]>(initial.threads);
  const [activeThreadId, setActiveThreadId] = useState<string>(
    initial.threads[0]?.id ?? 'thr-1'
  );

  const [inspectedProfileId, setInspectedProfileId] = useState<string | null>(
    null
  );
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [publishMode, setPublishMode] = useState<
    'produto' | 'insumo' | 'tutorial' | 'encomenda'
  >('produto');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const state: PersistedState = {
        role: currentRole,
        profiles,
        clients,
        posts,
        supplies,
        tutorials,
        orders,
        threads,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [currentRole, profiles, clients, posts, supplies, tutorials, orders, threads]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const currentUser: UserProfile = useMemo(() => {
    return (
      profiles.find((p) => p.role === currentRole) ?? profiles[0]
    );
  }, [profiles, currentRole]);

  const inspectedProfile = useMemo(() => {
    if (!inspectedProfileId) return null;
    return profiles.find((p) => p.id === inspectedProfileId) ?? null;
  }, [profiles, inspectedProfileId]);

  const totalUnread = useMemo(
    () => threads.reduce((acc, t) => acc + t.unreadCount, 0),
    [threads]
  );

  // Handlers
  const handleToggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likedByMe: !post.likedByMe,
              likes: post.likedByMe ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleToggleSave = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, savedByMe: !post.savedByMe } : post
      )
    );
  };

  const handleToggleFollow = (profileId: string) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === profileId
          ? {
              ...p,
              following: !p.following,
              followers: (p.followers ?? 100) + (p.following ? -1 : 1),
            }
          : p
      )
    );
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `com-${Date.now()}`,
                  authorId: currentUser.id,
                  authorName: currentUser.name,
                  authorRoleInitial: currentUser.roleLabel[0]?.toUpperCase() ?? 'M',
                  authorRole: currentUser.roleLabel,
                  text,
                  createdAt: '02 de dezembro de 2026',
                  likes: 0,
                  likedByMe: false,
                },
              ],
            }
          : post
      )
    );
  };

  const handleToggleCommentLike = (postId: string, commentId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((c) =>
                c.id === commentId
                  ? {
                      ...c,
                      likedByMe: !c.likedByMe,
                      likes: c.likedByMe ? Math.max(0, c.likes - 1) : c.likes + 1,
                    }
                  : c
              ),
            }
          : post
      )
    );
  };

  const handleChangePostStatus = (
    postId: string,
    status: PublicationStatus
  ) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, status } : p))
    );
    showToast(`Status da publicação atualizado para "${status}".`);
  };

  const handleCreateOrderFromPost = (
    post: CraftPost,
    quantity: number,
    notes: string
  ) => {
    const nextNum = 205 + orders.length;
    const due = new Date();
    due.setDate(due.getDate() + post.productionDays);
    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      code: `ART-${nextNum}`,
      pieceTitle: post.title,
      craftPostId: post.id,
      clientName:
        currentUser.role === 'consumidor'
          ? currentUser.name
          : 'Cliente via Vitrine',
      artisanId: post.artisanId,
      artisanName: post.artisanName,
      quantity,
      totalPrice: post.price * quantity,
      dueDate: due.toISOString().slice(0, 10),
      status: 'Orçamento',
      notes: notes || 'Pedido registrado diretamente pela Artilys.',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Encomenda #${newOrder.code} registrada em Meus Clientes / Agenda.`);
  };

  const handleOpenChatWithUser = (
    userId: string,
    contextLabel: string,
    initialDraftMessage?: string
  ) => {
    const existing = threads.find((t) => t.participantId === userId);
    if (existing) {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === existing.id
            ? {
                ...t,
                contextLabel,
                unreadCount: 0,
                messages: initialDraftMessage
                  ? [
                      ...t.messages,
                      {
                        id: `msg-${Date.now()}`,
                        senderId: currentUser.id,
                        senderName: currentUser.name,
                        text: initialDraftMessage,
                        timestamp: 'Agora',
                      },
                    ]
                  : t.messages,
              }
            : t
        )
      );
      setActiveThreadId(existing.id);
      setActiveTab('mensagens');
      return;
    }

    const target = profiles.find((p) => p.id === userId) ?? profiles[0];
    const newThread: ChatThread = {
      id: `thr-${Date.now()}`,
      participantId: target.id,
      participantName: target.storeName ?? target.name,
      participantRole: target.roleLabel,
      participantCity: target.city,
      contextLabel,
      unreadCount: 0,
      messages: initialDraftMessage
        ? [
            {
              id: `msg-${Date.now()}`,
              senderId: currentUser.id,
              senderName: currentUser.name,
              text: initialDraftMessage,
              timestamp: 'Agora',
            },
          ]
        : [],
    };
    setThreads((prev) => [newThread, ...prev]);
    setActiveThreadId(newThread.id);
    setActiveTab('mensagens');
  };

  const handleRequestQuote = (supply: SupplyItem) => {
    handleOpenChatWithUser(
      supply.supplierId,
      `Cotação · ${supply.name}`,
      `Olá! Gostaria de solicitar uma cotação para "${supply.name}" (mínimo ${supply.minOrder} un.).`
    );
    showToast('Solicitação enviada para o chat do fornecedor.');
  };

  const handleToggleStockStatus = (supplyId: string) => {
    setSupplies((prev) =>
      prev.map((s) => {
        if (s.id !== supplyId) return s;
        const next: SupplyItem['stockStatus'] =
          s.stockStatus === 'Em estoque'
            ? 'Baixo estoque'
            : s.stockStatus === 'Baixo estoque'
            ? 'Sob consulta'
            : 'Em estoque';
        return { ...s, stockStatus: next };
      })
    );
  };

  const handleUnlockTutorial = (tutorialId: string) => {
    setTutorials((prev) =>
      prev.map((t) => (t.id === tutorialId ? { ...t, unlocked: true } : t))
    );
    showToast('Acesso ao tutorial liberado.');
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Encomenda atualizada para "${status}".`);
  };

  const handleSelectThread = (threadId: string) => {
    setActiveThreadId(threadId);
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t))
    );
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderId: currentUser.id,
                  senderName: currentUser.name,
                  text,
                  timestamp: hhmm,
                },
              ],
            }
          : t
      )
    );
  };

  const handleAddClient = (client: Omit<ClientContact, 'id'>) => {
    setClients((prev) => [{ ...client, id: `cli-${Date.now()}` }, ...prev]);
    showToast(`${client.name} adicionado em Meus Clientes.`);
  };

  const openPublishModal = (
    preferredMode?: 'produto' | 'insumo' | 'tutorial' | 'encomenda'
  ) => {
    if (preferredMode) {
      setPublishMode(preferredMode);
    } else if (
      (activeTab === 'pesquisa' && pesquisaSubTab === 'insumos') ||
      (activeTab === 'produtos' && currentRole === 'fornecedor')
    ) {
      setPublishMode('insumo');
    } else if (
      (activeTab === 'pesquisa' && pesquisaSubTab === 'tutoriais') ||
      currentRole === 'instrutor'
    ) {
      setPublishMode('tutorial');
    } else if (activeTab === 'clientes') {
      setPublishMode('encomenda');
    } else {
      setPublishMode('produto');
    }
    setPublishModalOpen(true);
  };

  const handleCreatePost = (
    post: Omit<
      CraftPost,
      'id' | 'likes' | 'likedByMe' | 'comments' | 'createdAt'
    >
  ) => {
    const created: CraftPost = {
      ...post,
      id: `post-${Date.now()}`,
      likes: 0,
      likedByMe: false,
      savedByMe: false,
      comments: [],
      createdAt: '02 de dezembro de 2026',
    };
    setPosts((prev) => [created, ...prev]);
    setActiveTab('casa');
    showToast('Publicação adicionada ao feed.');
  };

  const handleCreateSupply = (supply: Omit<SupplyItem, 'id'>) => {
    setSupplies((prev) => [{ ...supply, id: `sup-${Date.now()}` }, ...prev]);
    setActiveTab('pesquisa');
    setPesquisaSubTab('insumos');
    showToast('Insumo adicionado ao catálogo.');
  };

  const handleCreateTutorial = (tutorial: Omit<TutorialLesson, 'id'>) => {
    setTutorials((prev) => [
      { ...tutorial, id: `tut-${Date.now()}` },
      ...prev,
    ]);
    setActiveTab('pesquisa');
    setPesquisaSubTab('tutoriais');
    showToast('Tutorial publicado.');
  };

  const handleCreateOrder = (
    order: Omit<OrderRecord, 'id' | 'code' | 'createdAt'>
  ) => {
    const nextNum = 205 + orders.length;
    const created: OrderRecord = {
      ...order,
      id: `ord-${Date.now()}`,
      code: `ART-${nextNum}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [created, ...prev]);
    setActiveTab('clientes');
    showToast(`Encomenda #${created.code} salva na Agenda.`);
  };

  const handleResetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfiles(SEED_PROFILES);
    setClients(SEED_CLIENTS);
    setPosts(SEED_POSTS);
    setSupplies(SEED_SUPPLIES);
    setTutorials(SEED_TUTORIALS);
    setOrders(SEED_ORDERS);
    setThreads(SEED_THREADS);
    showToast('Dados iniciais restaurados.');
  };

  if (showAuthFlow) {
    return (
      <AuthOnboardingView
        onCompleteLogin={(role) => {
          setCurrentRole(role);
          setShowAuthFlow(false);
          setActiveTab('casa');
        }}
        onCompleteSignup={(newProfile) => {
          setProfiles((prev) => [
            newProfile,
            ...prev.filter((p) => p.role !== newProfile.role),
          ]);
          setCurrentRole(newProfile.role);
        }}
        onCancelToApp={() => setShowAuthFlow(false)}
      />
    );
  }

  return (
    <div className="min-h-screen flex bg-[#FAF9F7] text-[#1B1815]">
      {/* Left Sidebar Navigation (matching Figma Sidebar Structure in Espresso-Terracotta Palette) */}
      <aside className="hidden lg:flex lg:w-[256px] lg:shrink-0 bg-[#241E1B] text-[#FAF9F7] flex-col justify-between sticky top-0 h-screen">
        <div>
          {/* Top Brand Zone inside Sidebar */}
          <div className="bg-[#1B1614] px-6 py-5 border-b border-[#342B26]">
            <button
              type="button"
              onClick={() => setActiveTab('casa')}
              className="focus-visible:outline-2 focus-visible:outline-[#F37141]"
            >
              <ArtilysLogo variant="dark" size="md" />
            </button>
          </div>

          {/* Primary Sidebar Menu */}
          <nav aria-label="Menu principal" className="py-6 pl-4 space-y-1.5">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-l-full text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#FAF9F7] text-[#1B1815] font-semibold'
                      : 'text-[#E8E1D9] hover:bg-[#322925] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        active ? 'text-[#C84B20]' : 'text-[#E8E1D9]'
                      }`}
                    />
                    <span>{label}</span>
                  </span>
                  {id === 'mensagens' && totalUnread > 0 && (
                    <span
                      className={`mr-3 text-xs tabular-nums font-semibold ${
                        active ? 'text-[#C84B20]' : 'text-[#F37141]'
                      }`}
                    >
                      {totalUnread}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Pinned Settings */}
        <div className="py-5 pl-4 border-t border-[#342B26]">
          <button
            type="button"
            onClick={() => setActiveTab('configuracoes')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-l-full text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'configuracoes'
                ? 'bg-[#FAF9F7] text-[#1B1815] font-semibold'
                : 'text-[#E8E1D9] hover:bg-[#322925] hover:text-white'
            }`}
          >
            <Settings
              className={`w-5 h-5 shrink-0 ${
                activeTab === 'configuracoes'
                  ? 'text-[#C84B20]'
                  : 'text-[#E8E1D9]'
              }`}
            />
            <span>Configurações</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Contextual Top Bar */}
        <header className="sticky top-0 z-30 bg-[#FAF9F7]/95 backdrop-blur-xs border-b border-[#E5E0D8] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu"
              className="lg:hidden p-2 rounded-lg text-[#1B1815] hover:bg-[#EFECE6]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="lg:hidden">
              <ArtilysLogo variant="light" size="sm" />
            </div>

            <div className="hidden lg:flex items-center gap-2 text-xs text-[#5C554E]">
              <span className="font-semibold text-[#1B1815]">
                {currentUser.storeName ?? currentUser.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentUser.roleLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{currentUser.city}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowAuthFlow(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DED8CE] bg-white hover:bg-[#F3EFE8] text-xs font-medium text-[#1B1815] whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5 text-[#C84B20]" />
              Login / Cadastro
            </button>
            <button
              type="button"
              onClick={() => openPublishModal()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Publicar
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/45"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-64 max-w-[80vw] bg-[#241E1B] text-[#FAF9F7] flex flex-col justify-between p-4">
              <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                  <ArtilysLogo variant="dark" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-[#E8E1D9]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {NAV_ITEMS.map(({ id, label, Icon }) => {
                    const active = activeTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setActiveTab(id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                          active
                            ? 'bg-[#FAF9F7] text-[#1B1815]'
                            : 'text-[#E8E1D9]'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            active ? 'text-[#C84B20]' : 'text-[#E8E1D9]'
                          }`}
                        />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('configuracoes');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#E8E1D9] border-t border-[#342B26] pt-4"
              >
                <Settings className="w-4 h-4" />
                <span>Configurações</span>
              </button>
            </div>
          </div>
        )}

        {/* Active View Content */}
        <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-8 py-8">
          {activeTab === 'casa' && (
            <CasaFeedView
              posts={posts}
              clients={clients}
              profiles={profiles}
              currentUser={currentUser}
              onToggleLike={handleToggleLike}
              onToggleSave={handleToggleSave}
              onToggleFollow={handleToggleFollow}
              onAddComment={handleAddComment}
              onToggleCommentLike={handleToggleCommentLike}
              onOpenChatWithUser={(uid, ctx) =>
                handleOpenChatWithUser(uid, ctx)
              }
              onCreateOrderFromPost={handleCreateOrderFromPost}
              onInspectProfile={(uid) => setInspectedProfileId(uid)}
              onAddClientClick={() => setActiveTab('clientes')}
              onNewPostClick={() => openPublishModal('produto')}
            />
          )}

          {activeTab === 'pesquisa' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-1.5 bg-[#EFECE6] p-1 rounded-lg w-fit">
                {(
                  [
                    ['vitrine', 'Vitrine de Peças'],
                    ['insumos', 'Insumos & Fornecedores'],
                    ['tutoriais', 'Tutoriais & Aulas'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPesquisaSubTab(key)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      pesquisaSubTab === key
                        ? 'bg-white text-[#1B1815] shadow-xs'
                        : 'text-[#5C554E] hover:text-[#1B1815]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {pesquisaSubTab === 'vitrine' && (
                <VitrineView
                  posts={posts}
                  currentUser={currentUser}
                  onToggleLike={handleToggleLike}
                  onAddComment={handleAddComment}
                  onCreateOrderFromPost={handleCreateOrderFromPost}
                  onOpenChatWithUser={(uid, ctx) =>
                    handleOpenChatWithUser(uid, ctx)
                  }
                  onInspectProfile={(uid) => setInspectedProfileId(uid)}
                  onChangePostStatus={handleChangePostStatus}
                  onNavigateTab={(tab) => {
                    if (tab === 'agenda') setActiveTab('clientes');
                    else setPesquisaSubTab(tab);
                  }}
                />
              )}

              {pesquisaSubTab === 'insumos' && (
                <InsumosView
                  supplies={supplies}
                  currentUser={currentUser}
                  onRequestQuote={handleRequestQuote}
                  onInspectProfile={(uid) => setInspectedProfileId(uid)}
                  onToggleStockStatus={handleToggleStockStatus}
                />
              )}

              {pesquisaSubTab === 'tutoriais' && (
                <TutoriaisView
                  tutorials={tutorials}
                  onUnlockTutorial={handleUnlockTutorial}
                  onInspectProfile={(uid) => setInspectedProfileId(uid)}
                  onOpenChatWithUser={(uid, ctx) =>
                    handleOpenChatWithUser(uid, ctx)
                  }
                />
              )}
            </div>
          )}

          {activeTab === 'mensagens' && (
            <MensagensView
              threads={threads}
              activeThreadId={activeThreadId}
              currentUser={currentUser}
              onSelectThread={handleSelectThread}
              onSendMessage={handleSendMessage}
              onInspectProfile={(uid) => setInspectedProfileId(uid)}
            />
          )}

          {activeTab === 'clientes' && (
            <MeusClientesView
              clients={clients}
              orders={orders}
              posts={posts}
              currentUser={currentUser}
              onAddClient={handleAddClient}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onUpdatePostStatus={handleChangePostStatus}
              onOpenNewOrderModal={() => openPublishModal('encomenda')}
              onOpenChatWithUser={(uid, ctx) =>
                handleOpenChatWithUser(uid, ctx)
              }
            />
          )}

          {activeTab === 'postagens' && (
            <MyPostsView
              posts={posts}
              currentUser={currentUser}
              onChangePostStatus={handleChangePostStatus}
              onNewPostClick={() => openPublishModal('produto')}
            />
          )}

          {activeTab === 'produtos' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 bg-[#EFECE6] p-1 rounded-lg">
                  {(
                    [
                      ['insumos', 'Catálogo de Insumos'],
                      ['vitrine', 'Catálogo de Peças'],
                      ['tutoriais', 'Aulas e Tutoriais'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProdutosSubTab(key)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        produtosSubTab === key
                          ? 'bg-white text-[#1B1815] shadow-xs'
                          : 'text-[#5C554E] hover:text-[#1B1815]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {produtosSubTab === 'insumos' && (
                <InsumosView
                  supplies={supplies}
                  currentUser={currentUser}
                  onRequestQuote={handleRequestQuote}
                  onInspectProfile={(uid) => setInspectedProfileId(uid)}
                  onToggleStockStatus={handleToggleStockStatus}
                />
              )}
              {produtosSubTab === 'vitrine' && (
                <VitrineView
                  posts={posts}
                  currentUser={currentUser}
                  onToggleLike={handleToggleLike}
                  onAddComment={handleAddComment}
                  onCreateOrderFromPost={handleCreateOrderFromPost}
                  onOpenChatWithUser={(uid, ctx) =>
                    handleOpenChatWithUser(uid, ctx)
                  }
                  onInspectProfile={(uid) => setInspectedProfileId(uid)}
                  onChangePostStatus={handleChangePostStatus}
                  onNavigateTab={(tab) => {
                    if (tab === 'agenda') setActiveTab('clientes');
                    else setProdutosSubTab(tab);
                  }}
                />
              )}
              {produtosSubTab === 'tutoriais' && (
                <TutoriaisView
                  tutorials={tutorials}
                  onUnlockTutorial={handleUnlockTutorial}
                  onInspectProfile={(uid) => setInspectedProfileId(uid)}
                  onOpenChatWithUser={(uid, ctx) =>
                    handleOpenChatWithUser(uid, ctx)
                  }
                />
              )}
            </div>
          )}

          {activeTab === 'perfil' && (
            <InlineProfileView
              profile={currentUser}
              posts={posts}
              supplies={supplies}
              tutorials={tutorials}
              onEditInSettings={() => setActiveTab('configuracoes')}
              onOpenChat={(uid, ctx) => handleOpenChatWithUser(uid, ctx)}
            />
          )}

          {activeTab === 'configuracoes' && (
            <SettingsView
              currentUser={currentUser}
              currentRole={currentRole}
              onChangeRole={(role) => {
                setCurrentRole(role);
                showToast(`Visualizando como ${role}.`);
              }}
              onOpenAuthFlow={() => setShowAuthFlow(true)}
              onResetDemo={handleResetDemoData}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <ProfileModal
        profile={inspectedProfile}
        posts={posts}
        supplies={supplies}
        tutorials={tutorials}
        onClose={() => setInspectedProfileId(null)}
        onStartChat={(uid, ctx) => handleOpenChatWithUser(uid, ctx)}
      />

      <PublishModal
        open={publishModalOpen}
        initialMode={publishMode}
        currentUser={currentUser}
        onClose={() => setPublishModalOpen(false)}
        onCreatePost={handleCreatePost}
        onCreateSupply={handleCreateSupply}
        onCreateTutorial={handleCreateTutorial}
        onCreateOrder={handleCreateOrder}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1B1815] text-white px-4 py-3 rounded-lg shadow-lg text-xs font-medium"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
