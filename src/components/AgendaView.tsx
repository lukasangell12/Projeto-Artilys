import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Plus,
  Search,
  Truck,
} from 'lucide-react';
import {
  CraftPost,
  OrderRecord,
  OrderStatus,
  PublicationStatus,
  UserProfile,
} from '../types/artlys';

interface AgendaViewProps {
  orders: OrderRecord[];
  posts: CraftPost[];
  currentUser: UserProfile;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdatePostStatus: (postId: string, status: PublicationStatus) => void;
  onOpenNewOrderModal: () => void;
  onOpenChatWithUser: (userId: string, contextLabel: string) => void;
}

const ORDER_STATUSES: OrderStatus[] = [
  'Orçamento',
  'Em Produção',
  'Pronto',
  'Entregue',
];

const POST_STATUSES: PublicationStatus[] = [
  'Publicado',
  'Sob Encomenda',
  'Esgotado',
  'Rascunho',
];

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function StatusLabel({ status }: { status: OrderStatus }) {
  switch (status) {
    case 'Orçamento':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C554E]">
          <FileText className="w-3.5 h-3.5" />
          Orçamento
        </span>
      );
    case 'Em Produção':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B45309]">
          <Clock className="w-3.5 h-3.5" />
          Em Produção
        </span>
      );
    case 'Pronto':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C84B20]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Pronto para Envio
        </span>
      );
    case 'Entregue':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
          <Truck className="w-3.5 h-3.5" />
          Entregue
        </span>
      );
  }
}

