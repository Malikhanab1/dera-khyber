export type AccentKey = 'green' | 'blue' | 'gold' | 'pink' | 'red';

export const BUSINESS_INFO = {
  name: 'Dera Khyber',
  fullName: 'Dera Khyber Restaurant',
  urduName: 'درہ خیبر ریسٹورنٹ',
  tagline: 'A taste of tradition, made royal.',
  motto: 'Come hungry. Leave happy.',
  services: 'Dine In • Takeout • Catering',
  street: '425 Industrial Mile Rd',
  cityStateZip: 'Columbus, OH 43228',
  fullAddress: '425 Industrial Mile Rd, Columbus, OH 43228',
  phone: '(614) 275-2022',
  phoneHref: 'tel:+16142752022',
  email: 'derakhyber410@gmail.com',
  eventsEmail: 'derakhyber410@gmail.com',
  hoursDisplay: 'Daily · 11:00 AM – 9:30 PM',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597712739772',
  facebookReelUrl: 'https://www.facebook.com/reel/29856499947320169/',
  facebookVideoUrl:
    'https://www.facebook.com/jazba.com.pk/videos/now-open-to-the-public-dera-khyber-columbus-oh-usa/1495742195292842/',
  instagramUrl: 'https://www.instagram.com/derakhyber_restaurent/reels/',
  instagramReelUrl: 'https://www.instagram.com/derakhyber_restaurent/reel/DhQoau0sxEX/',
  tiktokUrl: 'https://www.tiktok.com/@derakhyber_restaurent',
  tiktokVideoUrl: 'https://www.tiktok.com/@derakhyber_restaurent/video/7722189486934953223',
  youtubeUrl: 'https://www.youtube.com/channel/UCs4eRQwWqihJ-TwG5f0u7DQ',
  youtubeShortUrl: 'https://www.youtube.com/shorts/omEkIZBOpDk',
  mapsUrl: 'https://maps.google.com/?q=425+Industrial+Mile+Rd,+Columbus,+OH+43228',
  doordashUrl: 'https://www.doordash.com/search/store/dera%20khyber%20columbus/',
  ubereatsUrl: 'https://www.ubereats.com/search?q=khyber%20425%20industrial%20mile',
  grubhubUrl: 'https://www.grubhub.com/search?queryText=khyber%20columbus%2043228',
};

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
    id: 'columbus',
    slug: 'columbus',
    shortName: 'Main Dining',
    displayName: 'COLUMBUS, OH',
    subtitle: '425 Industrial Mile Rd',
    neighborhood: 'West Columbus · 43228',
    address: '425 Industrial Mile Rd, Columbus, OH 43228',
    phone: '(614) 275-2022',
    email: 'derakhyber410@gmail.com',
    accent: 'red',
    accentHex: '#6e1420',
    hours: [
      { label: 'Mon – Sun', time: '11:00 AM – 9:30 PM' },
      { label: 'Note', time: 'Hours may vary on holidays' },
    ],
    streetLabelA: 'Industrial Mile Rd',
    streetLabelB: 'Georgesville Rd',
    landmark: 'West Columbus · 43228',
    pinX: 52,
    pinY: 48,
    capacitySummary: 'Dine-In Booths · Family Seating · Group Feasts',
    heroImage: '/images/hero-grill.jpg',
    description:
      'Now open to the public in Columbus, Ohio. Dera Khyber brings together emerald-green velvet booths, warm gold lighting, authentic Pakistani & Indian flavors, sizzling charcoal BBQ, and fresh clay-oven tandoori naan under one welcoming roof.',
    spaces: [
      {
        name: 'Emerald Dining Room',
        capacity: 'Family Seating',
        description:
          'Plush emerald-green tufted booths and velvet chairs with gold accents beneath warm ambient pendants — designed for memorable evenings with friends and family.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'The Live Tandoor & Grill',
        capacity: 'Fresh Daily',
        description:
          'Every naan is slapped fresh inside our blazing clay tandoor while seekh kababs, chapli kababs, and chicken tikka sizzle over open heat.',
        image: '/images/feast-tongs.jpg',
      },
      {
        name: 'Counter & Takeout',
        capacity: 'Quick Pickup',
        description:
          'Walk up to our dark wood-slat Dera Khyber counter for fast lunch plates, family takeout orders, mango lassi, and fresh sweets.',
        image: '/images/experience-drinks.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Family Dastarkhwan Table',
        guests: '6 – 16 Guests',
        description: 'Share generous platters of Goat Biryani, Chicken Karahi, Seekh Kebabs, and hot Garlic Naan.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'Catering Half & Full Trays',
        guests: '20 – 100+ Guests',
        description: 'Freshly prepared aluminum catering trays garnished with cilantro and julienned ginger for weddings, graduations, and office lunches.',
        image: '/images/press-3.jpg',
      },
      {
        name: 'Private Group Dining',
        guests: 'Call (614) 275-2022',
        description: 'Reserve tables ahead for weekend family dinners, Eid gatherings, and community celebrations.',
        image: '/images/whatsnew-dining-room.jpg',
      },
    ],
    faqs: [
      {
        q: 'Where is Dera Khyber located?',
        a: 'We are located at 425 Industrial Mile Rd, Columbus, OH 43228, with convenient storefront parking directly outside.',
      },
      {
        q: 'What are your hours of operation?',
        a: 'We are typically open daily from 11:00 AM to 9:30 PM. Holiday or delivery platform hours may vary slightly — call (614) 275-2022 to confirm.',
      },
      {
        q: 'What are your most popular dishes?',
        a: 'Guests love our slow-cooked Beef & Lamb Nihari, Goat Biryani, Haleem, Chicken & Goat Kadai, Seekh & Chapli Kebabs, Tandoori Chicken Tikka, and fresh Garlic Naan.',
      },
      {
        q: 'Do you offer catering trays for events?',
        a: 'Yes! We prepare fresh catering trays of Chicken Karahi, Biryani, BBQ kebabs, appetizers, and naan for family parties, office events, and celebrations across Columbus.',
      },
      {
        q: 'Is takeout and delivery available?',
        a: 'Yes — dine in, call (614) 275-2022 for fast pickup, or order delivery through DoorDash, Uber Eats, and Grubhub.',
      },
    ],
  },
  {
    id: 'bbq-tandoor',
    slug: 'bbq-tandoor',
    shortName: 'BBQ & Tandoor',
    displayName: 'BBQ & TANDOOR',
    subtitle: 'Charcoal & Clay Oven',
    neighborhood: 'Fresh Off the Skewers',
    address: '425 Industrial Mile Rd, Columbus, OH 43228',
    phone: '(614) 275-2022',
    email: 'derakhyber410@gmail.com',
    accent: 'red',
    accentHex: '#9e1b24',
    hours: [{ label: 'Mon – Sun', time: '11:00 AM – 9:30 PM' }],
    streetLabelA: 'Industrial Mile Rd',
    streetLabelB: 'Georgesville Rd',
    landmark: 'Clay Tandoor Kitchen',
    pinX: 52,
    pinY: 48,
    capacitySummary: 'Chicken Tikka · Seekh Kabab · Chapli Kabab · Fresh Naan',
    heroImage: '/images/feast-tongs.jpg',
    description:
      'Marinated in aromatic spices and kissed by roaring heat. From smoky charred Chicken Tikka and juicy Seekh Kebabs to crisp golden Chapli Kebabs and blistering Tandoori Naan.',
    spaces: [
      {
        name: 'Charcoal Skewer Grill',
        capacity: 'Cooked to Order',
        description: 'Beef, lamb, and chicken seekh kebabs grilled fresh for rich aroma and smoky depth.',
        image: '/images/feast-tongs.jpg',
      },
      {
        name: 'Clay Tandoor Oven',
        capacity: 'Plain · Butter · Garlic',
        description: 'Hand-stretched dough baked against blazing clay walls until golden and pillowy.',
        image: '/images/hero-grill.jpg',
      },
      {
        name: 'BBQ & Rice Platters',
        capacity: 'Dine-In & To-Go',
        description: 'Paired with fragrant basmati pulao rice, fresh chutney, and crisp salad.',
        image: '/images/press-1.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Mixed Grill Party Platter',
        guests: 'Serves 4 – 8',
        description: 'Assorted skewers of chicken tikka, seekh kebabs, and chapli kebabs with fresh naan.',
        image: '/images/feast-tongs.jpg',
      },
      {
        name: 'Tandoori Catering Tray',
        guests: '20+ Guests',
        description: 'Charred red-marinated chicken tikka ready for your next Columbus gathering.',
        image: '/images/press-3.jpg',
      },
      {
        name: 'Fresh Naan Bundle',
        guests: 'Custom Count',
        description: 'Hot Plain, Butter, or Garlic Naan prepared right before pickup.',
        image: '/images/private-dining.jpg',
      },
    ],
    faqs: [
      {
        q: 'Are your kebabs grilled fresh to order?',
        a: 'Yes, every skewer of seekh kebab, chapli kebab, and chicken tikka is cooked fresh to order.',
      },
      {
        q: 'What types of naan do you bake?',
        a: 'We bake Plain Naan, Butter Naan, and Garlic Naan fresh inside our traditional clay tandoor.',
      },
      {
        q: 'Can I order mild or spicy?',
        a: 'Absolutely — let our team know your preferred spice level when ordering.',
      },
    ],
  },
  {
    id: 'catering',
    slug: 'catering',
    shortName: 'Catering Trays',
    displayName: 'CATERING',
    subtitle: 'Events Across Columbus',
    neighborhood: 'Greater Columbus Area',
    address: '425 Industrial Mile Rd, Columbus, OH 43228',
    phone: '(614) 275-2022',
    email: 'derakhyber410@gmail.com',
    accent: 'gold',
    accentHex: '#c28a36',
    hours: [{ label: 'Catering Orders', time: 'Daily · Advance Notice Appreciated' }],
    streetLabelA: 'Industrial Mile Rd',
    streetLabelB: 'Georgesville Rd',
    landmark: 'Columbus Metro Delivery',
    pinX: 48,
    pinY: 46,
    capacitySummary: 'Half & Full Trays · Karahi · Biryani · BBQ · Sweets',
    heroImage: '/images/private-dining.jpg',
    description:
      'Bring the unmistakable aroma of Dera Khyber to your family gathering, wedding, Eid dinner, or corporate lunch with generous catering trays garnished fresh with cilantro and julienned ginger.',
    spaces: [
      {
        name: 'Karahi & Curry Trays',
        capacity: 'Half & Full Trays',
        description: 'Bubbling Chicken Kadai, Goat Korma, Beef Nihari, and rich Mutton Haleem.',
        image: '/images/press-3.jpg',
      },
      {
        name: 'Biryani & Pulao Trays',
        capacity: 'Feeds 15 – 50',
        description: 'Layered fragrant basmati rice slow-steamed with tender goat or chicken.',
        image: '/images/hero-grill.jpg',
      },
      {
        name: 'Appetizer & Sweet Boxes',
        capacity: 'Events & Parties',
        description: 'Crispy samosas, pakoras, chana chaat, warm gulab jamun, and rasmalai.',
        image: '/images/private-dining.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Family Dinner Box',
        guests: '6 – 10 Guests',
        description: 'Effortless weekend hosting featuring karahi, biryani, kebabs, and fresh naan.',
        image: '/images/private-dining.jpg',
      },
      {
        name: 'Office & Corporate Lunch',
        guests: '15 – 60 Guests',
        description: 'Individually boxed or buffet-style halal trays delivered hot across West Columbus.',
        image: '/images/whatsnew-dining-room.jpg',
      },
      {
        name: 'Wedding & Eid Feasts',
        guests: '50 – 200+ Guests',
        description: 'Custom menus built around your budget and spice preferences.',
        image: '/images/press-3.jpg',
      },
    ],
    faqs: [
      {
        q: 'How far ahead should I book catering?',
        a: 'For large trays or weekend events, we recommend calling (614) 275-2022 at least 24–48 hours in advance.',
      },
      {
        q: 'Can you customize spice levels for mixed crowds?',
        a: 'Yes! Mild, medium, and traditional spicy options are happily prepared.',
      },
    ],
  },
  {
    id: 'takeout-delivery',
    slug: 'takeout-delivery',
    shortName: 'Order Online',
    displayName: 'DELIVERY',
    subtitle: 'DoorDash · Uber Eats · Grubhub',
    neighborhood: 'West Columbus & Surrounding',
    address: '425 Industrial Mile Rd, Columbus, OH 43228',
    phone: '(614) 275-2022',
    email: 'derakhyber410@gmail.com',
    accent: 'blue',
    accentHex: '#1c6d86',
    hours: [{ label: 'Delivery Daily', time: '11:00 AM – 9:30 PM' }],
    streetLabelA: 'Industrial Mile Rd',
    streetLabelB: 'W Broad St',
    landmark: 'I-270 West Corridor',
    pinX: 54,
    pinY: 50,
    capacitySummary: 'Hot Pickup · DoorDash · Uber Eats · Grubhub',
    heroImage: '/images/experience-hospitality.jpg',
    description:
      'Enjoy Dera Khyber at home tonight. Call ahead for fast storefront pickup or order straight to your door via DoorDash, Uber Eats, or Grubhub.',
    spaces: [
      {
        name: 'Direct Phone Pickup',
        capacity: 'Call (614) 275-2022',
        description: 'Skip delivery fees and pick up hot meals fresh from our kitchen.',
        image: '/images/hero-grill.jpg',
      },
      {
        name: 'DoorDash & Uber Eats',
        capacity: 'Fast Local Delivery',
        description: 'Our full Pakistani & Indian menu delivered across Columbus 43228 and nearby neighborhoods.',
        image: '/images/press-1.jpg',
      },
      {
        name: 'Grubhub Orders',
        capacity: 'Easy Group Orders',
        description: 'Ideal for family nights and office lunches with convenient tracking.',
        image: '/images/experience-drinks.jpg',
      },
    ],
    eventRooms: [
      {
        name: 'Dinner For Two',
        guests: '2 Guests',
        description: 'Pair Chicken Kadai, Garlic Naan, Samosas, and Mango Lassi.',
        image: '/images/press-1.jpg',
      },
      {
        name: 'Weekend Family Pack',
        guests: '4 – 6 Guests',
        description: 'Goat Biryani, Beef Nihari, Seekh Kebabs, and fresh naan for the whole table.',
        image: '/images/hero-grill.jpg',
      },
      {
        name: 'Dessert Add-Ons',
        guests: 'Sweet Finish',
        description: 'Complete any order with Gulab Jamun or chilled Rasmalai.',
        image: '/images/private-dining.jpg',
      },
    ],
    faqs: [
      {
        q: 'Which delivery apps carry Dera Khyber?',
        a: 'Find us on DoorDash, Uber Eats, and Grubhub — or call (614) 275-2022 directly for pickup.',
      },
      {
        q: 'Do delivery prices match in-store prices?',
        a: 'Call or visit us in person at 425 Industrial Mile Rd for exact storefront pricing.',
      },
    ],
  },
];

