/**
 * Central business configuration for Unique Engineers.
 * Strictly separates supplied/verified facts from unverified items requiring confirmation.
 */
export const COMPANY_INFO = {
  name: 'Unique Engineers',
  category: 'Food Processing Machinery and Industrial Equipment',
  businessSummary:
    'a leading manufacturer, trader and exporter of food processing machinery and industrial equipment',
  locationShort: 'Rajahmundry, Andhra Pradesh',
  teamDescription:
    'We are a team of young, dedicated, qualified and experienced professionals committed to delivering high-quality food processing machinery.',
  companyBackground:
    'Since the commencement of our operations, we have introduced a wide range of innovative machinery and successfully served various industries. Our commitment to quality, reliability and customer satisfaction has helped us build long-lasting relationships with our clients.',
  mission:
    'Our mission is to provide efficient, reliable and high-performance processing solutions that meet the evolving needs of different industries.',
  productRange: [
    'Filling Machines',
    'Dairy Processing Machinery',
    'Pharmaceutical Processing Equipment',
  ],
  clients: [
    'Nature Delight',
    'Kamdhenu Dairy Farm',
    'Masqati Dairy Milk',
    'Sunrise Dairy',
    'Shreeja Mahila Milk Producer Company',
    'Pragati',
    'Manipur Dairy',
    'ITC Limited',
    'Dodla Dairy',
    'Parag',
    'Fortune Dairy',
    'Sarvani Sweets',
    'Pista House',
    'Sirsi Dairy Pvt. Ltd.',
    'Om Dairy – Kusum Milk',
    'Naturix Ice Cream',
    'Vedamantra Foods & Beverages',
  ],
  address: {
    line1: 'B-9, Sai Towers, Near HDFC Bank',
    line2: 'A.V.A. Road, Rajahmundry',
    state: 'Andhra Pradesh',
    postalCode: '533103',
    country: 'India',
    full: 'B-9, Sai Towers, Near HDFC Bank, A.V.A. Road, Rajahmundry – 533 103, Andhra Pradesh, India',
  },
  contact: {
    phoneDisplay: '+91 70322 15818',
    phoneHref: 'tel:+917032215818',
    phoneNumbers: [
      { display: '+91 70322 15818', href: 'tel:+917032215818' },
      { display: '+91 83318 65737', href: 'tel:+918331865737' },
    ],
    whatsappNumber: '917032215818',
    website: 'https://www.uniqueengineersrjy.com/',
    websiteDisplay: 'www.uniqueengineersrjy.com',
    email: 'info.uniqueengineers@gmail.com',
  },
  maps: {
    searchQuery:
      'Unique Engineers, B-9, Sai Towers, Near HDFC Bank, A.V.A. Road, Rajahmundry, Andhra Pradesh 533103',
    queryUrl:
      'https://www.google.com/maps/search/?api=1&query=Unique+Engineers%2C+B-9%2C+Sai+Towers%2C+Near+HDFC+Bank%2C+A.V.A.+Road%2C+Rajahmundry%2C+Andhra+Pradesh+533103',
  },
  hours: {
    suppliedLabel: 'Open 24 Hours',
    verified: false,
    verificationNote:
      'Listed hours are pending verification — please call before visiting.',
  },
  socialLinks: [
    // Add verified social profiles only after business confirmation
  ],
};
