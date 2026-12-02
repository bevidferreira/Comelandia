import { Flame, MapPin, Sparkles, Utensils } from 'lucide-react';
import { IMAGES } from '../data/menu';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="sobre" className="bg-[#FFF1D9] text-[#171513] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: Story & Brand Craft */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#59351F]">
                Restaurante Angolano · Província do Huambo
              </p>

              <h2
                style={{ textWrap: 'balance' }}
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#171513]"
              >
                Muito mais do que um lanche!
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-[#59351F]">
                Na COMELÂNDIA, acreditamos que cada refeição deve ser uma
                experiência deliciosa. Preparamos opções irresistíveis para quem
                aprecia bons hambúrgueres, refeições rápidas e momentos
                especiais.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#59351F]/90">
                Orgulhosamente situado na província do Huambo, o nosso restaurante une a hospitalidade angolana ao sabor marcante da grelha, servindo desde lanches rápidos a pratos completos pensados para toda a família.
              </p>
            </div>

            {/* 3 crisp unboxed craft details separated by hairline rules */}
            <div className="border-t border-[#59351F]/20 pt-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <Flame
                  className="w-5 h-5 text-[#E87924] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold text-base text-[#171513]">
                    Carne grelhada e pão tostado na hora
                  </h3>
                  <p className="text-sm text-[#59351F]/90">
                    Combinação de texturas suculentas, queijo derretido e molhos preparados com cuidado.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#59351F]/10">
                <Utensils
                  className="w-5 h-5 text-[#C88935] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold text-base text-[#171513]">
                    Do lanche rápido à refeição completa
                  </h3>
                  <p className="text-sm text-[#59351F]/90">
                    Hambúrgueres especiais, cachorros-quentes, batatas crocantes e pratos completos no Planalto Central.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#59351F]/10">
                <Sparkles
                  className="w-5 h-5 text-[#59351F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold text-base text-[#171513]">
                    Um ponto de encontro no Huambo
                  </h3>
                  <p className="text-sm text-[#59351F]/90">
                    Ambiente descontraído, acolhedor e ideal para vir sozinho, em família ou em grupo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Product Photography + Huambo Identity Panel (without interior photo) */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#171513] min-h-[300px] sm:min-h-[360px]">
              <SafeImage
                src={IMAGES.artisanBurger}
                alt="Hambúrguer artesanal servido em tábua de madeira com queijo derretido e molho da casa"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171513]/90 via-[#171513]/40 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-[#FFF1D9]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C88935]">
                  Feito na hora
                </p>
                <p className="font-display font-bold text-lg sm:text-xl">
                  Sabor marcante em cada dentada
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#171513] text-[#FFF1D9] p-6 sm:p-7 border border-[#59351F]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#2A241F] text-[#E87924] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C88935]">
                    Angola · Planalto Central
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#FFF1D9]">
                    Província do Huambo
                  </h3>
                  <p className="text-sm text-[#E5D4B8]/85">
                    Cozinha preparada com alma angolana para atender famílias, amigos e quem procura qualidade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
