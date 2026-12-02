import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../data/menu';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onOrderProduct: (productName: string) => void;
}

type FilterOption = 'Todos' | MenuCategory;

export function MenuSection({ onOrderProduct }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('Todos');

  const filterTabs: FilterOption[] = ['Todos', ...MENU_CATEGORIES];

  const visibleItems =
    activeCategory === 'Todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-[#171513] text-[#FFF1D9] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#FFF1D9]/10 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C88935]">
              Menu COMELÂNDIA
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#FFF1D9]"
            >
              Escolhe o teu próximo destino de sabor
            </h2>
            <p className="text-sm sm:text-base text-[#E5D4B8]/85 leading-relaxed">
              Sabores preparados na hora na Província do Huambo. Explora as categorias e faz o teu pedido pelo WhatsApp com confirmação da nossa equipa.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar produtos por categoria"
          className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {filterTabs.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap shrink-0 px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87924] ${
                  isActive
                    ? 'bg-[#E87924] text-[#FFF1D9]'
                    : 'bg-[#211D1A] text-[#E5D4B8] border border-[#FFF1D9]/10 hover:border-[#C88935]/50 hover:text-[#FFF1D9]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col bg-[#211D1A] border border-[#FFF1D9]/10 rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C88935]/40"
            >
              {/* Product Image (65-75% visual emphasis with crisp 4:3 ratio) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171513]">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                    item.imagePosition ?? 'object-center'
                  }`}
                />
              </div>

              {/* Card Content */}
              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 gap-5">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-wide text-[#C88935]">
                    {item.category}
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#FFF1D9] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#E5D4B8]/80">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-[#FFF1D9]/10">
                  {/* Prepared price slot — never invents fake numbers */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#E5D4B8]/70">Preço</span>
                    <span
                      data-price-slot={item.id}
                      className="font-semibold tabular-nums text-[#FFF1D9]"
                    >
                      {item.price ? item.price : 'Sob consulta no WhatsApp'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOrderProduct(item.name)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-[#E87924] hover:bg-[#d46917] active:translate-y-px text-sm font-semibold text-[#FFF1D9] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF1D9]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Pedir pelo WhatsApp</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
