import type { Project } from '../../types/project';

export const desapego: Project = {
  id: 'desapego',
  slug: 'desapego',
  name: 'Desapego',
  tagline: 'A public storefront for household items, with WhatsApp inquiries and authenticated listing management.',
  shortDescription:
    'A Firebase-hosted marketplace for a household move sale in São Paulo, with public listings, referral links, sales tracking, and an admin dashboard.',
  overview: [
    'Desapego is a live storefront for selling household items during a move. Visitors browse active listings, filter by category, search, and contact the seller on WhatsApp.',
    'The public site is separate from listing management, referral-link generation, and a private dashboard for stock, sales history, and referral activity.',
  ],
  context: [
    {
      title: 'What “desapego” means',
      description:
        'In Brazil, a “desapego” (literally “detachment” or “letting go”) is a personal sale of used belongings, similar to a garage sale or moving sale. The storefront headline, “Desapego de Tudo,” means “Everything Must Go.”',
    },
    {
      title: 'Built for local buyers',
      description:
        'The site is written in Brazilian Portuguese for buyers in São Paulo’s North Zone (Zona Norte, abbreviated “ZN”), around the Freguesia do Ó neighborhood. Prices are in Brazilian reais (R$), and buyers pick up their items locally.',
    },
    {
      title: 'Selling through friends and WhatsApp',
      description:
        'WhatsApp is an everyday way to buy and sell in Brazil, so conversations with buyers continue there. Friends can help by sharing referral links, including posts on WhatsApp Status, the app’s temporary stories feature.',
    },
  ],
  problem: [
    'A household relocation creates many items that need to be shown, priced, reserved, and marked sold without relying only on informal chat threads.',
    'The seller also needs a simple way for friends to share specific items, track remaining stock, and see which referrals led to interest or sales.',
  ],
  solution: [
    'The public catalog reads listings from Firebase Realtime Database and opens a WhatsApp conversation with a prepared message for the selected item.',
    'Authenticated administration covers listing edits, photos, stock, sold status, sales records, referral links, and dashboard metrics. Public pages can read listings; writes require a signed-in administrator.',
  ],
  categories: ['Local Marketplace', 'Firebase', 'Web Application'],
  technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase Hosting', 'Firebase Realtime Database', 'Firebase Authentication'],
  technologyStack: [
    { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
    { category: 'Backend services', items: ['Firebase Realtime Database', 'Firebase Authentication'] },
    { category: 'Infrastructure', items: ['Firebase Hosting', 'GitHub Actions deployment'] },
    { category: 'Integrations', items: ['WhatsApp inquiry links', 'Referral query parameters'] },
  ],
  features: [
    'Public listing catalog with search, category filters, pagination, and photo zoom.',
    'Item detail views, sold or unavailable states, and WhatsApp contact buttons.',
    'Referral links that carry an introducer’s name into the storefront and WhatsApp message.',
    'Authenticated listing management for create, edit, activate, deactivate, stock, photos, and sold status.',
    'Sales history with buyer, referrer, dates, and price fields.',
    'Shareable WhatsApp artwork generated from a listing.',
    'Dashboard metrics for active listings, stock, categories, sales over time, referrals, and recent history.',
  ],
  architecture: {
    summary: [
      'Desapego is a static multi-page site hosted on Firebase Hosting. Shared JavaScript handles categories, search, and pagination.',
      'Listings live in Firebase Realtime Database. The storefront and referral page only read listing data. Management and dashboard pages require Firebase Authentication.',
      'Database rules allow public reads of listings and restrict writes to an authenticated administrator. GitHub Actions deploys the site when changes land on the main branch.',
    ],
    components: [
      {
        name: 'Public storefront',
        description: 'Catalog, filters, item details, and WhatsApp inquiry flow for visitors.',
      },
      {
        name: 'Referral page',
        description: 'Lets an introducer generate storefront links that include their name.',
      },
      {
        name: 'Listing administration',
        description: 'Authenticated tools for inventory, photos, sales registration, and WhatsApp share assets.',
      },
      {
        name: 'Operations dashboard',
        description: 'Read-only metrics over listings, stock, sales events, and referral activity.',
      },
    ],
  },
  challenges: [
    {
      title: 'Keeping the catalog public without opening writes',
      description:
        'Visitors need to browse listings without an account, while only the seller should change inventory. The application combines public reads with authenticated writes enforced by database rules.',
    },
    {
      title: 'Tracking stock and sold items',
      description:
        'Listings can have multiple units. Stock of zero hides an item from the public catalog, and sales events are recorded separately so history can be edited without silently rewriting inventory.',
    },
  ],
  decisions: [
    {
      title: 'Static hosting with a managed realtime database',
      description:
        'A static site plus Firebase keeps hosting and data storage simple for a personal storefront, without introducing a custom application server.',
    },
    {
      title: 'WhatsApp as the transaction channel',
      description:
        'The site does not process payments. It prepares the inquiry and leaves negotiation and pickup arrangements to WhatsApp, which matches how local buyers already communicate.',
    },
    {
      title: 'Referral attribution in the inquiry itself',
      description:
        'Referral names travel in the storefront URL and WhatsApp message so the seller can see who introduced a buyer without a separate CRM.',
    },
  ],
  cover: {
    src: 'images/projects/desapego/furniture.jpg',
    alt: 'Desapego storefront filtered to furniture listings with prices and WhatsApp buttons',
  },
  screenshots: [
    {
      src: 'images/projects/desapego/storefront.jpg',
      alt: 'Desapego public catalog with search, category filters, and listing cards',
      caption: 'Public storefront with search, category filters, and WhatsApp inquiry buttons.',
      translations: [
        { original: 'Desapego de Tudo', english: 'Everything Must Go' },
        {
          original: 'Mudança para os Estados Unidos, vendendo o que não vai na viagem.',
          english: 'Moving to the United States, selling what isn’t coming with us.',
        },
        { original: 'Anúncios', english: 'Listings' },
        { original: 'Valores indicados; retirada em São Paulo.', english: 'Prices as shown; pickup in São Paulo.' },
        { original: 'Buscar por título, descrição ou categoria…', english: 'Search by title, description, or category…' },
        {
          original: 'Todos · Móveis · Bebidas · Eletrônicos · Bebês · Esportes e lazer',
          english: 'All · Furniture · Drinks · Electronics · Baby · Sports and leisure',
        },
        { original: 'Última Unidade / 2 disponíveis', english: 'Last unit / 2 available' },
        { original: 'Mais detalhes', english: 'More details' },
      ],
    },
    {
      src: 'images/projects/desapego/furniture.jpg',
      alt: 'Desapego catalog filtered to the furniture category',
      caption: 'Category filter showing furniture listings.',
      translations: [
        { original: 'Móveis', english: 'Furniture' },
        { original: 'Escrivaninha com 2 Gavetas + Nichos Laterais', english: 'Desk with 2 drawers + side shelves' },
        {
          original: 'Armário / Cômoda Multiuso com 4 Gavetas Telescópicas e Portas',
          english: 'Multipurpose cabinet / dresser with 4 full-extension drawers and doors',
        },
        {
          original: 'Poltrona Decorativa Estofada com Base Cromada',
          english: 'Upholstered accent chair with chrome base',
        },
      ],
    },
    {
      src: 'images/projects/desapego/detail.jpg',
      alt: 'Desapego listing detail modal with photo gallery, price, and description',
      caption: 'Listing detail view with photo gallery and item description.',
      translations: [
        { original: 'Clique na foto para ampliar e inspecionar', english: 'Click the photo to zoom in and inspect' },
        { original: 'Escrivaninha com 2 Gavetas + Nichos Laterais', english: 'Desk with 2 drawers + side shelves' },
        { original: 'Mesa perfeita pra home office ou estudos!', english: 'Perfect desk for working from home or studying!' },
        {
          original: 'Visual moderno na cor preta que combina com qualquer ambiente.',
          english: 'Modern black finish that goes with any room.',
        },
        { original: 'Tamanho: 120×76×47cm', english: 'Size: 120×76×47 cm (about 47×30×19 in)' },
        {
          original: 'Tem alguns riscos e marcas de uso… estrutura firme e pronta pra uso!',
          english: 'Has a few scratches and signs of wear… sturdy and ready to use!',
        },
        { original: 'Obrigado pela visita.', english: 'Thanks for visiting.' },
      ],
    },
    {
      src: 'images/projects/desapego/referrals.jpg',
      alt: 'Desapego referral page for generating storefront links with an introducer name',
      caption: 'Referral page for generating storefront and listing links.',
      translations: [
        { original: 'Links com sua indicação', english: 'Links with your referral' },
        {
          original: 'Escolha como quer aparecer no site e no WhatsApp.',
          english: 'Choose how you want to appear on the site and on WhatsApp.',
        },
        { original: 'Seu nome na indicação', english: 'Your referral name' },
        { original: 'Texto que aparece para quem abre o link', english: 'Text shown to anyone who opens the link' },
        { original: 'Vitrine inteira', english: 'Entire storefront' },
        { original: 'Copiar link da vitrine', english: 'Copy storefront link' },
        { original: 'Copiar texto (Status)', english: 'Copy text (for WhatsApp Status)' },
        { original: 'Anúncios ativos', english: 'Active listings' },
      ],
    },
  ],
  repositoryUrl: 'https://github.com/marceloprr/desapego-evelmarc',
  repositoryVisibility: 'public',
  liveDemoUrl: 'https://desapego-evelmarc.web.app',
  status: 'Active',
  featured: false,
  displayOrder: 5,
  accent: 'default',
  seo: {
    title: 'Desapego | Marcelo Rodrigues',
    description:
      'Case study of Desapego, a Firebase-hosted storefront with public listings, WhatsApp inquiries, referral links, and authenticated inventory management.',
  },
};
