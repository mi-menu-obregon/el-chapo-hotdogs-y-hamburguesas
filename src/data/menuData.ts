export type MenuCategory = 'hotdogs' | 'boneless' | 'hamburguesas' | 'compartir' | 'botanas';

export interface ProductOption {
  label: string;
  price: number;
}

export interface MenuProduct {
  id: string;
  category: MenuCategory;
  categoryLabel: string;
  title: string;
  description?: string;
  image: string;
  options: ProductOption[];
}

export const IMAGES = {
  scooter:
    'https://lh3.googleusercontent.com/aida/ALJJyrBsVhsqzLEBqiWbA0RWbqrwajqtaCC6GHwBNYMZE7VlXN88TVdGl3rlEH6gQwxLKPb-W2edUjgKLlYIfTDKAHFJmyKlSUBUiBqmLi_JeqYdpOueN2D1XH_Xa4QB2S3jH4oqz7YkjpGFW_UPj7tecgLdci3OMYVPN2RSg0HPAHePGdrdOY5_wnqe7JauwsOmnXXern86ZYcqbXjmwGmDsYy4HT0MeXOB-JVS7xwAN7D6icRswEc2XzF_ouCX',
  logo:
    'https://lh3.googleusercontent.com/aida/ALJJyrAkcnaV4jcUgqvfhDYWvX9VMTpdAlYGf3C8oA_yZ8QdbfP5OzdN7f67NHhTBh0pZX_D5xeFy2vBWPIYba47bxWtBRqMOKEi5AK6pBLDvLVyXN6uLbd4L0X7R_QIzA3jKove2zD4uL1pJpG2ow677xDm1vwDph2eRvc1o9IcOqO1KBzK6Baga13emQHo0Fj2EUC5nu1FujvFL10u5tUX0kbvRiotijXywmaGygHw-8pyHStlCOX6zR1e',
  chapoEspecial:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3ueN6Wch3UQJ7KZUira-r5u1vbWalFzwdUBoqkGExdqNxNNSDxLy_w6kqjKjWwO2eZgRlfWkALk-GQe5U2w_CPh7uUA35Dp3dEI0HeXWHqN55OfvOa5agMd-g60ZKr3ayWnQ5En6eGYGhTE-qgaewxrAdK3EsNGzhWLknfXQRJYTjuO5udXn6racWV8h6kjFOMU8PPiWRPG_E8XZCGWWbm3mrgqC7cIko5zX5_MluQkfdxowFYAbFSUf0loY',
  hamburguesaExtrema:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3DkOzWaXKUt5r5Lk4AI0I0DFr9dHDGD1fmCEucvF3Y561NFrpdMc3ASTv_gQ0kGqjmmho0zJN7t2TUgDNTGc7RsX1uVUfgtupGWw-FvXd_xE5oC8Dmfu_Z2yb8o4-cBKgD9M1bQW3OfYdyIX663tRl01ljL5prhmB15U3E7NL9CfXjDLyO7IF-HOHLG_XDrsGbzOdbITeZ9MNGB-uvZgCRPKmqa_Py34Z-uSypTnIozfjAjCd1-4bB3yKxoXa',
} as const;

export const PHONE_NUMBERS = [
  { display: '6442 261629', href: 'tel:6442261629' },
  { display: '6441 004086', href: 'tel:6441004086' },
] as const;

