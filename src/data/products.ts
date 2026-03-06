const IMG = "https://www.freelifeitalia.it/_next/static/media";

export type Product = {
  slug: string;
  name: string;
  code: string;
  description: string;
  image: string;
  variants: { label: string; weight: string }[];
  claim?: string;
  note?: string;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  seasonal?: boolean;
  products: Product[];
};

export const categories: Category[] = [
  {
    slug: "crostate",
    name: "Crostate",
    tagline: "Fragranti e dolci crostate",
    description:
      "Le nostre crostate artigianali, preparate con ingredienti selezionati e tanta passione. Fragranti, dolci e irresistibili — naturalmente senza glutine e senza lattosio.",
    image: `${IMG}/crostate.20b37a92.jpg`,
    products: [],
  },
  {
    slug: "frollini",
    name: "Frollini",
    tagline: "Il classico frollino e le sue versioni golose",
    description:
      "Il frollino come lo hai sempre desiderato: croccante, burroso e goloso. Disponibile in tante varianti tutte da scoprire, perfette per la colazione o la merenda.",
    image: `${IMG}/classico-frollino.0e66c8c8.png`,
    products: [],
  },
  {
    slug: "biscotti",
    name: "Biscotti",
    tagline: "I biscotti più amati",
    description:
      "I nostri biscotti più amati, perfetti per ogni momento della giornata. Dalla colazione alla merenda, un piccolo piacere che non rinuncia mai al gusto.",
    image: `${IMG}/biscotti-amati.b4f46ed2.jpg`,
    products: [],
  },
  {
    slug: "creme",
    name: "Creme",
    tagline: "Le creme spalmabili",
    description:
      "Creme spalmabili golose e vellutate, ideali per farcire, spalmare o gustare al cucchiaio. Un piacere irresistibile, buono per tutti.",
    image: `${IMG}/le-creme.ab379466.png`,
    products: [],
  },
  {
    slug: "salati",
    name: "Salati",
    tagline: "I nostri salati",
    description:
      "La nostra linea salata: snack croccanti e sfiziosi per l'aperitivo, una pausa gustosa o un antipasto che sorprende. Sempre senza glutine e senza lattosio.",
    image: `${IMG}/nostri-salati.59d86e59.png`,
    products: [],
  },
  {
    slug: "natale",
    name: "Dolci di Natale",
    tagline: "I nostri dolci di Natale, tutti da provare",
    description:
      "I nostri dolci di Natale realizzati in vari gusti, tutti da provare. Artigianali, soffici e irresistibili, per un Natale buono per tutti.",
    image: `${IMG}/gianduia_ambientata.d929ed1d.jpg`,
    seasonal: true,
    products: [
      {
        slug: "gianduia",
        name: "Dolce di Natale Gianduia",
        code: "FL00021",
        description:
          "Un impasto soffice come una carezza risveglia i momenti più autentici delle feste, evocando ricordi d'infanzia e calore familiare. L'intensa copertura al fondente, arricchita da preziose codette al cacao, dona una splendida armonia tra dolcezza e croccantezza, come un abbraccio inatteso. Perfetto da abbinare alla crema al gianduia, compresa nella confezione.",
        image: `${IMG}/gianduia_ambientata.d929ed1d.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 700gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "pistacchio",
        name: "Dolce di Natale Pistacchio",
        code: "FL00022",
        description:
          "Soffice lievitato artigianale, senza canditi, caratterizzato da delicate note d'arancia. Ricoperto da una raffinata glassa bianca con granella croccante di pistacchio. In abbinamento, una crema spalmabile al pistacchio inclusa nella confezione.",
        image: `${IMG}/pistacchio_ambientata.646c00c3.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 700gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "zabaione",
        name: "Dolce di Natale Zabaione",
        code: "FL00023",
        description:
          "Soffice e fragrante, con canditi profumati all'interno. Rifinito con codette di zucchero e mandorle intere croccanti per una nota di gusto e contrasto. In abbinamento, un vasetto di cremoso zabaglione, per un tocco avvolgente che esalta ogni morso.",
        image: `${IMG}/tradizionale_ambientata.e249c88c.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 700gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "dubai",
        name: "Dolce di Natale Dubai Pistacchio",
        code: "FL00024",
        description:
          "Ispirato alla celebre tavoletta di cioccolato Dubai, il nostro Dolce di Natale sarà il protagonista delle feste natalizie. La copertura di dolce cacao, con una sottile granella di pistacchi, regala una nota aromatica decisa e una dolcezza avvolgente. A impreziosire l'esperienza gustativa nella confezione è presente una crema vellutata al pistacchio e fili croccanti di pasta kataifi.",
        image: `${IMG}/dubai_ambientata.c78d7ec5.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 700gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "caramello-salato",
        name: "Dolce di Natale Caramello Salato",
        code: "FL00025",
        description:
          "Un impasto soffice e leggero accoglie i profumi autentici delle feste. La copertura al caramello salato, impreziosita da crumble croccante, aggiunge carattere e dolce intensità. A completare l'esperienza, una vellutata crema al caramello salato da spalmare, inclusa nella confezione.",
        image: `${IMG}/caramello_ambientata.3af902d2.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 700gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "amarena",
        name: "Dolce di Natale Amarena",
        code: "FL00026",
        description:
          "Delicato, morbido e ricco di gocce di cioccolato. Ricoperto da una glassa fondente intensa con codette croccanti al cacao. In abbinamento, una composta di amarene da spalmare per un contrasto goloso.",
        image: `${IMG}/amarena_ambientata.a448dbcd.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 700gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
    ],
  },
  {
    slug: "pasqua",
    name: "Dolce di Pasqua",
    tagline: "Il vero protagonista di una Pasqua buona per tutti",
    description:
      'FreeLife Italia vi propone il Dolce di Pasqua, il vero protagonista di una Pasqua buona "per tutti". Dolce tipico della tradizione italiana, sapientemente rivisitato in una versione senza glutine e senza lattosio, per permettere a tutti di gustarne la bontà.',
    image: `${IMG}/dolce-pasqua-tradizionale.cfc17a5d.jpg`,
    seasonal: true,
    products: [
      {
        slug: "tradizionale",
        name: "Dolce di Pasqua Tradizionale",
        code: "FL00014",
        description:
          "Soffice lievitato arricchito con morbidi canditi di arancia e cedro e ricoperto da una croccante glassa alle mandorle. Da gustare insieme alla crema allo zabaione, inclusa nella confezione. Naturalmente senza glutine e senza lattosio.",
        image: `${IMG}/dolce-pasqua-tradizionale.cfc17a5d.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 600gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "cioccolato",
        name: "Dolce di Pasqua al Cioccolato",
        code: "FL00015",
        description:
          "Soffice lievitato arricchito con gocce di cioccolato fondente 55% e ricoperto da una croccante glassa alle mandorle. Da gustare con la crema al gianduia, inclusa nella confezione. Naturalmente senza glutine e senza lattosio.",
        image: `${IMG}/dolce-pasqua-cioccolato.a094352d.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 600gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
      {
        slug: "pandorato",
        name: "Dolce di Pasqua Pandorato Senza Canditi",
        code: "FL00016",
        description:
          "Soffice lievitato dalle dolci note di arancia, senza canditi, ricoperto da una croccante glassa alle mandorle. Da gustare con la crema al pistacchio, inclusa nella confezione. Naturalmente senza glutine e senza lattosio.",
        image: `${IMG}/dolce-pasqua-pistacchio.737b76ee.jpg`,
        variants: [{ label: "Confezione", weight: "1 x 600gr + 1 x 200gr" }],
        claim: "Senza glutine e senza lattosio.",
        note: "Prodotto artigianale soggetto a calo di peso",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug);
}
