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
    label: 'DINNER',
    sections: [
      {
        id: 'jewels-of-the-sea',
        title: 'Jewels of the Sea',
        engraving: 'caviar',
        items: [
          {
            name: 'Charred Arabian Tiger Prawns',
            price: '32',
            description: 'Smoked over cedar coals with brown butter, crushed green chili, and lime leaf.',
          },
          {
            name: 'Royal Osetra Caviar Service',
            price: '165',
            description: 'Served over hand-carved obsidian ice with warm saffron mini-naan and cultured malai.',
          },
          {
            name: 'Ember-Roasted Lobster Tail',
            price: '54',
            description: 'Brushed tableside with Kashmiri saffron ghee, blistered garlic, and black lime.',
          },
          {
            name: 'Spiced Hamachi Crudo',
            price: '28',
            description: 'Yuzu-tamarind leche, crisp pomegranate jewels, pickled green mango, mint oil.',
          },
        ],
      },
      {
        id: 'shareable-appetizers',
        title: 'Shareable Appetizers',
        engraving: 'handi',
        callout: {
          name: 'Dera Khyber Royal Chapli Tartare',
          price: '225',
          badge: 'Signature Reserve',
          description:
            'Hand-cut prime Miyazaki A5 ribeye folded with smoked pomegranate molasses, roasted coriander, crispy flatbread tuiles, and 30g Kaluga caviar finished tableside.',
        },
        items: [
          {
            name: 'Peshawari Chapli Sliders',
            price: '24',
            description: 'Seared heirloom beef medallions, charred tomato chutney, brioche kulcha, herb raita.',
          },
          {
            name: 'Black Truffle Garlic Naan',
            price: '22',
            description: 'Blistered in our 900°F clay tandoor, brushed with cultured ghee and shaved winter truffle.',
          },
          {
            name: 'Smoked Lamb Samosa',
            price: '19',
            description: 'Flaky saffron-dusted pastry filled with 12-hour braised shoulder and mint emulsion.',
          },
          {
            name: 'Crisp Lotus & Chickpea Chaat',
            price: '18',
            description: 'Whipped strained yogurt, tamarind reduction, roasted cumin, jewel-red pomegranate.',
          },
        ],
      },
      {
        id: 'butchers-feast',
        title: "Butcher's Dastarkhwan®",
        engraving: 'grill',
        callout: {
          name: "The Butcher's Dastarkhwan",
          price: '84 / guest',
          badge: 'Most Celebrated',
          description:
            'Our signature Michelin-caliber feast: four selected cuts of prime halal beef & highland lamb grilled tableside over white-hot coals, accompanied by heirloom saffron pulao, charred vegetables, blistered garlic naan, three artisanal chutneys, and warm cardamom kulfi.',
        },
        items: [
          {
            name: 'Prime USDA Hanger Steak',
            price: 'Included',
            description: 'Rich mineral depth marinated lightly with black pepper and Khewra salt.',
          },
          {
            name: '45-Day Dry-Aged Ribeye Cap',
            price: 'Included',
            description: 'Unrivaled buttery marbling kissed with rendered tail-fat smoke.',
          },
          {
            name: 'Khyber Highland Lamb Chops',
            price: 'Included',
            description: 'French-trimmed double cuts seared crispy at the bone over cedar embers.',
          },
          {
            name: 'Smoked Seekh Kebab Royale',
            price: 'Included',
            description: 'Hand-minced wagyu & lamb skewered on forged brass swords with crushed coriander.',
          },
        ],
      },
      {
        id: 'steak-omakase',
        title: 'Steak Omakase',
        engraving: 'chop',
        items: [
          {
            name: 'Ten-Course Fire Tasting',
            price: '210 / guest',
            description:
              'Chef-curated journey across Japanese A5 Miyazaki, dry-aged porterhouse, bone marrow handi, and seasonal caviar courses.',
          },
          {
            name: 'Whole Dum Pukht Lamb (24hr Notice)',
            price: '390',
            description:
              'Slow-braised for 14 hours inside a dough-sealed copper deg over dying coals. Serves 4–6 guests.',
          },
        ],
      },
      {
        id: 'meat',
        title: 'Prime Cuts & Grill',
        engraving: 'chop',
        items: [
          {
            name: 'Shinwari Salt-Aged Tomahawk (40oz)',
            price: '195',
            description: '60-day Himalayan pink salt dry-aged bone-in ribeye carved tableside.',
          },
          {
            name: 'Miyazaki A5 Ribeye (6oz)',
            price: '160',
            description: 'Certified Japanese Wagyu marbled to perfection, finished with flaky rock salt.',
          },
          {
            name: 'Charsi Karahi Ribeye Cubes',
            price: '72',
            description: 'Sizzling skillet finished tableside with heirloom blistered tomatoes and black pepper.',
          },
          {
            name: 'Prime Filet Mignon (10oz)',
            price: '68',
            description: 'Center-cut tenderloin smoked with rosemary ghee and roasted garlic confit.',
          },
          {
            name: 'Highland Rack of Lamb',
            price: '66',
            description: 'Herb-crusted, charcoal-kissed, rested over warm mint-pomegranate jus.',
          },
          {
            name: 'Malai Boti Truffle Skewers',
            price: '44',
            description: 'Free-range chicken supreme steeped in cardamom cream, aged cheddar, and white pepper.',
          },
        ],
      },
      {
        id: 'accompaniments',
        title: 'Savory Accompaniments',
        engraving: 'handi',
        items: [
          {
            name: 'Saffron Kabuli Pulao',
            price: '22',
            description: 'Aged long-grain basmati glazed with caramelized carrots, black raisins, and pistachios.',
          },
          {
            name: 'Charcoal Roasted Bone Marrow',
            price: '26',
            description: 'Served bubbling with pickled shallots, herb gremolata, and warm sourdough naan.',
          },
          {
            name: 'Smoked Dal Khyber',
            price: '18',
            description: '24-hour black lentils simmered over glowing coals with cultured butter and cream.',
          },
          {
            name: 'Pomegranate & Walnut Fattoush',
            price: '16',
            description: 'Charred baby gem, crisp pita, sumac dressing, fresh mint and basil.',
          },
        ],
      },
    ],
  },
  {
    id: 'elixirs',
    label: 'ELIXIRS & CHAI',
    sections: [
      {
        id: 'signature-elixirs',
        title: 'Signature Elixirs',
        engraving: 'goblet',
        items: [
          {
            name: 'The Saffron Dirty Martini',
            price: '18',
            description: 'House botanical distillate, saffron brine, green cardamom olive skewer, ice-cold coupe.',
          },
          {
            name: 'Pomegranate Smoke Spritz',
            price: '16',
            description: 'Cold-pressed Kandahari pomegranate, cedar-smoked rosemary, sparkling verjus.',
          },
          {
            name: 'Khyber Emerald Highball',
            price: '15',
            description: 'Clarified cucumber, crushed mint, black lime cordial, crackling tonic.',
          },
          {
            name: 'Amber Rose Old Fashioned',
            price: '19',
            description: 'Zero-proof charred oak botanicals, saffron bitters, smoked rose petal cloud.',
          },
        ],
      },
      {
        id: 'tea-cellar',
        title: 'Single-Estate Tea Cellar',
        engraving: 'handi',
        items: [
          {
            name: 'Kashmiri Noon Chai',
            price: '12',
            description: 'Velvety blush-pink green tea aerated tableside with crushed pistachios and star anise.',
          },
          {
            name: 'Peshawari Zafrani Kahwa',
            price: '10',
            description: 'Whole saffron threads, bruised green cardamom pods, wild mountain honey.',
          },
          {
            name: 'Smoked Darjeeling First Flush',
            price: '14',
            description: 'Crisp floral clarity chilled in crystal stemware to pair with dry-aged beef.',
          },
        ],
      },
    ],
  },
  {
    id: 'wine',
    label: 'RESERVE CELLAR',
    sections: [
      {
        id: 'vintage-flights',
        title: 'Curated Pairing Flights',
        engraving: 'goblet',
        items: [
          {
            name: 'Artisanal Verjus & Reserve Teas',
            price: '65',
            description: 'Five-pour progression crafted by our cellar director to mirror grand cru structure.',
          },
          {
            name: 'Rare Vintage Reserve List',
            price: 'Market',
            description: 'Available at our DIFC Dubai flagship cellar — over 600 international collector bottles.',
          },
        ],
      },
    ],
  },
  {
    id: 'reserve-cuts',
    label: 'RESERVE CUTS',
    sections: [
      {
        id: 'salt-aged',
        title: 'Himalayan Salt-Aged Vault',
        engraving: 'chop',
        callout: {
          name: '90-Day Grand Reserve Porterhouse (48oz)',
          price: '285',
          badge: 'Only 4 Per Night',
          description:
            'Hand-selected pasture-raised prime beef rested for ninety full days inside our glowing Khewra rock-salt sanctuary. Concentrated hazelnut aroma and velvet tenderness.',
        },
        items: [
          {
            name: 'Olive-Fed Wagyu Striploin (5oz)',
            price: '185',
            description: 'Rare seasonal allocation with luminous oleic sweetness.',
          },
          {
            name: '60-Day Dry-Aged Cote de Boeuf',
            price: '220',
            description: 'Massive bone-in centerpiece carved tableside over smoking cedar plank.',
          },
        ],
      },
    ],
  },
  {
    id: 'order-online',
    label: 'ORDER ONLINE',
    sections: [
      {
        id: 'home-feast',
        title: 'Dera Khyber at Home',
        engraving: 'grill',
        items: [
          {
            name: 'The Home Dastarkhwan Box (Serves 4)',
            price: '195',
            description: 'Our four signature marinated prime cuts, garlic naan dough, saffron pulao kit, and house chutneys.',
          },
          {
            name: 'Khyber Spice & Salt Collection',
            price: '48',
            description: 'Hand-milled Chapli blend, Khewra flaky salt, smoked sumac, and Kashmiri saffron tin.',
          },
        ],
      },
    ],
  },
];

