import heroDiningImg from '../assets/images/hero_ocafe_dining_1796712503538.jpg';
import kongunaduSpreadImg from '../assets/images/culinary_kongunadu_spread_1796712503320.jpg';
import liveKitchenImg from '../assets/images/ocafe_live_buffet_station_1796713771972.jpg';
import sundayBrunchImg from '../assets/images/sunday_brunch_patisserie_1796712506355.jpg';
import eveningAmbientImg from '../assets/images/ocafe_ambient_evening_1796712505725.jpg';

export const BUSINESS_INFO = {
  name: 'O Café',
  hotel: 'O by Tamara, Coimbatore',
  group: 'Tamara Leisure Experiences',
  officialListingUrl: 'https://www.obytamara.com/hotel-coimbatore/restaurants/o-cafe.html',
  addressLines: [
    'O by Tamara, 483, Lion’s Stop, Kamarajar Road',
    'Sakkarai Chettiyar Colony, Uppilipalayam PO',
    'Coimbatore, Tamil Nadu – 641015',
  ],
  shortLocation: 'Kamarajar Road, Uppilipalayam, Coimbatore',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=O+by+Tamara+483+Kamarajar+Road+Uppilipalayam+Coimbatore+641015',
  phonePrimary: '+91 422 693 0000',
  phoneReservations: '+91 80 6555 1222',
  phoneTollFree: '1800 5995 6000',
  emailPrimary: 'book.cbe@obytamara.com',
  emailFrontOffice: 'fo.cbe@obytamara.com',
  allDayHours: '7:00 AM – 11:00 PM',
  sundayBrunchHours: '12:30 PM – 3:30 PM',
  buffetBasePrice: '₹1,699 + taxes',
  ratingSummary: '4.7 / 5',
};

export const MEDIA = {
  heroDining: heroDiningImg,
  kongunaduSpread: kongunaduSpreadImg,
  liveKitchen: liveKitchenImg,
  sundayBrunch: sundayBrunchImg,
  eveningAmbient: eveningAmbientImg,
};

export type DiningTabId = 'breakfast' | 'buffet' | 'alacarte' | 'brunch';

export interface MenuDish {
  name: string;
  description: string;
  meta: string;
  price?: string;
}

