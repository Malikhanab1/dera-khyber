export type AccentKey = 'green' | 'blue' | 'gold' | 'pink' | 'red';

export interface LocationInfo {
  id: string;
  slug: string;
  shortName: string;
  displayName: string;
  subtitle: string;
  neighborhood: string;
  address: string;
  phone: string;
  email: string;
  accent: AccentKey;
  accentHex: string;
  hours: { label: string; time: string }[];
  streetLabelA: string;
  streetLabelB: string;
  landmark: string;
  pinX: number;
  pinY: number;
  isSubConcept?: boolean;
  parentSlug?: string;
  capacitySummary: string;
  heroImage: string;
  description: string;
  spaces: {
    name: string;
    capacity: string;
    description: string;
    image: string;
  }[];
  eventRooms: {
    name: string;
    guests: string;
    description: string;
    image: string;
  }[];
  faqs: { q: string; a: string }[];
}

export const LOCATIONS: LocationInfo[] = [
  {
    id: 'islamabad',
    slug: 'islamabad',
    shortName: 'Islamabad',
    displayName: 'F-6 Flagship',
    subtitle: 'Islamabad',
    neighborhood: 'Kohsar Market, F-6/3',
    address: '14 Street 10, Kohsar Market, F-6/3, Islamabad',
    phone: '+92 51 282 4401',
    email: 'islamabad@derakhyber.com',
    accent: 'green',
    accentHex: '#1e4d2e',
    hours: [
      { label: 'Mon – Thu', time: '5:00 PM – 11:30 PM' },
      { label: 'Fri – Sat', time: '12:30 PM – 1:00 AM' },
      { label: 'Sunday', time: '12:30 PM – 11:00 PM' },
    ],
    streetLabelA: 'Kohsar Road',
    streetLabelB: 'Margalla Avenue',
    landmark: 'F-6 Markaz',
    pinX: 50,
    pinY: 46,
    capacitySummary: 'Large Party 8–18 · Half Buyout 55 · Full Buyout 110',
    heroImage: '/images/hero-grill.jpg',
    description:
      'Our flagship sanctuary nestled at the foot of the Margalla Hills. Every table centers around a custom-forged brass charcoal brazier where prime dry-aged beef, highland lamb chops, and royal Peshawari accompaniments meet live fire.',
    spaces: [
      {
        name: 'Main Hearth Room',
        capacity: '68 Seated',
        description:
          'Dark walnut booths, soaring slatted timber ceilings, and smokeless inlaid brass grills glowing beneath hand-blown amber pendants.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'The Margalla Vault',
        capacity: '18 Private',
        description:
          'An intimate obsidian-walled private dining suite with dedicated pitmaster service, custom sommelier pairing, and private audio.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'Chai & Elixir Bar',
        capacity: '26 Guests',
        description:
          'Backlit brass apothecary bar pouring saffron martinis, smoked cardamom elixirs, and single-estate Kashmiri chai.',
        image: '/images/experience-drinks.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Large Party Dining',
        guests: '8 – 18 Guests',
        description: 'Curated Royal Dastarkhwan feast menu served tableside with live ember finishing.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'Semi-Private Mezzanine',
        guests: '20 – 45 Guests',
        description: 'Elevated overlooking the glowing main hearth with bespoke printed menus.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'Full Restaurant Buyout',
        guests: '60 – 110 Guests',
        description: 'Exclusive use of the dining room, Margalla Vault, and cocktail lounge.',
        image: '/images/hero-grill.jpg',
      },
    ],
    faqs: [
      {
        q: 'How far in advance should I book a table?',
        a: 'Reservations open 30 days in advance at 10:00 AM PKT. Weekend tables at our F-6 Flagship fill quickly, so early booking is encouraged.',
      },
      {
        q: 'Is all meat halal and dry-aged in-house?',
        a: 'Yes. 100% of our beef and highland lamb is certified Zabiha Halal and dry-aged between 35 and 60 days inside our Himalayan pink salt chamber.',
      },
      {
        q: 'Do you have a dress code?',
        a: 'Smart casual or elevated evening attire is kindly requested. No athletic wear or flip-flops.',
      },
      {
        q: 'Can you accommodate dietary restrictions?',
        a: 'With advance notice, our kitchen gladly prepares vegetarian ember-grilled platters, gluten-free accompaniments, and nut-free chutneys.',
      },
      {
        q: 'Is valet parking available?',
        a: 'Complimentary evening valet parking is available directly outside our Kohsar Market entrance starting at 6:00 PM.',
      },
    ],
  },
  {
    id: 'tahkhana',
    slug: 'tahkhana',
    shortName: 'Tahkhana',
    displayName: 'TAHKHANA',
    subtitle: 'Subterranean Lounge',
    neighborhood: 'Below F-6 Flagship',
    address: 'Lower Vault, 14 Street 10, Kohsar Market, Islamabad',
    phone: '+92 51 282 4409',
    email: 'tahkhana@derakhyber.com',
    accent: 'blue',
    accentHex: '#1c6d86',
    isSubConcept: true,
    parentSlug: 'islamabad',
    hours: [
      { label: 'Tue – Thu', time: '6:00 PM – 12:30 AM' },
      { label: 'Fri – Sun', time: '6:00 PM – 2:00 AM' },
    ],
    streetLabelA: 'Kohsar Road',
    streetLabelB: 'Margalla Avenue',
    landmark: 'Lower Vault',
    pinX: 48,
    pinY: 50,
    capacitySummary: 'Cocktails & Late-Night Bites · Private Salon 24',
    heroImage: '/images/experience-drinks.jpg',
    description:
      'Tucked discreetly beneath our Islamabad flagship, Tahkhana is a velvet-and-onyx subterranean cocktail lounge celebrating spice-infused zero-proof and artisanal elixirs, caviar bites, and late-night charcoal skewers.',
    spaces: [
      {
        name: 'The Velvet Alcoves',
        capacity: '40 Guests',
        description: 'Low-slung midnight booths wrapped in antique brass screens and candlelit onyx tables.',
        image: '/images/experience-drinks.jpg',
      },
      {
        name: 'The Listening Bar',
        capacity: '14 Guests',
        description: 'Analog vinyl soundscape paired with live saffron-smoke beverage alchemy.',
        image: '/images/whatsnew-neon-bar.jpg',
      },
      {
        name: 'The Treasury Room',
        capacity: '24 Private',
        description: 'Secluded celebration chamber with private bartender and late-night grill service.',
        image: '/images/private-dining.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Lounge Reserve Table',
        guests: '6 – 14 Guests',
        description: 'Dedicated booth service featuring our tasting flights and midnight skewers.',
        image: '/images/whatsnew-neon-bar.jpg',
      },
      {
        name: 'Full Vault Buyout',
        guests: '40 – 75 Guests',
        description: 'Complete private takeover with curated DJ vinyl set and bespoke bar menu.',
        image: '/images/experience-drinks.jpg',
      },
      {
        name: 'Pre-Dinner Aperitif',
        guests: '10 – 28 Guests',
        description: 'Begin your evening with chilled elixirs before ascending to the main grill.',
        image: '/images/feast-martini.jpg',
      },
    ],
    faqs: [
      {
        q: 'How do I enter Tahkhana?',
        a: 'Look for the unlit brass rosette door at the east corner of our Kohsar Market courtyard.',
      },
      {
        q: 'Do you accept walk-ins?',
        a: 'Limited bar seating is held nightly for walk-in guests on a first-come, first-served basis.',
      },
      {
        q: 'Are zero-proof cocktails available?',
        a: 'Our entire elixir program is crafted around house-distilled botanical hydrosols, saffron, pomegranate, and smoked teas.',
      },
      {
        q: 'Can we order steaks inside Tahkhana?',
        a: 'A curated late-night menu including chapli sliders, lamb lollipops, and prime ribeye bites is served until close.',
      },
      {
        q: 'Is there a live music schedule?',
        a: 'Resident selectors spin rare South Asian jazz, funk, and ambient vinyl Thursday through Sunday.',
      },
    ],
  },
  {
    id: 'peshawar',
    slug: 'peshawar',
    shortName: 'Peshawar',
    displayName: 'KHYBER HOUSE',
    subtitle: 'Peshawar Heritage',
    neighborhood: 'University Town',
    address: '8 Old Jamrud Road, University Town, Peshawar',
    phone: '+92 91 584 2210',
    email: 'peshawar@derakhyber.com',
    accent: 'gold',
    accentHex: '#b67f30',
    hours: [
      { label: 'Daily', time: '1:00 PM – 12:30 AM' },
      { label: 'Friday', time: '2:30 PM – 1:00 AM' },
    ],
    streetLabelA: 'Jamrud Road',
    streetLabelB: 'University Ave',
    landmark: 'Khyber Gate',
    pinX: 46,
    pinY: 48,
    capacitySummary: 'Heritage Courtyard · Private Hujra 32 · Full Buyout 140',
    heroImage: '/images/press-3.jpg',
    description:
      'Where the legacy began. Khyber House honors centuries of Pashtun hearth mastery — whole-roasted dumba, salt-crusted Shinwari tikka, blistering clay-oven naan, and the unmistakable warmth of true Mehman Nawazi.',
    spaces: [
      {
        name: 'The Courtyard Hearth',
        capacity: '85 Seated',
        description: 'Open-air stone terrace lit by hammered brass lanterns and fragrant cedar charcoal pits.',
        image: '/images/press-3.jpg',
      },
      {
        name: 'The Royal Hujra',
        capacity: '32 Private',
        description: 'A modern tribute to the Pashtun salon with hand-woven rugs, walnut tables, and brass service.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'The Butcher Counter',
        capacity: '16 Guests',
        description: 'Front-row seats watching our master ustads trim salt-aged prime cuts and carve tableside.',
        image: '/images/experience-meat.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Royal Hujra Feast',
        guests: '12 – 32 Guests',
        description: 'Whole slow-roasted highland lamb and heirloom pulao presented in hammered copper.',
        image: '/images/press-3.jpg',
      },
      {
        name: 'Courtyard Celebration',
        guests: '40 – 90 Guests',
        description: 'Lantern-lit evening gatherings framed by antique carved arches.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'Estate Buyout',
        guests: '100 – 140 Guests',
        description: 'Exclusive reservation of the entire Khyber House grounds.',
        image: '/images/hero-grill.jpg',
      },
    ],
    faqs: [
      {
        q: 'Do you offer traditional floor seating in the Hujra?',
        a: 'Yes, our Royal Hujra can be configured with custom plush floor dastarkhwan seating or classic walnut dining tables.',
      },
      {
        q: 'Is pre-order required for whole lamb roasts?',
        a: 'Whole Dum Pukht lamb requires 24 hours advance notice so our chefs can slow-braise it over sealed embers.',
      },
      {
        q: 'What makes Shinwari salt-aged cuts special?',
        a: 'Only coarse Khewra rock salt and rendered tail fat touch the meat, allowing the natural pasture sweetness to shine.',
      },
      {
        q: 'Is family seating available?',
        a: 'Yes, we offer dedicated private family enclosures with discreet curtain service.',
      },
      {
        q: 'Do you cater outside events in Peshawar?',
        a: 'Our mobile brass charcoal brigade caters select weddings and diplomatic receptions.',
      },
    ],
  },
  {
    id: 'lahore',
    slug: 'lahore',
    shortName: 'Lahore',
    displayName: 'LAHORE',
    subtitle: 'Gulberg III',
    neighborhood: 'MM Alam Road, Gulberg',
    address: '29-C MM Alam Road, Gulberg III, Lahore',
    phone: '+92 42 3575 9012',
    email: 'lahore@derakhyber.com',
    accent: 'pink',
    accentHex: '#ff00a4',
    hours: [
      { label: 'Mon – Thu', time: '5:30 PM – 12:30 AM' },
      { label: 'Fri – Sun', time: '1:00 PM – 1:30 AM' },
    ],
    streetLabelA: 'MM Alam Road',
    streetLabelB: 'Main Boulevard',
    landmark: 'Liberty Circle',
    pinX: 54,
    pinY: 52,
    capacitySummary: 'Neon Lounge · Private Dining 22 · Full Buyout 125',
    heroImage: '/images/whatsnew-neon-bar.jpg',
    description:
      'High-voltage energy meets centuries-old ember craft. Our Lahore outpost pulses with electric magenta lighting, dramatic brass screens, late-night dining culture, and the city’s most coveted dry-aged Butcher’s Feast.',
    spaces: [
      {
        name: 'The Neon Hearth',
        capacity: '76 Seated',
        description: 'Architectural oak louvers glowing with subtle violet-gold light over gleaming table grills.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'The Magenta Salon',
        capacity: '22 Private',
        description: 'Glass-enclosed private suite framed by our pink Himalayan salt dry-aging gallery.',
        image: '/images/whatsnew-neon-bar.jpg',
      },
      {
        name: 'Terrace Bar',
        capacity: '30 Guests',
        description: 'Open-air evening perch serving crushed-ice pomegranate spritzes and saffron fries.',
        image: '/images/whatsnew-magic-hour.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Large Party Feast',
        guests: '8 – 18 Guests',
        description: 'Group tables with curated multi-course charcoal tastings and welcome drinks.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'Magenta Salon Buyout',
        guests: '16 – 22 Guests',
        description: 'Private culinary theater alongside the illuminated dry-aging room.',
        image: '/images/whatsnew-neon-bar.jpg',
      },
      {
        name: 'Full Venue Buyout',
        guests: '70 – 125 Guests',
        description: 'Complete access to the main dining room, terrace, and sound system.',
        image: '/images/whatsnew-dining-room.jpg',
      },
    ],
    faqs: [
      {
        q: 'When does Magic Hour run in Lahore?',
        a: 'Join us Monday through Thursday from 5:30 PM to 7:30 PM for special prices on elixirs and ember bites.',
      },
      {
        q: 'Is outdoor terrace seating open year-round?',
        a: 'Yes, featuring mist cooling in summer and radiant brass heaters during crisp Lahore winters.',
      },
      {
        q: 'Do you host birthday & milestone dinners?',
        a: 'Absolutely — custom gold-leaf dessert platters and sparkler service can be arranged with our concierge.',
      },
      {
        q: 'Where do guests park?',
        a: 'Complimentary valet is staffed along MM Alam Road throughout all operating hours.',
      },
      {
        q: 'Are gift cards valid across all cities?',
        a: 'Yes, Dera Khyber physical and digital gift cards are redeemable at every location.',
      },
    ],
  },
  {
    id: 'karachi',
    slug: 'karachi',
    shortName: 'Karachi',
    displayName: 'KARACHI',
    subtitle: 'Clifton Block 4',
    neighborhood: 'Marine Promenade, Clifton',
    address: 'Plot 7, Block 4 Clifton, Karachi',
    phone: '+92 21 3583 7740',
    email: 'karachi@derakhyber.com',
    accent: 'red',
    accentHex: '#b91f29',
    hours: [
      { label: 'Mon – Thu', time: '6:00 PM – 1:00 AM' },
      { label: 'Fri – Sun', time: '1:00 PM – 2:00 AM' },
    ],
    streetLabelA: 'Clifton Block 4',
    streetLabelB: 'Ocean Boulevard',
    landmark: 'Sea View Walk',
    pinX: 49,
    pinY: 54,
    capacitySummary: 'Crimson Grill Room · Sea Breeze Deck · Buyout 135',
    heroImage: '/images/whatsnew-dining-room.jpg',
    description:
      'Bold crimson drama paired with coastal luxury. Our Clifton restaurant adds charred Arabian Sea lobster, smoked tiger prawns, and dramatic late-night tableside steaks to the signature Dera Khyber canon.',
    spaces: [
      {
        name: 'The Crimson Room',
        capacity: '80 Seated',
        description: 'Velvet-trimmed black booths anchored by dramatic ember-lit brass chandeliers.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'Jewels of the Sea Bar',
        capacity: '22 Guests',
        description: 'Raw ice bar showcasing fresh Arabian Sea shellfish alongside chilled elixirs.',
        image: '/images/press-4.jpg',
      },
      {
        name: 'Private Ember Suite',
        capacity: '24 Private',
        description: 'Sound-isolated executive dining room with live projection and private host.',
        image: '/images/private-dining.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Executive Dinner',
        guests: '10 – 24 Guests',
        description: 'Ideal for corporate hosting with seafood towers and prime ribeye flights.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'Sea Bar Reception',
        guests: '25 – 50 Guests',
        description: 'Standing reception with roaming charcoal skewers and coastal raw bar.',
        image: '/images/press-4.jpg',
      },
      {
        name: 'Full Karachi Buyout',
        guests: '80 – 135 Guests',
        description: 'Unforgettable milestone buyout running late into the coastal night.',
        image: '/images/whatsnew-dining-room.jpg',
      },
    ],
    faqs: [
      {
        q: 'Do you serve fresh seafood in Karachi?',
        a: 'Yes — daily catches from the Arabian Sea including giant tiger prawns and lobster tail roasted over coals.',
      },
      {
        q: 'What is the latest seating time on weekends?',
        a: 'Our final grill seating on Friday, Saturday, and Sunday is 12:45 AM.',
      },
      {
        q: 'Is smoking allowed?',
        a: 'Indoor dining rooms are strictly smoke-free; our breezy courtyard terrace welcomes guests.',
      },
      {
        q: 'Can I bring my own celebration cake?',
        a: 'Yes, a modest plating fee applies, or order a custom saffron pistachio tart from our pastry kitchen.',
      },
      {
        q: 'Is security & valet included?',
        a: 'Full dedicated security and complimentary valet service are provided for all guests.',
      },
    ],
  },
  {
    id: 'dubai',
    slug: 'dubai',
    shortName: 'Dubai',
    displayName: 'DIFC DUBAI',
    subtitle: 'Gate Village 08',
    neighborhood: 'DIFC, Dubai',
    address: 'Gate Village 08, Level 2, DIFC, Dubai, UAE',
    phone: '+971 4 391 8820',
    email: 'dubai@derakhyber.com',
    accent: 'gold',
    accentHex: '#d29d4b',
    hours: [
      { label: 'Mon – Fri', time: '12:00 PM – 1:00 AM' },
      { label: 'Sat – Sun', time: '1:00 PM – 2:00 AM' },
    ],
    streetLabelA: 'Gate Village Blvd',
    streetLabelB: 'Al Mustaqbal St',
    landmark: 'The Gate',
    pinX: 52,
    pinY: 44,
    capacitySummary: 'International Flagship · Sky Terrace · Buyout 150',
    heroImage: '/images/experience-hospitality.jpg',
    description:
      'Our global ambassador in Dubai International Financial Centre. Dera Khyber DIFC unites Japanese A5 Wagyu, Himalayan salt-aged lamb racks, and rare tea pairings inside an architectural jewel box of obsidian stone and hand-brushed brass.',
    spaces: [
      {
        name: 'The Obsidian Dining Hall',
        capacity: '90 Seated',
        description: 'Floor-to-ceiling views of Gate Village contrasted with warm glowing table hearths.',
        image: '/images/experience-hospitality.jpg',
      },
      {
        name: 'The Sommelier Cellar',
        capacity: '16 Private',
        description: 'Temperature-controlled glass vault housing over 600 rare vintages and reserve teas.',
        image: '/images/experience-drinks.jpg',
      },
      {
        name: 'Wagyu Reserve Room',
        capacity: '20 Private',
        description: 'Dedicated omakase fire counter hosted by our executive grill master.',
        image: '/images/feast-tongs.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Omakase Table',
        guests: '6 – 12 Guests',
        description: '10-course chef-led steak tasting featuring rare cuts and truffle accompaniments.',
        image: '/images/feast-tongs.jpg',
      },
      {
        name: 'Cellar Dining',
        guests: '10 – 16 Guests',
        description: 'Surrounded by glowing glass racks with curated tasting flights.',
        image: '/images/experience-drinks.jpg',
      },
      {
        name: 'Full Flagship Buyout',
        guests: '80 – 150 Guests',
        description: 'Complete access to the DIFC dining hall and Gate Village terrace.',
        image: '/images/experience-hospitality.jpg',
      },
    ],
    faqs: [
      {
        q: 'Do you serve Japanese A5 Wagyu alongside Khyber cuts?',
        a: 'Yes — our Reserve Cuts list features certified Miyazaki A5 ribeye, Australian MB9+, and dry-aged Pakistani highland lamb.',
      },
      {
        q: 'Is lunch served at DIFC?',
        a: 'Yes, our express Royal Business Lunch is offered Monday through Friday from 12:00 PM to 3:00 PM.',
      },
      {
        q: 'What is the dress code at Gate Village?',
        a: 'Smart elegant attire is strictly observed for evening dining.',
      },
      {
        q: 'Is DIFC valet validation provided?',
        a: 'Three hours of complimentary Gate Village valet validation is provided with dining.',
      },
      {
        q: 'Do you offer international shipping for spices?',
        a: 'Our signature Khyber spice blends and dry rubs ship worldwide via our online shop.',
      },
    ],
  },
];

