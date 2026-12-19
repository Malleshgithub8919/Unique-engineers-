import { useEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Droplets,
  Factory,
  Mail,
  MapPin,
  MessageCircle,
  Menu,
  Milk,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from './data/company.js';
import { PRIMARY_NAV_ITEMS, ROUTES } from './data/navigation.js';
import './styles.css';

const equipment = [
  {
    name: 'Bulk Milk Coolers',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Cooling equipment',
    image: '/images/dairy-processing.jpg',
    alt: 'Stainless steel dairy processing equipment',
    number: '03',
    status: 'Proposed',
  },
  {
    name: 'Milk Chilling Equipment',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Cooling equipment',
    image: '/images/dairy-processing.jpg',
    alt: 'Equipment inside a dairy processing facility',
    number: '04',
    status: 'Proposed',
  },
  {
    name: 'Dairy Farm Automation',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Automation',
    image: '/images/gallery-equipment-07.webp',
    alt: 'Stainless steel dairy processing machine with pumps, pipework, and a control panel',
    number: '06',
    status: 'Proposed',
  },
  {
    name: 'Stainless Steel Dairy Equipment',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Farm equipment',
    image: '/images/dairy-processing.jpg',
    alt: 'Stainless steel dairy processing equipment',
    number: '07',
    status: 'Proposed',
  },
  {
    name: 'Liquid Filling Machines',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Filling and packaging',
    image: '/images/gallery-liquid-filling-machine.webp',
    alt: 'Liquid filling machine filling bottles on a conveyor',
    number: '08',
    status: 'Proposed',
  },
  {
    name: 'Semi-Automatic Filling Machines',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Filling and packaging',
    image: '/images/gallery-semi-automatic-filler.webp',
    alt: 'Semi-automatic volumetric filling machine for bottles',
    number: '09',
    status: 'Proposed',
  },
  {
    name: 'Shrink Tunnel Machines',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Packaging equipment',
    image: '/images/gallery-shrink-tunnel.webp',
    alt: 'Stainless steel shrink tunnel with conveyor rollers',
    number: '10',
    status: 'Proposed',
  },
  {
    name: 'Crate Washing Machines',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Cleaning equipment',
    image: '/images/gallery-enclosed-washing-machine.webp',
    alt: 'Enclosed stainless steel washing machine with conveyors and control panel',
    number: '11',
    status: 'Proposed',
  },
  {
    name: 'Food Processing Line Equipment',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Processing equipment',
    image: '/images/gallery-processing-line.webp',
    alt: 'Stainless steel food processing line with conveyor and control panel',
    number: '12',
    status: 'Proposed',
  },
  {
    name: 'Pneumatic Press Equipment',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Processing equipment',
    image: '/images/gallery-pneumatic-press.webp',
    alt: 'Multi-station pneumatic press equipment with a stainless steel work surface',
    number: '13',
    status: 'Proposed',
  },
  {
    name: 'Sanitary Process Pumps',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Pumping equipment',
    image: '/images/gallery-sanitary-pumps.webp',
    alt: 'Stainless steel sanitary pumps',
    number: '14',
    status: 'Proposed',
  },
  {
    name: 'Dairy Mixing Tanks',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Dairy processing',
    image: '/images/gallery-agitator-mixing-tank.webp',
    alt: 'Stainless steel dairy mixing tank with an agitator',
    number: '15',
    status: 'Proposed',
  },
  {
    name: 'Screw Conveyor Systems',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Conveying equipment',
    image: '/images/gallery-screw-conveyor.webp',
    alt: 'Inclined stainless steel screw conveyor with a drive motor',
    number: '16',
    status: 'Proposed',
  },
  {
    name: 'Inclined Conveyor Systems',
    description: 'Proposed category — equipment details and availability to be confirmed.',
    category: 'Conveying equipment',
    image: '/images/gallery-incline-conveyor.webp',
    alt: 'Inclined industrial conveyor with a blue frame and green belt',
    number: '17',
    status: 'Proposed',
  },
];

const productCatalogueImageOverrides = {
  '03': {
    image: '/images/gallery-equipment-11.webp',
    alt: 'Bulk milk cooler with stainless steel tank and cooling unit',
  },
  '04': {
    image: '/images/gallery-equipment-02.webp',
    alt: 'Stainless steel bulk milk cooling tank with a control panel',
  },
  '06': {
    image: '/images/gallery-enclosed-washing-machine.webp',
    alt: 'Enclosed stainless steel washing machine with conveyors and control panel',
  },
  '07': {
    image: '/images/gallery-agitator-mixing-tank.webp',
    alt: 'Stainless steel dairy mixing tank with an agitator',
  },
};

const productCatalogue = equipment.map((item) => {
  const imageOverride = productCatalogueImageOverrides[item.number];
  return imageOverride ? { ...item, ...imageOverride } : item;
});

const homeFeaturedProducts = [
  {
    name: 'Dairy Processing Machinery',
    description: 'Proposed category — details and availability to be confirmed.',
    category: 'Dairy processing',
    image: '/images/gallery-agitator-mixing-tank.webp',
    alt: 'Stainless steel dairy mixing tank with an agitator',
    number: '01',
    status: 'Proposed',
  },
  {
    name: 'Filling Machines',
    description: 'Proposed category — details and availability to be confirmed.',
    category: 'Filling and packaging',
    image: '/images/gallery-liquid-filling-machine.webp',
    alt: 'Liquid filling machine filling bottles on a conveyor',
    number: '02',
    status: 'Proposed',
  },
  {
    name: 'Crate Washing Equipment',
    description: 'Proposed category — details and availability to be confirmed.',
    category: 'Dairy processing',
    image: '/images/gallery-crate-washing-line.webp',
    alt: 'Stainless steel industrial washing machine with a conveyor line',
    number: '03',
    status: 'Proposed',
  },
  {
    name: 'Bulk Milk Coolers',
    description: 'Proposed category — details and availability to be confirmed.',
    category: 'Cooling equipment',
    image: '/images/home-product-bulk-milk-cooler.webp',
    alt: 'Stainless steel bulk milk cooling tank with a control unit',
    number: '04',
    status: 'Proposed',
  },
];

function getWhatsAppUrl(message) {
  return `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg
      className="whatsapp-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        fill="#fff"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z"
      />
    </svg>
  );
}

function WhatsAppBrandIcon({ size = 58 }) {
  return (
    <svg
      className="whatsapp-brand-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="24" height="24" rx="2.5" fill="currentColor" />
      <g transform="translate(3.84 3.84) scale(0.68)">
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.99 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.887 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.946L.057 24l6.323-1.658a11.882 11.882 0 0 0 5.663 1.441h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
        />
      </g>
    </svg>
  );
}

const whatsappUrl = getWhatsAppUrl(
  'Hello, I would like to enquire about food processing machinery and industrial equipment.',
);

const services = [
  {
    icon: Settings,
    title: 'Equipment guidance',
    description:
      'Discuss your farm requirements and explore equipment options with our team.',
  },
  {
    icon: Factory,
    title: 'Farm planning',
    description:
      'Plan an equipment setup that fits your space, workflow and day-to-day needs.',
  },
  {
    icon: Wrench,
    title: 'Service support',
    description:
      'Get in touch to discuss equipment support and maintenance requirements.',
  },
];

const proposedServiceCategories = [
  {
    icon: Factory,
    title: 'Equipment Installation',
    description:
      'Proposed service area. Contact Unique Engineers to confirm whether installation is offered and what it includes.',
  },
  {
    icon: Wrench,
    title: 'Equipment Maintenance',
    description:
      'Proposed service area. Ask the company to confirm whether maintenance is available and which equipment it covers.',
  },
  {
    icon: MessageCircle,
    title: 'Technical Support',
    description:
      'Proposed service area. Contact the team to confirm whether technical support is offered and its scope.',
  },
  {
    icon: Settings,
    title: 'Equipment Guidance',
    description:
      'Proposed service area. Discuss your requirements and confirm what guidance the company can provide.',
  },
];

const galleryImages = [
  {
    image: '/images/dairy-processing.jpg',
    alt: 'Stainless steel dairy processing equipment',
    label: 'Dairy processing systems',
    className: 'gallery-tile--wide',
  },
  {
    image: '/images/home-gallery-pasteuriser.webp',
    alt: 'Stainless steel milk pasteuriser and processing equipment',
    label: 'Milk pasteuriser',
    className: '',
  },
  {
    image: '/images/gallery-equipment-06.webp',
    alt: 'Stainless steel mixing vat with an overhead agitator',
    label: 'Dairy mixing equipment',
    className: '',
  },
];

const homeGalleryImages = [
  {
    image: '/images/gallery-screw-conveyor.webp',
    alt: 'Inclined stainless steel screw conveyor with a drive motor',
    label: 'Screw conveyor system',
  },
  {
    image: '/images/gallery-pneumatic-press.webp',
    alt: 'Multi-station pneumatic press equipment with a stainless steel work surface',
    label: 'Pneumatic press equipment',
  },
  {
    image: '/images/gallery-sanitary-pumps.webp',
    alt: 'Stainless steel sanitary pumps',
    label: 'Sanitary process pumps',
  },
  {
    image: '/images/gallery-incline-conveyor.webp',
    alt: 'Inclined industrial conveyor with a blue frame and green belt',
    label: 'Inclined conveyor system',
  },
];

const illustrativeEquipmentImages = [
  {
    image: '/images/gallery-equipment-01.webp',
    alt: 'Stainless steel milk tanker truck outside a dairy processing facility',
    label: 'Bulk milk transport',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-02.webp',
    alt: 'Stainless steel bulk milk cooling tank with a control panel',
    label: 'Milk cooling tank',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-03.webp',
    alt: 'Milk bottles moving along a stainless steel conveyor line',
    label: 'Bottle conveyor',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-04.webp',
    alt: 'Industrial washing equipment cleaning blue bottle crates',
    label: 'Crate washing equipment',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-05.webp',
    alt: 'Automated milk bottle filling and conveyor line',
    label: 'Bottle filling line',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-06.webp',
    alt: 'Stainless steel mixing vat with an overhead agitator',
    label: 'Mixing equipment',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-07.webp',
    alt: 'Stainless steel dairy processing machine with pumps and pipework',
    label: 'Dairy processing machine',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-08.webp',
    alt: 'Stainless steel milk pasteurisation equipment in a processing plant',
    label: 'Milk pasteurisation',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-09.webp',
    alt: 'Dairy liquid processing equipment transferring liquid into stainless steel containers',
    label: 'Dairy liquid processing',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-10.webp',
    alt: 'Stainless steel dairy holding tank with a control unit',
    label: 'Dairy holding tank',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-11.webp',
    alt: 'Bulk milk cooler with stainless steel tank and cooling unit',
    label: 'Bulk milk cooler',
    sourceLabel: 'Illustrative dairy equipment',
    description:
      'Illustrative equipment imagery only. It does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-shrink-tunnel.webp',
    alt: 'Stainless steel shrink tunnel with conveyor rollers',
    label: 'Shrink tunnel',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-liquid-filling-machine.webp',
    alt: 'Liquid filling machine filling bottles on a conveyor',
    label: 'Liquid filling machine',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-semi-automatic-filler.webp',
    alt: 'Semi-automatic volumetric filling machine for bottles',
    label: 'Semi-automatic filling machine',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-processing-line.webp',
    alt: 'Stainless steel food processing line with conveyor and control panel',
    label: 'Processing line',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-roller-conveyor.webp',
    alt: 'Curved stainless steel roller conveyor',
    label: 'Roller conveyor',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-door.webp',
    alt: 'Stainless steel industrial door with a viewing window',
    label: 'Stainless steel door',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-trolley.webp',
    alt: 'Three-tier stainless steel trolley on castors',
    label: 'Stainless steel trolley',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-crate-stand.webp',
    alt: 'Stainless steel equipment stand',
    label: 'Equipment stand',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-equipment-rack.webp',
    alt: 'Freestanding stainless steel equipment rack',
    label: 'Equipment rack',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-multi-tap-wash-basin.webp',
    alt: 'Stainless steel multi-tap wash basin',
    label: 'Multi-tap wash basin',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-sanitary-pipe-fittings.webp',
    alt: 'Assorted stainless steel sanitary pipe fittings and clamps',
    label: 'Sanitary pipe fittings',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-process-fittings.webp',
    alt: 'Stainless steel process pipe fittings, connectors, and clamps',
    label: 'Process fittings',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-sanitary-pumps.webp',
    alt: 'Stainless steel sanitary pumps',
    label: 'Sanitary pumps',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-open-top-process-tank.webp',
    alt: 'Open-top stainless steel process tank on a frame',
    label: 'Open-top process tank',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-process-tank.webp',
    alt: 'Stainless steel process tank with a bottom outlet',
    label: 'Stainless steel process tank',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-agitator-mixing-tank.webp',
    alt: 'Stainless steel mixing tank with an agitator',
    label: 'Agitator mixing tank',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-pneumatic-press.webp',
    alt: 'Multi-station pneumatic press equipment with a stainless steel work surface',
    label: 'Pneumatic press equipment',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-crate-washing-line.webp',
    alt: 'Industrial crate washing line with conveyor',
    label: 'Crate washing line',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-enclosed-washing-machine.webp',
    alt: 'Enclosed stainless steel washing machine with conveyors',
    label: 'Enclosed washing machine',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-wash-tank-conveyor.webp',
    alt: 'Stainless steel wash tank with an inclined conveyor',
    label: 'Wash tank conveyor',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-vertical-storage-vessel.webp',
    alt: 'Vertical stainless steel storage vessel with access ladder',
    label: 'Vertical storage vessel',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-motorized-mixing-vessel.webp',
    alt: 'Stainless steel mixing vessel with a motorized agitator',
    label: 'Motorized mixing vessel',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-horizontal-storage-vessel.webp',
    alt: 'Horizontal stainless steel storage vessel',
    label: 'Horizontal storage vessel',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-processing-facility.webp',
    alt: 'Food processing facility with stainless steel tanks and pipework',
    label: 'Processing facility',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-dairy-processing-area.webp',
    alt: 'Dairy processing area with stainless steel equipment and a blue cooling unit',
    label: 'Dairy processing area',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-storage-bins.webp',
    alt: 'Row of stainless steel storage bins',
    label: 'Stainless steel storage bins',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-cabinet.webp',
    alt: 'Stainless steel cabinet with multiple individual compartments',
    label: 'Stainless steel cabinet',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-wash-station.webp',
    alt: 'Stainless steel wash station with taps and hanging hooks',
    label: 'Stainless steel wash station',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-worktable.webp',
    alt: 'Stainless steel worktable with a lower support frame',
    label: 'Stainless steel worktable',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-stainless-rack.webp',
    alt: 'Low stainless steel rack with parallel support rails',
    label: 'Stainless steel rack',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-crate-rack.webp',
    alt: 'Stainless steel crate rack with a blue plastic crate',
    label: 'Crate rack',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-flatbed-trolley.webp',
    alt: 'Stainless steel flatbed trolley with a push handle',
    label: 'Flatbed trolley',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-platform-trolley.webp',
    alt: 'Stainless steel platform trolley with end rails and castors',
    label: 'Platform trolley',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-mobile-process-tub.webp',
    alt: 'Stainless steel rectangular process tub on castors',
    label: 'Mobile process tub',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-mobile-cage-rack.webp',
    alt: 'Tall stainless steel cage rack on castors',
    label: 'Mobile cage rack',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-incline-conveyor.webp',
    alt: 'Inclined industrial conveyor with a blue frame and green belt',
    label: 'Incline conveyor',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-screw-conveyor.webp',
    alt: 'Inclined stainless steel screw conveyor with a drive motor',
    label: 'Screw conveyor',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-curved-belt-conveyor.webp',
    alt: 'Curved conveyor with a blue belt and stainless steel frame',
    label: 'Curved belt conveyor',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
  {
    image: '/images/gallery-processing-workstation.webp',
    alt: 'Stainless steel processing table with attached stools',
    label: 'Processing workstation',
    sourceLabel: 'User-supplied equipment imagery',
    description:
      'User-supplied illustrative imagery; it does not confirm product availability or a Unique Engineers installation.',
  },
];

const companyBrochureImages = [
  {
    image: '/images/unique-engineers-profile.webp',
    alt: 'Unique Engineers profile brochure with a dairy processing image and company contact details',
    label: 'Company profile brochure',
    sourceLabel: 'Company-supplied brochure',
    description:
      'Company brochure page supplied and approved for display. Contact details and printed information are shown as provided.',
  },
  {
    image: '/images/equipment-catalogue-01.webp',
    alt: 'Equipment catalogue page featuring a milk tanker, bulk milk coolers, conveyors, and processing equipment',
    label: 'Dairy and processing equipment',
    sourceLabel: 'Company-supplied catalogue',
    description:
      'Catalogue page supplied and approved for display. Confirm current product details and availability directly with the company.',
  },
  {
    image: '/images/equipment-catalogue-02.webp',
    alt: 'Equipment catalogue page featuring stainless steel pipe fittings, pumps, tanks, and processing equipment',
    label: 'Stainless steel and process equipment',
    sourceLabel: 'Company-supplied catalogue',
    description:
      'Catalogue page supplied and approved for display. Confirm current product details and availability directly with the company.',
  },
  {
    image: '/images/equipment-catalogue-03.webp',
    alt: 'Equipment catalogue page featuring filling, packaging, conveyor, and processing machinery',
    label: 'Packaging and process equipment',
    sourceLabel: 'Company-supplied catalogue',
    description:
      'Catalogue page supplied and approved for display. Confirm current product details and availability directly with the company.',
  },
  {
    image: '/images/equipment-catalogue-04.webp',
    alt: 'Equipment catalogue page featuring stainless steel vats, trolleys, stands, conveyors, and tables',
    label: 'Stainless steel equipment',
    sourceLabel: 'Company-supplied catalogue',
    description:
      'Catalogue page supplied and approved for display. Confirm current product details and availability directly with the company.',
  },
  {
    image: '/images/company-overview-clients.webp',
    alt: 'Company overview brochure page with a company profile, client logos, and contact details',
    label: 'Company overview and clients',
    sourceLabel: 'Company-supplied brochure',
    description:
      'Company brochure page supplied and approved for display. Contact details and printed information are shown as provided.',
  },
];

const blogArticles = [
  {
    slug: 'dairy-equipment-planning',
    title: 'What to consider when planning dairy equipment',
    excerpt:
      'A proposed checklist of questions to clarify before comparing dairy equipment categories.',
    image: '/images/gallery-stainless-process-tank.webp',
    alt: 'Stainless steel process tank with a bottom outlet',
    relatedImages: [
      {
        image: '/images/gallery-processing-line.webp',
        alt: 'Stainless steel food processing line with conveyor and control panel',
        label: 'Processing line',
      },
      {
        image: '/images/gallery-crate-washing-line.webp',
        alt: 'Stainless steel industrial washing machine with a conveyor line',
        label: 'Washing equipment',
      },
      {
        image: '/images/gallery-sanitary-pumps.webp',
        alt: 'Stainless steel sanitary pumps',
        label: 'Sanitary process pumps',
      },
    ],
    introduction:
      'This proposed article offers general prompts for preparing a dairy equipment enquiry. It does not describe confirmed Unique Engineers products or services.',
    sections: [
      {
        heading: 'Clarify the need',
        paragraphs: [
          'Write down the tasks the equipment is expected to support and the needs you want to discuss. A clear brief can help keep conversations focused on your requirements.',
        ],
      },
      {
        heading: 'Consider the site and daily routine',
        paragraphs: [
          'Note relevant space, access, utilities, and day-to-day routines. Ask a supplier to confirm any site-specific requirements rather than assuming that a product or layout will fit.',
        ],
      },
      {
        heading: 'Request verified details',
        paragraphs: [
          'Before making a decision, ask the supplier to confirm the equipment range, model details, specifications, availability, pricing, and any included support.',
        ],
      },
    ],
  },
];

const IMAGE_DIMENSIONS = {
  '/images/dairy-processing.jpg': { width: 1600, height: 1067 },
  '/images/unique-engineers-profile.webp': { width: 768, height: 1086 },
  '/images/equipment-catalogue-01.webp': { width: 768, height: 1086 },
  '/images/equipment-catalogue-02.webp': { width: 768, height: 1086 },
  '/images/equipment-catalogue-03.webp': { width: 768, height: 1086 },
  '/images/equipment-catalogue-04.webp': { width: 768, height: 1086 },
  '/images/company-overview-clients.webp': { width: 768, height: 1086 },
  '/images/about-showcase-banner.webp': { width: 1672, height: 941 },
  '/images/interior-pages-banner.webp': { width: 2048, height: 768 },
  '/images/services-showcase-banner.webp': { width: 1365, height: 768 },
  '/images/blog-showcase-banner.webp': { width: 1365, height: 768 },
  '/images/home-hero-banner.webp': { width: 1344, height: 756 },
  '/images/home-product-dairy-processing.webp': { width: 1152, height: 768 },
  '/images/home-product-filling-line.webp': { width: 1365, height: 768 },
  '/images/home-product-crate-washer.webp': { width: 1152, height: 768 },
  '/images/home-product-bulk-milk-cooler.webp': { width: 1152, height: 768 },
  '/images/home-gallery-milk-cooler.webp': { width: 1152, height: 768 },
  '/images/home-gallery-storage-tank.webp': { width: 1152, height: 768 },
  '/images/home-gallery-milk-processing.webp': { width: 1152, height: 768 },
  '/images/home-gallery-pasteuriser.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-01.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-02.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-03.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-04.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-05.webp': { width: 1365, height: 768 },
  '/images/gallery-equipment-06.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-07.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-08.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-09.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-10.webp': { width: 1152, height: 768 },
  '/images/gallery-equipment-11.webp': { width: 1152, height: 768 },
  '/images/gallery-shrink-tunnel.webp': { width: 1536, height: 1024 },
  '/images/gallery-liquid-filling-machine.webp': { width: 1536, height: 1024 },
  '/images/gallery-semi-automatic-filler.webp': { width: 1536, height: 1024 },
  '/images/gallery-processing-line.webp': { width: 1536, height: 1024 },
  '/images/gallery-roller-conveyor.webp': { width: 1536, height: 1024 },
  '/images/gallery-stainless-door.webp': { width: 1024, height: 1536 },
  '/images/gallery-stainless-trolley.webp': { width: 1536, height: 1024 },
  '/images/gallery-crate-stand.webp': { width: 1536, height: 1024 },
  '/images/gallery-equipment-rack.webp': { width: 1231, height: 1277 },
  '/images/gallery-multi-tap-wash-basin.webp': { width: 1536, height: 1024 },
  '/images/gallery-sanitary-pipe-fittings.webp': { width: 1536, height: 1024 },
  '/images/gallery-process-fittings.webp': { width: 1152, height: 864 },
  '/images/gallery-sanitary-pumps.webp': { width: 1152, height: 864 },
  '/images/gallery-open-top-process-tank.webp': { width: 1152, height: 864 },
  '/images/gallery-stainless-process-tank.webp': { width: 1152, height: 864 },
  '/images/gallery-agitator-mixing-tank.webp': { width: 1152, height: 864 },
  '/images/gallery-pneumatic-press.webp': { width: 1152, height: 864 },
  '/images/gallery-crate-washing-line.webp': { width: 1152, height: 864 },
  '/images/gallery-enclosed-washing-machine.webp': { width: 1152, height: 864 },
  '/images/gallery-wash-tank-conveyor.webp': { width: 1152, height: 864 },
  '/images/gallery-vertical-storage-vessel.webp': { width: 1152, height: 864 },
  '/images/gallery-motorized-mixing-vessel.webp': { width: 1152, height: 864 },
  '/images/gallery-horizontal-storage-vessel.webp': { width: 1152, height: 864 },
  '/images/gallery-processing-facility.webp': { width: 1152, height: 864 },
  '/images/gallery-dairy-processing-area.webp': { width: 1152, height: 864 },
  '/images/gallery-stainless-storage-bins.webp': { width: 1152, height: 864 },
  '/images/gallery-stainless-cabinet.webp': { width: 1152, height: 864 },
  '/images/gallery-stainless-wash-station.webp': { width: 1152, height: 864 },
  '/images/gallery-stainless-worktable.webp': { width: 1152, height: 864 },
  '/images/gallery-stainless-rack.webp': { width: 1152, height: 864 },
  '/images/gallery-crate-rack.webp': { width: 1152, height: 864 },
  '/images/gallery-flatbed-trolley.webp': { width: 1152, height: 864 },
  '/images/gallery-platform-trolley.webp': { width: 1152, height: 864 },
  '/images/gallery-mobile-process-tub.webp': { width: 1152, height: 864 },
  '/images/gallery-mobile-cage-rack.webp': { width: 1152, height: 864 },
  '/images/gallery-incline-conveyor.webp': { width: 1152, height: 864 },
  '/images/gallery-screw-conveyor.webp': { width: 1152, height: 864 },
  '/images/gallery-curved-belt-conveyor.webp': { width: 1152, height: 864 },
  '/images/gallery-processing-workstation.webp': { width: 1152, height: 864 },
};

const routeMetadata = {
  [ROUTES.home]: {
    title: 'Unique Engineers | Food Processing Machinery',
    description:
      'Unique Engineers is a leading manufacturer, trader and exporter of food processing machinery and industrial equipment in Rajahmundry, Andhra Pradesh.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
  [ROUTES.about]: {
    title: 'About Unique Engineers | Rajahmundry',
    description:
      'Learn about Unique Engineers, a manufacturer, trader and exporter of food processing machinery and industrial equipment in Rajahmundry, Andhra Pradesh.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
  [ROUTES.products]: {
    title: 'Proposed Dairy Equipment Categories | Unique Engineers',
    description:
      'Explore proposed dairy equipment categories from Unique Engineers in Rajahmundry. Categories and current availability require confirmation.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
  [ROUTES.services]: {
    title: 'Proposed Dairy Equipment Services | Unique Engineers',
    description:
      'Explore proposed equipment service areas from Unique Engineers. Contact the team to confirm which services are offered and their scope.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
  [ROUTES.gallery]: {
    title: 'Dairy Equipment Gallery | Unique Engineers',
    description:
      'View illustrative dairy processing equipment imagery. Images are not presented as Unique Engineers installations or customer projects.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
  [ROUTES.blog]: {
    title: 'Dairy Equipment Insights | Unique Engineers',
    description:
      'Browse proposed topics on dairy equipment. Drafts are subject to review before publication.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
  [ROUTES.contact]: {
    title: 'Contact Unique Engineers | Rajahmundry',
    description:
      'Contact Unique Engineers in Rajahmundry by phone, email or WhatsApp for food processing machinery and industrial equipment enquiries.',
    robots: 'index,follow',
    openGraphType: 'website',
  },
};

const articleMetadata = {
  'dairy-equipment-planning': {
    title: 'Planning Dairy Equipment | Unique Engineers',
    description:
      'Proposed checklist of questions to consider before comparing dairy equipment. This draft is not confirmed company guidance.',
  },
};

const notFoundMetadata = {
  title: 'Page Not Found | Unique Engineers',
  description:
    'This page is not available. Browse Unique Engineers dairy equipment information or contact the team.',
  robots: 'noindex,follow',
  openGraphType: 'website',
};

function getPageMetadata(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  if (normalizedPath.startsWith(`${ROUTES.blog}/`)) {
    const slug = normalizedPath.slice(`${ROUTES.blog}/`.length);
    const article = Object.prototype.hasOwnProperty.call(articleMetadata, slug)
      ? articleMetadata[slug]
      : null;

    return article
      ? { ...article, robots: 'index,follow', openGraphType: 'article' }
      : {
          title: 'Article Not Found | Unique Engineers',
          description:
            'This article is not available. Browse the proposed dairy equipment topics from Unique Engineers.',
          robots: 'noindex,follow',
          openGraphType: 'website',
        };
  }

  return Object.prototype.hasOwnProperty.call(routeMetadata, normalizedPath)
    ? routeMetadata[normalizedPath]
    : notFoundMetadata;
}

function upsertMetaTag(attribute, key, content) {
  const selector = `meta[${attribute}="${key}"]`;
  const matches = Array.from(document.head.querySelectorAll(selector));
  const tag = matches[0] || document.createElement('meta');

  tag.setAttribute(attribute, key);
  tag.setAttribute('content', content);

  if (matches.length === 0) {
    document.head.appendChild(tag);
  }

  matches.slice(1).forEach((duplicate) => duplicate.remove());
}

function upsertLinkTag(rel, href) {
  const matches = Array.from(document.head.querySelectorAll(`link[rel="${rel}"]`));
  const tag = matches[0] || document.createElement('link');

  tag.setAttribute('rel', rel);
  tag.setAttribute('href', href);

  if (matches.length === 0) {
    document.head.appendChild(tag);
  }

  matches.slice(1).forEach((duplicate) => duplicate.remove());
}

function Logo({ light = false }) {
  return (
    <Link
      className={`brand${light ? ' brand--light' : ''}`}
      to={ROUTES.home}
      aria-label={`${COMPANY_INFO.name} home`}
    >
      <img
        className="brand__image"
        src="/images/unique-engineers-round-logo.webp"
        alt=""
        width="1254"
        height="1254"
        decoding="async"
      />
      <span className="brand__copy" aria-hidden="true">
        <strong>Unique</strong>
        <span>ENGINEERS</span>
      </span>
    </Link>
  );
}

function FallbackImage({ src, alt, loading = 'lazy', fetchPriority }) {
  const [unavailable, setUnavailable] = useState(false);
  const dimensions = IMAGE_DIMENSIONS[src] || {};

  if (unavailable) {
    return (
      <div
        className="image-fallback"
        role="img"
        aria-label={`Image unavailable: ${alt}`}
      >
        <Milk size={30} strokeWidth={1.4} aria-hidden="true" />
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      width={dimensions.width}
      height={dimensions.height}
      onError={() => setUnavailable(true)}
    />
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);
  const menuToggleRef = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenu();
        menuToggleRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        closeMenu();
      }
    }

    function handleResize() {
      if (window.innerWidth > 860) closeMenu();
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="nav-wrap">
        <div className="container nav-inner">
          <Logo />
          <button
            ref={menuToggleRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav
            className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={[
                  'nav-link',
                  (location.pathname === item.path ||
                    (item.path === ROUTES.blog &&
                      location.pathname.startsWith('/blog/'))) &&
                    'nav-link--active',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={
                  location.pathname === item.path ||
                  (item.path === ROUTES.blog &&
                    location.pathname.startsWith('/blog/'))
                    ? 'page'
                    : undefined
                }
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProductCard({ item, onViewDetails, showActions = false }) {
  const TitleHeading = onViewDetails ? 'h2' : 'h3';
  const imageContent = (
    <>
      <FallbackImage src={item.image} alt={item.alt} />
      <span className="product-card__number">{item.number}</span>
      <span className="product-card__status">{item.status}</span>
      <span className="product-card__arrow" aria-hidden="true">
        <ArrowUpRight size={19} />
      </span>
    </>
  );

  return (
    <article className="product-card">
      {onViewDetails ? (
        <button
          className="product-card__image-link"
          type="button"
          onClick={() => onViewDetails(item)}
          aria-label={`Open ${item.name} details`}
        >
          {imageContent}
        </button>
      ) : (
        <Link to={ROUTES.products} className="product-card__image-link">
          {imageContent}
        </Link>
      )}
      <div className="product-card__body">
        <span className="product-card__category">{item.category}</span>
        <TitleHeading>
          {onViewDetails ? (
            <button
              className="product-card__title-button"
              type="button"
              onClick={() => onViewDetails(item)}
            >
              {item.name}
            </button>
          ) : (
            <Link to={ROUTES.products}>{item.name}</Link>
          )}
        </TitleHeading>
        <p>{item.description}</p>
        {showActions && (
          <div className="product-card__actions">
            <button
              className="button button--dark"
              type="button"
              onClick={() => onViewDetails(item)}
              aria-label={`View details for ${item.name}`}
            >
              View Details <ArrowRight size={15} aria-hidden="true" />
            </button>
            <a
              className="button button--outline-blue"
              href={getWhatsAppUrl(
                `Hello, I am enquiring about the proposed catalogue category: ${item.name}. Please confirm whether it is offered and share verified details.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={15} />
              WhatsApp Enquiry
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

function ServiceList({ items = services, headingLevel = 3 }) {
  const TitleHeading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className="service-list">
      {items.map(({ icon: Icon, title, description }, index) => (
        <article className="service-item" key={title}>
          <span className="service-item__icon">
            <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <span className="service-item__number">Proposed service · 0{index + 1}</span>
            <TitleHeading>{title}</TitleHeading>
            <p>{description}</p>
          </div>
          <ArrowUpRight
            className="service-item__arrow"
            size={18}
            aria-hidden="true"
          />
        </article>
      ))}
    </div>
  );
}

function HomePage() {
  const heroCopyRef = useRef(null);
  const heroImageDimensions = IMAGE_DIMENSIONS['/images/home-hero-banner.webp'];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let hasInteracted = false;
    let timeoutId;
    const interactionEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    const cancelAutoScroll = () => {
      hasInteracted = true;
      window.clearTimeout(timeoutId);
    };

    interactionEvents.forEach((eventName) => {
      window.addEventListener(eventName, cancelAutoScroll, { passive: true });
    });

    timeoutId = window.setTimeout(() => {
      if (!hasInteracted && window.scrollY === 0) {
        heroCopyRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 2000);

    return () => {
      window.clearTimeout(timeoutId);
      interactionEvents.forEach((eventName) => {
        window.removeEventListener(eventName, cancelAutoScroll);
      });
    };
  }, []);

  return (
    <>
      <main id="main-content">
        <section
          className="hero"
          style={{
            '--banner-aspect-ratio': `${heroImageDimensions.width} / ${heroImageDimensions.height}`,
          }}
        >
          <FallbackImage
            src="/images/home-hero-banner.webp"
            alt="Unique Engineers banner featuring stainless steel dairy and food processing equipment, industries served, and contact details."
            loading="eager"
            fetchPriority="high"
          />
        </section>

        <section className="hero-copy" ref={heroCopyRef}>
          <div className="container hero-copy__inner">
            <div className="hero__content">
              <span className="eyebrow eyebrow--light">
                Food processing machinery · Rajahmundry
              </span>
              <h1>
                Better systems
                <br />
                for <em>better dairies.</em>
              </h1>
              <p>
                Unique Engineers is {COMPANY_INFO.businessSummary} based in{' '}
                {COMPANY_INFO.locationShort}.
              </p>
              <div className="hero__actions">
                <Link className="button button--primary" to={ROUTES.products}>
                  Explore Products <ArrowRight size={17} />
                </Link>
                <Link className="button button--outline-light" to={ROUTES.contact}>
                  Contact Us
                </Link>
                <a
                  className="button button--whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp enquiry
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <a className="hero__scroll" href="#introduction">
                Scroll to explore <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="intro-section section-pad" id="introduction">
          <div className="container intro-grid">
            <div className="intro-copy-block">
              <div className="intro-aside">
                <span className="eyebrow">About Us</span>
                <span className="intro-aside__rule" />
                <span className="intro-aside__location">
                  {COMPANY_INFO.locationShort}
                </span>
              </div>
              <div className="intro-copy">
                <h2>
                  Food processing machinery for{' '}
                  <span>evolving industries.</span>
                </h2>
                <p>
                  {COMPANY_INFO.name} is {COMPANY_INFO.businessSummary} in{' '}
                  {COMPANY_INFO.locationShort}. Contact us to discuss your
                  equipment enquiry.
                </p>
                <p>{COMPANY_INFO.teamDescription}</p>
                <Link className="text-link" to={ROUTES.about}>
                  Read more about us <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <figure className="intro-image">
              <FallbackImage
                src="/images/gallery-processing-line.webp"
                alt="Stainless steel food processing line with conveyor and control panel"
              />
            </figure>
          </div>
        </section>

        <section className="products-section section-pad" id="products">
          <div className="container">
            <div className="section-topline">
              <SectionHeading
                eyebrow="Proposed catalogue"
                title="Made for the rhythm of dairy."
                description="Proposed equipment categories; catalogue availability is to be confirmed. Contact us to discuss your requirements."
              />
              <Link className="text-link section-topline__link" to={ROUTES.products}>
                View all equipment <ArrowRight size={16} />
              </Link>
            </div>
            <div className="product-grid home-product-grid">
              {homeFeaturedProducts.map((item) => (
                <ProductCard key={item.number} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container services-layout">
            <div className="services-intro">
              <SectionHeading
                eyebrow="Potential support"
                title="The right conversation comes first."
                description="Potential support areas are shown for discussion and require confirmation. Tell us what you are planning."
              />
              <Link className="button button--dark" to={ROUTES.services}>
                Explore our services <ArrowRight size={17} />
              </Link>
            </div>
            <ServiceList />
          </div>
        </section>

        <section className="home-gallery-section section-pad">
          <div className="container">
            <div className="section-topline">
              <SectionHeading
                eyebrow="Equipment gallery"
                title="Explore dairy processing equipment."
                description="Illustrative equipment imagery. Contact us to confirm product availability and details."
              />
              <Link className="text-link section-topline__link" to={ROUTES.gallery}>
                View gallery <ArrowRight size={16} />
              </Link>
            </div>
            <div className="home-gallery-grid">
              {homeGalleryImages.map((item) => (
                <Link
                  className="gallery-tile"
                  to={ROUTES.gallery}
                  key={item.image}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={IMAGE_DIMENSIONS[item.image].width}
                    height={IMAGE_DIMENSIONS[item.image].height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gallery-tile__label">
                    {item.label} <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="insights-section section-pad" id="blog">
          <div className="container insights-layout">
            <div className="insights-intro">
              <SectionHeading
                eyebrow="Proposed topics"
                title="Topics for future insights."
                description="Draft topics shown for discussion; they are not published articles."
              />
              <Link className="text-link" to={ROUTES.blog}>
                Browse insights <ArrowRight size={16} />
              </Link>
            </div>
            <Link className="insight-card" to={ROUTES.blog}>
              <span className="insight-card__meta">Proposed topic</span>
              <h3>What to consider when planning dairy equipment</h3>
              <p>Draft topic — subject to review before publication.</p>
              <span className="insight-card__read">
                Explore the topic <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>
        </section>

        <section className="home-map-section section-pad">
          <div className="container home-map-layout">
            <div className="home-map-copy">
              <SectionHeading
                eyebrow="Visit us"
                title="Find us in Rajahmundry."
              />
              <address className="home-map-address">
                {COMPANY_INFO.address.full}
              </address>
              <a
                className="text-link"
                href={COMPANY_INFO.maps.queryUrl}
                target="_blank"
                rel="noreferrer"
              >
                View on Google Maps <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="home-map-frame">
              <iframe
                title="Google Maps location for Unique Engineers"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  COMPANY_INFO.maps.searchQuery,
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}

function PageIntro({ eyebrow, title, description, bannerImage, children }) {
  const introContent = (
    <>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </>
  );

  if (bannerImage) {
    const bannerDimensions = IMAGE_DIMENSIONS[bannerImage.src];

    return (
      <>
        <section
          className="page-intro page-intro--with-image"
          aria-label={`${title} banner`}
          style={{
            '--banner-aspect-ratio': `${bannerDimensions.width} / ${bannerDimensions.height}`,
          }}
        >
          <figure className="page-intro__media">
            <FallbackImage
              src={bannerImage.src}
              alt={bannerImage.alt}
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </section>
        <section className="page-intro page-intro__details">
          <div className="container page-intro__inner">
            {introContent}
            <p className="page-intro__caption">
              {bannerImage.caption ||
                'Illustrative process image; confirm equipment offerings and availability directly with Unique Engineers.'}
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <section className="page-intro">
      <div className="container page-intro__inner">{introContent}</div>
    </section>
  );
}

function InteriorPage({ eyebrow, title, description, bannerImage, children }) {
  return (
    <>
      <main id="main-content">
        <PageIntro
          eyebrow={eyebrow}
          title={title}
          description={description}
          bannerImage={bannerImage}
        />
        <div className="interior-content">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}

function AboutPage() {
  return (
    <InteriorPage
      eyebrow="About Unique Engineers"
      title="About Unique Engineers"
      description={`${COMPANY_INFO.name} is ${COMPANY_INFO.businessSummary}, based in ${COMPANY_INFO.locationShort}.`}
      bannerImage={{
        src: '/images/about-showcase-banner.webp',
        alt: 'Unique Engineers banner featuring stainless steel food-processing equipment and machinery.',
      }}
    >
      <div className="about-page">
        <section className="container about-overview">
          <div className="about-overview__image">
            <FallbackImage
              src="/images/gallery-crate-washing-line.webp"
              alt="Stainless steel industrial washing machine with a conveyor line"
            />
          </div>
          <div className="about-overview__copy">
            <SectionHeading
              eyebrow="Company overview"
              title="Food processing and industrial equipment."
              description={`${COMPANY_INFO.name} is ${COMPANY_INFO.businessSummary}.`}
            />
            <p>{COMPANY_INFO.teamDescription}</p>
            <p>{COMPANY_INFO.companyBackground}</p>
            <address className="about-address">
              <MapPin size={17} aria-hidden="true" />
              <span>{COMPANY_INFO.address.full}</span>
            </address>
            <div className="about-contact-list">
              <span className="eyebrow">Contact details</span>
              {COMPANY_INFO.contact.phoneNumbers.map((phone) => (
                <a className="text-link" href={phone.href} key={phone.href}>
                  <Phone size={15} aria-hidden="true" />
                  {phone.display}
                </a>
              ))}
              <a
                className="text-link"
                href={`mailto:${COMPANY_INFO.contact.email}`}
              >
                <Mail size={15} aria-hidden="true" />
                {COMPANY_INFO.contact.email}
              </a>
              <a
                className="text-link"
                href={COMPANY_INFO.contact.website}
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight size={15} aria-hidden="true" />
                {COMPANY_INFO.contact.websiteDisplay}
              </a>
            </div>
          </div>
        </section>

        <section className="about-principles">
          <div className="container">
            <SectionHeading
              eyebrow="Our product range"
              title="Processing machinery for multiple industries."
              description="Our product range includes filling machines, dairy processing machinery and pharmaceutical processing equipment."
            />
            <ul className="about-range__list">
              {COMPANY_INFO.productRange.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-mission-section">
          <div className="container">
            <SectionHeading
              eyebrow="Our mission"
              title="Solutions for evolving industry needs."
              description={COMPANY_INFO.mission}
            />
          </div>
        </section>

        <section className="container about-clients">
          <SectionHeading
            eyebrow="Our valuable clients"
            title="Proud to serve and associate with reputed organizations."
            description="We are proud to serve and associate with reputed brands and organizations, including:"
          />
          <ul className="about-clients__list">
            {COMPANY_INFO.clients.map((client) => (
              <li key={client}>{client}</li>
            ))}
          </ul>
        </section>

        <section className="contact-banner about-contact">
          <div className="container contact-banner__inner">
            <div>
              <span className="eyebrow eyebrow--light">Contact Unique Engineers</span>
              <h2>Have a machinery enquiry?</h2>
              <p>
                Get in touch about food processing machinery and industrial
                equipment.
              </p>
            </div>
            <div className="about-contact__actions">
              <a className="button button--white" href={COMPANY_INFO.contact.phoneHref}>
                <Phone size={16} aria-hidden="true" />
                Call us
              </a>
              <a
                className="button button--outline-light"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={16} />
                WhatsApp us
              </a>
            </div>
            <span className="contact-banner__decor" aria-hidden="true">
              <Droplets size={120} strokeWidth={0.7} />
            </span>
          </div>
        </section>
      </div>
    </InteriorPage>
  );
}

function ProductDetailsDialog({ product, dialogRef, onClose }) {
  return (
    <dialog
      className="product-dialog"
      ref={dialogRef}
      aria-labelledby="product-details-title"
      aria-describedby="product-details-description"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.currentTarget.close();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      {product && (
        <div className="product-dialog__content">
          <button
            className="product-dialog__close"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close product details"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <div className="product-dialog__image">
            <FallbackImage
              key={product.number}
              src={product.image}
              alt={product.alt}
              loading="eager"
            />
          </div>
          <div className="product-dialog__body">
            <span className="eyebrow">{product.category}</span>
            <h2 id="product-details-title">{product.name}</h2>
            <span className="product-card__status product-dialog__status">
              Proposed category
            </span>
            <p id="product-details-description">
              Product details and availability have not been confirmed by the
              company. Please contact Unique Engineers to verify whether this
              category is offered and request current information.
            </p>
            <a
              className="button button--primary"
              href={getWhatsAppUrl(
                `Hello, please confirm whether the proposed category "${product.name}" is offered and share verified details.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={16} />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All equipment');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const dialogRef = useRef(null);
  const categories = [
    'All equipment',
    ...new Set(productCatalogue.map((item) => item.category)),
  ];
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleProducts = productCatalogue.filter((item) => {
    const matchesSearch =
      !normalizedSearch ||
      `${item.name} ${item.category} ${item.description}`
        .toLowerCase()
        .includes(normalizedSearch);
    const matchesCategory =
      activeCategory === 'All equipment' || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    if (selectedProduct && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedProduct]);

  function resetFilters() {
    setSearchTerm('');
    setActiveCategory('All equipment');
  }

  return (
    <InteriorPage
      eyebrow="Proposed catalogue"
      title="Explore dairy equipment categories."
      description="Browse proposed categories and enquire directly to confirm whether they are offered."
    bannerImage={{
      src: '/images/interior-pages-banner.webp',
      alt: 'Unique Engineers banner featuring stainless steel processing machinery and industries served.',
      layout: 'wide',
      caption:
        'Promotional artwork supplied for display; product availability and capabilities must be confirmed directly.',
    }}
    >
      <section className="container interior-products">
        <div className="catalogue-notice" role="note">
          <span className="catalogue-notice__icon">
            <ShieldCheck size={19} aria-hidden="true" />
          </span>
          <p>
            <strong>Catalogue confirmation required.</strong> Categories and
            availability are proposed and must be confirmed by Unique
            Engineers. Images are illustrative dairy processing equipment,
            not confirmation of a specific product.
          </p>
        </div>
        <div className="catalogue-controls">
          <label className="catalogue-search">
            <Search size={18} aria-hidden="true" />
            <span className="visually-hidden">Search proposed categories</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search equipment categories"
            />
          </label>
          <div
            className="catalogue-filters"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`catalogue-filter${activeCategory === category ? ' catalogue-filter--active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        {visibleProducts.length > 0 ? (
          <div className="product-grid catalogue-grid" aria-live="polite">
            {visibleProducts.map((item) => (
              <ProductCard
                key={item.number}
                item={item}
                showActions
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="catalogue-empty" role="status">
            <Search size={25} aria-hidden="true" />
            <h2>No proposed categories found</h2>
            <p>Try a different search or clear the selected category filter.</p>
            <button className="button button--dark" type="button" onClick={resetFilters}>
              Clear search and filters
            </button>
          </div>
        )}
        <ProductDetailsDialog
          product={selectedProduct}
          dialogRef={dialogRef}
          onClose={() => setSelectedProduct(null)}
        />
      </section>
    </InteriorPage>
  );
}

function ServicesPage() {
  return (
    <InteriorPage
      eyebrow="Proposed services"
      title="Potential support for your next step."
      description="These service categories are proposed ideas, not confirmed offerings. Contact Unique Engineers to verify availability and scope."
      bannerImage={{
        src: '/images/services-showcase-banner.webp',
        alt: 'Unique Engineers banner featuring stainless steel dairy processing equipment and product displays.',
        layout: 'wide',
        caption:
          'Promotional artwork supplied for display; please confirm services and product details directly.',
      }}
    >
      <section className="container interior-services">
        <div className="services-confirmation" role="note">
          The categories below require company confirmation. No service
          guarantees, response times, warranties, or coverage are implied.
        </div>
        <ServiceList items={proposedServiceCategories} headingLevel={2} />
        <div className="service-contact">
          <p>Ask the team to confirm whether a service is available.</p>
          <div className="service-contact__actions">
            <a className="button button--dark" href={COMPANY_INFO.contact.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              Call {COMPANY_INFO.contact.phoneDisplay}
            </a>
            <a
              className="button button--primary"
              href={getWhatsAppUrl(
                'Hello, I would like to confirm which dairy equipment services are available.',
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={16} />
              WhatsApp enquiry
            </a>
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}

function GalleryLightbox({ image, dialogRef, onClose }) {
  return (
    <dialog
      className="gallery-lightbox"
      ref={dialogRef}
      aria-labelledby="gallery-lightbox-title"
      aria-describedby="gallery-lightbox-description"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.currentTarget.close();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      {image && (
        <>
          <button
            className="gallery-lightbox__close"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close image viewer"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <div className="gallery-lightbox__image">
            <FallbackImage
              key={image.image}
              src={image.image}
              alt={image.alt}
              loading="eager"
            />
          </div>
          <div className="gallery-lightbox__caption">
            <span className="eyebrow">
              {image.sourceLabel || 'Illustrative image'}
            </span>
            <h2 id="gallery-lightbox-title">{image.label}</h2>
            <p id="gallery-lightbox-description">
              {image.description ||
                'This dairy and farm image is illustrative; it does not represent a confirmed Unique Engineers installation or customer project.'}
            </p>
          </div>
        </>
      )}
    </dialog>
  );
}

function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (selectedImage && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedImage]);

  function restoreGalleryFocus() {
    setSelectedImage(null);
    window.requestAnimationFrame(() => {
      if (returnFocusRef.current?.isConnected) {
        returnFocusRef.current.focus();
      }
    });
  }

  return (
    <InteriorPage
      eyebrow="Gallery"
      title="Dairy equipment, up close."
      description="Browse illustrative dairy equipment imagery and company-supplied brochure pages. Confirm current product details and availability directly with Unique Engineers."
      bannerImage={{
        src: '/images/interior-pages-banner.webp',
        alt: 'Unique Engineers banner featuring stainless steel processing machinery and industries served.',
        layout: 'wide',
        caption:
          'Promotional artwork supplied for display; product availability and capabilities must be confirmed directly.',
      }}
    >
      <section className="container interior-gallery">
        <p className="gallery-disclosure" role="note">
          Equipment imagery is illustrative and does not confirm Unique
          Engineers installations, product offerings, or availability.
        </p>
        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <button
              className={`gallery-tile gallery-tile--button ${item.className}`}
              key={item.label}
              type="button"
              aria-label={`View larger image: ${item.alt}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                returnFocusRef.current = event.currentTarget;
                setSelectedImage(item);
              }}
            >
              <FallbackImage src={item.image} alt={item.alt} />
              <span className="gallery-tile__label">
                {item.label}
                <span className="gallery-tile__action">
                  View image <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
        <section
          className="gallery-equipment"
          aria-labelledby="gallery-equipment-title"
        >
          <div className="section-heading">
            <span className="eyebrow">Illustrative equipment imagery</span>
            <h2 id="gallery-equipment-title">
              Dairy equipment and processing.
            </h2>
            <p>
              Contact Unique Engineers to confirm actual product details and
              availability.
            </p>
          </div>
          <div className="gallery-equipment-grid">
            {illustrativeEquipmentImages.map((item) => (
              <button
                className="gallery-tile gallery-tile--button"
                key={item.image}
                type="button"
                aria-label={`View larger image: ${item.alt}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  returnFocusRef.current = event.currentTarget;
                  setSelectedImage(item);
                }}
              >
                <FallbackImage src={item.image} alt={item.alt} />
                <span className="gallery-tile__label">
                  {item.label}
                  <span className="gallery-tile__action">
                    View image <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
        <section
          className="gallery-documents"
          aria-labelledby="gallery-documents-title"
        >
          <div className="section-heading">
            <span className="eyebrow">Company-supplied material</span>
            <h2 id="gallery-documents-title">
              Brochures and equipment catalogues.
            </h2>
            <p>
              Supplied catalogue pages are shown as approved. Contact the team
              to confirm current product details and availability.
            </p>
          </div>
          <div className="gallery-document-grid">
            {companyBrochureImages.map((item) => (
              <button
                className="gallery-tile gallery-tile--button gallery-tile--document"
                key={item.image}
                type="button"
                aria-label={`View larger image: ${item.alt}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  returnFocusRef.current = event.currentTarget;
                  setSelectedImage(item);
                }}
              >
                <FallbackImage src={item.image} alt={item.alt} />
                <span className="gallery-tile__label">
                  {item.label}
                  <span className="gallery-tile__action">
                    View page <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
        <GalleryLightbox
          image={selectedImage}
          dialogRef={dialogRef}
          onClose={restoreGalleryFocus}
        />
      </section>
    </InteriorPage>
  );
}

function BlogPage() {
  return (
    <InteriorPage
      eyebrow="Dairy equipment insights"
      title="Ideas for your next equipment conversation."
      description="Browse proposed educational topics. These drafts are not published company guidance or a record of Unique Engineers projects."
      bannerImage={{
        src: '/images/blog-showcase-banner.webp',
        alt: 'Unique Engineers banner featuring stainless steel dairy processing equipment and product displays.',
        layout: 'wide',
        caption:
          'Illustrative food and dairy processing artwork; the listed article topics are proposed drafts.',
      }}
    >
      <section className="container interior-insights">
        {blogArticles.map((article) => (
          <article className="insight-card blog-article-card" key={article.slug}>
            <div className="blog-article-card__image">
              <FallbackImage src={article.image} alt={article.alt} />
            </div>
            <div className="blog-article-card__body">
              <span className="blog-article-card__status">Proposed topic</span>
              <h2>
                <Link to={`${ROUTES.blog}/${article.slug}`}>
                  {article.title}
                </Link>
              </h2>
              <p>{article.excerpt}</p>
              <Link
                className="insight-card__read"
                to={`${ROUTES.blog}/${article.slug}`}
                aria-label={`Read more: ${article.title}`}
              >
                Read More <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </InteriorPage>
  );
}

function BlogArticlePage() {
  const { slug } = useParams();
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <InteriorPage
        eyebrow="Article not found"
        title="This article isn’t available."
        description="No article is available at this address. Browse the proposed topics or return to the homepage."
      >
        <div className="container article-contact article-not-found">
          <Link className="button button--dark" to={ROUTES.blog}>
            Back to Blog <ArrowLeft size={17} aria-hidden="true" />
          </Link>
          <Link className="button button--outline-blue" to={ROUTES.home}>
            Back to Home <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </InteriorPage>
    );
  }

  return (
    <InteriorPage
      eyebrow="Proposed article"
      title={article.title}
      description="Draft educational content for review. It is not confirmed company guidance, product information, or a record of company work."
    >
      <article className="container blog-article">
        <span className="blog-article-card__status">Proposed topic</span>
        <p className="blog-article__intro">{article.introduction}</p>
        <figure className="blog-article__image">
          <FallbackImage src={article.image} alt={article.alt} />
          <figcaption>
            Illustrative dairy equipment imagery; not a confirmed Unique
            Engineers installation or customer project.
          </figcaption>
        </figure>
        {article.relatedImages?.length > 0 && (
          <section className="blog-article__gallery-section">
            <h2>More equipment examples</h2>
            <p>
              Illustrative machinery images; confirm product details and
              availability directly with Unique Engineers.
            </p>
            <div className="blog-article__gallery">
              {article.relatedImages.map((item) => (
                <figure key={item.image}>
                  <FallbackImage src={item.image} alt={item.alt} />
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        <div className="blog-article__sections">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        <nav className="blog-article__actions" aria-label="Article actions">
          <Link className="button button--outline-blue" to={ROUTES.blog}>
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Blog
          </Link>
          <Link className="button button--dark" to={ROUTES.contact}>
            Contact Us <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a
            className="button button--primary"
            href={getWhatsAppUrl(
              `Hello, I have an enquiry related to "${article.title}".`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={16} />
            WhatsApp enquiry
          </a>
        </nav>
      </article>
    </InteriorPage>
  );
}

function ContactPage() {
  return (
    <InteriorPage
      eyebrow="Contact"
      title="Let’s talk about your requirements."
      description="Contact Unique Engineers about food processing machinery, dairy processing machinery and industrial equipment."
      bannerImage={{
        src: '/images/interior-pages-banner.webp',
        alt: 'Unique Engineers banner featuring stainless steel processing machinery and industries served.',
        layout: 'wide',
        caption:
          'Promotional artwork supplied for display; contact options are listed below.',
      }}
    >
      <div className="container contact-page">
        <section className="contact-details" aria-label="Contact details">
          <article className="contact-detail">
            <span className="contact-detail__icon">
              <Phone size={21} aria-hidden="true" />
            </span>
            <span className="eyebrow">Call our team</span>
            <div className="contact-detail__links">
              {COMPANY_INFO.contact.phoneNumbers.map((phone) => (
                <a href={phone.href} key={phone.href}>
                  {phone.display}
                </a>
              ))}
            </div>
          </article>
          <article className="contact-detail">
            <span className="contact-detail__icon">
              <MapPin size={21} aria-hidden="true" />
            </span>
            <span className="eyebrow">Visit us</span>
            <p>{COMPANY_INFO.address.full}</p>
            <a
              className="text-link"
              href={COMPANY_INFO.maps.queryUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>
          <article className="contact-detail">
            <span className="contact-detail__icon">
              <Mail size={21} aria-hidden="true" />
            </span>
            <span className="eyebrow">Email us</span>
            <a href={`mailto:${COMPANY_INFO.contact.email}`}>
              {COMPANY_INFO.contact.email}
            </a>
          </article>
          <article className="contact-detail">
            <span className="contact-detail__icon">
              <ArrowUpRight size={21} aria-hidden="true" />
            </span>
            <span className="eyebrow">Website</span>
            <a
              href={COMPANY_INFO.contact.website}
              target="_blank"
              rel="noreferrer"
            >
              {COMPANY_INFO.contact.websiteDisplay}
            </a>
          </article>
          <article className="contact-detail">
            <span className="contact-detail__icon">
              <Clock3 size={21} aria-hidden="true" />
            </span>
            <span className="eyebrow">Before visiting</span>
            <p>{COMPANY_INFO.hours.verificationNote}</p>
          </article>
        </section>
        <section className="contact-enquiry" aria-labelledby="contact-enquiry-title">
          <div className="contact-enquiry__copy">
            <span className="eyebrow">Machinery enquiries</span>
            <h2 id="contact-enquiry-title">Choose how you’d like to reach us.</h2>
            <p>Call or message to discuss your enquiry directly.</p>
          </div>
          <div className="contact-enquiry__actions">
            <a className="button button--dark" href={COMPANY_INFO.contact.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              Call {COMPANY_INFO.contact.phoneDisplay}
            </a>
            <a
              className="button button--primary"
              href={getWhatsAppUrl(
                'Hello, I would like to enquire about food processing machinery and industrial equipment.',
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={16} />
              WhatsApp enquiry
            </a>
          </div>
        </section>
      </div>
    </InteriorPage>
  );
}

function NotFoundPage() {
  return (
    <InteriorPage
      eyebrow="Page not found"
      title="This page isn’t here."
      description="The link may have changed. Head back to the homepage or get in touch with our team."
    >
      <div className="container article-contact">
        <Link className="button button--dark" to={ROUTES.home}>
          Back to home <ArrowRight size={17} />
        </Link>
      </div>
    </InteriorPage>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Logo light />
          <p>
            {COMPANY_INFO.name} is {COMPANY_INFO.businessSummary} in{' '}
            {COMPANY_INFO.locationShort}.
          </p>
          <div className="footer-contact-list">
            {COMPANY_INFO.contact.phoneNumbers.map((phone) => (
              <a className="footer-phone" href={phone.href} key={phone.href}>
                <Phone size={15} aria-hidden="true" />
                {phone.display}
              </a>
            ))}
            <a
              className="footer-phone"
              href={`mailto:${COMPANY_INFO.contact.email}`}
            >
              <Mail size={15} aria-hidden="true" />
              {COMPANY_INFO.contact.email}
            </a>
          </div>
        </div>
        <nav className="footer-links" aria-label="Explore">
          <span className="footer-title">Explore</span>
          {PRIMARY_NAV_ITEMS.slice(0, 4).map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="footer-links" aria-label="More">
          <span className="footer-title">More</span>
          {PRIMARY_NAV_ITEMS.slice(4).map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-address">
          <span className="footer-title">Find us</span>
          <p>{COMPANY_INFO.address.full}</p>
          <a href={COMPANY_INFO.maps.queryUrl} target="_blank" rel="noreferrer">
            View on map <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={COMPANY_INFO.contact.website}
            target="_blank"
            rel="noreferrer"
          >
            {COMPANY_INFO.contact.websiteDisplay}{' '}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const metadata = getPageMetadata(location.pathname);
    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl =
      normalizedPath === '/'
        ? 'https://www.uniqueengineersrjy.com/'
        : `https://www.uniqueengineersrjy.com${normalizedPath}`;
    const socialImage =
      'https://www.uniqueengineersrjy.com/images/unique-engineers-round-logo.webp';

    document.title = metadata.title;
    upsertLinkTag('canonical', canonicalUrl);
    upsertMetaTag('name', 'description', metadata.description);
    upsertMetaTag('name', 'robots', metadata.robots);
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:site_name', 'Unique Engineers');
    upsertMetaTag('property', 'og:title', metadata.title);
    upsertMetaTag('property', 'og:description', metadata.description);
    upsertMetaTag('property', 'og:type', metadata.openGraphType);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', socialImage);
    upsertMetaTag('name', 'twitter:card', 'summary');
    upsertMetaTag('name', 'twitter:title', metadata.title);
    upsertMetaTag('name', 'twitter:description', metadata.description);
    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:image', socialImage);
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.products} element={<ProductsPage />} />
        <Route path={ROUTES.services} element={<ServicesPage />} />
        <Route path={ROUTES.gallery} element={<GalleryPage />} />
        <Route path={ROUTES.blog} element={<BlogPage />} />
        <Route path={ROUTES.blogArticle} element={<BlogArticlePage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <div className="contact-float" role="group" aria-label="Quick contact">
        <a
          className="contact-float__button contact-float__button--phone"
          href={COMPANY_INFO.contact.phoneHref}
          aria-label={`Call Unique Engineers at ${COMPANY_INFO.contact.phoneDisplay}`}
          title="Call Unique Engineers"
        >
          <Phone size={25} aria-hidden="true" />
        </a>
        <a
          className="contact-float__button contact-float__button--whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Unique Engineers on WhatsApp"
          title="Chat on WhatsApp"
        >
          <WhatsAppBrandIcon />
        </a>
      </div>
    </>
  );
}
