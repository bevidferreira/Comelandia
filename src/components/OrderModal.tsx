import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  MessageCircle,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  WHATSAPP_DISPLAY,
  buildWhatsAppOrderUrl,
  formatOrderMessage,
  type OrderFormValues,
} from '../data/menu';

interface OrderModalProps {
  isOpen: boolean;
  initialProduct?: string;
  onClose: () => void;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function OrderModal({
  isOpen,
  initialProduct,
  onClose,
}: OrderModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [product, setProduct] = useState(
    initialProduct || MENU_ITEMS[0].name
  );
  const [quantity, setQuantity] = useState(1);
  const [date, setDate] = useState(getTodayDateString);
  const [time, setTime] = useState('19:30');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const hiddenAnchorRef = useRef<HTMLAnchorElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProduct(initialProduct || MENU_ITEMS[0].name);
      setFormError(null);
      setPreparedUrl(null);
      setPreparedMessage(null);
      setCopied(false);
    }
  }, [isOpen, initialProduct]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (preparedUrl && hiddenAnchorRef.current) {
      hiddenAnchorRef.current.click();
    }
  }, [preparedUrl]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!customerName.trim()) {
      setFormError('Por favor, indica o teu nome antes de enviar.');
      nameInputRef.current?.focus();
      return;
    }
    if (!product.trim()) {
      setFormError('Seleciona um produto ou opção de marcação.');
      return;
    }
    if (!Number.isFinite(quantity) || quantity < 1) {
      setFormError('A quantidade mínima é 1.');
      return;
    }
    if (!date) {
      setFormError('Seleciona a data pretendida.');
      return;
    }
    if (!time) {
      setFormError('Seleciona a hora pretendida.');
      return;
    }

    const values: OrderFormValues = {
      customerName,
      product,
      quantity,
      date,
      time,
      notes,
    };

    const message = formatOrderMessage(values);
    const url = buildWhatsAppOrderUrl(values);
    setPreparedMessage(message);
    setPreparedUrl(url);
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#171513]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92svh] overflow-y-auto bg-[#211D1A] border border-[#FFF1D9]/15 rounded-t-2xl sm:rounded-2xl text-[#FFF1D9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#211D1A]/95 backdrop-blur-sm border-b border-[#FFF1D9]/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C88935]">
              WhatsApp · {WHATSAPP_DISPLAY}
            </p>
            <h2
              id="order-modal-title"
              className="font-display font-bold text-xl text-[#FFF1D9]"
            >
              Fazer pedido ou marcação
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="w-10 h-10 rounded-xl bg-[#171513] hover:bg-[#2A241F] border border-[#FFF1D9]/10 flex items-center justify-center text-[#FFF1D9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hidden anchor triggered automatically on submit without using window.open */}
        {preparedUrl && (
          <a
            ref={hiddenAnchorRef}
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-only"
            aria-hidden="true"
            tabIndex={-1}
          >
            Abrir WhatsApp
          </a>
        )}

        {preparedUrl && preparedMessage ? (
          /* Prepared State — Never claims automatic confirmation */
          <div className="p-5 sm:p-6 space-y-5">
            <div className="p-4 rounded-xl bg-[#171513] border border-[#C88935]/40 space-y-2">
              <p className="font-display font-bold text-base text-[#C88935]">
                Mensagem preparada para o WhatsApp
              </p>
              <p className="text-sm text-[#E5D4B8]/90 leading-relaxed">
                Envia a mensagem no WhatsApp oficial da COMELÂNDIA. A confirmação do teu pedido ou marcação será feita diretamente pela nossa equipa.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E5D4B8]/70">
                  Resumo da mensagem
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C88935] hover:text-[#FFF1D9] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#171513] border border-[#FFF1D9]/10 text-xs sm:text-sm text-[#FFF1D9]/90 whitespace-pre-wrap font-sans leading-relaxed">
                {preparedMessage}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#E87924] hover:bg-[#d46917] text-sm font-semibold text-[#FFF1D9] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Abrir WhatsApp agora</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setPreparedUrl(null);
                  setPreparedMessage(null);
                }}
                className="px-5 py-3.5 min-h-[48px] rounded-xl border border-[#FFF1D9]/15 hover:bg-[#2A241F] text-sm font-semibold text-[#FFF1D9] transition-colors cursor-pointer whitespace-nowrap"
              >
                Editar pedido
              </button>
            </div>
          </div>
        ) : (
          /* Order / Booking Form */
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4" noValidate>
            {formError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#59351F]/60 border border-[#E87924] text-sm text-[#FFF1D9]"
              >
                {formError}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="order-customer-name"
                className="block text-sm font-medium text-[#FFF1D9]"
              >
                Nome do cliente <span className="text-[#E87924]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="order-customer-name"
                type="text"
                required
                placeholder="Ex.: António Manuel"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 min-h-[46px] rounded-xl bg-[#171513] border border-[#FFF1D9]/15 focus:border-[#E87924] focus:outline-none text-sm text-[#FFF1D9] placeholder:text-[#E5D4B8]/40"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="order-product"
                className="block text-sm font-medium text-[#FFF1D9]"
              >
                Produto escolhido <span className="text-[#E87924]">*</span>
              </label>
              <select
                id="order-product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full px-4 py-3 min-h-[46px] rounded-xl bg-[#171513] border border-[#FFF1D9]/15 focus:border-[#E87924] focus:outline-none text-sm text-[#FFF1D9]"
              >
                {MENU_CATEGORIES.map((category) => (
                  <optgroup key={category} label={category}>
                    {MENU_ITEMS.filter((item) => item.category === category).map(
                      (item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      )
                    )}
                  </optgroup>
                ))}
                <optgroup label="Reservas e Outros">
                  <option value="Reserva de mesa (a combinar)">
                    Reserva de mesa (a combinar)
                  </option>
                  <option value="Pedido personalizado / Grupo">
                    Pedido personalizado / Grupo
                  </option>
                </optgroup>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Quantity */}
              <div className="space-y-1.5">
                <label
                  htmlFor="order-quantity"
                  className="block text-sm font-medium text-[#FFF1D9]"
                >
                  Quantidade <span className="text-[#E87924]">*</span>
                </label>
                <div className="flex items-center rounded-xl bg-[#171513] border border-[#FFF1D9]/15 overflow-hidden min-h-[46px]">
                  <button
                    type="button"
                    aria-label="Diminuir quantidade"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-[46px] flex items-center justify-center text-[#E5D4B8] hover:bg-[#2A241F] hover:text-[#FFF1D9] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    id="order-quantity"
                    type="number"
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full text-center bg-transparent text-sm font-semibold tabular-nums text-[#FFF1D9] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Aumentar quantidade"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    className="w-11 h-[46px] flex items-center justify-center text-[#E5D4B8] hover:bg-[#2A241F] hover:text-[#FFF1D9] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Date */}
              <div className="space-y-1.5">
                <label
                  htmlFor="order-date"
                  className="block text-sm font-medium text-[#FFF1D9]"
                >
                  Data pretendida <span className="text-[#E87924]">*</span>
                </label>
                <input
                  id="order-date"
                  type="date"
                  required
                  min={getTodayDateString()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-3 min-h-[46px] rounded-xl bg-[#171513] border border-[#FFF1D9]/15 focus:border-[#E87924] focus:outline-none text-sm text-[#FFF1D9] [color-scheme:dark]"
                />
              </div>

              {/* Time */}
              <div className="space-y-1.5">
                <label
                  htmlFor="order-time"
                  className="block text-sm font-medium text-[#FFF1D9]"
                >
                  Hora pretendida <span className="text-[#E87924]">*</span>
                </label>
                <input
                  id="order-time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-3 min-h-[46px] rounded-xl bg-[#171513] border border-[#FFF1D9]/15 focus:border-[#E87924] focus:outline-none text-sm text-[#FFF1D9] [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="order-notes"
                className="block text-sm font-medium text-[#FFF1D9]"
              >
                Observações adicionais
              </label>
              <textarea
                id="order-notes"
                rows={3}
                placeholder="Ex.: sem cebola, molho à parte, número de pessoas para marcação..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#171513] border border-[#FFF1D9]/15 focus:border-[#E87924] focus:outline-none text-sm text-[#FFF1D9] placeholder:text-[#E5D4B8]/40 resize-none"
              />
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#171513] border border-[#FFF1D9]/10 text-xs leading-relaxed text-[#E5D4B8]/85">
              <Info
                className="w-4 h-4 text-[#C88935] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                Este pedido ou marcação não é confirmado automaticamente. A nossa equipa responderá pelo WhatsApp para confirmar a disponibilidade.
              </p>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#E87924] hover:bg-[#d46917] active:translate-y-px text-sm sm:text-base font-semibold text-[#FFF1D9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Enviar pedido</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