export const HOT_DOGS: MenuProduct[] = [
  {
    id: 'hd-sencillo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Sencillo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 50 },
      { label: 'Con papas a la francesa', price: 65 },
      { label: 'Con papas sazonadas', price: 70 },
    ],
  },
  {
    id: 'hd-jumbo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Jumbo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 60 },
      { label: 'Con papas a la francesa', price: 75 },
      { label: 'Con papas sazonadas', price: 80 },
    ],
  },
  {
    id: 'hd-embarazado',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Embarazado',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 65 },
      { label: 'Con papas a la francesa', price: 80 },
      { label: 'Con papas sazonadas', price: 85 },
    ],
  },
  {
    id: 'hd-chilidogo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Chilidogo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 70 },
      { label: 'Con papas a la francesa', price: 85 },
      { label: 'Con papas sazonadas', price: 90 },
    ],
  },
  {
    id: 'hd-quesidogo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Quesidogo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 65 },
      { label: 'Con papas a la francesa', price: 80 },
      { label: 'Con papas sazonadas', price: 85 },
    ],
  },
  {
    id: 'hd-quesijumbo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Quesijumbo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 82 },
      { label: 'Con papas a la francesa', price: 97 },
      { label: 'Con papas sazonadas', price: 102 },
    ],
  },
  {
    id: 'hd-embarazado-queso',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Embarazado con queso',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 87 },
      { label: 'Con papas a la francesa', price: 102 },
      { label: 'Con papas sazonadas', price: 107 },
    ],
  },
  {
    id: 'hd-cocidos',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Cocidos',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 50 },
      { label: 'Con papas a la francesa', price: 65 },
      { label: 'Con papas sazonadas', price: 70 },
    ],
  },
  {
    id: 'hd-mixto',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Mixto',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 57 },
      { label: 'Con papas a la francesa', price: 72 },
      { label: 'Con papas sazonadas', price: 77 },
    ],
  },
  {
    id: 'chapo-especial',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS · ESPECIALIDAD',
    title: 'Chapo especial',
    description: '(pan grande con queso boneless y salchichas)',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 170 },
      { label: 'Con papas a la francesa', price: 170 },
      { label: 'Con papas sazonadas', price: 170 },
    ],
  },
  {
    id: 'hd-choridogos',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Choridogos',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 90 },
      { label: 'Con papas a la francesa', price: 105 },
      { label: 'Con papas sazonadas', price: 110 },
    ],
  },
  {
    id: 'hd-hawaiano',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Hawaiano',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 75 },
      { label: 'Con papas a la francesa', price: 90 },
      { label: 'Con papas sazonadas', price: 95 },
    ],
  },
  {
    id: 'hd-philadogo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Philadogo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 75 },
      { label: 'Con papas a la francesa', price: 90 },
      { label: 'Con papas sazonadas', price: 95 },
    ],
  },
  {
    id: 'hd-costcodogo',
    category: 'hotdogs',
    categoryLabel: 'HOT DOGS',
    title: 'Costcodogo',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 70 },
      { label: 'Con papas a la francesa', price: 85 },
      { label: 'Con papas sazonadas', price: 90 },
    ],
  },
];

export const BONELESS_ITEMS: MenuProduct[] = [
  {
    id: 'bn-chica',
    category: 'boneless',
    categoryLabel: 'BONELESS',
    title: 'Chica',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 185 },
      { label: 'Con papas a la francesa', price: 165 },
      { label: 'Con papas sazonadas', price: 175 },
    ],
  },
  {
    id: 'bn-grande',
    category: 'boneless',
    categoryLabel: 'BONELESS',
    title: 'Grande',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 225 },
      { label: 'Con papas a la francesa', price: 205 },
      { label: 'Con papas sazonadas', price: 215 },
    ],
  },
  {
    id: 'boneless-gratinados',
    category: 'boneless',
    categoryLabel: 'BONELESS',
    title: 'Gratinados',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 265 },
      { label: 'Con papas a la francesa', price: 245 },
      { label: 'Con papas sazonadas', price: 255 },
    ],
  },
  {
    id: 'bn-especiales',
    category: 'boneless',
    categoryLabel: 'BONELESS',
    title: 'Especiales',
    image: IMAGES.chapoEspecial,
    options: [
      { label: 'Sin papas', price: 225 },
      { label: 'Con papas a la francesa', price: 205 },
      { label: 'Con papas sazonadas', price: 215 },
    ],
  },
  {
    id: 'bn-ensalada',
    category: 'boneless',
    categoryLabel: 'BONELESS',
    title: 'Ensalada Boneless',
    image: IMAGES.chapoEspecial,
    options: [{ label: 'Orden individual', price: 130 }],
  },
];

export const BOTANAS_ITEMS: MenuProduct[] = [
  {
    id: 'bot-aros',
    category: 'botanas',
    categoryLabel: 'BOTANAS',
    title: 'Orden aros de cebolla',
    image: IMAGES.logo,
    options: [{ label: 'Orden completa', price: 120 }],
  },
  {
    id: 'bot-papas-cargadas',
    category: 'botanas',
    categoryLabel: 'BOTANAS',
    title: 'Papas Cargadas',
    description: 'Papas Sazonadas con queso manchego y chorizo.',
    image: IMAGES.logo,
    options: [{ label: 'Orden completa', price: 130 }],
  },
];

