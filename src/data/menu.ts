import heroBurger from '../assets/images/hero_comelandia_burger_1796239863608.jpg';
import burgerBaconEgg from '../assets/images/product_burger_bacon_egg_1796240274997.jpg';
import artisanBurger from '../assets/images/menu_artisan_burger_1796239866518.jpg';
import classicBurger from '../assets/images/product_burger_classico_1796240274053.jpg';
import hotdogSolo from '../assets/images/product_cachorro_quente_1796240274966.jpg';
import hotdogFriesCombo from '../assets/images/menu_hotdog_fries_1796239865786.jpg';
import friesBasket from '../assets/images/product_batatas_fritas_1796240274783.jpg';
import completeMeal from '../assets/images/menu_complete_meal_1796239866846.jpg';
import chickenGrillMeal from '../assets/images/product_refeicao_frango_1796240275023.jpg';
import naturalJuices from '../assets/images/product_sumo_natural_1796240275726.jpg';
import refreshingDrinks from '../assets/images/menu_refreshing_drinks_1796239866210.jpg';

export type MenuCategory =
  | 'Hambúrgueres especiais'
  | 'Hambúrgueres clássicos'
  | 'Cachorros-quentes'
  | 'Batatas fritas'
  | 'Refeições completas'
  | 'Bebidas';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  /** Campo preparado para atualização futura de preços (ex: "4.500 Kz"). Mantido null enquanto não houver tabela oficial. */
  price: string | null;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  linkedProductName: string;
  spanClass: string;
}

export const WHATSAPP_NUMBER = '244927441706';
export const WHATSAPP_DISPLAY = '+244 927 441 706';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Hambúrgueres especiais',
  'Hambúrgueres clássicos',
  'Cachorros-quentes',
  'Batatas fritas',
  'Refeições completas',
  'Bebidas',
];

