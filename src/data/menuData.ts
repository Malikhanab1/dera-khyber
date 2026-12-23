export interface MenuItem {
  name: string;
  price: string;
  description: string;
  badge?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  engraving?: 'grill' | 'chop' | 'handi' | 'caviar' | 'goblet';
  subtitle?: string;
  callout?: MenuItem;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  label: string;
  sections: MenuSection[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'dinner',
    label: 'FULL MENU',
    sections: [
      {
        id: 'appetizers',
        title: 'Appetizers',
        engraving: 'handi',
        items: [
          {
            name: 'Samosa (2 pcs)',
            price: 'Ask',
            description: 'Crispy golden pastry triangles stuffed with spiced savory filling, served with chutney.',
          },
          {
            name: 'Pakora',
            price: 'Ask',
            description: 'Traditional crispy chickpea-battered fritters lightly spiced and fried golden.',
          },
          {
            name: 'Chana Chaat',
            price: 'Ask',
            description: 'Tangy, bright spiced chickpea salad tossed with herbs, onions, and house chutneys.',
          },
          {
            name: 'Aloo Tikki (2 pcs)',
            price: 'Ask',
            description: 'Crisp griddled spiced potato patties garnished fresh and served warm.',
          },
        ],
      },
      {
        id: 'specialties',
        title: 'House Specialties',
        engraving: 'handi',
        callout: {
          name: 'Beef & Lamb Nihari',
          price: '$18.99 – $19.99',
          badge: 'Guest Favorite',
          description:
            'Slow-cooked, richly spiced bone-in beef or lamb stew simmered for hours until fork-tender, garnished with fresh cilantro and julienned ginger.',
        },
        items: [
          {
            name: 'Beef Nihari',
            price: '$17.99',
            description: 'Traditional slow-simmered beef shank curry topped with ginger, cilantro, and lemon.',
          },
          {
            name: 'Lamb Nihari',
            price: '$19.99',
            description: 'Deeply aromatic lamb nihari slow-braised in heirloom spices until tender.',
          },
          {
            name: 'Goat Paya',
            price: '$11.99',
            description: 'Classic comfort broth simmered slowly with warming spices and herbs.',
          },
          {
            name: 'Mutton / Chicken Haleem',
            price: '$14.99 – $19.99',
            description: 'Velvety slow-beaten wheat, lentils, and spiced meat finished with crispy onions and ginger.',
          },
        ],
      },
      {
        id: 'bbq-tandoor',
        title: 'Grill & BBQ',
        engraving: 'grill',
        callout: {
          name: 'Mixed Grill Platter',
          price: '$19.99',
          badge: 'House Favorite',
          description:
            'Our signature sizzling assortment of Chicken Tikka, Chicken Boti, and Seekh Kebab grilled fresh to order for authentic smoky flavor.',
        },
        items: [
          {
            name: 'Chicken Tikka',
            price: '$14.99',
            description: 'Charred red-marinated tandoori chicken tikka kissed by open heat.',
          },
          {
            name: 'Chicken Boti',
            price: '$15.99',
            description: 'Tender boneless chicken cubes marinated in aromatic desi spices and char-grilled.',
          },
          {
            name: 'Seekh Kebab',
            price: '$15.99',
            description: 'Juicy hand-shaped skewered kebabs seasoned with fresh herbs and grilled to order.',
          },
          {
            name: 'Mixed Grill',
            price: '$19.99',
            description: 'Generous combination platter showcasing our best charcoal skewers.',
          },
        ],
      },
      {
        id: 'karahi-entrees',
        title: 'Curries & Karahi',
        engraving: 'chop',
        items: [
          {
            name: 'Chicken Karahi',
            price: '$16.99',
            description: 'Wok-seared chicken simmered with fresh tomatoes, green chili, ginger, and cilantro.',
          },
          {
            name: 'Lamb Karahi',
            price: '$18.99',
            description: 'Tender bone-in lamb cooked traditionally in an iron karahi with bold aromatic spices.',
          },
          {
            name: 'Chicken Qorma',
            price: '$15.99',
            description: 'Silky slow-braised curry steeped in toasted whole spices and caramelized onion.',
          },
          {
            name: 'Beef Nihari',
            price: '$17.99',
            description: 'Rich bone-in beef gravy crowned with fresh julienned ginger, cilantro, and lemon.',
          },
          {
            name: 'Goat Korma / Aloo Keema',
            price: '$16.99 – $17.99',
            description: 'Traditional homestyle classics prepared fresh daily.',
          },
        ],
      },
      {
        id: 'rice-biryani',
        title: 'Rice & Biryani',
        engraving: 'handi',
        items: [
          {
            name: 'Mutton Biryani',
            price: 'Ask',
            description: 'Fragrant long-grain basmati layered with tender spiced mutton and herbs.',
          },
          {
            name: 'Chicken Biryani',
            price: '$16.99',
            description: 'Classic aromatic Pakistani biryani steamed with juicy chicken and warm spices.',
          },
          {
            name: 'Pulao Rice',
            price: '$5.99',
            description: 'Fluffy, delicately spiced basmati rice — the perfect companion to curries and BBQ.',
          },
        ],
      },
      {
        id: 'breads',
        title: 'Fresh Tandoori Breads',
        engraving: 'grill',
        items: [
          {
            name: 'Roti',
            price: '$1.99',
            description: 'Traditional whole-wheat flatbread baked fresh to order.',
          },
          {
            name: 'Plain Naan',
            price: '$1.79 – $2.49',
            description: 'Hand-stretched flatbread baked fresh against our clay tandoor walls.',
          },
          {
            name: 'Butter Naan',
            price: '$2.99',
            description: 'Soft tandoori naan brushed generously with melted butter straight from the oven.',
          },
          {
            name: 'Garlic Naan',
            price: '$3.99',
            description: 'Golden blistered naan crowned with roasted chopped garlic and fresh cilantro.',
          },
        ],
      },
    ],
  },
  {
    id: 'desserts-drinks',
    label: 'SWEETS & DRINKS',
    sections: [
      {
        id: 'desserts',
        title: 'Traditional Desserts',
        engraving: 'caviar',
        items: [
          {
            name: 'Gulab Jamun',
            price: '$4.99',
            description: 'Warm golden milk-solid dumplings steeped in aromatic cardamom rose syrup.',
          },
          {
            name: 'Rasmalai',
            price: '$5.99',
            description: 'Delicate chilled cheese medallions bathed in creamy saffron pistachio milk.',
          },
        ],
      },
      {
        id: 'drinks',
        title: 'Drinks & Refreshments',
        engraving: 'goblet',
        items: [
          {
            name: 'Mango Lassi',
            price: '$3.99',
            description: 'Creamy, chilled ripe mango and yogurt smoothie — the classic cool pairing for spice.',
          },
          {
            name: 'Spiced Chai & Soft Drinks',
            price: 'Ask',
            description: 'Hot brewed traditional tea and chilled beverages available at the counter.',
          },
        ],
      },
    ],
  },
  {
    id: 'catering',
    label: 'CATERING TRAYS',
    sections: [
      {
        id: 'party-trays',
        title: 'Half & Full Trays',
        engraving: 'handi',
        callout: {
          name: 'Custom Columbus Catering',
          price: 'Call (614) 275-2022',
          badge: 'Freshly Prepared',
          description:
            'Hosting a family dinner, wedding, Eid celebration, or office lunch? We prepare fresh aluminum catering trays of Chicken Karahi, Goat Biryani, Beef Nihari, Seekh Kebabs, Appetizers, and Naan.',
        },
        items: [
          {
            name: 'Chicken Karahi Tray',
            price: 'Call for Quote',
            description: 'Garnished fresh with julienned ginger and green cilantro.',
          },
          {
            name: 'Chicken or Goat Biryani Tray',
            price: 'Call for Quote',
            description: 'Aromatic layered basmati rice ready to serve crowds.',
          },
          {
            name: 'Mixed BBQ Skewer Tray',
            price: 'Call for Quote',
            description: 'Assorted Seekh Kebabs, Chapli Kebabs, and Tandoori Chicken Tikka.',
          },
          {
            name: 'Samosa & Pakora Appetizer Tray',
            price: 'Call for Quote',
            description: 'Crisp starters paired with tangy house chutneys.',
          },
        ],
      },
    ],
  },
];

