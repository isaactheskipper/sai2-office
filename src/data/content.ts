export type Solution = {
  slug: string
  title: string
  navTitle: string
  index: string
  short: string
  description: string
  image: string
  imageAlt: string
  facts: string[]
  variant: 'feature' | 'split' | 'image' | 'dark' | 'soft'
}

export const solutions: Solution[] = [
  {
    slug: 'it-office-automation',
    title: 'IT & Office Automation',
    navTitle: 'IT & Office Automation',
    index: '01',
    short: 'Technology that keeps work moving.',
    description:
      'Printing and imaging hardware, audio-visual equipment, networking and security, data centre infrastructure, power backup and document workflow systems.',
    image: '/images/official-sai-office-0003-printing-imaging-hardware-devices-632.webp',
    imageAlt: 'A printer and laptop set up in a modern office',
    facts: ['Printing & imaging', 'Networking & security', 'Data centre & power'],
    variant: 'feature',
  },
  {
    slug: 'stationery',
    title: 'Stationery & Office Supplies',
    navTitle: 'Stationery',
    index: '02',
    short: 'The everyday, done properly.',
    description:
      'Office and school stationery through Officepoint and Veda, alongside writing, art and adhesive brands including Crayola and UHU.',
    image: '/images/official-sai-stationery-0000-stationery-1-632.webp',
    imageAlt: 'Coloured pens, pencils and rulers arranged on a desk',
    facts: ['Officepoint & Veda', 'Crayola & UHU', 'Office & school ranges'],
    variant: 'split',
  },
  {
    slug: 'office-furniture',
    title: 'Office Furniture',
    navTitle: 'Office Furniture',
    index: '03',
    short: 'Workspaces built around people.',
    description:
      'Desking, seating and filing solutions — from executive and reception desks to ergonomic chairs, cabinets and bookcases.',
    image: '/images/official-sai-office-furniture-0001-chair-solutions-632.webp',
    imageAlt: 'A modern office chair beside a desk in a bright workspace',
    facts: ['Desking', 'Seating', 'Filing & storage'],
    variant: 'image',
  },
  {
    slug: 'solar-power',
    title: 'Solar & Power Solutions',
    navTitle: 'Solar & Power',
    index: '04',
    short: 'Continuity, from the source.',
    description:
      'Solar equipment from Blue Edge, plus power inverters, UPS and stabilisers, with installation support for business continuity.',
    image: '/images/solar-field-900.webp',
    imageAlt: 'Rows of solar panels under a bright sky',
    facts: ['Blue Edge solar', 'UPS & inverters', 'Installation support'],
    variant: 'dark',
  },
  {
    slug: 'cooling',
    title: 'Cooling Solutions',
    navTitle: 'Cooling Solutions',
    index: '05',
    short: 'Comfort for commercial spaces.',
    description:
      'Air conditioners, commercial outdoor units and cassette systems from Blue Edge, available to buy or lease through Office Technologies Limited.',
    image: '/images/official-sai-climate-control-0001-cooling-632.webp',
    imageAlt: 'A wall-mounted air conditioner in a calm, bright room',
    facts: ['Air conditioners', 'Cassette systems', 'Purchase or lease'],
    variant: 'soft',
  },
  {
    slug: 'leasing',
    title: 'Equipment Leasing',
    navTitle: 'Leasing',
    index: '06',
    short: 'Access without the capital outlay.',
    description:
      'Short- and long-term leasing of photocopiers and production printers through affiliate Office Technologies Limited.',
    image: '/images/official-sai-office-0008-leasing-2-632.webp',
    imageAlt: 'A person using a multifunction office printer',
    facts: ['Short term', 'Long term', 'Photocopiers & production printers'],
    variant: 'split',
  },
]

export const capabilities = [
  { value: '1994', label: 'Established in Nairobi' },
  { value: '500+', label: 'Trained staff, as published' },
  { value: '48 hrs', label: 'Delivery on orders, as published' },
  { value: '4', label: 'East African markets' },
]