export const EXPERIENCE_TABS = [
  {
    id: 'meat',
    title: 'Meet Our Meat',
    description:
      'Every cut is hand-selected, 100% halal, and dry-aged for up to 60 days in our glowing pink Himalayan salt chamber. From Miyazaki A5 Wagyu to bone-in Khyber lamb chops, fire reveals unmatched depth.',
    ctaLabel: 'Explore Our Menus',
    ctaLink: '/menus/islamabad',
    image: '/images/experience-meat.jpg',
  },
  {
    id: 'sip',
    title: 'Sip In Style',
    description:
      'Over 400 curated labels, smoked cardamom martinis, botanical zero-proof elixirs, and single-origin Kashmiri noon chai crafted tableside to cut cleanly through rich charcoal marbling.',
    ctaLabel: 'View Drinks Menu',
    ctaLink: '/menus/islamabad',
    image: '/images/experience-drinks.jpg',
  },
  {
    id: 'hospitality',
    title: 'Hospitality-Forward',
    description:
      'Rooted in the ancient Pashtun code of Mehman Nawazi — where every guest is honored like royalty. Our team grills tableside with precision, rhythm, and effortless warmth.',
    ctaLabel: 'Reserve Your Table',
    ctaLink: '/our-locations',
    image: '/images/experience-hospitality.jpg',
  },
];