export interface DiningExperience {
  id: DiningTabId;
  label: string;
  schedule: string;
  headline: string;
  summary: string;
  pricingNote: string;
  image: string;
  imageAlt: string;
  bookingPeriod: string;
  dishes: MenuDish[];
}

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    schedule: 'Daily · 7:00 AM – 10:30 AM',
    headline: 'Fresh dosas off the griddle, hot filter kaapi, and morning bakes.',
    summary:
      'Whether you have an early flight out of Coimbatore or a slow morning with family, the breakfast table brings together South Indian tiffin staples, eggs made to order, fresh fruit, and bakery classics.',
    pricingNote: 'Included for hotel guests · Walk-in diners welcome',
    image: kongunaduSpreadImg,
    imageAlt: 'Crisp ghee roast dosa, Kongunadu pepper dish, chutneys, and brass filter coffee tumbler on a stone table',
    bookingPeriod: 'Breakfast (7:00 AM – 10:30 AM)',
    dishes: [
      {
        name: 'Ghee Roast & Podi Dosa',
        description:
          'Crisp dosas poured fresh at the live tiffin counter, served with hot drumstick sambar and three house-ground chutneys.',
        meta: 'Vegetarian · Live Counter',
      },
      {
        name: 'Degree Filter Kaapi',
        description:
          'Freshly brewed South Indian filter coffee poured frothy in a classic brass dabarah tumbler.',
        meta: 'House Favorite',
      },
      {
        name: 'Fresh Bakery & Croissant Table',
        description:
          'Warm butter croissants, pain au chocolat, multigrain bread, and seasonal fruit preserves baked in-house every morning.',
        meta: 'In-House Bakery · Vegetarian',
      },
      {
        name: 'Made-to-Order Egg & Juice Bar',
        description:
          'Masala omelettes, sunny-side-up or poached eggs cooked your way, paired with fresh seasonal juices and millet bowls.',
        meta: 'Live Station · Prepared to Order',
      },
    ],
  },
  {
    id: 'buffet',
    label: 'Lunch & Dinner Buffet',
    schedule: 'Daily · 12:30 PM – 3:00 PM & 7:00 PM – 10:30 PM',
    headline: 'A 65+ item buffet covering Kongunadu favorites, tandoor grills, and global dishes.',
    summary:
      'Built for both weekday work lunches and relaxed family dinners, our daily buffet keeps separate, well-stocked vegetarian and non-vegetarian spreads alongside live grill and pasta stations.',
    pricingNote: '₹1,699 + taxes per adult · Vegetarian & Non-Vegetarian spreads',
    image: liveKitchenImg,
    imageAlt: 'O Café live buffet counter with tandoori paneer skewers in a copper vessel, garlic naan, appalam, and chutneys',
    bookingPeriod: 'Dinner Buffet (7:00 PM – 10:30 PM)',
    dishes: [
      {
        name: 'Kongunadu Kozhi Milagu Varuval',
        description:
          'Local-style chicken tossed with freshly cracked black pepper, shallots, roasted fennel, and curry leaves.',
        meta: 'Local Specialty · Non-Vegetarian',
      },
      {
        name: 'Tandoor Skewers & Live Grill Counter',
        description:
          'Char-grilled paneer tikka, spiced kebabs, garlic naan straight from the tandoor, and grilled fish served hot.',
        meta: 'Live Counter · Veg & Non-Veg',
      },
      {
        name: 'Live Pasta & Mezze Spread',
        description:
          'Penne and tagliatelle tossed to order in pesto or creamy mushroom sauce, alongside hummus, warm pita, and fresh salads.',
        meta: 'Continental · Live Station',
      },
      {
        name: 'Desserts & South Indian Payasam Bar',
        description:
          'Warm elaneer payasam, soft rasmalai, dark chocolate tarts, pastries, and seasonal fruit bowls.',
        meta: '12+ Daily Desserts',
      },
    ],
  },
  {
    id: 'alacarte',
    label: 'À La Carte',
    schedule: 'All Day · 11:00 AM – 11:00 PM',
    headline: 'Freshly cooked plates served whenever you drop in.',
    summary:
      'Not in the mood for a full buffet? Order straight from our all-day à la carte menu—from comforting South Indian meals to North Indian curries and continental mains.',
    pricingNote: 'Individual dishes · Available throughout the day',
    image: eveningAmbientImg,
    imageAlt: 'Quiet evening dining booths at O Café with warm table lamps and oak tables',
    bookingPeriod: 'À La Carte Dining',
    dishes: [
      {
        name: 'Nattu Kozhi Rasam & Kal Dosa',
        description:
          'Peppery country-chicken rasam paired with soft, thick kal dosa and slow-cooked Coimbatore curry.',
        meta: 'House Signature · Non-Vegetarian',
        price: '₹695',
      },
      {
        name: 'Pollachi Coconut Vegetable Stew & Appam',
        description:
          'Mild, fragrant coconut milk stew loaded with fresh vegetables and served with warm, crisp-edged appams.',
        meta: 'Local Favorite · Vegetarian',
        price: '₹575',
      },
      {
        name: 'Slow-Simmered Dal Tamara & Malabar Parotta',
        description:
          'Creamy black lentils cooked overnight with butter and spices, served with flaky hot Malabar parotta.',
        meta: 'Comfort Classic · Vegetarian',
        price: '₹545',
      },
      {
        name: 'Pan-Seared Herb Salmon',
        description:
          'Crisp-skinned salmon served over smooth cauliflower mash with charred asparagus and lemon butter.',
        meta: 'Continental Main · Non-Vegetarian',
        price: '₹1,195',
      },
    ],
  },
  {
    id: 'brunch',
    label: 'Sunday Brunch',
    schedule: 'Every Sunday · 12:30 PM – 3:30 PM',
    headline: 'An easygoing Sunday afternoon built around good food and family time.',
    summary:
      'Every Sunday afternoon, O Café lays out its biggest spread of the week—live chaat and grill counters, global mains, an expanded dessert counter, plus magic shows and face painting to keep kids happy.',
    pricingNote: '₹1,699 + taxes per adult · Kids’ activities included',
    image: sundayBrunchImg,
    imageAlt: 'Sunday brunch dessert table with croissants, chocolate tarts, pistachio cake, fresh berries, and stoneware payasam bowls',
    bookingPeriod: 'Sunday Brunch (12:30 PM – 3:30 PM)',
    dishes: [
      {
        name: 'Live Chaat, Mezze & Salad Counter',
        description:
          'Crisp palak patta chaat, fresh burrata with local tomatoes, roasted vegetables, and house dressings.',
        meta: 'Vegetarian · Cold & Chaat Counter',
      },
      {
        name: 'Live Grills, Dim Sum & Roast Counter',
        description:
          'Steamed dim sum baskets, freshly carved roasts, and hot grills cooked right in front of you.',
        meta: 'Live Stations · Veg & Non-Veg',
      },
      {
        name: 'Patisserie & Warm Payasam Counter',
        description:
          'Pistachio pastries, dark chocolate tartlets, cardamom palada payasam, fresh fruit, and ice cream.',
        meta: 'Sunday Dessert Table',
      },
      {
        name: 'Kids’ Corner & Sunday Entertainment',
        description:
          'Kid-friendly mini sliders and pasta alongside live magic shows and face painting throughout the afternoon.',
        meta: 'Family Friendly · Sundays Only',
      },
    ],
  },
];