export const EXPERIENCE_TABS = [
  {
    id: 'bbq',
    title: 'Charcoal BBQ & Tandoor',
    description:
      'Juicy Beef, Lamb, and Chicken Seekh Kebabs, crispy Chapli Kebabs, charred Tandoori Chicken Tikka, and hand-stretched naan baked fresh against blazing clay tandoor walls.',
    ctaLabel: 'Explore Our Menu',
    ctaLink: '/menus/columbus',
    image: '/images/experience-meat.jpg',
  },
  {
    id: 'drinks',
    title: 'Traditional Curries & Drinks',
    description:
      'From slow-simmered Beef & Lamb Nihari, Goat Paya, and rich Haleem to Chicken Kadai and Goat Korma — cooled down with creamy Mango Lassi and warm spiced chai.',
    ctaLabel: 'See Full Menu',
    ctaLink: '/menus/columbus',
    image: '/images/experience-drinks.jpg',
  },
  {
    id: 'hospitality',
    title: 'Hospitality-Forward',
    description:
      'Unwind in plush emerald-green booths beneath warm golden pendants. We believe authentic Pakistani & Indian food tastes even better with generous portions, reasonable prices, and warm family hospitality.',
    ctaLabel: 'Visit Us Today',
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
    id: 'now-open-columbus',
    title: 'Now Open to the Public!',
    ctaLabel: 'Visit 425 Industrial Mile Rd',
    category: 'Milestones',
    location: 'Columbus, OH',
    date: 'Grand Opening',
    image: '/images/whatsnew-dining-room.jpg',
    excerpt:
      'Welcome to Dera Khyber Columbus — emerald booths, sizzling BBQ, rich curries, and warm hospitality right in West Columbus.',
    link: '/locations/columbus',
  },
  {
    id: 'beef-nihari-special',
    title: 'Slow-Cooked Nihari & Haleem',
    ctaLabel: 'View House Specialties',
    category: 'Menus',
    location: 'Columbus, OH',
    date: 'Served Daily',
    image: '/images/whatsnew-magic-hour.jpg',
    excerpt:
      'Rich bone-in Beef & Lamb Nihari garnished with fresh cilantro and julienned ginger alongside warm tandoori naan.',
    link: '/menus/columbus',
  },
  {
    id: 'catering-trays',
    title: 'Fresh Catering Trays Available',
    ctaLabel: 'Plan Your Event',
    category: 'Events',
    location: 'Columbus, OH',
    date: 'Advance Orders',
    image: '/images/private-dining.jpg',
    excerpt:
      'Order generous catering trays of Chicken Karahi, Goat Biryani, and BBQ skewers for family dinners, Eid, and office lunches.',
    link: '/events',
  },
  {
    id: 'tandoori-nights',
    title: 'Fresh Clay-Oven Naan & BBQ',
    ctaLabel: 'Explore BBQ Menu',
    category: 'Menus',
    location: 'Columbus, OH',
    date: 'Daily 11 AM – 9:30 PM',
    image: '/images/feast-tongs.jpg',
    excerpt:
      'Seekh Kebabs, Chapli Kebabs, and charred Chicken Tikka paired with Plain, Butter, or Garlic Naan.',
    link: '/menus/columbus',
  },
  {
    id: 'delivery-online',
    title: 'Order Takeout & Delivery',
    ctaLabel: 'Order Online',
    category: 'Menus',
    location: 'Columbus, OH',
    date: 'DoorDash · Uber Eats · Grubhub',
    image: '/images/whatsnew-neon-bar.jpg',
    excerpt:
      'Skip the kitchen tonight — enjoy Dera Khyber delivered hot to your door or call (614) 275-2022 for fast pickup.',
    link: '/locations/takeout-delivery',
  },
];