export interface WhatsNewItem {
  id: string;
  title: string;
  ctaLabel: string;
  category: 'Menus' | 'Events' | 'Milestones' | 'Holidays';
  location: string;
  date: string;
  image: string;
  excerpt: string;
  link: string;
}

export const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  {
    id: 'magic-hour-lahore',
    title: 'Magic Hour at Dera Khyber Lahore',
    ctaLabel: 'Discover Our Magic Hour Menu',
    category: 'Menus',
    location: 'Lahore',
    date: 'Ongoing · Mon–Thu',
    image: '/images/whatsnew-magic-hour.jpg',
    excerpt: 'Golden-hour elixirs, crispy spiced lamb bites, and chilled saffron martinis at MM Alam.',
    link: '/menus/lahore',
  },
  {
    id: 'neon-nights-karachi',
    title: 'Discover Late Night at Tahkhana',
    ctaLabel: 'Explore Tahkhana Nights',
    category: 'Events',
    location: 'Islamabad',
    date: 'Thu – Sun · 9 PM',
    image: '/images/whatsnew-neon-bar.jpg',
    excerpt: 'Analog vinyl selectors, smoked pomegranate cocktails, and midnight charcoal skewers below Kohsar.',
    link: '/locations/tahkhana',
  },
  {
    id: 'winter-feast',
    title: 'Winter Dastarkhwan',
    ctaLabel: 'Make your reservations now!',
    category: 'Holidays',
    location: 'All Locations',
    date: 'Limited Season',
    image: '/images/whatsnew-dining-room.jpg',
    excerpt: 'Whole slow-roasted Dum Pukht lamb, black truffle naan, and saffron Kashmiri chai service.',
    link: '/our-locations',
  },
  {
    id: 'difc-award',
    title: 'DIFC Named Best New Steakhouse',
    ctaLabel: 'Read the Milestone',
    category: 'Milestones',
    location: 'Dubai',
    date: 'November 2026',
    image: '/images/experience-hospitality.jpg',
    excerpt: 'Our Gate Village flagship claims top honors for blending heritage charcoal craft with modern luxury.',
    link: '/press',
  },
  {
    id: 'peshawar-hujra',
    title: 'Introducing The Royal Hujra',
    ctaLabel: 'Book Private Dining',
    category: 'Events',
    location: 'Peshawar',
    date: 'Now Open',
    image: '/images/press-3.jpg',
    excerpt: 'An intimate 32-guest sanctuary honoring timeless Pashtun hospitality with copper-pot feasts.',
    link: '/events',
  },
  {
    id: 'butchers-reserve',
    title: '60-Day Salt-Aged Reserve Cuts',
    ctaLabel: 'View Reserve List',
    category: 'Menus',
    location: 'Islamabad',
    date: 'Limited Cuts Nightly',
    image: '/images/experience-meat.jpg',
    excerpt: 'Exceptionally marbled bone-in tomahawks rested inside our glowing Khewra pink salt chamber.',
    link: '/menus/islamabad',
  },
];