export const TORITOS_ITEM: MenuProduct = {
  id: 'bot-toritos',
  category: 'botanas',
  categoryLabel: 'BOTANAS · PROMOCIÓN!!',
  title: 'Toritos',
  description: 'Chile Caribe Relleno De Queso, Envuelto En Tocino.',
  image: IMAGES.logo,
  options: [{ label: 'Pieza (Promoción!!)', price: 15 }],
};

export const PAPAS_ITEMS: MenuProduct[] = [
  {
    id: 'papas-francesas',
    category: 'botanas',
    categoryLabel: 'PAPAS',
    title: 'Papas Francesas',
    image: IMAGES.logo,
    options: [
      { label: 'Orden', price: 90 },
      { label: '1/2 Orden', price: 70 },
    ],
  },
  {
    id: 'salchipapas-francesas',
    category: 'botanas',
    categoryLabel: 'PAPAS',
    title: 'Salchipapas Francesas',
    image: IMAGES.logo,
    options: [
      { label: 'Orden', price: 110 },
      { label: '1/2 Orden', price: 90 },
    ],
  },
  {
    id: 'papas-sazonadas',
    category: 'botanas',
    categoryLabel: 'PAPAS',
    title: 'Papas Sazonadas',
    image: IMAGES.logo,
    options: [
      { label: 'Orden', price: 100 },
      { label: '1/2 Orden', price: 80 },
    ],
  },
  {
    id: 'salchipapas-sazonadas',
    category: 'botanas',
    categoryLabel: 'PAPAS',
    title: 'Salchipapas Sazonadas',
    image: IMAGES.logo,
    options: [
      { label: 'Orden', price: 120 },
      { label: '1/2 Orden', price: 100 },
    ],
  },
];

export const HAMBURGUESAS_ITEMS: MenuProduct[] = [
  {
    id: 'hb-sencilla',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Sencilla',
    description: '(Carne y queso)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 95 },
      { label: 'Con papas a la francesa', price: 115 },
      { label: 'Con papas sazonadas', price: 120 },
    ],
  },
  {
    id: 'hb-tocino',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Tocino',
    description: '(Carne, queso y tocino)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 115 },
      { label: 'Con papas a la francesa', price: 135 },
      { label: 'Con papas sazonadas', price: 140 },
    ],
  },
  {
    id: 'hb-jamon',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Jamón',
    description: '(Carne, queso y jamón)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 110 },
      { label: 'Con papas a la francesa', price: 130 },
      { label: 'Con papas sazonadas', price: 135 },
    ],
  },
  {
    id: 'hb-texana',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Texana',
    description: '(Carne, queso, jamón y tocino)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 125 },
      { label: 'Con papas a la francesa', price: 145 },
      { label: 'Con papas sazonadas', price: 150 },
    ],
  },
  {
    id: 'hb-mexicana',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Mexicana',
    description: '(Carne, queso, jamón, tocino y chile verde)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 130 },
      { label: 'Con papas a la francesa', price: 150 },
      { label: 'Con papas sazonadas', price: 160 },
    ],
  },
  {
    id: 'hb-champinon',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Champiñón',
    description: '(Carne, queso, jamón, tocino y champiñón)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 130 },
      { label: 'Con papas a la francesa', price: 150 },
      { label: 'Con papas sazonadas', price: 160 },
    ],
  },
  {
    id: 'hb-hawaiana',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Hawaiana',
    description: '(Carne, queso, tocino y piña)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 130 },
      { label: 'Con papas a la francesa', price: 150 },
      { label: 'Con papas sazonadas', price: 160 },
    ],
  },
  {
    id: 'hb-cow',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Cow',
    description: '(Doble carne con queso)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 130 },
      { label: 'Con papas a la francesa', price: 150 },
      { label: 'Con papas sazonadas', price: 160 },
    ],
  },
  {
    id: 'hb-super-especial',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Super Especial',
    description: '(doble carne, queso manchego, queso amarillo, jamón y tocino)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 150 },
      { label: 'Con papas a la francesa', price: 171 },
      { label: 'Con papas sazonadas', price: 176 },
    ],
  },
  {
    id: 'hb-pollo-boneless',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Pollo Boneless',
    description: '(Boneless de pollo natural o bañados en BBQ o salsa Red Hot)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 140 },
      { label: 'Con papas a la francesa', price: 160 },
      { label: 'Con papas sazonadas', price: 165 },
    ],
  },
  {
    id: 'hb-pollo-especial',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Pollo Especial',
    description: '(Boneless, jamón, queso manchego y tocino)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 160 },
      { label: 'Con papas a la francesa', price: 180 },
      { label: 'Con papas sazonadas', price: 185 },
    ],
  },
  {
    id: 'hb-pollo-plancha',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Pollo a La Plancha',
    description: '(Pechuga de pollo, queso)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 140 },
      { label: 'Con papas a la francesa', price: 160 },
      { label: 'Con papas sazonadas', price: 165 },
    ],
  },
  {
    id: 'hb-mixta',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Mixta',
    description: '(Carne, queso manchego, boneless, jamón y tocino)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 180 },
      { label: 'Con papas a la francesa', price: 200 },
      { label: 'Con papas sazonadas', price: 205 },
    ],
  },
  {
    id: 'extrema',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS · ESPECIAL',
    title: 'Extrema',
    description: '(Carne, boneles, queso manchego, queso amarillo, jamón, tocino y salchicha para asar)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 215 },
      { label: 'Con papas a la francesa', price: 235 },
      { label: 'Con papas sazonadas', price: 245 },
    ],
  },
  {
    id: 'hb-suprema',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Suprema',
    description: '(3 carnes y 3 quesos)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 170 },
      { label: 'Con papas a la francesa', price: 180 },
      { label: 'Con papas sazonadas', price: 185 },
    ],
  },
  {
    id: 'hb-nortena',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Norteña',
    description: '(Carne, queso manchego, tocino y aros de cebolla)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 140 },
      { label: 'Con papas a la francesa', price: 155 },
      { label: 'Con papas sazonadas', price: 160 },
    ],
  },
  {
    id: 'hb-guacamole',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS',
    title: 'Guacamole',
    description: '(Carne, queso manchego, tocino y aguacate)',
    image: IMAGES.hamburguesaExtrema,
    options: [
      { label: 'Sin papas', price: 140 },
      { label: 'Con papas a la francesa', price: 155 },
      { label: 'Con papas sazonadas', price: 160 },
    ],
  },
];