export const strengths = [
  {
    title: 'Direct importers',
    body: 'SAI Office describes itself as a direct importer, wholesaler and distributor of printing, office automation, stationery, IT, climate control and power products.',
  },
  {
    title: 'Range and variety',
    body: 'The company reports more than 100 categories across school and office stationery and IT equipment, with over 20,000 SKUs.',
  },
  {
    title: 'Service support',
    body: 'A customer service approach built around understanding each client’s requirements and supporting them beyond delivery.',
  },
  {
    title: 'Regional presence',
    body: 'Operations in Kenya, Uganda, Tanzania and Rwanda, with a dealer network described as reaching across the country.',
  },
  {
    title: 'Delivery',
    body: 'Orders are delivered within 48 hours of placement, as published by SAI Office.',
  },
  {
    title: 'Group strength',
    body: 'Part of the Ramco Group, founded in 1948, with more than 50 companies and over 4,000 employees across East Africa.',
  },
]

export const services = [
  {
    index: '01',
    title: 'Power installation',
    body: 'Installation of UPS systems, inverters and stabilisers for offices and IT environments.',
    link: '/solutions/solar-power#power',
    linkLabel: 'Power solutions',
  },
  {
    index: '02',
    title: 'Networking',
    body: 'Network installation and configuration for business premises.',
    link: '/solutions/it-office-automation#networking-security',
    linkLabel: 'Networking & security',
  },
  {
    index: '03',
    title: 'CCTV installation',
    body: 'Installation of CCTV systems as part of SAI Office’s security offering.',
    link: '/solutions/it-office-automation#networking-security',
    linkLabel: 'Security solutions',
  },
  {
    index: '04',
    title: 'Maintenance',
    body: 'Maintenance support for the equipment SAI Office supplies.',
    link: '/contact',
    linkLabel: 'Talk to the team',
  },
  {
    index: '05',
    title: 'Servicing & technical support',
    body: 'Proserve is named by SAI Office as its official servicing partner.',
    link: '/contact',
    linkLabel: 'Request support',
  },
  {
    index: '06',
    title: 'Equipment leasing',
    body: 'Photocopier and production printer leasing through Office Technologies Limited.',
    link: '/solutions/leasing',
    linkLabel: 'Explore leasing',
  },
]

export type Brand = {
  name: string
  logo: string
  group: 'Technology & imaging' | 'Power & infrastructure' | 'Stationery & supplies'
  note: string
  url?: string
  featured?: boolean
  scale?: 'wide' | 'normal' | 'compact'
}

