import { useState } from 'react';
import { Expand, MessageCircle, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/menu';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOrderProduct: (productName: string) => void;
}

export function GallerySection({ onOrderProduct }: GallerySectionProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section
      id="galeria"
      className="bg-[#211D1A] text-[#FFF1D9] py-20 sm:py-24 lg:py-28 border-t border-[#FFF1D9]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C88935]">
            Galeria de Sabores
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#FFF1D9]"
          >
            Preparados para despertar o apetite à primeira vista
          </h2>
          <p className="text-sm sm:text-base text-[#E5D4B8]/85 leading-relaxed">
            Dos hambúrgueres especiais com queijo derretido às batatas crocantes, cachorros-quentes, refeições completas e bebidas frescas.
          </p>
        </div>

        {/* Modern Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[240px] sm:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`group relative rounded-xl overflow-hidden bg-[#171513] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87924] ${item.spanClass}`}
            >
              <SafeImage
                src={item.image}
                alt={item.imageAlt}
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                  item.imagePosition ?? 'object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171513]/90 via-[#171513]/30 to-transparent"
              />
              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#171513]/75 text-[#FFF1D9] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#FFF1D9]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E5D4B8]/90 line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171513]/85 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#211D1A] border border-[#FFF1D9]/15 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fechar visualização"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-lg bg-[#171513]/80 hover:bg-[#171513] text-[#FFF1D9] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#171513]">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                className={`w-full h-full object-cover ${
                  selectedItem.imagePosition ?? 'object-center'
                }`}
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3
                  id="gallery-modal-title"
                  className="font-display font-bold text-xl text-[#FFF1D9]"
                >
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-[#E5D4B8]/85">{selectedItem.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const targetProduct = selectedItem.linkedProductName;
                  setSelectedItem(null);
                  onOrderProduct(targetProduct);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#E87924] hover:bg-[#d46917] text-sm font-semibold text-[#FFF1D9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pedir pelo WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