export const SISTER_VENUES = [
  {
    name: 'La Bella Vita',
    role: 'Coffee & Pastry Lounge',
    detail:
      'Right near the lobby if you just want a quiet cup of coffee, fresh cake, or a quick catch-up in the afternoon.',
  },
  {
    name: 'High Dive',
    role: 'Retro-Style Resto-Bar',
    detail:
      'Our evening spot upstairs with a "Global Kitchen, Local Soul" menu and the house "Dive Deep" cocktail list.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspect: 'wide' | 'standard';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'dining-hall',
    src: heroDiningImg,
    alt: 'O Café sunlit all-day dining hall with warm wood paneling and tall glass windows',
    title: 'Main Dining Room',
    caption: 'Bright daylight seating with tall glass windows and warm teak woodwork.',
    aspect: 'wide',
  },
  {
    id: 'kongunadu-table',
    src: kongunaduSpreadImg,
    alt: 'South Indian ghee roast dosa, Kongunadu pepper dish, and brass filter coffee',
    title: 'South Indian Favorites',
    caption: 'Hot ghee roast dosa, fresh chutneys, and filter kaapi served in brass.',
    aspect: 'standard',
  },
  {
    id: 'live-buffet',
    src: liveKitchenImg,
    alt: 'Tandoori paneer skewers, garlic naan, appalam, and chutneys on the O Café live buffet counter',
    title: 'Tandoor & Live Buffet Counter',
    caption: 'Char-grilled skewers, fresh garlic naan, and regional curries kept piping hot.',
    aspect: 'standard',
  },
  {
    id: 'brunch-console',
    src: sundayBrunchImg,
    alt: 'Sunday brunch pastries, chocolate tarts, fresh fruit, and payasam bowls',
    title: 'Sunday Dessert Counter',
    caption: 'Fresh bakery pastries served alongside traditional warm payasam.',
    aspect: 'wide',
  },
  {
    id: 'evening-lounge',
    src: eveningAmbientImg,
    alt: 'Evening dining room at O Café with soft warm lighting and comfortable booths',
    title: 'Evening Seating',
    caption: 'Relaxed, softly lit booths for family dinners and quiet conversations.',
    aspect: 'standard',
  },
];

export const GUEST_TESTIMONIALS = [
  {
    quote:
      'We booked a table for twelve for my parents’ anniversary dinner. The team gave us a comfortable corner booth right away, and everyone—from my grandparents who wanted South Indian food to the cousins at the pasta counter—left really happy.',
    author: 'Meenakshi Sundaram',
    context: 'Family Dinner · RS Puram, Coimbatore',
  },
  {
    quote:
      'Whenever clients visit our Peelamedu office, we bring them to O Café for lunch. Easy location on Kamarajar Road, polite service, and the vegetarian variety in the buffet is genuinely better than most hotels in town.',
    author: 'Karthik Balasubramanian',
    context: 'Business Lunch · Peelamedu',
  },
  {
    quote:
      'Sunday Brunch here is our go-to weekend treat. The kids had a blast with the magic show and face painting, so we actually got to sit back, chat, and try everything at the grill and dessert tables.',
    author: 'Divya & Arvind Krishnan',
    context: 'Sunday Brunch · Race Course, Coimbatore',
  },
];

