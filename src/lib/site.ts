export const SITE = {
  name: import.meta.env.PUBLIC_SITE_NAME || 'Diccionario IA',
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://diccionario.ajedrezpremium.com').replace(/\/$/, ''),
  description:
    '150 términos de inteligencia artificial explicados en español, con ejemplos reales de negocio. Glosario práctico para pymes y profesionales que no programan.',
  locale: 'es_ES',
  lang: 'es',
  author: 'Chess AI Agency',
  agency: 'Chess AI Agency',
  agencyUrl: 'https://agency.ajedrezpremium.com',
  email: 'chessagencyai@gmail.com',
  version: 'v10',
  edition: '10',
  year: 2026,
  updated: '2026-11-22',
  pdf: '/libro/guia-rapida-ia-20-terminos.pdf',
  pdfCompleto: '/libro/diccionario-ia.pdf',
  amazon: 'https://www.amazon.es/s?k=Diccionario+de+IA+para+tu+negocio',
  amazonPapel: 'https://www.amazon.es/dp/B0HTK58CPP?__mk_es_ES=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=2LARRPDBH30V4&dib=eyJ2IjoiMSJ9.Ef6czcMzSKez0CbhhlsLxC56VPv_O4HH1J2_fYq6Yo88uCfe53GcBRuLnG6AtG4R0PxNe-7zoCl_vBCe1I3vXNCP8gXi9c6PxN8AGryyimPNgDlBjSag5NeI97w-qSr5.nYyHy9j3A4GJwCJA_vDK9ttfRbfjRKcoJhgQPrJf84Q&dib_tag=se&keywords=DICCIONARIO+IA+PARA+TU+NEGOCIO&qid=1796223115&sprefix=diccionario+ia+para+tu+negocio%2Caps%2C110&sr=8-1&linkCode=sl2&tag=xgvigo-21&linkId=9b16231ddaff651794f94c68cd2aa84f&gaOptInStatus=true&ref_=as_li_ss_tl&ascsubtag=srctok-4ab2047af1c62192&btn_type=ss&btn_ref=srctok-4ab2047af1c62192',
  amazonEbook: 'https://www.amazon.es/dp/B0HMN79KZB?__mk_es_ES=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=2LARRPDBH30V4&dib=eyJ2IjoiMSJ9.Ef6czcMzSKez0CbhhlsLxC56VPv_O4HH1J2_fYq6Yo88uCfe53GcBRuLnG6AtG4R0PxNe-7zoCl_vBCe1I3vXNCP8gXi9c6PxN8AGryyimPNgDlBjSag5NeI97w-qSr5.nYyHy9j3A4GJwCJA_vDK9ttfRbfjRKcoJhgQPrJf84Q&dib_tag=se&keywords=DICCIONARIO+IA+PARA+TU+NEGOCIO&qid=1796223115&sprefix=diccionario+ia+para+tu+negocio%2Caps%2C110&sr=8-2&linkCode=sl2&tag=xgvigo-21&linkId=00198ecc479bf961b2adbeb58c0a57ff&gaOptInStatus=true&ref_=as_li_ss_tl&ascsubtag=srctok-35d0529d40a51669&btn_type=ss&btn_ref=srctok-35d0529d40a51669',
  amazonAutor: 'https://www.amazon.es/stores/Roberto-P%C3%A1ramos-Dom%C3%ADnguez/author/B095X9CPB7',
} as const;

export const NAV = [
  { href: '/terminos', label: 'Términos' },
  { href: '/categorias', label: 'Categorías' },
  { href: '/indice', label: 'Índice A-Z' },
  { href: '/libro', label: 'Libro' },
  { href: '/sobre', label: 'Proyecto' },
] as const;

export function urlAbsoluta(path: string): string {
  return new URL(path, SITE.url).toString();
}
