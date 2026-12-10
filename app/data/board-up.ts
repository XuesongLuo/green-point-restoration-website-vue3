export interface BoardUpPrice {
  service: string
  price: string
  unit: string
  conditions: string
}

/** Publish only exact, confirmed OpenGov line items. An empty list shows call-for-pricing. */
export const boardUp = {
  phone: '(714) 882-9008',
  telephone: 'tel:+17148829008',
  canonical: 'https://greenpointrestore.com/board-up',
  services: [
    { number: '01', title: 'Door & Window Board-Up', description: 'Temporary boarding for damaged doors, windows, and exposed openings.' },
    { number: '02', title: 'Fire-Damaged Property Protection', description: 'Board-up assistance to help protect exposed property after a fire.' },
    { number: '03', title: 'Emergency Protection', description: 'Temporary protection to help limit further exposure and unauthorized access.' },
  ],
  pricing: [] as BoardUpPrice[],
}