export const EDUCOTETION_CUTS = [
  {
    id: 'ribeye-cap',
    name: 'Ribeye Cap',
    urdu: 'پشاور رب آئی کیپ',
    aka: 'Spinalis Dorsi · The Butcher’s Crown',
    bestCooked: 'Medium-Rare over roaring white cedar coals',
    marbling: 'Extraordinary',
    description:
      'Widely regarded as the most flavorful cut on the steer, the crescent cap wraps around the eye of the ribeye with ribbons of sweet intramuscular fat that melt instantly over open fire.',
  },
  {
    id: 'lamb-chops',
    name: 'Highland Lamb Chops',
    urdu: 'خیبر چانپ',
    aka: 'French-Trimmed Double Cut Rack',
    bestCooked: 'High-heat sear, finished with Khewra rock salt',
    marbling: 'Rich & Aromatic',
    description:
      'Sourced from mountain-grazing flocks fed on wild herbs. Seared directly over glowing embers until the fat cap turns amber and crackling crisp while the center stays blushing tender.',
  },
  {
    id: 'tomahawk',
    name: 'Dry-Aged Tomahawk',
    urdu: 'ٹوماہاک اسٹیک',
    aka: 'Long-Bone Rib Steak (40oz)',
    bestCooked: 'Reverse-seared then blistered tableside',
    marbling: 'Deep & Nutty',
    description:
      'Aged for 45 to 60 days inside our Himalayan salt room, concentrating roasted hazelnut, toasted butter, and pure beef umami around an imposing carved rib bone.',
  },
  {
    id: 'chapli',
    name: 'Royal Chapli',
    urdu: 'شاہی چپلی کباب',
    aka: 'Heirloom Spiced Beef Medallion',
    bestCooked: 'Cast-iron tawa in rendered ghee',
    marbling: 'Hand-Ground 75/25',
    description:
      'A masterwork of Peshawar: coarse hand-cut prime beef folded with cracked pomegranate seeds, toasted coriander, heirloom tomato, and fresh green chili.',
  },
];