export const brands: Brand[] = [
  {
    name: 'Epson',
    logo: '/brands/epson.svg',
    group: 'Technology & imaging',
    note: 'Distributorship acquired in 1996, according to the SAI Office timeline.',
    url: 'https://epson.com',
    featured: true,
  },
  {
    name: 'Brother',
    logo: '/brands/brother.svg',
    group: 'Technology & imaging',
    note: 'Distributorship acquired in 2016, according to the SAI Office timeline.',
    url: 'https://www.brother.com',
    featured: true,
  },
  {
    name: 'Canon',
    logo: '/brands/canon.svg',
    group: 'Technology & imaging',
    note: 'Named among the printing and imaging brands SAI Office supplies.',
    url: 'https://www.canon.com',
    featured: true,
  },
  {
    name: 'HP',
    logo: '/brands/hp.svg',
    group: 'Technology & imaging',
    note: 'Named among the printing and imaging brands SAI Office supplies.',
    url: 'https://www.hp.com',
    featured: true,
    scale: 'wide',
  },
  {
    name: 'Konica Minolta',
    logo: '/brands/konica.svg',
    group: 'Technology & imaging',
    note: 'Distributorship acquired in 2019, according to the SAI Office timeline.',
    url: 'https://www.konicaminolta.com',
    featured: true,
    scale: 'wide',
  },
  {
    name: 'APC',
    logo: '/brands/sai-office-veda-apc.png',
    group: 'Power & infrastructure',
    note: 'SAI Office publishes that it is an authorised APC distributor for East Africa.',
    url: 'https://www.apc.com',
    featured: true,
    scale: 'compact',
  },
  {
    name: 'Eaton',
    logo: '/brands/eaton.svg',
    group: 'Power & infrastructure',
    note: 'Named among the data centre and power brands SAI Office supplies.',
    url: 'https://www.eaton.com',
    featured: true,
    scale: 'wide',
  },
  {
    name: 'Crayola',
    logo: '/brands/crayola.svg',
    group: 'Stationery & supplies',
    note: 'SAI Office publishes that it is an authorised Crayola distributor for East Africa.',
    url: 'https://www.crayola.com',
    featured: true,
    scale: 'wide',
  },
  {
    name: 'Blue Edge',
    logo: '/brands/sai-office-veda-blue-edge-1.png',
    group: 'Power & infrastructure',
    note: 'SAI Office publishes that it is the official Blue Edge distributor for East Africa.',
    scale: 'compact',
  },
  {
    name: 'UHU',
    logo: '/brands/sai-office-veda-uhu-1.png',
    group: 'Stationery & supplies',
    note: 'SAI Office publishes that it is an authorised UHU distributor for East Africa.',
    scale: 'compact',
  },
  {
    name: 'Staedtler',
    logo: '/brands/sai-office-veda-staedtler.png',
    group: 'Stationery & supplies',
    note: 'Named among the stationery brands SAI Office sells.',
    url: 'https://www.staedtler.com',
    scale: 'compact',
  },
  {
    name: 'Uni-ball',
    logo: '/brands/sai-office-veda-uni-ball.png',
    group: 'Stationery & supplies',
    note: 'Named among the stationery brands SAI Office sells.',
    url: 'https://www.uni-ball.com',
    scale: 'compact',
  },
  {
    name: 'Kangaroo',
    logo: '/brands/kangaro.png',
    group: 'Stationery & supplies',
    note: 'Named among the stationery brands SAI Office sells.',
    scale: 'compact',
  },
  {
    name: 'Officepoint',
    logo: '/brands/sai-office-office-point.png',
    group: 'Stationery & supplies',
    note: 'One of SAI Office’s own stationery brands.',
    scale: 'compact',
  },
]

export type Catalogue = {
  title: string
  category: 'IT & office' | 'Stationery' | 'Furniture'
  file: string
  cover: string
  size: string
  description: string
}

export const catalogues: Catalogue[] = [
  {
    title: 'Officepoint Catalogue 2026',
    category: 'Stationery',
    file: '/catalogues/officepoint-2026.pdf',
    cover: '/catalogues/cover-officepoint-2026.webp',
    size: '5.8 MB',
    description: 'The current Officepoint range across office and school supplies.',
  },
  {
    title: 'Officepoint IT Accessories',
    category: 'IT & office',
    file: '/catalogues/officepoint-it-accessories.pdf',
    cover: '/catalogues/cover-officepoint-it.webp',
    size: '1.1 MB',
    description: 'IT accessories and computing essentials from the Officepoint range.',
  },
  {
    title: 'Furniture Catalogue 2024',
    category: 'Furniture',
    file: '/catalogues/furniture-2024.pdf',
    cover: '/catalogues/cover-furniture.webp',
    size: '1.9 MB',
    description: 'Desking, seating and storage for modern workplaces.',
  },
  {
    title: 'Veda Catalogue',
    category: 'Stationery',
    file: '/catalogues/veda-catalogue.pdf',
    cover: '/catalogues/cover-veda.webp',
    size: '1.5 MB',
    description: 'The Veda stationery collection for office and school.',
  },
  {
    title: 'Veda Craft Series',
    category: 'Stationery',
    file: '/catalogues/veda-craft-series.pdf',
    cover: '/catalogues/cover-veda-craft.webp',
    size: '750 KB',
    description: 'Craft, colour and creative supplies from Veda.',
  },
]

