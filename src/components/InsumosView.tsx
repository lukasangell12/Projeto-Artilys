import React, { useMemo, useState } from 'react';
import { MessageSquare, Package, Search } from 'lucide-react';
import { SupplyItem, UserProfile } from '../types/artlys';
import { MediaFrame } from './MediaFrame';

interface InsumosViewProps {
  supplies: SupplyItem[];
  currentUser: UserProfile;
  onRequestQuote: (supply: SupplyItem) => void;
  onInspectProfile: (userId: string) => void;
  onToggleStockStatus: (supplyId: string) => void;
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const InsumosView: React.FC<InsumosViewProps> = ({
  supplies,
  currentUser,
  onRequestQuote,
  onInspectProfile,
  onToggleStockStatus,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(supplies.map((s) => s.category)));
    return ['Todas', ...cats];
  }, [supplies]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return supplies.filter((item) => {
      const catOk =
        selectedCategory === 'Todas' || item.category === selectedCategory;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.supplierName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [supplies, selectedCategory, query]);

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#7D746B]">
            Rede de Fornecedores · Matérias-Primas &amp; Ferramentas
          </p>
          <h1
            className="font-display text-3xl font-semibold text-[#1B1815] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Catálogo de Insumos para Ateliês
          </h1>
          <p className="text-sm text-[#5C554E] leading-relaxed">
            Localize argilas, fios naturais, pigmentos botânicos e ferramentas
            diretamente com fornecedores regionais em lotes adequados à escala
            artesanal.
          </p>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-[#7D746B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar insumo ou fornecedor..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DED8CE] rounded-lg focus:outline-none focus:border-[#C84B20]"
          />
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-1.5 bg-[#F2EFE9] p-1 rounded-lg w-fit">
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

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E5E0D8] rounded-xl p-10 text-center space-y-2">
          <Package className="w-8 h-8 text-[#7D746B] mx-auto" />
          <p className="font-display text-lg font-medium text-[#1B1815]">
            Nenhum insumo encontrado
          </p>
          <p className="text-sm text-[#5C554E]">
            Tente outro termo de busca ou selecione todas as categorias.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const isOwner = item.supplierId === currentUser.id;
            return (
              <article
                key={item.id}
                className="group bg-white border border-[#E5E0D8] rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <MediaFrame
                    src={item.imageUrl}
                    alt={item.name}
                    illustrationKey={item.illustrationKey}
                    aspectClass="aspect-[4/3] sm:h-full"
                  />
                </div>

                <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7D746B]">
                      <span className="truncate">
                        {item.category} · {item.city}
                      </span>
                      <span
                        className={`font-medium whitespace-nowrap shrink-0 ${
                          item.stockStatus === 'Em estoque'
                            ? 'text-[#15803D]'
                            : item.stockStatus === 'Baixo estoque'
                            ? 'text-[#B45309]'
                            : 'text-[#5C554E]'
                        }`}
                      >
                        {item.stockStatus}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-semibold text-[#1B1815] leading-snug">
                      {item.name}
                    </h2>

                    <p className="text-sm text-[#5C554E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#F1EDE6]">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-base font-semibold text-[#1B1815] tabular-nums">
                          {formatBRL(item.unitPrice)}
                        </span>
                        <span className="text-xs text-[#7D746B] ml-1.5">
                          / {item.unitLabel}
                        </span>
                      </div>
                      <span className="text-xs text-[#5C554E] tabular-nums">
                        Pedido mín. {item.minOrder} un.
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProfile(item.supplierId)}
                        className="text-xs font-medium text-[#5C554E] hover:text-[#1B1815] hover:underline truncate"
                      >
                        {item.supplierName}
                      </button>

                      {isOwner ? (
                        <button
                          type="button"
                          onClick={() => onToggleStockStatus(item.id)}
                          className="px-3 py-1.5 rounded-lg border border-[#DED8CE] bg-[#FAF9F7] hover:bg-[#EFECE6] text-xs font-semibold text-[#1B1815] whitespace-nowrap shrink-0"
                        >
                          Alternar Estoque
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRequestQuote(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C84B20] hover:bg-[#A93C17] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Solicitar Cotação
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
