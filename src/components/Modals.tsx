import React, { useState } from 'react';
import { Check, MapPin, MessageSquare, ShieldCheck, X } from 'lucide-react';
import {
  CraftCategory,
  CraftPost,
  OrderRecord,
  PublicationStatus,
  SupplyItem,
  TutorialAccess,
  TutorialLesson,
  TutorialLevel,
  UserProfile,
} from '../types/artlys';

interface ProfileModalProps {
  profile: UserProfile | null;
  posts: CraftPost[];
  supplies: SupplyItem[];
  tutorials: TutorialLesson[];
  onClose: () => void;
  onStartChat: (userId: string, contextLabel: string) => void;
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  posts,
  supplies,
  tutorials,
  onClose,
  onStartChat,
}) => {
  if (!profile) return null;

  const userPosts = posts.filter((p) => p.artisanId === profile.id);
  const userSupplies = supplies.filter((s) => s.supplierId === profile.id);
  const userTutorials = tutorials.filter((t) => t.instructorId === profile.id);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Perfil de ${profile.name}`}
    >
      <div className="bg-white border border-[#E5E0D8] rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#7D746B]">
              {profile.role === 'artesao'
                ? 'Perfil de Loja Artesanal'
                : profile.role === 'fornecedor'
                ? 'Perfil Comercial de Fornecedor'
                : profile.role === 'instrutor'
                ? 'Perfil de Instrutor'
                : 'Perfil de Consumidor'}{' '}
              · {profile.handle}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1B1815]">
              {profile.storeName ? `${profile.storeName} (${profile.name})` : profile.name}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C554E]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {profile.city}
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
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar perfil"
            className="p-2 rounded-lg text-[#5C554E] hover:bg-[#F2EFE9]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 bg-[#FAF9F7] border border-[#E5E0D8] rounded-lg space-y-2 text-sm">
          <p className="font-medium text-[#1B1815]">{profile.specialty}</p>
          <p className="text-[#5C554E] leading-relaxed">{profile.bio}</p>
          {profile.deliveryPolicy && (
            <p className="text-xs text-[#7D746B] pt-1 border-t border-[#E5E0D8]">
              Entrega e retirada: {profile.deliveryPolicy}
            </p>
          )}
        </div>

        {userPosts.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#7D746B] uppercase tracking-wider">
              Catálogo na Vitrine ({userPosts.length})
            </h3>
            <div className="divide-y divide-[#F1EDE6] border border-[#E5E0D8] rounded-lg">
              {userPosts.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#1B1815]">{p.title}</p>
                    <p className="text-xs text-[#7D746B]">
                      {p.category} · {p.status}
                    </p>
                  </div>
                  <span className="font-semibold text-[#1B1815] tabular-nums">
                    {formatBRL(p.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {userSupplies.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#7D746B] uppercase tracking-wider">
              Insumos Fornecidos ({userSupplies.length})
            </h3>
            <div className="divide-y divide-[#F1EDE6] border border-[#E5E0D8] rounded-lg">
              {userSupplies.map((s) => (
                <div
                  key={s.id}
                  className="p-3.5 flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#1B1815]">{s.name}</p>
                    <p className="text-xs text-[#7D746B]">
                      {s.stockStatus} · Pedido mín. {s.minOrder} un.
                    </p>
                  </div>
                  <span className="font-semibold text-[#1B1815] tabular-nums">
                    {formatBRL(s.unitPrice)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {userTutorials.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#7D746B] uppercase tracking-wider">
              Tutoriais Publicados ({userTutorials.length})
            </h3>
            <div className="divide-y divide-[#F1EDE6] border border-[#E5E0D8] rounded-lg">
              {userTutorials.map((t) => (
                <div
                  key={t.id}
                  className="p-3.5 flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#1B1815]">{t.title}</p>
                    <p className="text-xs text-[#7D746B]">
                      {t.level} · {t.durationTotal}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#15803D]">
                    {t.access === 'Gratuito' ? 'Gratuito' : formatBRL(t.price ?? 0)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#DED8CE] text-sm font-medium text-[#5C554E] hover:text-[#1B1815]"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartChat(profile.id, `Contato · ${profile.storeName ?? profile.name}`);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Enviar Mensagem
          </button>
        </div>
      </div>
    </div>
  );
};

interface PublishModalProps {
  open: boolean;
  initialMode: 'produto' | 'insumo' | 'tutorial' | 'encomenda';
  currentUser: UserProfile;
  onClose: () => void;
  onCreatePost: (post: Omit<CraftPost, 'id' | 'likes' | 'likedByMe' | 'comments' | 'createdAt'>) => void;
  onCreateSupply: (supply: Omit<SupplyItem, 'id'>) => void;
  onCreateTutorial: (tutorial: Omit<TutorialLesson, 'id'>) => void;
  onCreateOrder: (order: Omit<OrderRecord, 'id' | 'code' | 'createdAt'>) => void;
}

export const PublishModal: React.FC<PublishModalProps> = ({
  open,
  initialMode,
  currentUser,
  onClose,
  onCreatePost,
  onCreateSupply,
  onCreateTutorial,
  onCreateOrder,
}) => {
  const [mode, setMode] = useState<'produto' | 'insumo' | 'tutorial' | 'encomenda'>(
    initialMode
  );

  // Produto fields
  const [pTitle, setPTitle] = useState('');
  const [pCategory, setPCategory] = useState<Exclude<CraftCategory, 'Matéria-Prima'>>('Cerâmica');
  const [pPrice, setPPrice] = useState('180');
  const [pStatus, setPStatus] = useState<PublicationStatus>('Publicado');
  const [pDesc, setPDesc] = useState('');
  const [pMaterials, setPMaterials] = useState('Argila grés natural e engobe');

  // Insumo fields
  const [sName, setSName] = useState('');
  const [sCategory, setSCategory] = useState('Fios & Têxteis');
  const [sPrice, setSPrice] = useState('45');
  const [sUnit, setSUnit] = useState('rolo 100 m');
  const [sMin, setSMin] = useState('2');
  const [sDesc, setSDesc] = useState('');

  // Tutorial fields
  const [tTitle, setTTitle] = useState('');
  const [tCat, setTCat] = useState('Cerâmica');
  const [tLevel, setTLevel] = useState<TutorialLevel>('Iniciante');
  const [tAccess, setTAccess] = useState<TutorialAccess>('Gratuito');
  const [tPrice, setTPrice] = useState('45');
  const [tSummary, setTSummary] = useState('');

  // Encomenda fields
  const [oPiece, setOPiece] = useState('');
  const [oClient, setOClient] = useState('');
  const [oQty, setOQty] = useState('1');
  const [oTotal, setOTotal] = useState('240');
  const [oDue, setODue] = useState('2026-12-15');
  const [oNotes, setONotes] = useState('');

  React.useEffect(() => {
    if (open) {
      setMode(initialMode);
    }
  }, [open, initialMode]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'produto') {
      if (!pTitle.trim()) return;
      onCreatePost({
        title: pTitle.trim(),
        description:
          pDesc.trim() ||
          'Peça artesanal produzida em pequena escala com acabamento manual.',
        category: pCategory,
        price: Math.max(1, Number(pPrice) || 100),
        status: pStatus,
        artisanId: currentUser.id,
        artisanName: currentUser.name,
        artisanRoleLabel: currentUser.roleLabel,
        city: currentUser.city,
        dimensions: 'Sob consulta',
        materials: pMaterials.trim() || 'Matéria-prima natural',
        productionDays: 7,
        illustrationKey:
          pCategory === 'Xilogravura'
            ? 'xilo'
            : pCategory === 'Cestaria'
            ? 'cestaria'
            : 'renda',
      });
      setPTitle('');
      setPDesc('');
      onClose();
      return;
    }

    if (mode === 'insumo') {
      if (!sName.trim()) return;
      onCreateSupply({
        name: sName.trim(),
        category: sCategory,
        supplierId: currentUser.id,
        supplierName: currentUser.storeName ?? currentUser.name,
        city: currentUser.city,
        unitPrice: Math.max(1, Number(sPrice) || 40),
        unitLabel: sUnit.trim() || 'unidade',
        minOrder: Math.max(1, Number(sMin) || 1),
        stockStatus: 'Em estoque',
        description:
          sDesc.trim() ||
          'Insumo selecionado para produção artesanal de ateliê.',
        illustrationKey: 'pigmentos',
      });
      setSName('');
      setSDesc('');
      onClose();
      return;
    }

    if (mode === 'tutorial') {
      if (!tTitle.trim()) return;
      onCreateTutorial({
        title: tTitle.trim(),
        category: tCat,
        level: tLevel,
        access: tAccess,
        price: tAccess === 'Pago' ? Math.max(10, Number(tPrice) || 45) : undefined,
        unlocked: tAccess === 'Gratuito',
        instructorId: currentUser.id,
        instructorName: currentUser.name,
        durationTotal: '25 min',
        summary:
          tSummary.trim() ||
          'Aula prática passo a passo com demonstração de técnicas de bancada.',
        materialsList: [
          'Material base correspondente à técnica',
          'Ferramentas manuais de acabamento',
        ],
        illustrationKey: 'macrame_guide',
        steps: [
          {
            title: '01. Preparação dos materiais',
            duration: '08:00',
            detail: 'Organização da bancada e preparo dos insumos.',
          },
          {
            title: '02. Execução técnica guiada',
            duration: '17:00',
            detail: 'Demonstração completa com dicas para evitar perdas.',
          },
        ],
      });
      setTTitle('');
      setTSummary('');
      onClose();
      return;
    }

    if (mode === 'encomenda') {
      if (!oPiece.trim() || !oClient.trim()) return;
      onCreateOrder({
        pieceTitle: oPiece.trim(),
        clientName: oClient.trim(),
        artisanId: currentUser.id,
        artisanName: currentUser.name,
        quantity: Math.max(1, Number(oQty) || 1),
        totalPrice: Math.max(1, Number(oTotal) || 150),
        dueDate: oDue || '2026-12-15',
        status: 'Orçamento',
        notes: oNotes.trim(),
      });
      setOPiece('');
      setOClient('');
      setONotes('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nova publicação na ArtLys"
    >
      <div className="bg-white border border-[#E5E0D8] rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#7D746B]">
              Publicando como {currentUser.name} ({currentUser.roleLabel})
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1B1815] mt-1">
              Criar Novo Registro
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-2 rounded-lg text-[#5C554E] hover:bg-[#F2EFE9]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[#F2EFE9] p-1 rounded-lg">
          {(
            [
              ['produto', 'Peça Vitrine'],
              ['insumo', 'Insumo'],
              ['tutorial', 'Tutorial'],
              ['encomenda', 'Encomenda'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`px-2.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                mode === key
                  ? 'bg-white text-[#1B1815] shadow-xs'
                  : 'text-[#5C554E] hover:text-[#1B1815]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'produto' && (
            <>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Nome da peça artesanal
                </label>
                <input
                  required
                  type="text"
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="Ex.: Tigela em Terracota Esmaltada"
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Categoria
                  </label>
                  <select
                    value={pCategory}
                    onChange={(e) =>
                      setPCategory(
                        e.target.value as Exclude<CraftCategory, 'Matéria-Prima'>
                      )
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg bg-white"
                  >
                    <option value="Cerâmica">Cerâmica</option>
                    <option value="Têxtil & Macramê">Têxtil &amp; Macramê</option>
                    <option value="Biojoias">Biojoias</option>
                    <option value="Xilogravura">Xilogravura</option>
                    <option value="Cestaria">Cestaria</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Preço (R$)
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Status
                  </label>
                  <select
                    value={pStatus}
                    onChange={(e) =>
                      setPStatus(e.target.value as PublicationStatus)
                    }
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg bg-white"
                  >
                    <option value="Publicado">Publicado (Pronta entrega)</option>
                    <option value="Sob Encomenda">Sob Encomenda</option>
                    <option value="Rascunho">Rascunho</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Materiais utilizados
                </label>
                <input
                  type="text"
                  value={pMaterials}
                  onChange={(e) => setPMaterials(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Descrição e história da peça
                </label>
                <textarea
                  rows={3}
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Conte sobre a técnica, acabamento e dimensões..."
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>
            </>
          )}

          {mode === 'insumo' && (
            <>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Nome do insumo ou matéria-prima
                </label>
                <input
                  required
                  type="text"
                  value={sName}
                  onChange={(e) => setSName(e.target.value)}
                  placeholder="Ex.: Linho Cru Fio 16/2 — Lote Ateliê"
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={sCategory}
                    onChange={(e) => setSCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Preço unitário (R$)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={sPrice}
                    onChange={(e) => setSPrice(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Unidade / Pedido mín.
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={sUnit}
                      onChange={(e) => setSUnit(e.target.value)}
                      className="w-full px-2.5 py-2 text-sm border border-[#DED8CE] rounded-lg"
                    />
                    <input
                      type="number"
                      min={1}
                      value={sMin}
                      onChange={(e) => setSMin(e.target.value)}
                      className="w-16 px-2 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Especificações técnicas
                </label>
                <textarea
                  rows={3}
                  value={sDesc}
                  onChange={(e) => setSDesc(e.target.value)}
                  placeholder="Detalhes de composição, origem e prazo de envio..."
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>
            </>
          )}

          {mode === 'tutorial' && (
            <>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Título da vídeoaula ou tutorial
                </label>
                <input
                  required
                  type="text"
                  value={tTitle}
                  onChange={(e) => setTTitle(e.target.value)}
                  placeholder="Ex.: Queima Raku Segura em Pequenos Fornos"
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={tCat}
                    onChange={(e) => setTCat(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Dificuldade
                  </label>
                  <select
                    value={tLevel}
                    onChange={(e) => setTLevel(e.target.value as TutorialLevel)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg bg-white"
                  >
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Avançado">Avançado</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Acesso
                  </label>
                  <select
                    value={tAccess}
                    onChange={(e) => setTAccess(e.target.value as TutorialAccess)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg bg-white"
                  >
                    <option value="Gratuito">Gratuito</option>
                    <option value="Pago">Pago</option>
                  </select>
                </div>
              </div>

              {tAccess === 'Pago' && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Valor de acesso (R$)
                  </label>
                  <input
                    type="number"
                    min={10}
                    value={tPrice}
                    onChange={(e) => setTPrice(e.target.value)}
                    className="w-40 px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Resumo da aula
                </label>
                <textarea
                  rows={3}
                  value={tSummary}
                  onChange={(e) => setTSummary(e.target.value)}
                  placeholder="O que o aluno vai construir ou dominar ao concluir..."
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>
            </>
          )}

          {mode === 'encomenda' && (
            <>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Peça ou serviço encomendado
                </label>
                <input
                  required
                  type="text"
                  value={oPiece}
                  onChange={(e) => setOPiece(e.target.value)}
                  placeholder="Ex.: Conjunto 4 Xícaras de Café em Grés"
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Nome do cliente
                  </label>
                  <input
                    required
                    type="text"
                    value={oClient}
                    onChange={(e) => setOClient(e.target.value)}
                    placeholder="Ex.: Mariana Albuquerque"
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Data prevista de entrega
                  </label>
                  <input
                    type="date"
                    value={oDue}
                    onChange={(e) => setODue(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Quantidade
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={oQty}
                    onChange={(e) => setOQty(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#4A443E]">
                    Valor total (R$)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={oTotal}
                    onChange={(e) => setOTotal(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#4A443E]">
                  Notas de produção
                </label>
                <textarea
                  rows={2}
                  value={oNotes}
                  onChange={(e) => setONotes(e.target.value)}
                  placeholder="Esmalte escolhido, endereço de retirada ou sinal pago..."
                  className="w-full px-3 py-2 text-sm border border-[#DED8CE] rounded-lg"
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t border-[#F1EDE6]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#DED8CE] text-sm font-medium text-[#5C554E] hover:text-[#1B1815]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors"
            >
              <Check className="w-4 h-4" />
              Salvar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