export const DESIGN_SPEC = {
  palette: [
    { name: 'Alabaster Chalk', hex: '#F9F8F6', role: '60% Primary Canvas Background', usage: 'Page canvas & airy breathing room' },
    { name: 'Pure Paper', hex: '#FFFFFF', role: '30% Elevated Surface', usage: 'Form containers, modal panels & print sheet' },
    { name: 'Warm Linen', hex: '#F1EFEA', role: '30% Structural Band Surface', usage: 'Alternating editorial bands & subtle hovers' },
    { name: 'Architectural Hairline', hex: '#E6E3DD', role: '30% Structural Divider', usage: '1px grid borders without heavy shadows' },
    { name: 'Obsidian Charcoal', hex: '#141413', role: 'Primary Ink & Dark Band', usage: 'Headlines, dark brunch showcase & footer' },
    { name: 'Muted Stone', hex: '#6B6965', role: 'Secondary Metadata Ink', usage: 'Captions, unboxed metadata & body hierarchy' },
    { name: 'Tamara Cypress', hex: '#1E3A2F', role: '10% Focused Primary Accent', usage: 'Primary reservation CTAs & active tab indicators' },
    { name: 'Aged Brass', hex: '#9A7B4F', role: 'Subtle Architectural Highlight', usage: 'Editorial index rules & fine print accents' },
  ],
  typography: [
    {
      role: 'Display & Section Headings',
      family: 'Cormorant Garamond',
      weights: '400 Regular · 500 Medium · 600 SemiBold',
      scale: 'Hero: clamp(2.5rem, 5vw, 4.25rem) · Section: 2rem–3rem',
      lineHeight: '1.08 – 1.18 (text-wrap: balance)',
    },
    {
      role: 'Body Copy & Navigation UI',
      family: 'Plus Jakarta Sans',
      weights: '400 Regular · 500 Medium · 600 SemiBold',
      scale: 'Body: 15px–16px · Nav & Controls: 13px–14px · Meta: 12px–13px',
      lineHeight: '1.60 – 1.70 (measure 62–72ch)',
    },
    {
      role: 'Prices, Timings & Metrics',
      family: 'Plus Jakarta Sans (tabular-nums)',
      weights: '500 Medium',
      scale: '13px–15px',
      lineHeight: '1.40 with font-variant-numeric: tabular-nums',
    },
  ],
  animations: [
    { interaction: 'Header Scroll Transition', spec: 'Transparent → Solid #F9F8F6/95 + hairline border · 200ms cubic-bezier(0.16, 1, 0.3, 1)' },
    { interaction: 'Editorial Scroll Reveals', spec: 'Opacity 0→1 & translateY(16px→0) · once: true · compositor-only transform/opacity' },
    { interaction: 'Navigation Link Hover', spec: 'ScaleX underline 0→1 from left · 200ms ease-out' },
    { interaction: 'Gallery Image Hover', spec: 'Transform scale(1.03) inside overflow-hidden frame · 500ms cubic-bezier(0.16, 1, 0.3, 1)' },
    { interaction: 'Reduced Motion Accessibility', spec: 'Honors prefers-reduced-motion: reduce globally across CSS and Motion transitions' },
  ],
  breakpoints: [
    { breakpoint: 'Desktop Baseline (≥ 1280px / 1440px)', behavior: 'Max-width 1240px container; 3-zone horizontal navbar; 2-column asymmetric splits; 4-column essential details bar.' },
    { breakpoint: 'Tablet (768px – 1279px)', behavior: '2-column grids for details bar and gallery; sticky top bar retains concise single-line links; balanced split padding.' },
    { breakpoint: 'Mobile (< 768px)', behavior: 'Single-column stacked sections; collapsible slide-down navigation drawer respecting ≤15% sticky height cap; ≥44px touch targets.' },
  ],
};