export const timeline = [
  { year: '1994', text: 'Sai Office Supplies is incorporated in Nairobi.' },
  { year: '1996', text: 'Distributorship of Epson and APC acquired for East Africa.' },
  { year: '1998', text: 'Officemart established as an online retail store for stationery and IT products.' },
  { year: '2003', text: 'Office Technologies Limited established, offering printing and document leasing solutions.' },
  { year: '2004', text: 'Officepoint and Skoolpoint stationery ranges introduced.' },
  { year: '2007', text: 'Operations expand to Tanzania.' },
  { year: '2010', text: 'Lino Stationers acquired and operations begin in Uganda.' },
  { year: '2012', text: 'Warehouse moves to a 110,000 sq. ft. facility on Funzi Road, Industrial Area.' },
  { year: '2013', text: 'Sai Office Rwanda operations established.' },
  { year: '2016', text: 'Brother distributorship acquired for East Africa.' },
  { year: '2018', text: 'Headquarters move to The Odyssey in Westlands.' },
  { year: '2019', text: 'Konica Minolta distributorship acquired for East Africa.' },
]

export type Region = {
  country: string
  company: string
  address: string[]
  phone: string[]
  email: string
}

export const regions: Region[] = [
  {
    country: 'Kenya',
    company: 'Sai Office Supplies Limited',
    address: [
      'The Odyssey, 8th & 9th Floor',
      'No. 84 Muthithi Road, Westlands',
      'Nairobi, Kenya',
      'P.O. Box 61663 – 00200',
    ],
    phone: ['+254 709 091 000'],
    email: 'info@saioffice.co.ke',
  },
  {
    country: 'Tanzania',
    company: 'Sai Office Supplies (TZ) Ltd',
    address: [
      'Next to Mkuki Mall',
      'Nyerere Road, Kamata',
      'P.O. Box 38360, Dar es Salaam',
      'Tanzania',
    ],
    phone: ['+255 068 488 9303', '+255 068 488 9309'],
    email: 'info@saioffice.co.tz',
  },
  {
    country: 'Uganda',
    company: 'Sai Office Supplies (UG)',
    address: [
      'Plot 37/39, 5th Street Industrial Area',
      'Behind Malaysia Furnishings (BGC Complex)',
      'P.O. Box 7494, Kampala',
      'Uganda',
    ],
    phone: ['+256 414 251 516', '+256 312 251 515'],
    email: 'info@saioffice.co.ug',
  },
  {
    country: 'Rwanda',
    company: 'Sai Office Supplies (RW) Ltd',
    address: [
      'Mironko Francois Xevier Plot',
      'KK6 Ave, Route Magerwa, Gikondo',
      'P.O. Box 1628, Kigali',
      'Rwanda',
    ],
    phone: ['+250 784 793 152', '+250 788 313 952'],
    email: 'info@saioffice.rw',
  },
]

export const faqs = [
  {
    question: 'How do I request a quote?',
    answer:
      'Use the request form on this site, email info@saioffice.co.ke or call +254 709 091 000. Include the solution area, a short description of what you need and any quantities so the team can respond accurately.',
  },
  {
    question: 'Which markets does SAI Office serve?',
    answer:
      'SAI Office operates from Nairobi, Kenya, with offices in Tanzania, Uganda and Rwanda. The contact page lists each office and its direct details.',
  },
  {
    question: 'Can I download product catalogues?',
    answer:
      'Yes. The catalogues page links to the Officepoint, Veda and furniture catalogues published by SAI Office. They open as PDF files.',
  },
  {
    question: 'Does SAI Office lease equipment?',
    answer:
      'SAI Office offers short- and long-term leasing of photocopiers and production printers through its affiliate, Office Technologies Limited.',
  },
  {
    question: 'Is delivery available?',
    answer:
      'SAI Office publishes a delivery commitment of within 48 hours of order placement. Confirm delivery arrangements for your location with the team.',
  },
  {
    question: 'Can I check stock or pricing online?',
    answer:
      'This site is a design concept and does not show live inventory or pricing. Contact SAI Office directly for current availability and a quotation.',
  },
]

export const quoteSolutions = [
  'IT & Office Automation',
  'Stationery & Office Supplies',
  'Office Furniture',
  'Solar & Power Solutions',
  'Cooling Solutions',
  'Equipment Leasing',
  'Servicing & Support',
  'Not sure yet',
]
