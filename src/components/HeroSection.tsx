import { ArrowDown, MessageCircle } from 'lucide-react';
import { IMAGES } from '../data/menu';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenOrder: (productName?: string) => void;
}

export function HeroSection({ onOpenOrder }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100svh-4rem)] flex items-center bg-[#171513] overflow-hidden"
    >
      {/* Full-bleed culinary photography with measured contrast scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroBurger}
          alt="Hambúrguer artesanal multi-camadas da COMELÂNDIA com queijo derretido, carne grelhada, molho especial e batatas fritas crocantes"
          loading="eager"
          className="w-full h-full object-cover object-[70%_center] lg:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171513] via-[#171513]/85 to-[#171513]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171513] via-transparent to-[#171513]/40"
        />
      </div>

      {/* Editorial Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="max-w-2xl space-y-6">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C88935]">
            Restaurante & Hamburgueria Angolana · Província do Huambo
          </p>

          <h1
            style={{ textWrap: 'balance' }}
            className="font-display font-extrabold text-[clamp(2.25rem,4.8vw,4.25rem)] leading-[1.06] tracking-tight text-[#FFF1D9]"
          >
            NA COMELÂNDIA, A FOME TEM{' '}
            <span className="text-[#E87924]">DESTINO!</span>
          </h1>

          <p className="text-base sm:text-xl leading-relaxed text-[#FFF1D9]/90 max-w-xl">
            Sabores irresistíveis, hambúrgueres especiais e momentos deliciosos.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenOrder('Destino Duplo do Huambo')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#E87924] hover:bg-[#d46917] active:translate-y-px text-sm sm:text-base font-semibold text-[#FFF1D9] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF1D9]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Fazer pedido pelo WhatsApp</span>
            </button>

            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl border border-[#C88935]/60 bg-[#171513]/60 hover:bg-[#2A241F] hover:border-[#C88935] text-sm sm:text-base font-semibold text-[#FFF1D9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88935]"
            >
              <span>Explorar o menu</span>
              <ArrowDown className="w-4 h-4 shrink-0 text-[#C88935]" aria-hidden="true" />
            </a>
          </div>

          {/* Unboxed clean metadata strip */}
          <div className="pt-6 border-t border-[#FFF1D9]/15 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#E5D4B8]/85">
            <span>Huambo, Angola</span>
            <span aria-hidden="true" className="text-[#C88935]">
              ·
            </span>
            <span>Hambúrgueres artesanais</span>
            <span aria-hidden="true" className="text-[#C88935]">
              ·
            </span>
            <span>Lanches rápidos</span>
            <span aria-hidden="true" className="text-[#C88935]">
              ·
            </span>
            <span>Refeições completas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