export const AgendaView: React.FC<AgendaViewProps> = ({
  orders,
  posts,
  currentUser,
  onUpdateOrderStatus,
  onUpdatePostStatus,
  onOpenNewOrderModal,
  onOpenChatWithUser,
}) => {
  const [subView, setSubView] = useState<'encomendas' | 'publicacoes'>(
    'encomendas'
  );
  const [statusFilter, setStatusFilter] = useState<'Todos' | OrderStatus>(
    'Todos'
  );
  const [query, setQuery] = useState('');

  const scopedOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      const roleMatch =
        currentUser.role === 'consumidor'
          ? order.clientName.toLowerCase().includes(currentUser.name.split(' ')[0].toLowerCase()) ||
            order.artisanId === currentUser.id
          : currentUser.role === 'artesao'
          ? order.artisanId === currentUser.id
          : true;

      const statusOk =
        statusFilter === 'Todos' || order.status === statusFilter;
      const qOk =
        !q ||
        order.code.toLowerCase().includes(q) ||
        order.pieceTitle.toLowerCase().includes(q) ||
        order.clientName.toLowerCase().includes(q) ||
        order.artisanName.toLowerCase().includes(q);

      return roleMatch && statusOk && qOk;
    });
  }, [orders, currentUser, statusFilter, query]);

  const metrics = useMemo(() => {
    const base = scopedOrders;
    const active = base.filter((o) => o.status !== 'Entregue').length;
    const inProd = base.filter((o) => o.status === 'Em Produção').length;
    const ready = base.filter((o) => o.status === 'Pronto').length;
    const totalValue = base
      .filter((o) => o.status !== 'Entregue')
      .reduce((sum, o) => sum + o.totalPrice, 0);
    return { active, inProd, ready, totalValue };
  }, [scopedOrders]);

  const myPosts = useMemo(() => {
    if (currentUser.role === 'artesao') {
      return posts.filter((p) => p.artisanId === currentUser.id);
    }
    return posts;
  }, [posts, currentUser]);

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#7D746B]">
            Agenda Virtual · Registro Manual &amp; Controle de Status
          </p>
          <h1
            className="font-display text-3xl font-semibold text-[#1B1815] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {currentUser.role === 'consumidor'
              ? 'Acompanhamento de Pedidos'
              : 'Agenda de Encomendas e Publicações'}
          </h1>
          <p className="text-sm text-[#5C554E] leading-relaxed">
            Organize prazos de produção artesanal, atualize o status de cada
            encomenda e mantenha a disponibilidade das peças sincronizada com a
            Vitrine.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewOrderModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Registrar Encomenda
        </button>
      </section>

      {/* 4-Column Tabular Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E5E0D8] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#7D746B]">Encomendas Ativas</p>
          <p className="text-2xl font-semibold text-[#1B1815] tabular-nums">
            {metrics.active}
          </p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#7D746B]">Em Produção</p>
          <p className="text-2xl font-semibold text-[#B45309] tabular-nums">
            {metrics.inProd}
          </p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#7D746B]">Prontas para Entrega</p>
          <p className="text-2xl font-semibold text-[#C84B20] tabular-nums">
            {metrics.ready}
          </p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#7D746B]">Valor em Carteira</p>
          <p className="text-2xl font-semibold text-[#1B1815] tabular-nums">
            {formatBRL(metrics.totalValue)}
          </p>
        </div>
      </section>

      {/* Sub-view switcher & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-[#F2EFE9] p-1 rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setSubView('encomendas')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              subView === 'encomendas'
                ? 'bg-white text-[#1B1815] shadow-xs'
                : 'text-[#5C554E] hover:text-[#1B1815]'
            }`}
          >
            Encomendas ({scopedOrders.length})
          </button>
          <button
            type="button"
            onClick={() => setSubView('publicacoes')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              subView === 'publicacoes'
                ? 'bg-white text-[#1B1815] shadow-xs'
                : 'text-[#5C554E] hover:text-[#1B1815]'
            }`}
          >
            Status das Publicações ({myPosts.length})
          </button>
        </div>

        {subView === 'encomendas' && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 bg-[#F2EFE9] p-1 rounded-lg">
              {(['Todos', ...ORDER_STATUSES] as const).map((st) => (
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
                  {st}
                </button>
              ))}
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-[#7D746B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar código, peça ou cliente..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Orders Table / Ledger */}
      {subView === 'encomendas' ? (
        scopedOrders.length === 0 ? (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-12 text-center space-y-3">
            <Calendar className="w-8 h-8 text-[#7D746B] mx-auto" />
            <p className="font-display text-lg font-medium text-[#1B1815]">
              Nenhuma encomenda registrada neste filtro
            </p>
            <p className="text-sm text-[#5C554E]">
              Registre manualmente um pedido ou aceite encomendas diretamente pela
              Vitrine.
            </p>
            <button
              type="button"
              onClick={onOpenNewOrderModal}
              className="mt-2 px-4 py-2 rounded-lg bg-[#C84B20] text-white text-xs font-semibold hover:bg-[#A93C17]"
            >
              Registrar Primeira Encomenda
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#E5E0D8] text-xs font-medium text-[#7D746B] bg-[#FAF9F7]">
                  <th className="py-3.5 px-5">Código</th>
                  <th className="py-3.5 px-4">Peça &amp; Observações</th>
                  <th className="py-3.5 px-4">
                    {currentUser.role === 'consumidor' ? 'Artesão' : 'Cliente'}
                  </th>
                  <th className="py-3.5 px-4 text-right">Qtd</th>
                  <th className="py-3.5 px-4 text-right">Total</th>
                  <th className="py-3.5 px-4">Entrega</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EDE6] text-sm">
                {scopedOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-[#FAF9F7]/70 transition-colors"
                  >
                    <td className="py-4 px-5 font-mono text-xs font-medium text-[#5C554E] tabular-nums whitespace-nowrap">
                      #{order.code}
                    </td>
                    <td className="py-4 px-4 max-w-xs">
                      <p className="font-medium text-[#1B1815]">
                        {order.pieceTitle}
                      </p>
                      {order.notes && (
                        <p className="text-xs text-[#7D746B] mt-0.5 line-clamp-2">
                          {order.notes}
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-4 text-[#4A443E] whitespace-nowrap">
                      {currentUser.role === 'consumidor'
                        ? order.artisanName
                        : order.clientName}
                    </td>
                    <td className="py-4 px-4 text-right tabular-nums text-[#4A443E]">
                      {order.quantity}
                    </td>
                    <td className="py-4 px-4 text-right font-semibold text-[#1B1815] tabular-nums whitespace-nowrap">
                      {formatBRL(order.totalPrice)}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#5C554E] tabular-nums whitespace-nowrap">
                      {order.dueDate.split('-').reverse().join('/')}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      {currentUser.role === 'consumidor' ? (
                        <StatusLabel status={order.status} />
                      ) : (
                        <select
                          aria-label={`Alterar status do pedido ${order.code}`}
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(
                              order.id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="px-2.5 py-1.5 text-xs font-medium bg-[#FAF9F7] border border-[#DED8CE] rounded-md text-[#1B1815] focus:outline-none focus:border-[#C84B20]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenChatWithUser(
                            order.artisanId,
                            `Encomenda #${order.code} · ${order.pieceTitle}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DED8CE] hover:bg-[#F2EFE9] text-xs font-medium text-[#1B1815]"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Chat
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        /* Publication Status Manager */
        <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E5E0D8] text-xs font-medium text-[#7D746B] bg-[#FAF9F7]">
                <th className="py-3.5 px-5">Publicação</th>
                <th className="py-3.5 px-4">Categoria</th>
                <th className="py-3.5 px-4">Artesão</th>
                <th className="py-3.5 px-4 text-right">Preço</th>
                <th className="py-3.5 px-5 text-right">Status na Vitrine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EDE6] text-sm">
              {myPosts.map((post) => (
                <tr key={post.id} className="hover:bg-[#FAF9F7]/70">
                  <td className="py-4 px-5 font-medium text-[#1B1815]">
                    {post.title}
                  </td>
                  <td className="py-4 px-4 text-[#5C554E]">{post.category}</td>
                  <td className="py-4 px-4 text-[#5C554E]">
                    {post.artisanName}
                  </td>
                  <td className="py-4 px-4 text-right font-semibold tabular-nums text-[#1B1815]">
                    {formatBRL(post.price)}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <select
                      aria-label={`Status de ${post.title}`}
                      value={post.status}
                      onChange={(e) =>
                        onUpdatePostStatus(
                          post.id,
                          e.target.value as PublicationStatus
                        )
                      }
                      className="px-2.5 py-1.5 text-xs font-medium bg-[#FAF9F7] border border-[#DED8CE] rounded-md text-[#1B1815] focus:outline-none focus:border-[#C84B20]"
                    >
                      {POST_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