export const IMAGES = {
  heroBurger,
  burgerBaconEgg,
  artisanBurger,
  classicBurger,
  hotdogSolo,
  hotdogFriesCombo,
  friesBasket,
  completeMeal,
  chickenGrillMeal,
  naturalJuices,
  refreshingDrinks,
} as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'destino-duplo-huambo',
    name: 'Destino Duplo do Huambo',
    category: 'Hambúrgueres especiais',
    description:
      'Hambúrguer especial da casa com carne grelhada suculenta, bacon estaladiço, ovo na chapa, queijo cheddar derretido, cebola caramelizada e molho fumado em pão brioche tostado.',
    image: IMAGES.burgerBaconEgg,
    imageAlt: 'Hambúrguer especial Destino Duplo do Huambo com bacon crocante, ovo e cheddar derretido',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'ouro-tostado',
    name: 'Ouro Tostado Especial',
    category: 'Hambúrgueres especiais',
    description:
      'Dupla de carne bovina grelhada na brasa com camadas generosas de queijo derretido, alface fresca, tomate maduro e molho cremoso da casa no pão com sésamo.',
    image: IMAGES.artisanBurger,
    imageAlt: 'Hambúrguer especial Ouro Tostado com duas carnes e queijo derretido',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'classico-comelandia',
    name: 'Clássico COMELÂNDIA',
    category: 'Hambúrgueres clássicos',
    description:
      'A receita tradicional preparada na hora: carne grelhada no ponto, queijo cheddar derretido, pickles, alface crocante, tomate e maionese temperada em pão tostado.',
    image: IMAGES.classicBurger,
    imageAlt: 'Hambúrguer clássico COMELÂNDIA com queijo derretido, alface e tomate fresco',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'cachorro-especial',
    name: 'Cachorro Especial da Casa',
    category: 'Cachorros-quentes',
    description:
      'Pão macio tostado na chapa, salsicha grelhada, cobertura generosa de queijo derretido, cebola crocante, salsa fresca e mostarda artesanal.',
    image: IMAGES.hotdogSolo,
    imageAlt: 'Cachorro-quente especial com queijo derretido e cebola crocante',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'combo-cachorro-batata',
    name: 'Combo Cachorro & Batatas',
    category: 'Cachorros-quentes',
    description:
      'Cachorro-quente bem servido com molhos da casa acompanhado por uma porção generosa de batatas fritas douradas e dois molhos para mergulhar.',
    image: IMAGES.hotdogFriesCombo,
    imageAlt: 'Combo de cachorro-quente artesanal com cesta de batatas fritas e molhos',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'batatas-com-molhos',
    name: 'Batatas Fritas Crocantes com Molhos',
    category: 'Batatas fritas',
    description:
      'Porção farta de batatas douradas, estaladiças por fora e macias por dentro, temperadas com ervas finas e servidas com molho de alho e molho especial da casa.',
    image: IMAGES.friesBasket,
    imageAlt: 'Cesta de batatas fritas crocantes acompanhadas por duas taças de molhos',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'prato-grelhado-completo',
    name: 'Prato Grelhado Completo',
    category: 'Refeições completas',
    description:
      'Refeição completa com carnes grelhadas na chapa, batatas fritas temperadas, salada fresca, pão tostado com ervas e molho saboroso da casa.',
    image: IMAGES.completeMeal,
    imageAlt: 'Prato completo grelhado com batatas fritas, salada e pão tostado',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'prato-brasa-planalto',
    name: 'Prato Brasa do Planalto',
    category: 'Refeições completas',
    description:
      'Inspirado na mesa angolana do Huambo: frango grelhado temperado e espetada suculenta de carne, acompanhados de arroz soltinho, batatas fritas, salada e molho picante suave.',
    image: IMAGES.chickenGrillMeal,
    imageAlt: 'Prato Brasa do Planalto com frango grelhado, espetada, arroz, batatas fritas e salada',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'sumos-tropicais-frescos',
    name: 'Sumos Tropicais Frescos',
    category: 'Bebidas',
    description:
      'Sumos naturais bem gelados de maracujá e manga com ananás, preparados com frutas frescas, gelo e folhas de hortelã.',
    image: IMAGES.naturalJuices,
    imageAlt: 'Copos altos de sumo natural gelado de maracujá e manga com hortelã e lima',
    imagePosition: 'object-center',
    price: null,
  },
  {
    id: 'refrigerante-cooler-gelado',
    name: 'Refrigerante & Cooler Gelado',
    category: 'Bebidas',
    description:
      'Refrigerante servido bem fresco com gelo cristalino e lima ou refresco cítrico da casa para acompanhar qualquer hambúrguer ou refeição.',
    image: IMAGES.refreshingDrinks,
    imageAlt: 'Copo de refrigerante bem gelado e refresco cítrico sobre o balcão',
    imagePosition: 'object-center',
    price: null,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-especiais',
    title: 'Hambúrgueres especiais',
    subtitle: 'Bacon crocante, ovo, duplo cheddar e pão brioche tostado na hora',
    image: IMAGES.burgerBaconEgg,
    imageAlt: 'Hambúrguer especial com bacon, ovo e queijo cheddar derretido',
    imagePosition: 'object-center',
    linkedProductName: 'Destino Duplo do Huambo',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-queijo',
    title: 'Hambúrgueres com queijo',
    subtitle: 'Queijo derretido a envolver carne grelhada suculenta e pão com sésamo',
    image: IMAGES.classicBurger,
    imageAlt: 'Hambúrguer clássico com queijo cheddar derretido, alface e tomate',
    imagePosition: 'object-center',
    linkedProductName: 'Clássico COMELÂNDIA',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-cachorros',
    title: 'Cachorros-quentes',
    subtitle: 'Pão dourado, salsicha grelhada, cebola crocante e molhos da casa',
    image: IMAGES.hotdogSolo,
    imageAlt: 'Cachorro-quente gourmet servido com queijo derretido e molho',
    imagePosition: 'object-center',
    linkedProductName: 'Cachorro Especial da Casa',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-batatas',
    title: 'Batatas fritas com molhos',
    subtitle: 'Crocantes, douradas e servidas com molhos artesanais',
    image: IMAGES.friesBasket,
    imageAlt: 'Batatas fritas douradas em cesto com dois molhos artesanais',
    imagePosition: 'object-center',
    linkedProductName: 'Batatas Fritas Crocantes com Molhos',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gal-refeicoes',
    title: 'Refeições completas',
    subtitle: 'Pratos fartos na brasa para saborear com tranquilidade no Huambo',
    image: IMAGES.chickenGrillMeal,
    imageAlt: 'Prato completo com frango grelhado, espetada, arroz, batatas e salada',
    imagePosition: 'object-center',
    linkedProductName: 'Prato Brasa do Planalto',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-bebidas',
    title: 'Bebidas',
    subtitle: 'Sumos naturais tropicais e bebidas geladas para acompanhar o teu pedido',
    image: IMAGES.naturalJuices,
    imageAlt: 'Sumos tropicais frescos com gelo, maracujá e manga',
    imagePosition: 'object-center',
    linkedProductName: 'Sumos Tropicais Frescos',
    spanClass: 'md:col-span-1',
  },
];

export interface OrderFormValues {
  customerName: string;
  product: string;
  quantity: number;
  date: string;
  time: string;
  notes: string;
}

export function formatOrderMessage(values: OrderFormValues): string {
  const formattedNotes = values.notes.trim() || 'Sem observações adicionais';
  const lines = [
    'Olá, COMELÂNDIA! Gostaria de fazer um pedido/marcação.',
    `Nome: ${values.customerName.trim()}`,
    `Produto: ${values.product.trim()}`,
    `Quantidade: ${values.quantity}`,
    `Data: ${values.date}`,
    `Hora: ${values.time}`,
    `Observações: ${formattedNotes}`,
    'Aguardo a confirmação. Obrigado!',
  ];
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(values: OrderFormValues): string {
  const message = formatOrderMessage(values);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppDirectUrl(customText?: string): string {
  if (!customText) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(customText)}`;
}
