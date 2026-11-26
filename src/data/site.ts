export const SITE_URL = 'https://sai-office-kenya-concept.vercel.app'

export const site = {
  name: 'SAI Office Kenya',
  shortName: 'SAI Office',
  legalName: 'Sai Office Supplies Limited',
  url: SITE_URL,
  phone: '+254 709 091 000',
  phoneHref: 'tel:+254709091000',
  email: 'info@saioffice.co.ke',
  emailHref: 'mailto:info@saioffice.co.ke',
  address: {
    lines: ['The Odyssey, 8th & 9th Floor', 'No. 84 Muthithi Road, Westlands', 'Nairobi, Kenya'],
    poBox: 'P.O. Box 61663 – 00200',
  },
  established: 1994,
  description:
    'SAI Office Kenya supplies business technology, office essentials and workplace solutions — IT and office automation, stationery, furniture, solar, cooling and equipment leasing.',
}

export type NavChild = {
  label: string
  to: string
  description?: string
}

export type NavGroup = {
  title: string
  links: NavChild[]
}

export type NavItem = {
  label: string
  to?: string
  groups?: NavGroup[]
  children?: NavChild[]
}

export const navigation: NavItem[] = [
  {
    label: 'Solutions',
    to: '/solutions',
    groups: [
      {
        title: 'Workplace & technology',
        links: [
          {
            label: 'IT & Office Automation',
            to: '/solutions/it-office-automation',
            description: 'Printing, networking, data centre and power',
          },
          {
            label: 'Stationery & Office Supplies',
            to: '/solutions/stationery',
            description: 'Everyday essentials and specialist brands',
          },
          {
            label: 'Office Furniture',
            to: '/solutions/office-furniture',
            description: 'Desking, seating and filing solutions',
          },
        ],
      },
      {
        title: 'Energy & environment',
        links: [
          {
            label: 'Solar & Power Solutions',
            to: '/solutions/solar-power',
            description: 'Solar equipment, UPS and power backup',
          },
          {
            label: 'Cooling Solutions',
            to: '/solutions/cooling',
            description: 'Air conditioning for commercial spaces',
          },
          {
            label: 'Leasing',
            to: '/solutions/leasing',
            description: 'Short and long-term equipment leasing',
          },
        ],
      },
    ],
  },
  {
    label: 'Products',
    to: '/solutions',
    groups: [
      {
        title: 'Technology',
        links: [
          {
            label: 'Printing & imaging',
            to: '/solutions/it-office-automation#printing-imaging',
            description: 'Printers, copiers and imaging devices',
          },
          {
            label: 'Audio-visual',
            to: '/solutions/it-office-automation#audio-visual',
            description: 'Boardroom and presentation equipment',
          },
          {
            label: 'Networking & security',
            to: '/solutions/it-office-automation#networking-security',
            description: 'Network infrastructure and CCTV',
          },
          {
            label: 'IT & data centre',
            to: '/solutions/it-office-automation#data-centre',
            description: 'Racks, power and hosting infrastructure',
          },
        ],
      },
      {
        title: 'Workplace essentials',
        links: [
          {
            label: 'Power backup',
            to: '/solutions/solar-power#power',
            description: 'UPS, inverters and stabilisers',
          },
          {
            label: 'Office automation',
            to: '/solutions/it-office-automation#office-automation',
            description: 'Document workflow systems',
          },
          {
            label: 'Stationery & supplies',
            to: '/solutions/stationery',
            description: 'Office, school and art supplies',
          },
          {
            label: 'Office furniture',
            to: '/solutions/office-furniture',
            description: 'Desks, chairs and storage',
          },
        ],
      },
    ],
  },
  { label: 'Brands', to: '/brands' },
  { label: 'Catalogues', to: '/catalogues' },
  { label: 'Services', to: '/services' },
  {
    label: 'Company',
    children: [
      { label: 'About SAI Office', to: '/about' },
      { label: 'Operations', to: '/operations' },
      { label: 'Our teams', to: '/teams' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export const footerNav = [
  {
    title: 'Solutions',
    links: [
      { label: 'IT & Office Automation', to: '/solutions/it-office-automation' },
      { label: 'Stationery & Office Supplies', to: '/solutions/stationery' },
      { label: 'Office Furniture', to: '/solutions/office-furniture' },
      { label: 'Solar & Power Solutions', to: '/solutions/solar-power' },
      { label: 'Cooling Solutions', to: '/solutions/cooling' },
      { label: 'Leasing', to: '/solutions/leasing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About SAI Office', to: '/about' },
      { label: 'Operations', to: '/operations' },
      { label: 'Our teams', to: '/teams' },
      { label: 'Services', to: '/services' },
      { label: 'Brands', to: '/brands' },
      { label: 'Catalogues', to: '/catalogues' },
    ],
  },
  {
    title: 'Get in touch',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Request a quote', to: '/request-a-quote' },
    ],
  },
]