export interface PressArticle {
  id: string;
  publication: string;
  headline: string;
  image: string;
  date: string;
  excerpt: string;
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'robb-report',
    publication: 'Robb Report',
    headline: 'Inside Dera Khyber: Where Charcoal Heritage Meets Michelin-Level Theater',
    image: '/images/press-1.jpg',
    date: 'December 2026',
    excerpt: 'An intoxicating collision of glowing brass hearths, prime dry-aged cuts, and luminous hospitality.',
  },
  {
    id: 'forbes',
    publication: 'Forbes',
    headline: 'The Best Steakhouse Experience Redefining South Asian Luxury Dining',
    image: '/images/press-2.jpg',
    date: 'November 2026',
    excerpt: 'From Kohsar Market to DIFC, Dera Khyber elevates live-fire cooking into a global destination.',
  },
  {
    id: 'conde-nast',
    publication: 'Condé Nast Traveler',
    headline: 'The 12 Most Dramatic New Dining Rooms Worth Flying For',
    image: '/images/press-3.jpg',
    date: 'October 2026',
    excerpt: 'Obsidian walls, hand-forged brass braziers, and the scent of smoked cardamom welcome diners.',
  },
  {
    id: 'food-wine',
    publication: 'FOOD & WINE',
    headline: 'Why the Butcher’s Dastarkhwan Is the Smartest Feast in Town',
    image: '/images/press-4.jpg',
    date: 'September 2026',
    excerpt: 'Four prime cuts, blistered garlic naan, caviar tarts, and bright pomegranate glazes for a song.',
  },
  {
    id: 'wine-spectator',
    publication: 'Wine Spectator',
    headline: 'How Spice, Smoke, and Zero-Proof Elixirs Are Reshaping Steakhouse Pairings',
    image: '/images/experience-drinks.jpg',
    date: 'August 2026',
    excerpt: 'Inside Tahkhana’s botanical cellar where saffron, sumac, and chilled teas steal the spotlight.',
  },
  {
    id: 'resy',
    publication: 'RESY',
    headline: 'The Hardest Reservation in Islamabad — And How to Snag a Grill Table',
    image: '/images/whatsnew-dining-room.jpg',
    date: 'July 2026',
    excerpt: 'At 10 AM sharp every morning, thirty days out vanishes in under four minutes.',
  },
  {
    id: 'grub-street',
    publication: 'Grub Street',
    headline: 'Char, Butter, Pomegranate: Anatomy of the Perfect Chapli Ribeye Bite',
    image: '/images/feast-tongs.jpg',
    date: 'June 2026',
    excerpt: 'Rendered fat hits white-hot cedar coals and magic immediately fills the room.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  region: 'Executive' | 'Islamabad' | 'Lahore' | 'Peshawar' | 'Karachi' | 'Dubai';
  bio: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tariq-afridi',
    name: 'Tariq Afridi',
    role: 'Founder & Proprietor',
    region: 'Executive',
    bio: 'Raised between the mountain hearths of Peshawar and the classic steakhouses of London and New York, Tariq founded Dera Khyber to celebrate Pashtun hospitality on the world’s grandest culinary stage.',
    image: '/images/careers-team.jpg',
  },
  {
    id: 'zoya-khan',
    name: 'Zoya Khan',
    role: 'Chief Culinary Officer',
    region: 'Executive',
    bio: 'Oversees our Khewra Himalayan salt dry-aging vaults, heritage spice milling program, and seasonal tasting menus across all six global dining rooms.',
    image: '/images/experience-meat.jpg',
  },
  {
    id: 'bilal-shinwari',
    name: 'Ustad Bilal Shinwari',
    role: 'Master of Fire & Hearth',
    region: 'Peshawar',
    bio: 'Third-generation grill master safeguarding the ancestral temperatures, rock-salt crusts, and oak-ember timing behind every Khyber House feast.',
    image: '/images/feast-tongs.jpg',
  },
  {
    id: 'hamza-saeed',
    name: 'Hamza Saeed',
    role: 'Director of Beverage & Tea',
    region: 'Islamabad',
    bio: 'Curator of Tahkhana’s botanical elixir archive and rare single-estate tea pairings crafted specifically for smoke and dry-aged marbling.',
    image: '/images/experience-drinks.jpg',
  },
  {
    id: 'ayesha-malik',
    name: 'Ayesha Malik',
    role: 'General Manager, Lahore',
    region: 'Lahore',
    bio: 'Brings electric warmth and effortless precision to our buzzing MM Alam flagship night after night.',
    image: '/images/whatsnew-neon-bar.jpg',
  },
  {
    id: 'danyal-qasim',
    name: 'Danyal Qasim',
    role: 'Executive Chef, Karachi',
    region: 'Karachi',
    bio: 'Marries Arabian Sea coastal bounty with bold Khyber smoke in our crimson-lit Clifton dining room.',
    image: '/images/press-4.jpg',
  },
  {
    id: 'nadia-yousaf',
    name: 'Nadia Yousaf',
    role: 'Managing Director, DIFC',
    region: 'Dubai',
    bio: 'Leads international expansion and guest experience at our architectural Gate Village flagship.',
    image: '/images/experience-hospitality.jpg',
  },
];