export const HAMBURGUESAS_EXTRAS: MenuProduct[] = [
  {
    id: 'extra-ingredientes',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS · EXTRA',
    title: 'Ingredientes extra',
    image: IMAGES.hamburguesaExtrema,
    options: [{ label: 'Porción extra', price: 30 }],
  },
  {
    id: 'extra-carne',
    category: 'hamburguesas',
    categoryLabel: 'HAMBURGUESAS · EXTRA',
    title: 'Carne extra',
    image: IMAGES.hamburguesaExtrema,
    options: [{ label: 'Porción extra', price: 50 }],
  },
];

export const COMPARTIR_ITEMS: MenuProduct[] = [
  {
    id: 'paquete-amigo',
    category: 'compartir',
    categoryLabel: "PA' COMPARTIR",
    title: 'Paquete Amigo',
    description: '2 hot dogs sencillos + Papas + Boneless.',
    image: IMAGES.chapoEspecial,
    options: [{ label: 'Paquete completo', price: 190 }],
  },
  {
    id: 'paquete-companero',
    category: 'compartir',
    categoryLabel: "PA' COMPARTIR",
    title: 'Paquete Compañero',
    description: '2 Hamburguesas sencillas + Papas + Boneless.',
    image: IMAGES.hamburguesaExtrema,
    options: [{ label: 'Paquete completo', price: 260 }],
  },
  {
    id: 'combo-chapo',
    category: 'compartir',
    categoryLabel: "PA' COMPARTIR",
    title: 'Combo Del Chapo',
    description: '1 Ord. de Boneless + Aros de Cebolla + Papas + Salchicha Para Asar.',
    image: IMAGES.hamburguesaExtrema,
    options: [{ label: 'Combo completo', price: 400 }],
  },
  {
    id: 'combo-familiar',
    category: 'compartir',
    categoryLabel: "PA' COMPARTIR",
    title: 'Combo Familiar',
    description: '2 hot dogs sencillos + 2 Hamburguesas Tocino + Papas + Boneless.',
    image: IMAGES.hamburguesaExtrema,
    options: [{ label: 'Combo completo', price: 470 }],
  },
  {
    id: 'combo-mix',
    category: 'compartir',
    categoryLabel: "PA' COMPARTIR",
    title: 'Combo Mix',
    description: '1 hot dog normal + 1 Hamburguesa sencilla + Papas + Boneless.',
    image: IMAGES.chapoEspecial,
    options: [{ label: 'Combo completo', price: 240 }],
  },
];
