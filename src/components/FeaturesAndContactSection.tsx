import {
  Armchair,
  CalendarCheck,
  Flame,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import {
  WHATSAPP_DISPLAY,
  buildWhatsAppDirectUrl,
} from '../data/menu';

interface FeaturesAndContactSectionProps {
  onOpenBooking: () => void;
}

const DIFERENCIAIS = [
  {
    id: 'atendimento',
    title: 'Atendimento acolhedor',
    description:
      'Recebemos cada cliente com atenção, simpatia e cuidado do primeiro contacto à última dentada.',
    icon: HeartHandshake,
  },
  {
    id: 'rapidas',
    title: 'Refeições rápidas',
    description:
      'Preparação ágil para quem precisa de matar a fome com qualidade sem perder tempo.',
    icon: Flame,
  },
  {
    id: 'ambiente',
    title: 'Ambiente casual e sossegado',
    description:
      'Um espaço confortável e tranquilo para descontrair e aproveitar a refeição sem pressa.',
    icon: Armchair,
  },
  {
    id: 'familias',
    title: 'Opções para famílias e grupos',
    description:
      'Variedade de hambúrgueres, porções e refeições completas para partilhar em boa companhia.',
    icon: Users,
  },
  {
    id: 'reservas',
    title: 'Possibilidade de reservas',
    description:
      'Marca a tua mesa ou encomenda antecipadamente pelo WhatsApp com confirmação da nossa equipa.',
    icon: CalendarCheck,
  },
];

export function FeaturesAndContactSection({
  onOpenBooking,
}: FeaturesAndContactSectionProps) {
  return (
    <>
      {/* Diferenciais Section on Cream */}
      <section
        id="diferenciais"
        className="bg-[#FFF1D9] text-[#171513] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#59351F]">
              Porquê escolher a COMELÂNDIA
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#171513]"
            >
              Tudo pensado para uma experiência sem complicações
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFERENCIAIS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between gap-4 p-6 rounded-2xl bg-[#FFF7EA] border border-[#59351F]/15 ${
                    idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#171513] text-[#C88935] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-bold text-[#59351F]/50 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-lg text-[#171513]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#59351F]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Localização e Contactos Section on Charcoal */}
      <section
        id="contacto"
        className="bg-[#171513] text-[#FFF1D9] py-20 sm:py-24 lg:py-28 border-t border-[#FFF1D9]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C88935]">
                  Localização e Contactos
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#FFF1D9]"
                >
                  Estamos à tua espera!
                </h2>
                <p className="text-sm sm:text-base text-[#E5D4B8]/85 leading-relaxed">
                  Fala connosco diretamente pelo WhatsApp para fazer o teu pedido, tirar dúvidas ou solicitar a reserva de mesa.
                </p>
              </div>

              <dl className="space-y-4 border-y border-[#FFF1D9]/10 py-6">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-[#E5D4B8]/70">Nome</dt>
                  <dd className="font-display font-bold text-base text-[#FFF1D9]">
                    COMELÂNDIA
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#FFF1D9]/10">
                  <dt className="text-sm text-[#E5D4B8]/70">Categoria</dt>
                  <dd className="font-medium text-base text-[#FFF1D9]">
                    Hamburgueria e Restaurante
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#FFF1D9]/10">
                  <dt className="text-sm text-[#E5D4B8]/70">Localização</dt>
                  <dd className="font-semibold text-base text-[#FFF1D9] text-right">
                    Província do Huambo, Angola
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#FFF1D9]/10">
                  <dt className="text-sm text-[#E5D4B8]/70 inline-flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-[#C88935]" aria-hidden="true" />
                    <span>Telefone / WhatsApp</span>
                  </dt>
                  <dd className="font-semibold text-base tabular-nums text-[#C88935]">
                    <a
                      href={`tel:+244927441706`}
                      className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87924]"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppDirectUrl(
                    'Olá, COMELÂNDIA! Gostaria de falar convosco.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#E87924] hover:bg-[#d46917] text-sm font-semibold text-[#FFF1D9] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Contactar pelo WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl border border-[#C88935]/50 hover:border-[#C88935] hover:bg-[#211D1A] text-sm font-semibold text-[#FFF1D9] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0 text-[#C88935]" aria-hidden="true" />
                  <span>Fazer marcação</span>
                </button>
              </div>
            </div>

            {/* Prepared Google Maps Slot (no invented address) */}
            <div className="lg:col-span-7 flex">
              <div
                id="google-maps-slot"
                aria-label="Espaço preparado para localização no Google Maps no Huambo"
                className="w-full min-h-[340px] lg:min-h-full rounded-2xl bg-[#211D1A] border border-[#FFF1D9]/10 p-8 sm:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden"
              >
                {/* Subtle architectural grid lines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #FFF1D9 1px, transparent 1px), linear-gradient(to bottom, #FFF1D9 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                <div className="relative z-10 max-w-md space-y-4">
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-[#171513] border border-[#C88935]/40 text-[#E87924] flex items-center justify-center">
                    <MapPin className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFF1D9]">
                    Província do Huambo · Mapa Google Maps
                  </h3>
                  <p className="text-sm sm:text-base text-[#E5D4B8]/80 leading-relaxed">
                    Espaço preparado para integrar a localização exata da COMELÂNDIA na Província do Huambo, Angola, assim que o endereço detalhado for adicionado.
                  </p>
                  <p className="text-xs font-medium text-[#C88935]">
                    Precisas de indicações agora? Envia-nos uma mensagem pelo WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