export interface PressArticle {
  id: string;
  publication: string;
  headline: string;
  image: string;
  date: string;
  excerpt: string;
  url?: string;
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'youtube-short',
    publication: 'YouTube Shorts',
    headline: 'Why Locals Keep Coming Back to Dera Khyber in Columbus, OH',
    image: '/images/hero-grill.jpg',
    date: '@DeraKhyberRestaurent',
    excerpt: 'A quick look inside 425 Industrial Mile Rd featuring traditional Pakistani & Indian dishes, BBQ platters, and local diners.',
    url: BUSINESS_INFO.youtubeShortUrl,
  },
  {
    id: 'instagram-reel',
    publication: 'Instagram Reels',
    headline: 'POV: You Found the Spot People Drive Back For Twice a Week',
    image: '/images/press-1.jpg',
    date: '@derakhyber_restaurent',
    excerpt: 'Slow-simmered Nihari bowls topped with fresh cilantro, ginger juliennes, and lemon alongside charred skewers.',
    url: BUSINESS_INFO.instagramReelUrl,
  },
  {
    id: 'tiktok-feature',
    publication: 'TikTok',
    headline: 'Would You Clear the Bowl or the Kebabs First?',
    image: '/images/feast-tongs.jpg',
    date: '@derakhyber_restaurent',
    excerpt: 'Authentic Halal & Desi favorites straight off our grill and clay oven — #614Foodie #HalalColumbus.',
    url: BUSINESS_INFO.tiktokVideoUrl,
  },
  {
    id: 'facebook-reel',
    publication: 'Facebook Reels',
    headline: 'Real Pakistani & Indian Comfort Food in Ohio',
    image: '/images/private-dining.jpg',
    date: 'Dera Khyber Restaurent',
    excerpt: 'Rich bone-in gravies, smoky kebabs, generous rice, and hospitality that makes first-timers feel like family.',
    url: BUSINESS_INFO.facebookReelUrl,
  },
  {
    id: 'daily-jazba',
    publication: 'Daily Jazba News',
    headline: 'NOW OPEN TO THE PUBLIC! Dera Khyber Opens Its Doors in Columbus, OH',
    image: '/images/whatsnew-dining-room.jpg',
    date: 'December 2026',
    excerpt: 'A full walkthrough inside Dera Khyber showcasing fresh tandoor naan, seekh kebabs, chicken karahi trays, and glowing guest reactions.',
    url: BUSINESS_INFO.facebookVideoUrl,
  },
  {
    id: 'doordash-feature',
    publication: 'DoorDash',
    headline: 'Order Dera Khyber Favorites: Beef Nihari, Mixed Grill & Garlic Naan',
    image: '/images/press-4.jpg',
    date: 'Columbus 43228',
    excerpt: 'Available daily for convenient pickup and doorstep delivery across West Columbus.',
    url: BUSINESS_INFO.doordashUrl,
  },
  {
    id: 'ubereats-guide',
    publication: 'Uber Eats',
    headline: 'Slow-Simmered Karahi & Charcoal BBQ Delivered Hot in Columbus',
    image: '/images/experience-drinks.jpg',
    date: 'Delivery Pick',
    excerpt: 'From Chicken & Lamb Karahi to Chicken Qorma and fresh Roti, every dish travels hot.',
    url: BUSINESS_INFO.ubereatsUrl,
  },
  {
    id: 'grubhub-delivery',
    publication: 'Grubhub',
    headline: 'Family Feasts, Biryani & Fresh Garlic Naan via Grubhub',
    image: '/images/press-3.jpg',
    date: 'West Columbus',
    excerpt: 'Order generous halal platters and catering trays straight to your door across Columbus 43228.',
    url: BUSINESS_INFO.grubhubUrl,
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  region: 'Leadership' | 'Kitchen' | 'Tandoor & BBQ' | 'Hospitality';
  bio: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dera-family',
    name: 'The Dera Khyber Family',
    role: 'Owners & Hosts · Columbus, OH',
    region: 'Leadership',
    bio: 'Committed to sharing the true aroma of sweet spices, slow-cooked traditional recipes, and generous hospitality with every guest who walks through our doors on Industrial Mile Rd.',
    image: '/images/careers-team.jpg',
  },
  {
    id: 'tandoor-ustads',
    name: 'Master Tandoor & Grill Chefs',
    role: 'Charcoal BBQ & Clay Oven',
    region: 'Tandoor & BBQ',
    bio: 'Hand-stretching fresh Plain, Butter, and Garlic Naan inside our clay tandoor while grilling juicy Seekh Kebabs, Chapli Kebabs, and charred Chicken Tikka to order.',
    image: '/images/feast-tongs.jpg',
  },
  {
    id: 'karahi-kitchen',
    name: 'Traditional Curry Kitchen',
    role: 'Nihari, Haleem & Karahi',
    region: 'Kitchen',
    bio: 'Slow-simmering Beef & Lamb Nihari, Goat Paya, Mutton Haleem, and vibrant Chicken & Goat Kadai every day with freshly crushed spices.',
    image: '/images/press-3.jpg',
  },
  {
    id: 'dining-hosts',
    name: 'Front-of-House & Catering Team',
    role: 'Dine-In & Events',
    region: 'Hospitality',
    bio: 'Ensuring warm service, quick takeout handoffs, and seamless catering tray preparation for families across Columbus.',
    image: '/images/private-dining.jpg',
  },
];