export const EDUCOTETION_CUTS = [
  {
    id: 'nihari',
    name: 'Beef & Lamb Nihari',
    urdu: 'نہاری',
    aka: 'Slow-Braised Overnight Stew',
    bestCooked: 'Low & slow until melt-in-your-mouth tender',
    marbling: 'Rich & Velvety',
    description:
      'One of Pakistan’s most beloved culinary treasures. Bone-in beef or lamb simmers slowly with warming spices and is crowned tableside with crisp cilantro, fresh lime, and julienned ginger.',
  },
  {
    id: 'seekh-chapli',
    name: 'Seekh & Chapli Kebabs',
    urdu: 'سیخ و چپلی کباب',
    aka: 'Authentic Khyber BBQ',
    bestCooked: 'Charcoal skewers & hot iron tawa',
    marbling: 'Juicy & Hand-Spiced',
    description:
      'Rooted in the flavors of the Khyber region: minced beef, lamb, or chicken folded with toasted coriander, green chili, fresh herbs, and warm aromatic spices.',
  },
  {
    id: 'karahi',
    name: 'Chicken & Goat Kadai',
    urdu: 'کڑاہی',
    aka: 'Blazing Iron-Wok Classic',
    bestCooked: 'High-heat sear with fresh tomatoes & ginger',
    marbling: 'Bright & Savory',
    description:
      'Cooked fast and fragrant in a heavy kadai so blistered tomatoes, fresh green chili, and crushed spices cling vibrantly to tender meat.',
  },
  {
    id: 'tandoori-naan',
    name: 'Clay-Oven Tandoori Naan',
    urdu: 'تندوری نان',
    aka: 'Plain · Butter · Garlic',
    bestCooked: 'Slapped fresh inside a roaring clay tandoor',
    marbling: 'Crisp & Pillowy',
    description:
      'Baked fresh to order throughout the day so every bite arrives puffed, blistered, and ready to scoop rich Nihari, Haleem, and Kadai.',
  },
];
