import type { Project } from '../../types/project';

export const casausd: Project = {
  id: 'casausd',
  slug: 'casausd',
  name: 'CasaUSD',
  tagline: 'A U.S. mortgage simulator that compares Conventional and FHA loans in dollars and reais.',
  shortDescription:
    'An educational mortgage simulator for buyers evaluating Conventional and FHA financing, cash to close, extra payments, and Brazil-to-U.S. remittances.',
  overview: [
    'CasaUSD is a web application for simulating U.S. home financing. It is aimed at buyers who need to compare Conventional and FHA programs on the same scenario, including households that fund part of the purchase from Brazil.',
    'The simulator calculates down payment, closing costs, cash to close, principal and interest, mortgage insurance, homeowners insurance, property tax, and HOA dues, then converts the results to Brazilian reais.',
  ],
  context: [
    {
      title: 'An interface in Portuguese',
      description:
        'CasaUSD speaks to Brazilian buyers, so the interface is written in Brazilian Portuguese. The name combines “casa,” the Portuguese word for house, with USD. Familiar U.S. mortgage terms such as “cash to close,” “closing,” and “discount points” stay in English alongside the Portuguese explanations.',
    },
    {
      title: 'Two currencies on every result',
      description:
        'Each amount appears in U.S. dollars with its equivalent in Brazilian reais (R$) underneath. Real amounts use Brazilian number formatting, so R$ 20.878,08 means 20,878.08 reais.',
    },
    {
      title: 'The cost of sending money from Brazil',
      description:
        'The simulator separates money already in the U.S. from money sent from Brazil. Remittances include the FX spread charged on the exchange rate and IOF (Imposto sobre Operações Financeiras), the Brazilian tax on financial transactions.',
    },
  ],
  problem: [
    'U.S. mortgage offers mix loan program rules, insurance, taxes, closing costs, and cash-to-close requirements that are difficult to compare from a lender worksheet alone.',
    'Buyers who hold funds in Brazil also need to understand how much of the purchase and monthly payment is paid onshore in dollars versus remitted from Brazil, including FX spread and IOF.',
  ],
  solution: [
    'CasaUSD runs Conventional and FHA calculations side by side from one set of inputs, then shows payment composition, amortization, extra-payment impact, and remittance costs.',
    'Users can save named scenarios in the browser or, when signed in, persist them per account. Exchange rates are fetched from a public FX API with an editable fallback.',
  ],
  categories: ['Fintech', 'Full-Stack Web', 'Financial Simulation'],
  technologies: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Recharts'],
  technologyStack: [
    { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Recharts'] },
    { category: 'Backend', items: ['Next.js route handlers', 'Scenario APIs', 'Input normalization'] },
    { category: 'Databases', items: ['PostgreSQL', 'Neon-compatible connection', 'PGlite for local development'] },
    { category: 'Integrations', items: ['Frankfurter USD to BRL exchange rates'] },
  ],
  features: [
    'Side-by-side Conventional and FHA simulation for the same home purchase.',
    'Down payment by percentage or by lender-approved loan amount.',
    'Closing-cost, transfer-tax, commission, discount-point, insurance, tax, and HOA inputs.',
    'PMI cancellation rules for Conventional loans and FHA upfront and annual MIP rules used by the simulator.',
    'Monthly and semiannual extra payments, with time and interest saved versus a schedule without extras.',
    'Split of closing cash and monthly payments between onshore U.S. dollars and remittances from Brazil.',
    'USD to BRL conversion with optional FX spread and IOF.',
    'Annual summary, amortization table, charts, and CSV export.',
    'Local scenario storage, plus account-scoped saved scenarios when authentication and a database are available.',
  ],
  architecture: {
    summary: [
      'CasaUSD is a Next.js application. Mortgage math lives in a dedicated TypeScript module used by the simulator UI.',
      'The browser can keep the current inputs and local scenarios in localStorage. Authenticated users can list, save, and delete named scenarios through API routes.',
      'Scenario records are stored in PostgreSQL when a database URL is configured. Local development can fall back to in-memory PGlite. SQL migrations create the scenarios table and apply in order.',
    ],
    components: [
      {
        name: 'Simulator UI',
        description: 'Collects scenario inputs, compares both loan programs, and presents reports, charts, and CSV export.',
      },
      {
        name: 'Mortgage engine',
        description:
          'Computes payment schedules, insurance duration, cash to close, extra-payment impact, and remittance totals.',
      },
      {
        name: 'FX route',
        description: 'Fetches the latest USD to BRL rate and returns a fallback rate if the upstream request fails.',
      },
      {
        name: 'Scenario persistence',
        description: 'Normalizes saved inputs and stores named scenarios per authenticated owner.',
      },
    ],
  },
  challenges: [
    {
      title: 'Modeling two loan programs without hiding the differences',
      description:
        'Conventional PMI and FHA MIP follow different down-payment minimums, insurance duration rules, and loan-amount adjustments. The simulator keeps those rules in the calculation engine and surfaces program-specific warnings.',
    },
    {
      title: 'Separating educational estimates from lender quotes',
      description:
        'Insurance, tax, MIP, and PMI figures vary by lender and location. The product presents the numbers as estimates and keeps the underlying rates editable.',
    },
    {
      title: 'Persisting scenarios across anonymous and signed-in use',
      description:
        'The application supports browser-only use and account-backed storage. Saved inputs are normalized so older scenario shapes can still be loaded.',
    },
  ],
  decisions: [
    {
      title: 'One calculation module for both programs',
      description:
        'Conventional and FHA results are produced by the same simulation function with program-specific insurance and down-payment rules, which keeps the comparison consistent.',
    },
    {
      title: 'Editable assumptions instead of hidden defaults',
      description:
        'Rates for insurance, tax, PMI, points, commissions, FX spread, and IOF remain visible inputs so users can replace the built-in estimates.',
    },
    {
      title: 'Database fallback for local development',
      description:
        'The data layer prefers an external PostgreSQL URL, then a platform database URL, and otherwise uses in-memory PGlite so the app can run without a hosted database.',
    },
  ],
  testing: [
    'API routes validate required scenario payloads and restrict saved scenarios to the authenticated owner.',
    'The FX route rejects invalid upstream payloads and returns a documented fallback rate.',
    'Saved inputs are normalized before they are reused, including legacy funding fields.',
  ],
  cover: {
    src: 'images/projects/casausd/simulator.jpg',
    alt: 'CasaUSD simulator comparing Conventional and FHA cash to close and monthly payments',
  },
  screenshots: [
    {
      src: 'images/projects/casausd/simulator.jpg',
      alt: 'CasaUSD three-step mortgage simulator with live Conventional and FHA comparison',
      caption: 'Scenario inputs and live Conventional versus FHA comparison.',
      translations: [
        { original: 'Monte o cenário em três passos', english: 'Build the scenario in three steps' },
        { original: 'Cenários salvos', english: 'Saved scenarios' },
        { original: 'Imóvel · Custos · Origem', english: 'Property · Costs · Funding source' },
        { original: 'Preço e financiamento', english: 'Price and financing' },
        { original: 'Preço do imóvel', english: 'Home price' },
        { original: 'Por % de entrada / Financiamento aprovado', english: 'By down payment % / Approved loan amount' },
        { original: 'Juros de tabela (note rate)', english: 'Stated interest rate (note rate)' },
        { original: 'Prazo: 30 anos', english: 'Term: 30 years' },
        { original: 'Quem pede menos agora', english: 'Which one costs less upfront' },
        { original: 'Parcela mensal total / Juros totais', english: 'Total monthly payment / Total interest' },
        { original: 'USD nos EUA vs remessa do Brasil', english: 'USD in the U.S. vs. remittance from Brazil' },
      ],
    },
    {
      src: 'images/projects/casausd/results.jpg',
      alt: 'CasaUSD side-by-side Conventional and FHA result cards',
      caption: 'Side-by-side Conventional and FHA results, including remittance costs.',
      translations: [
        { original: 'Conventional vs FHA, lado a lado', english: 'Conventional vs. FHA, side by side' },
        {
          original: 'Compara o que sai em dólar nos EUA com o que vem do Brasil (IOF + spread).',
          english: 'Compares what is paid in dollars in the U.S. with what comes from Brazil (IOF tax + spread).',
        },
        { original: 'Privado / Governo', english: 'Private / Government' },
        { original: 'Menor caixa / Menor parcela', english: 'Lowest cash needed / Lowest payment' },
        { original: 'Entrada / Financiado', english: 'Down payment / Amount financed' },
        { original: 'Taxa 6,75% (sem compra de juros)', english: '6.75% rate (no discount points bought)' },
        { original: 'Transação (corretagem / imposto)', english: 'Transaction (broker commission / tax)' },
        { original: 'Sem remessa', english: 'No remittance' },
        { original: 'Prestação / mês via Brasil', english: 'Monthly payment funded from Brazil' },
      ],
    },
  ],
  repositoryUrl: 'https://github.com/marceloprr/casausd',
  repositoryVisibility: 'public',
  featured: false,
  displayOrder: 4,
  accent: 'warm',
  seo: {
    title: 'CasaUSD | Marcelo Rodrigues',
    description:
      'Case study of CasaUSD, a Next.js mortgage simulator that compares Conventional and FHA loans and converts U.S. housing costs to Brazilian reais.',
  },
};
