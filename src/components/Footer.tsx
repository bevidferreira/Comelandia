import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppDirectUrl } from '../data/menu';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#menu', label: 'Menu' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#contacto', label: 'Contacto' },
];

export function Footer() {
  return (
    <footer className="bg-[#12100E] text-[#FFF1D9] border-t border-[#FFF1D9]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Short Description */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="lg" />
            <p className="text-sm leading-relaxed text-[#E5D4B8]/80 max-w-sm">
              Restaurante e hamburgueria angolana na Província do Huambo, dedicada a sabores irresistíveis, hambúrgueres artesanais, lanches rápidos e refeições completas num ambiente acolhedor.
            </p>
          </div>

          {/* Website Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm tracking-wider uppercase text-[#C88935]">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5D4B8]/85">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#FFF1D9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87924]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Contact */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-sm tracking-wider uppercase text-[#C88935]">
              Pedidos e Marcações
            </h3>
            <p className="text-sm text-[#E5D4B8]/80">
              Atendimento direto pelo WhatsApp para pedidos rápidos e reservas de mesa.
            </p>
            <a
              href={buildWhatsAppDirectUrl(
                'Olá, COMELÂNDIA! Gostaria de fazer um pedido ou marcação.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-xl bg-[#211D1A] border border-[#C88935]/40 hover:border-[#E87924] hover:bg-[#2A241F] text-sm font-semibold text-[#FFF1D9] transition-colors tabular-nums"
            >
              <MessageCircle className="w-4 h-4 text-[#E87924] shrink-0" aria-hidden="true" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>

        {/* Bottom bar with final tagline & copyright */}
        <div className="pt-8 border-t border-[#FFF1D9]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-display font-bold text-sm sm:text-base text-[#C88935]">
            COMELÂNDIA — O sabor que merece uma visita!
          </p>
          <p className="text-xs text-[#E5D4B8]/60">
            © {new Date().getFullYear()} COMELÂNDIA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
