export type ServiceCategoryId =
  | 'ring-ceremony'
  | 'haldi-ceremony'
  | 'mandap-decoration'
  | 'wedding-decoration'
  | 'birthday-celebration'
  | 'success-party'
  | 'gender-reveal'
  | 'family-functions'
  | 'private-functions';

export interface CategoryMeta {
  id: ServiceCategoryId;
  title: string;
  tagline: string;
  description: string;
  customiseTabId: string;
  serviceLink: string;
}

export interface DecorationPamphlet {
  id: string;
  categoryId: ServiceCategoryId;
  categoryTitle: string;
  title: string;
  image: string;
  basePrice: number;
  priceNote: string;
  shortSummary: string;
  fullDescription: string;
  includedItems: string[];
  addonCategoryFocus: 'all' | 'balloons' | 'flowers' | 'props' | 'lighting';
  recommendedAddonIds: string[];
}

export const CATEGORY_METADATA: Record<ServiceCategoryId, CategoryMeta> = {
  'ring-ceremony': {
    id: 'ring-ceremony',
    title: 'Ring Ceremony',
    tagline: 'Romantic Engagement Stages, Floral Arches & Ring Exchange Backdrops',
    description:
      'Every ring ceremony design below is tailored for intimate or grand banquet and lawn engagement celebrations. Click any decoration pamphlet to view its full item breakdown, transparent cost, and live Customise options.',
    customiseTabId: 'ring-ceremony',
    serviceLink: '/category/ring-ceremony',
  },
  'haldi-ceremony': {
    id: 'haldi-ceremony',
    title: 'Haldi Ceremony',
    tagline: 'Vibrant Marigold Backdrops, Lotus Urlis & Festive Haldi Corners',
    description:
      'Explore all 12 curated Haldi decoration concepts—from traditional banana-leaf and marigold arches to playful photo corners. Open any single pamphlet to inspect every included prop, item description, and Customise pricing.',
    customiseTabId: 'haldi',
    serviceLink: '/category/haldi-ceremony',
  },
  'mandap-decoration': {
    id: 'mandap-decoration',
    title: 'Mandap Decoration',
    tagline: 'Sacred Carved Pavilions, Floral Canopies & Wedding Aisles',
    description:
      'Explore our complete collection of square, dome, and open-air destination wedding mandaps. Open any single pamphlet to view the full structural item description, base cost, and Customise options.',
    customiseTabId: 'mandap',
    serviceLink: '/category/mandap-decoration',
  },
  'wedding-decoration': {
    id: 'wedding-decoration',
    title: 'Wedding Decoration',
    tagline: 'Grand Reception Stages, Entrance Portals & Floral Pathways',
    description:
      'Browse all luxury wedding stage backdrops, illuminated entrance portals, henna stages, and floral walkways. Open any pamphlet to inspect the full item list according to the image, pricing, and Customise controls.',
    customiseTabId: 'mandap',
    serviceLink: '/category/wedding-decoration',
  },
  'birthday-celebration': {
    id: 'birthday-celebration',
    title: 'Birthday Celebration',
    tagline: 'Kids Fairytale Stages, Balloon Ring Arches & Milestone Parties',
    description:
      'See every Birthday setup available—from kids 1st birthday fairytale stages to neon balloon rings and milestone 30th setups. Click any pamphlet to check its base cost and Customise balloons, letters, and lights.',
    customiseTabId: 'birthday',
    serviceLink: '/category/birthday-celebration',
  },
  'success-party': {
    id: 'success-party',
    title: 'Success Party',
    tagline: 'Milestone Celebrations, Banquet Dinners & Grand Achievement Stages',
    description:
      'Celebrate promotions, launches, and corporate milestones. Open any Success Party pamphlet to view all included table, lighting, and special-effects items along with transparent pricing and Customise options.',
    customiseTabId: 'success-party',
    serviceLink: '/category/success-party',
  },
  'gender-reveal': {
    id: 'gender-reveal',
    title: 'Gender Reveal',
    tagline: 'Split Blue & Pink Arches, Marquee Props & Reveal Backdrops',
    description:
      'Explore all 7 Gender Reveal decoration concepts—from glowing Boy/Girl marquee stages to plush teddy hoops, hot air balloons, and garden cake tables. Click any pamphlet to see full image-matched item details, cost, and Customise.',
    customiseTabId: 'gender-reveal',
    serviceLink: '/category/gender-reveal',
  },
  'family-functions': {
    id: 'family-functions',
    title: 'Family Functions',
    tagline: 'Anniversaries, Baby Showers, Griha Pravesh & Heritage Gatherings',
    description:
      'Warm, dignified setups for family milestones, celebratory banquets, and cultural heritage gatherings. Open any pamphlet to read its full item description, pricing, and live Customise options.',
    customiseTabId: 'family',
    serviceLink: '/category/family-functions',
  },
  'private-functions': {
    id: 'private-functions',
    title: 'Private Functions',
    tagline: 'Intimate Proposals, Crescent Arches, Candlelit Dinners & Anniversary Lounges',
    description:
      'Explore all 8 romantic and private celebration setups including illuminated crescent moons, heart balloon arches, red-carpet marquees, and sea-view terrace dinners. Click any pamphlet for full cost and Customise.',
    customiseTabId: 'private',
    serviceLink: '/category/private-functions',
  },
};

export const DECORATION_PAMPHLETS: DecorationPamphlet[] = [
  // =========================================================================
  // 1. RING CEREMONY (3 images)
  // =========================================================================
  {
    id: 'ring-1',
    categoryId: 'ring-ceremony',
    categoryTitle: 'Ring Ceremony',
    title: 'Dual Gold Ring Arch Ballroom Stage',
    image: '/images/hero-ring-ceremony.jpg',
    basePrice: 28000,
    priceNote: 'Complete stage, walkway & dual floral ring arch setup',
    shortSummary: 'Double circular gold ring arches, champagne fairy-lit drapes, white gloss runway, and carved couple sofa.',
    fullDescription:
      'A grand ballroom ring ceremony setup anchored by two gold circular ring arches richly dressed in white hydrangeas, blush roses, pink peonies, and eucalyptus foliage. Behind the stage hang pleated champagne-gold drapes backlit with warm fairy-light curtains and framed floral pedestals, centering an ornate white-and-gold carved couple sofa. A glossy white walkway lined with golden glass candle lanterns, floral clusters, and classical urn arrangements completes the ceremonial entrance.',
    includedItems: [
      'Foreground grand gold circular arch with asymmetrical blush, white rose & eucalyptus garland',
      'Stage circular gold floral ring backdrop behind couple seating',
      'Ornate carved gold-and-white tufted couple sofa with metallic accent cushions',
      'Pleated champagne curtain backdrop illuminated with vertical LED fairy-light strings',
      'Glossy white elevated aisle runner flanked by 8+ brass glass candle lanterns & low floral clusters',
      '4 tall stone urns & pedestal floral arrangements in pink, ivory, and blush blooms',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-11', 'addon-22', 'addon-20'],
  },
  {
    id: 'ring-2',
    categoryId: 'ring-ceremony',
    categoryTitle: 'Ring Ceremony',
    title: 'Circular Floral Ring & Velvet Sofa Stage',
    image: '/images/ring-ceremony-2.jpg',
    basePrice: 18500,
    priceNote: 'Includes circular floral ring arch, couple loveseat & candelabras',
    shortSummary: 'Full blush-and-white floral ring backdrop with cream fluted loveseat, geometric gold ring-box table & crystal candelabras.',
    fullDescription:
      'An elegant indoor engagement stage featuring a full gold hoop arch covered in pastel pink roses, white hydrangeas, baby’s breath, and silver dollar eucalyptus over gathered beige drapes and warm fairy lights. At the center stands a plush ivory curved loveseat accented with gold and blush cushions, flanked by crystal five-arm candelabras on gold wire stands, a geometric gold side table holding the engagement ring box, scattered pink rose petals, and a front stage floral border.',
    includedItems: [
      'Large gold circular ring arch adorned with pastel pink roses, ivory hydrangeas & eucalyptus',
      'Gathered champagne-beige fabric curtain backdrop with warm fairy-light curtain',
      'Curved cream velvet couple loveseat with gold trim and 5 matching throw pillows',
      '2 tall crystal five-arm candelabras with glass hurricane candles on gold wire pedestals',
      'Geometric gold wire side table with bouquet & engagement ring display box',
      'Fresh front stage floral hedge border & scattered blush rose petals across the stage floor',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-11', 'addon-20', 'addon-22'],
  },
  {
    id: 'ring-3',
    categoryId: 'ring-ceremony',
    categoryTitle: 'Ring Ceremony',
    title: 'Open-Air White & Gold Arched Pavilion Stage',
    image: '/images/ring-ceremony.jpg',
    basePrice: 22000,
    priceNote: 'Includes modular gold frame arches, lounge set & gloss walkway',
    shortSummary: 'Outdoor white floral and gold vertical frame arches with tufted white sofa, twin armchairs & glossy white runway.',
    fullDescription:
      'A bright outdoor daytime engagement stage composed of multi-bay tall golden arch frames draped in sheer white fabric, crystal mini chandeliers, and cascading white rose and green foliage sprays. The raised crisp white stage holds a tufted white sofa paired with two gold-framed white armchairs, stepped access, and a glossy white aisle bordered by white floral clusters and delicate spherical orb lights on gold stems.',
    includedItems: [
      'Multi-arch tall golden metal backdrop grid draped with translucent white tulle curtains',
      '5 hanging crystal-style mini chandeliers suspended inside the gold arch bays',
      'Cascading white orchid, rose, and green leaf clusters along the upper arch frames',
      'Crisp white tufted 3-seater sofa flanked by 2 gold-rimmed high-back armchairs',
      'Elevated white glossy stage platform with twin steps and front glossy runway',
      '2 walkway floral arrangements with glowing spherical orb stems & 2 side floral urn stands',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-17', 'addon-19', 'addon-11'],
  },

  // =========================================================================
  // 2. HALDI CEREMONY (12 images)
  // =========================================================================
  {
    id: 'haldi-1',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Golden Lotus & Banana Leaf Heritage Stage',
    image: '/images/haldi-banana-leaf-golden-lotus.jpg',
    basePrice: 14500,
    priceNote: 'Traditional South-Indian inspired banana leaf & marigold setup',
    shortSummary: 'Tiled fresh green banana leaf wall with illuminated 3D golden lotus centerpiece, marigold scallops, temple bells & brass lamps.',
    fullDescription:
      'A striking traditional Haldi backdrop layered in overlapping lush green banana leaves framing a sculptural backlit golden lotus motif at center. Along the top run double-layered orange and yellow marigold festoons accented with white jasmine-and-marigold tassels and golden lotus brass bells. Flanked by potted banana plants, towering brass oil diyas (kutthuvilakku), embossed brass pots, warm floor uplights, and a dense marigold floor runner.',
    includedItems: [
      'Full-width overlapping fresh green banana leaf backdrop wall',
      'Illuminated 3D golden lotus wall emblem at the center',
      'Layered yellow and orange marigold scallop festoons, vertical strings & jasmine tassels',
      'Hanging carved golden lotus bells with warm LED fairy lights',
      '2 tall standing brass oil lamps (kutthuvilakku) & 4 hammered brass floral pots',
      '2 potted banana leaf plants, 4 warm stage floor uplights & full marigold base border',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-7', 'addon-10', 'addon-9', 'addon-20'],
  },
  {
    id: 'haldi-2',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Rajasthani Umbrella & Printed Canopy Haldi',
    image: '/images/haldi-rajasthani-umbrella-canopy.jpg',
    basePrice: 13500,
    priceNote: 'Complete canopy roof, floral frame, seating tub & props',
    shortSummary: 'Yellow Rajasthani block-print overhead canopy, hanging embroidered umbrellas, floral frame border & circular yellow seating tub.',
    fullDescription:
      'A joyful festive Haldi booth set beneath a traditional yellow block-print fabric canopy roof and patterned floor rug. Three sides of the booth are bordered by dense pink, yellow, and white daisy-and-marigold floral garlands framing lime-green, hot-pink, and white pleated vertical drapes. Five vibrant embroidered umbrellas (yellow, pink, lime green), hand-painted Haldi medallion board, dreamcatchers, twin hanging floral hoops, yellow pleated seating tub surrounded by green pom-poms, wicker baskets, and painted matka pots complete the setup.',
    includedItems: [
      'Overhead wooden/truss canopy draped with yellow Jaipur block-print fabric',
      'Dense tri-side floral frame of pink, yellow & white blooms and vertical pleated drapes',
      '5 traditional Rajasthani embroidered hanging umbrellas in yellow, pink & lime',
      'Central "Haldi" circular floral medallion with twin dreamcatchers & jasmine-tassel garlands',
      '2 suspended floral hoops with white jasmine strands & wicker floral baskets',
      'Circular yellow pleated Haldi seating tub with cushion, green pom-pom border & 4 painted matkas',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-16', 'addon-7', 'addon-10', 'addon-18'],
  },
  {
    id: 'haldi-3',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Chevron Marigold Triangles & Golden Lotus Tub',
    image: '/images/haldi-chevron-marigold-lotus.jpg',
    basePrice: 16000,
    priceNote: 'Includes geometric gold frames, woven flower baskets & lotus tub',
    shortSummary: 'Gold triangular A-frame arches filled with marigold & mogra curtains, chevron rug, woven flower petal baskets & sculpted lotus urli tub.',
    fullDescription:
      'A contemporary outdoor Haldi stage featuring cascading yellow curtains backlit with fairy lights, topped by a lush floral crown of yellow roses, white gerberas, and hanging foliage. Standing in front are stepped golden triangular A-frame panels densely strung with alternating yellow marigold and white jasmine garlands. At the side sits a sculpted metallic gold lotus-petal bathing tub with carved wooden chowki, framed by golden kalash totems, glowing brass candle lanterns, and tilted woven baskets overflowing with purple, pink, yellow, and white flower petals.',
    includedItems: [
      'Stepped golden triangular A-frame structures strung with marigold & white mogra curtains',
      'Yellow backlit sheer backdrop crowned with yellow rose & white gerbera floral header',
      'Sculpted oversized metallic gold lotus Haldi seating tub with carved wooden chowki',
      'Golden vertical kalash pillars garlanded with marigold & mogra rings',
      '5 tilted woven cane baskets filled with multi-color flower petals on white risers',
      '2 glowing golden filigree candle lanterns, warm floor pinspots & yellow chevron floor mat',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-7', 'addon-10', 'addon-11', 'addon-22'],
  },
  {
    id: 'haldi-4',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Marigold Ring Arch & Royal Golden Throne',
    image: '/images/haldi-marigold-arch-throne.jpg',
    basePrice: 12500,
    priceNote: 'Includes dense marigold arch, royal carved throne & brass urlis',
    shortSummary: 'Thick bright-yellow marigold horseshoe arch, orange marigold curtain strings, carved gold throne chair & 5 petal-filled brass urlis.',
    fullDescription:
      'An open-air rooftop/terrace Haldi setup built around a lush, thick yellow marigold circular horseshoe arch framing vertical curtains of orange and yellow marigold strings. Inside the arch sits an ornate carved golden royal throne chair on an astroturf carpet bordered with yellow marigold balls. Flanked by geometric white pedestals topped with floral pots and five traditional brass/copper urlis filled with water, pink petals, and orange marigold collars.',
    includedItems: [
      'Heavy circular horseshoe frame thickly clad in fresh bright-yellow marigolds',
      'Inner vertical garland screen alternating yellow and saffron-orange marigolds',
      'Carved antique-gold royal throne seat on astroturf lawn mat with marigold trim',
      '5 antique brass/bronze urlis rimmed with marigold garlands and floating rose petals',
      '4 geometric patterned white pedestals with potted blooms and marigold base collars',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-10', 'addon-7', 'addon-15', 'addon-18'],
  },
  {
    id: 'haldi-5',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Playful Milestone Signpost & Spill-Pot Haldi Corner',
    image: '/images/haldi-milestone-props-corner.jpg',
    basePrice: 13000,
    priceNote: 'Includes triangular marigold panels, milestone props & lotus tub',
    shortSummary: 'Alternating saffron & yellow marigold triangles on ivy trellis with "HALDI 2KM" milestone board, wooden signboard & spilled floral pots.',
    fullDescription:
      'A lively photo-friendly courtyard Haldi setup set against a vine-covered trellis wall featuring five tall wooden A-frame triangles strung tightly with alternating orange and yellow marigolds and crowned with mixed bouquets. Centered in front is a scalloped golden lotus bathing tub filled with marigold petals and a painted wooden chowki atop a pink-and-yellow floral mat. Playful wedding signage includes a "HALDI 2KM" highway milestone board, a 4-arrow Bollywood signpost ("Haldi Lagao, Nache Gao, Photo Khichao, Khane Piyo"), and two terracotta pots spilling marigold garlands.',
    includedItems: [
      '5 tall wooden triangular frames woven with dense orange & yellow marigold curtains',
      'Scalloped golden lotus seating tub filled with petals & hand-painted ritual chowki',
      '"HALDI 2KM" yellow-and-white milestone standee & 4-tier festive Hindi signboard post',
      '2 terracotta clay matkas overflowing with cascading orange marigold trails',
      'Pink lotus printed yellow stage mat & mixed colorful floral planter crate',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-7', 'addon-17', 'addon-10', 'addon-11'],
  },
  {
    id: 'haldi-6',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Hindi "हल्दी" Floral Ring & Lotus Tub Stage',
    image: '/images/haldi-hindi-floral-lettering.jpg',
    basePrice: 11500,
    priceNote: 'Compact courtyard / society garden stage setup',
    shortSummary: 'Green boxwood hedge wall with bold orange floral "हल्दी" Devanagari lettering, yellow rose circular ring, golden lotus tub & wooden crates.',
    fullDescription:
      'Designed especially for residential courtyards and lawns, this vibrant stage pairs a rich red-carpeted platform with pleated white skirting against a lush green boxwood backdrop. A circular ring split between dense yellow roses and fresh leafy foliage encloses bold orange floral Devanagari lettering spelling "हल्दी". Framed by golden yellow side drapes, twin stacked wooden crate pedestals topped with miniature floral birdcages, and a centered metallic gold lotus Haldi tub.',
    includedItems: [
      '8x8 ft green boxwood hedge backdrop flanked by sunlit yellow side drapes',
      'Circular floral ring combining bright yellow roses with lush green foliage',
      'Custom 3D orange floral Devanagari lettering ("हल्दी") centered inside the ring',
      'Sculpted golden lotus Haldi seating tub centered on a red stage platform with white skirting',
      '2 rustic stacked wooden crates holding decorative floral birdcage centerpieces',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-7', 'addon-10', 'addon-8', 'addon-18'],
  },
  {
    id: 'haldi-7',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Illuminated Yellow Sheer Drapes & Rose Spray',
    image: '/images/haldi-yellow-drapes-lights.jpg',
    basePrice: 7500,
    priceNote: 'Ideal for indoor home or banquet pre-wedding functions',
    shortSummary: 'Golden-yellow gathered sheer curtain arch backlit with warm fairy-light strings and fresh yellow rose floral clusters.',
    fullDescription:
      'A glowing indoor Haldi and Mehendi backdrop crafted with flowing golden-yellow sheer net drapes parted gracefully at the center to reveal a shimmering curtain of warm white fairy lights. Topped with an abundant horizontal floral garland of yellow roses, white chrysanthemums, and glossy green leaves, plus two matching floral tie-back bouquets cinching each drape.',
    includedItems: [
      'Layered bright yellow sheer fabric backdrop with twin gathered side swags',
      'Full-width vertical warm-white LED fairy light curtain',
      'Top floral cornice packed with yellow roses, white daisies, and green foliage',
      '2 matching yellow-rose & baby’s-breath tie-back bouquets',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-19', 'addon-8', 'addon-7', 'addon-18'],
  },
  {
    id: 'haldi-8',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Sacred Om (ॐ) Botanical Frame Backdrop',
    image: '/images/haldi-sacred-om-greenery.jpg',
    basePrice: 12000,
    priceNote: 'Auspicious traditional frame for Haldi, Puja & Ganesh Sthapana',
    shortSummary: 'Lush green hedge wall framed in white, yellow, and pink gerbera floral borders with golden "ॐ" symbol & jasmine-bud latkans.',
    fullDescription:
      'An auspicious ceremonial backdrop combining serene green foliage with celebratory florals—perfect for morning Haldi, Gauri Puja, or Griha Pravesh rituals. A deep boxwood wall centered with a polished golden "ॐ" symbol is bordered by three thick floral pillars and header packed with white, blush, and hot-pink gerberas and foliage. Delicate dangling jasmine-bud latkans with rose-bud tassels, four warm floor uplights, and a half-moon floral ground runner complete the sacred aesthetic.',
    includedItems: [
      'Full-height botanical greenery wall backdrop on artificial turf base',
      'Polished golden metallic "ॐ" centerpiece mounted on the greenery wall',
      'Triple-sided floral arch border of pink, white, and yellow gerbera daisies & greenery',
      '6 cascading white jasmine-and-gold bead latkan hangings with floral bell tassels',
      'Curved floral floor crescent in matching daisies + 4 warm amber uplight pinspots',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-10', 'addon-14', 'addon-20'],
  },
  {
    id: 'haldi-9',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Outdoor Marigold Curtain & Golden Tub Lawn Setup',
    image: '/images/haldi-garden-marigold-curtain.jpg',
    basePrice: 11000,
    priceNote: 'Clean open-air lawn stage with brass & earthen matka accents',
    shortSummary: 'Tall yellow marigold square frame with staggered hanging flower tassels, 4 yellow pedestal columns, golden lotus tub & brass kalash pots.',
    fullDescription:
      'A crisp, vibrant garden Haldi setup centered around a tall square structural frame densely wrapped in yellow marigolds with staggered hanging marigold-and-jasmine bud strings creating a natural curtain. Flanked by four bright-yellow cloth-wrapped pedestals holding brass marigold arrangements and jasmine hangings, standing over a crimson carpeted stage with a golden lotus tub, woven baskets, and three marigold-ringed brass & earthen matka pots.',
    includedItems: [
      'Square marigold arch structure with 10+ staggered hanging marigold & jasmine tassels',
      '4 staggered yellow-draped side pedestals with fresh marigold top bowls & jasmine hangings',
      'Low red-carpeted ritual platform with sculpted golden lotus seating tub & yellow chowki',
      '3 traditional brass, copper & clay matka pots sitting on fresh yellow marigold rings',
      'Assorted ritual bamboo baskets, brass thali, and ceremonial bowls',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-7', 'addon-10', 'addon-11', 'addon-18'],
  },
  {
    id: 'haldi-10',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Rajasthani Carved Jhoola & Brass Urli Courtyard',
    image: '/images/haldi-ceremony-2.jpg',
    basePrice: 18000,
    priceNote: 'Includes carved wooden swing, brass urlis & diwan lounge',
    shortSummary: 'Ornate hand-carved wooden couple swing wrapped in marigolds & mogra garlands, painted matkas, 3 large brass urlis & diwan floor seating.',
    fullDescription:
      'A regal heritage courtyard Haldi and Mehendi setup starring a hand-carved Rajasthani wooden jhoola (swing) wrapped densely with orange marigolds and trailing white jasmine garlands, topped with saffron and fuchsia embroidered cushions against sunny yellow drapes. Around the foreground sit three large polished brass urlis brimming with floating marigolds, jasmine, and candles, flanked by hand-painted peacock matkas, brass lanterns, and low diwan bolsters on heritage rugs.',
    includedItems: [
      'Carved wooden couple jhoola (swing) dressed in yellow/orange marigolds & mogra garlands',
      'Festive yellow, orange, and pink brocade cushions & patterned bolster pillows',
      'Sunlit yellow backdrop drapes & hanging multi-strand marigold ceiling strings with brass bells',
      '3 large hammered brass urlis filled with water, marigolds & floating candles',
      '2 low diwan seating benches with bolster cushions, antique carpets & 4 painted peacock matkas',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-12', 'addon-10', 'addon-7', 'addon-18'],
  },
  {
    id: 'haldi-11',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Floral Shower & Festive Bride/Groom Ritual Stage',
    image: '/images/haldi-ceremony.jpg',
    basePrice: 9500,
    priceNote: 'Includes marigold floral arch, brass seating & petal shower baskets',
    shortSummary: 'Vibrant marigold and white-rose Haldi ritual stage paired with fresh marigold petal shower baskets & traditional backdrop garlands.',
    fullDescription:
      'Designed for joyful family participation during the turmeric and flower-shower ritual, this setup features a bright yellow-and-white floral arch backdrop draped with trailing marigold strings behind the main seating area, complete with bulk fresh marigold petal baskets ready for ceremonial phoolon ki holi.',
    includedItems: [
      'Curved floral backdrop arch of yellow marigolds, white roses & greenery',
      'Cascading yellow marigold & floral curtains behind the seating zone',
      'Traditional low ceremonial seating & brass puja platter setup',
      'Bulk baskets of loose marigold and rose petals for the family flower shower',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-7', 'addon-11', 'addon-10', 'addon-18'],
  },
  {
    id: 'haldi-12',
    categoryId: 'haldi-ceremony',
    categoryTitle: 'Haldi Ceremony',
    title: 'Lotus Urli Welcome Table & Silk Marigold Wall',
    image: '/images/cultural-banner-urli.jpg',
    basePrice: 6500,
    priceNote: 'Traditional welcome station & photo wall for Haldi or Puja',
    shortSummary: 'Carved antique brass urli with floating pink lotuses & roses, five-wick brass nilavilakku lamp, maroon silk drapes & marigold curtain.',
    fullDescription:
      'An evocative traditional Indian ceremonial station combining a dense backdrop wall of alternating orange marigold, yellow marigold, and white jasmine strands parted by rich maroon-and-gold silk drapes and warm fairy lights. In front stands a carved antique brass urli bowl filled with blooming pink lotuses and floating marigold/rose petals alongside a lit five-wick traditional brass nilavilakku lamp and miniature brass diyas.',
    includedItems: [
      'Full-width vertical flower wall of orange marigold, yellow marigold & white jasmine strands',
      'Deep maroon zari-bordered silk side drapes backlit with warm fairy-light strings',
      'Large antique carved brass urli filled with fresh pink lotuses & rose blooms',
      'Traditional standing brass five-wick nilavilakku oil lamp & assorted brass diyas',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-10', 'addon-7', 'addon-14', 'addon-9'],
  },

  // =========================================================================
  // 3. MANDAP DECORATION (4 images)
  // =========================================================================
  {
    id: 'mandap-1',
    categoryId: 'mandap-decoration',
    categoryTitle: 'Mandap Decoration',
    title: 'Royal Carved Garden Pavilion Mandap',
    image: '/images/hero-mandap.jpg',
    basePrice: 55000,
    priceNote: 'Bespoke wooden gazebo mandap, chandeliers & sacred havan setup',
    shortSummary: 'Intricately carved wooden dome mandap wrapped in spiral pastel rose garlands, tiered crystal chandeliers, hanging jasmine & havan platform.',
    fullDescription:
      'A breathtaking royal garden mandap crafted with hand-carved heritage wooden pillars wrapped in swirling garlands of blush pink roses, white hydrangeas, and lush greenery. Inside the ivory-draped dome hang sparkling crystal chandeliers and delicate white jasmine strings over a circular carpeted platform with ivory-and-gold phera chairs, sacred havan kund with brass kalash platters, and glowing brass floor lanterns.',
    includedItems: [
      'Carved wooden circular pavilion mandap with ivory satin ceiling drapery',
      'Spiral fresh rose & hydrangea garlands wrapping all four structural pillars',
      'Tiered central crystal chandelier & hanging white mogra/jasmine fringes',
      'Elevated circular ceremonial stage with Persian carpet & floral petal edge scatter',
      '6 ivory & gold phera chairs, carved brass havan kund & brass puja thalis',
      '4 antique brass glass floor lanterns with pillar candles',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-14', 'addon-15', 'addon-8', 'addon-22'],
  },
  {
    id: 'mandap-2',
    categoryId: 'mandap-decoration',
    categoryTitle: 'Mandap Decoration',
    title: 'White & Gold Dome Pillared Traditional Mandap',
    image: '/images/mandap-decoration.jpg',
    basePrice: 32000,
    priceNote: 'Classic courtyard dome mandap with sacred havan ritual setup',
    shortSummary: 'Sculpted white-and-gold embossed dome mandap supported by blush-draped fluted columns, fresh white-and-red floral frieze & saffron drapes.',
    fullDescription:
      'A classic Indian courtyard mandap featuring a sculpted white fiberglass dome embellished with ornate golden reliefs and crowned by a thick mixed floral valance of white tuberoses, carnations, and vibrant crimson roses. Fluted Roman columns wrapped in blush pink chiffon sashes and floral medallions frame the central havan kund floor seating with saffron background drapery and ceremonial brass vessels.',
    includedItems: [
      'Embossed white-and-gold fiberglass dome mandap canopy with scalloped arches',
      'Thick upper floral valance of white carnations, baby’s breath, greenery & red blooms',
      '4 fluted heritage pillars wrapped with flowing pink chiffon sashes & floral tie-backs',
      'Golden-yellow fabric backdrop screen & covered cushioned phera floor mats',
      'Central sacred havan kund wooden stand, copper/brass kalash vessels & ritual thalis',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-14', 'addon-15', 'addon-8', 'addon-7'],
  },
  {
    id: 'mandap-3',
    categoryId: 'mandap-decoration',
    categoryTitle: 'Mandap Decoration',
    title: 'Waterfront Palace Destination Dome Mandap',
    image: '/images/hero-destination-wedding.jpg',
    basePrice: 95000,
    priceNote: 'Grand luxury open-air dome mandap, mirrored aisle & seating',
    shortSummary: 'Open-work golden dome mandap blooming with pastel roses & hanging orchids, triple crystal chandeliers & mirrored floral aisle.',
    fullDescription:
      'A showstopping destination-style mandap set beside the water, centered around an airy golden metal filigree dome completely covered in blush, peach, and cream roses with cascading white orchid trails and three shimmering crystal chandeliers underneath. Leading up to the mandap is a dramatic mirror-top reflective runway flanked by continuous thick floral hedges and silver hurricane lanterns, with royal gold-rimmed velvet guest chairs arranged symmetrically.',
    includedItems: [
      'Grand open-lattice golden dome mandap structure with full floral dome crown',
      'Cascading pastel rose, hydrangea & white orchid garlands along pillars and dome rim',
      '3 suspended multi-tiered crystal chandeliers over the sacred mandap core',
      'Reflective mirror-top ceremonial aisle lined with dense pastel floral hedges',
      '8 silver hurricane candle lanterns & raised stone urn floral accents',
      'Mandap phera sofa, 4 gold-carved priest/parent chairs & 16+ gold guest chairs',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-14', 'addon-15', 'addon-8', 'addon-22'],
  },
  {
    id: 'mandap-4',
    categoryId: 'mandap-decoration',
    categoryTitle: 'Mandap Decoration',
    title: 'Chandelier Draped Lawn Mandap & Welcome Gate',
    image: '/images/wedding-lawn-entrance-walkway.jpg',
    basePrice: 45000,
    priceNote: 'Includes draped crystal gate, Persian carpet walkway & rear mandap',
    shortSummary: 'Blush & cream draped welcome portal with crystal chandelier, wooden table florals, Persian carpets & illuminated garden mandap beyond.',
    fullDescription:
      'An atmospheric twilight lawn wedding mandap and ceremonial arrival experience featuring a tall rectangular welcome portal draped in champagne and dusty-rose silk swags, crowned with overflowing pink-and-cream rose garlands and a crystal chandelier. Beyond the Persian-carpeted emerald lawn walkway framed by vintage wooden console tables, pink lilies, and golden lanterns sits the illuminated open-air floral mandap stage and guest banquet.',
    includedItems: [
      'Grand entrance gate dressed in pleated champagne & rose chiffon drapes with crystal chandelier',
      'Lush asymmetric floral clusters of pink & ivory roses along the top arch beam',
      'Vintage wooden console tables displaying glass vases of pink lilies & woven gold candle lanterns',
      'Twin traditional crimson Persian aisle runners over manicured lawn',
      'Distant matching open-air draped mandap stage framed by fairy-lit garden trees',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-22', 'addon-8', 'addon-19', 'addon-20'],
  },

  // =========================================================================
  // 4. WEDDING DECORATION (8 images)
  // =========================================================================
  {
    id: 'wed-1',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Royal Monogram Gold Hoop Wedding Stage',
    image: '/images/wedding-stage-luxury-gold.jpg',
    basePrice: 35000,
    priceNote: 'Custom couple monogram hoop stage, tufted sofa & white gloss dais',
    shortSummary: 'Backlit gold monogram inside a circular hoop arch with ivory drapes, pink-and-peach floral garlands, white crate plinths & golden chaise.',
    fullDescription:
      'A luxurious indoor banquet wedding and reception stage featuring rich mahogany wall paneling paired with warm ivory sheer curtains lit by shimmering fairy lights. At the center rises an oversized brushed-gold circular arch framing a backlit custom couple monogram ("A&A") above gathered satin swags and a grand tufted cream-and-gold French chaise longue. Symmetrical pink, peach, and cream rose garlands climb the arch and corner curtains alongside white slatted floral pedestals and brass Moroccan lanterns.',
    includedItems: [
      'Large golden circular stage ring framing an illuminated custom couple monogram emblem',
      'Ivory backdrop curtains backlit by warm white fairy lights with gathered silk swag drapes',
      'Upper corner lush floral swags & circular arch garlands of pink, peach & cream roses',
      'Royal carved cream-and-gold tufted French chaise longue centered on glossy white dais',
      '4 staggered white slatted pedestal boxes crowned with mixed floral bouquets',
      '4 glowing golden Moroccan floor lanterns with pillar candles',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-22', 'addon-20', 'addon-11'],
  },
  {
    id: 'wed-2',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Majestic Jali Lattice & Magenta Entrance Portal',
    image: '/images/wedding-grand-entrance-portal.jpg',
    basePrice: 28000,
    priceNote: 'Grand wedding hall entrance foyer, chandeliers & crimson walkway',
    shortSummary: 'Illuminated golden jali screen doorway with magenta & ivory draped curtains, full floral lintel, hanging woven lanterns & crimson carpet.',
    fullDescription:
      'A grand wedding entrance portal designed to wow arriving guests from the very first step. Tall geometric gold jali lattice wings backlit with warm strip lighting flank dramatic pulled-back crimson-magenta and ivory drapes secured with mixed floral tie-backs. Above the wide doorway stretches a lush floral header of marigolds, carnations, dahlias, and cascading vines from which three intricate pierced golden lanterns hang over a gold-bordered red welcome carpet.',
    includedItems: [
      'Wide architectural portal with backlit golden geometric jali lattice side panels',
      'Dramatic dual-tone magenta and warm ivory curtains with floral tie-back bouquets',
      'Full-width dense floral arch header of red, yellow, pink blooms & trailing ivy',
      '3 suspended filigree golden globe pendant lights illuminating the entrance',
      'Side gold frame floral pedestals, ornate glowing filigree tower lanterns & palm planters',
      'Crimson brocade welcome carpet runner extending into the garden venue',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-8', 'addon-22', 'addon-20', 'addon-19'],
  },
  {
    id: 'wed-3',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Twilight Lawn Chandelier Walkway & Stage',
    image: '/images/wedding-lawn-entrance-walkway.jpg',
    basePrice: 42000,
    priceNote: 'Full lawn arrival arch, chandelier & Persian carpet path',
    shortSummary: 'Lushly draped champagne-and-rose archway with hanging crystal chandelier, antique side tables, floral lilies & Persian carpets.',
    fullDescription:
      'A timeless outdoor evening wedding arrival and main stage vista. An oversized ivory pillar archway dressed in draped blush-and-champagne curtains and vibrant rose garlands cradles a sparkling crystal chandelier at its center. The path ahead lays out authentic crimson Persian carpets between polished wooden foyer tables decorated with brass lanterns and fresh pink Oriental lily vases, leading straight toward the lit garden wedding stage.',
    includedItems: [
      'Tall draped wedding lawn arch in champagne & dusty rose fabrics with floral corners',
      'Sparkling crystal chandelier suspended cleanly inside the doorway arch',
      '2 ornate crimson Persian aisle rugs leading onto the manicured night lawn',
      '3 antique wooden console tables with brass lantern candles & Oriental lily bouquets',
      'Tree wrap fairy light canopies framing the entire lawn vista',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-19', 'addon-22', 'addon-8', 'addon-11'],
  },
  {
    id: 'wed-4',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Golden Diamond Geometric Monogram Stage',
    image: '/images/wedding-stage-geometric-arch.jpg',
    basePrice: 24000,
    priceNote: 'Includes custom initials crest, diamond arches & white fur chaise',
    shortSummary: 'Intersecting golden hexagonal diamond frames over peach-draped fairy lights, custom floral crest ("PB"), gold helix stands & tufted chaise.',
    fullDescription:
      'A crisp modern reception and wedding stage featuring warm ivory fairy-lit drapery accented by twin blush-pink draped side curtains. Standing proud in front are three intersecting geometric gold hexagonal diamond frames dotted with nine floating floral clusters and centered with a custom floral-rimmed couple monogram medallion ("PB"). A plush cream tufted chaise topped with faux-fur throw rests on a bright backlit white gloss dais flanked by sculptural gold spiral stands, lanterns, and a multi-color patterned runner.',
    includedItems: [
      'Triple interlocking golden hexagonal geometric arch structure',
      'Custom circular couple monogram board ("PB" / custom initials) ringed with roses',
      '9 floral spray clusters mounted across the gold diamond framework & stage front',
      'Ivory backdrop curtains backlit with vertical fairy lights + blush-pink side drapes',
      '2 sculptural twisted gold hourglass pedestals with floral vases & gold floor lanterns',
      'Backlit white gloss platform stage with curved tufted chaise sofa & faux fur throw',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-20', 'addon-22', 'addon-19'],
  },
  {
    id: 'wed-5',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Emerald Drape "Henna Night" Floral Lounge',
    image: '/images/wedding-henna-night-stage.jpg',
    basePrice: 17500,
    priceNote: 'Rich emerald criss-cross ribbon backdrop with neon sign & loveseat',
    shortSummary: 'Crisscrossing dark emerald velvet ribbons over ivory curtains, glowing "Henna Night" neon sign, crescent white floral arches & cream sofa.',
    fullDescription:
      'A high-contrast, photogenic Mehendi & Henna Night stage combining deep emerald-green criss-crossing satin ribbons backlit by green ambient spots over soft ivory pleated drapes. At the intersection glows a warm cursive "Henna Night" neon sign framed by twin lush crescent arches of white-and-cream roses, eucalyptus, and green foliage. Completed with tall slender golden candle holders, ivory scalloped shell loveseat, and a trailing gold sequin runner.',
    includedItems: [
      'Architectural criss-cross deep emerald satin ribbon lattice over ivory sheer drapes',
      'Glowing cursive "Henna Night" warm-amber neon sign centered in the emerald trellis',
      '2 curved white rose, hydrangea, and ruscus crescent floral arches',
      'Cream channel-tufted scallop loveseat draped with a shimmering gold sequin throw',
      '6 slender tall gold floor candle sticks + 2 base floral clusters',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-8', 'addon-18', 'addon-20', 'addon-19'],
  },
  {
    id: 'wed-6',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Floral Ring & Candelabra Sunset Reception Stage',
    image: '/images/wedding-floral-ring-stage.jpg',
    basePrice: 23000,
    priceNote: 'Includes central floral ring, vertical candle wall & mosaic aisle',
    shortSummary: 'Pink-and-cream floral ring arch over lit peach curtains flanked by suspended light halos, tall taper-candle arrays & fur-draped chaise.',
    fullDescription:
      'A warm, glowing banquet reception and sangeet stage crafted around soft champagne-pink backlit curtains framed by six suspended golden halo pendant bulbs with petite flower accents. Centered inside is a circular pastel pink-and-white floral ring rising behind a cream tufted chaise draped in white fur, while two wide rows of staggered golden pillar taper candles, white Greek urn bouquets, and gold mirror pedestals line the patterned mosaic stage carpet and aisle runner.',
    includedItems: [
      'Large central floral ring densely arranged in pink, white & peach garden roses',
      '6 suspended golden halo ring bulb pendants dressed with petite pink blooms',
      '28+ tall staggered golden taper candle sticks illuminating left & right wings',
      'Blush-lit vertical sheer drape wall with fairy lights & creamy tufted chaise',
      '2 white Roman floral urns + 2 gold acrylic mirror floral pedestals & floor bouquets',
      'Coordinated geometric mosaic stage top and red-ochre carpet aisle runner',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-20', 'addon-22', 'addon-8', 'addon-19'],
  },
  {
    id: 'wed-7',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Heritage Carved Pavilion Garden Wedding',
    image: '/images/hero-mandap.jpg',
    basePrice: 52000,
    priceNote: 'Includes carved heritage pavilion, chandeliers & floral pillars',
    shortSummary: 'Carved wooden wedding pavilion wrapped in blush rose spirals, crystal chandeliers & garden lawn seating.',
    fullDescription:
      'An enchanted heritage garden wedding setting featuring a carved stone-and-wood circular pavilion wrapped symmetrically in pink-and-white floral rose garlands, crystal chandeliers, dangling jasmine curtains, and brass floor lanterns on a manicured lawn.',
    includedItems: [
      'Carved circular heritage wooden wedding pavilion with ivory draped canopy',
      'Full spiral pink and ivory rose garlands on all pillars & crystal chandeliers',
      'Circular carpeted ceremonial stage with 6 ornate cream-and-gold seating chairs',
      '4 antique brass candle lanterns & floral rose petal stage scatter',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-14', 'addon-15', 'addon-22'],
  },
  {
    id: 'wed-8',
    categoryId: 'wedding-decoration',
    categoryTitle: 'Wedding Decoration',
    title: 'Lakeside Royal Palace Wedding Ceremony',
    image: '/images/hero-destination-wedding.jpg',
    basePrice: 92000,
    priceNote: 'Grand waterfront floral canopy, mirror aisle & royal chairs',
    shortSummary: 'Open-dome rose pavilion beside the lake with multi-tiered crystal chandeliers, mirrored runway & crimson/gold heritage seating.',
    fullDescription:
      'A royal palace destination wedding layout staged right by the waterfront, pairing an extravagant open-dome rose and orchid canopy with sparkling chandeliers, a mirror-finished walkway bordered by blooming pastel rose hedges, hurricane candle lanterns, and plush gold-framed banquet seating.',
    includedItems: [
      'Elaborate dome canopy blanketed in pastel roses, orchids & crystal chandeliers',
      'Mirrored walkway bordered symmetrically by pastel flower beds & candle lanterns',
      'Elevated sacred stage platform with phera chairs & gold urn floral arrangements',
      'Royal velvet-and-gold ceremonial chairs arranged for wedding guests',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-14', 'addon-15', 'addon-8', 'addon-22'],
  },

  // =========================================================================
  // 5. BIRTHDAY CELEBRATION (6 images)
  // =========================================================================
  {
    id: 'bday-1',
    categoryId: 'birthday-celebration',
    categoryTitle: 'Birthday Celebration',
    title: 'Fairytale Wonderland 1st Birthday Stage',
    image: '/images/birthday-fairytale-stage.jpg',
    basePrice: 18500,
    priceNote: 'Grand indoor hall kids theme stage with marquee arches & props',
    shortSummary: 'Lavender-and-pink fairytale arch triptych with glowing marquee bulbs, 3D fairy & deer figures, crescent moon, cake riser & lit "1" prop.',
    fullDescription:
      'A magical storybook 1st birthday wonderland stage designed for little princesses. Set against a floral watercolor lavender banner and purple pleated skirting, three tall white-and-blush marquee bulb arches showcase pastel purple and pink balloon clouds, giant illuminated butterfly & toadstool props, and cute fairy standees. In the center sits a pink cutout cake plinth on a circular pastel stage flanked by a yellow crescent moon seat, wicker chair, friendly woodland deer, white rabbit, and a bright marquee number "1".',
    includedItems: [
      'Wide floral fairytale backdrop banner with purple pleated stage skirting',
      '3 tall arched marquee backdrops edged with warm carnival vanity bulbs',
      'Organic pastel lavender, pink, and lilac balloon garlands framing both wings',
      'Centered 2-tier pink arch cake pedestal on a circular polka-trim dais',
      '3D props: yellow crescent moon photo prop, illuminated butterfly toadstools, wood deer, rabbit & pink flamingo',
      'Cute fairy character standees + glowing marquee number "1" board with butterflies',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-2', 'addon-3', 'addon-4', 'addon-5'],
  },
  {
    id: 'bday-2',
    categoryId: 'birthday-celebration',
    categoryTitle: 'Birthday Celebration',
    title: 'Purple & Chrome Gold Circular Balloon Ring',
    image: '/images/birthday-purple-ring-arch.jpg',
    basePrice: 4800,
    priceNote: 'Available with custom "Happy Birthday" neon & age number foil',
    shortSummary: '6.5ft circular metallic purple, lavender & chrome-gold balloon ring over taupe fairy-lit drapes, neon sign, three fluted pedestals & lit foil number.',
    fullDescription:
      'A glamorous, customizable celebration backdrop built around an oversized full-circle balloon ring packed with glossy lavender, deep violet, and metallic chrome-gold balloons resting atop floor balloon clusters. Suspended across a cascading taupe curtain glowing with warm fairy light drops is custom cursive neon signage, complemented on the left by three white fluted illuminated pedestals arranged with lavender hydrangeas, lantern candles, and a giant metallic foil number balloon wrapped in fairy lights.',
    includedItems: [
      'Full 6.5 ft circular ring arch clad in pastel lilac, chrome violet & metallic gold balloons',
      'Cascading champagne-taupe curtain backdrop layered with vertical warm fairy light strings',
      'Glowing warm-amber cursive neon sign (customizable to "Happy Birthday" or name)',
      '3 staggered backlit white fluted cylinder pedestals with purple floral arrangements',
      'Large metallic silver foil number balloon ("1" or custom age) trimmed with fairy lights & lantern candles',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-4', 'addon-2', 'addon-3', 'addon-5'],
  },
  {
    id: 'bday-3',
    categoryId: 'birthday-celebration',
    categoryTitle: 'Birthday Celebration',
    title: 'Blush, Ivory & Chrome Gold Milestone Trio Arch',
    image: '/images/hero-birthday-celebration.jpg',
    basePrice: 12500,
    priceNote: 'Includes 3 custom arched panels, metallic gold plinths & florals',
    shortSummary: 'Three backlit blush-beige arched panels with custom birthday message, rose-gold & cream balloon arch, pampas sprays & 5 mirror gold pedestals.',
    fullDescription:
      'A chic luxury adult milestone birthday stage built from three seamless matte blush-pink arched panels rimmed with warm LED halo backlighting and custom gold vinyl calligraphy. Cascading dramatically across the panels is an asymmetric organic balloon garland mixing matte mauve, creamy ivory, and giant champagne-gold chrome balloons accented with fresh peach-rose floral clusters and feathery pampas grass. In front stand five mirrored and fluted gold cylindrical cake plinths crowned with luxury rose-and-hydrangea arrangements.',
    includedItems: [
      '3 custom-painted pastel blush arched backdrop boards with LED perimeter backlighting',
      'Personalized gold vinyl celebration lettering (customizable name & milestone age)',
      'Full organic balloon arch in dusty rose, pearl ivory & giant chrome champagne-gold orbs',
      '5 luxury mirror-gold & fluted cylindrical cake/floral pedestals',
      'Fresh rose, hydrangea, and pampas grass floral arrangements in gold urns',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-5', 'addon-4', 'addon-2', 'addon-1'],
  },
  {
    id: 'bday-4',
    categoryId: 'birthday-celebration',
    categoryTitle: 'Birthday Celebration',
    title: 'Boho Sage & Peach Garden Picnic Birthday',
    image: '/images/birthday-celebration-2.jpg',
    basePrice: 9500,
    priceNote: 'Outdoor garden low picnic table, woven poufs & boho balloon arch',
    shortSummary: 'Boho sage-green & peach balloon arch with eucalyptus, "Happy Birthday" wooden script, low wooden picnic table, woven poufs & paper lanterns.',
    fullDescription:
      'An effortless outdoor garden birthday setup with earthy boho charm. Anchored by a matte sage-green, muted peach, and cream organic balloon arch laced with fresh eucalyptus branches and a script "Happy Birthday" banner, the lawn hosts a low rustic wooden picnic table set on layered fringed Moroccan rugs. Surrounded by cream woven poufs and linen floor cushions, the table shines with amber glassware, tapered candles, wildflower bouquets, and an outdoor drinks cart beneath warm paper lanterns.',
    includedItems: [
      'Free-standing organic balloon hoop arch in sage green, soft peach, buttercream & eucalyptus',
      'Low solid-wood boho picnic table on layered patterned & fringed outdoor carpets',
      '8+ plush fringed floor cushions and woven macrame poufs for relaxed garden seating',
      'Table runner, wildflower pastel centerpieces, taper candle holders, plates & amber goblets',
      'Styled bar/cake trolley cart with "BIRTHDAY" bunting, chalkboard & warm overhead string lanterns',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-1', 'addon-5', 'addon-19', 'addon-22'],
  },
  {
    id: 'bday-5',
    categoryId: 'birthday-celebration',
    categoryTitle: 'Birthday Celebration',
    title: 'Black & Metallic Gold Marquee Milestone Stage',
    image: '/images/birthday-celebration-3.jpg',
    basePrice: 11000,
    priceNote: 'Available with custom milestone numbers ("18", "25", "30", "50")',
    shortSummary: 'Matte black circular panel with custom gold title, black-white-gold balloon arch, 3 mirror-gold cake plinths & 4ft lit marquee numbers.',
    fullDescription:
      'A sleek, high-energy evening lounge birthday setup designed for milestone 18th, 21st, 30th, or 50th parties. A dramatic matte-black circular backdrop printed with gold milestone lettering sits half-wrapped in a voluminous organic balloon garland of jet-black, crisp white, and mirror-gold chrome spheres, complemented by helium balloon bouquets. In the center stand three cylindrical mirror-gold plinths displaying a tiered gold-foil cake and dessert stands beside giant 4-foot warm-lit marquee milestone numbers.',
    includedItems: [
      '8ft matte black circular centerpiece wall with personalized golden typography',
      'Asymmetric organic balloon garland in jet black, white & giant chrome-gold balloons',
      '2 standing helium balloon clusters in coordinated black, white & chrome gold',
      '3 graduated mirror-gold cylindrical pedestals for main cake & cupcake stands',
      'Giant 4ft warm-white illuminated marquee milestone numbers (e.g. "30", "25", "50")',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-2', 'addon-5', 'addon-4', 'addon-20'],
  },
  {
    id: 'bday-6',
    categoryId: 'birthday-celebration',
    categoryTitle: 'Birthday Celebration',
    title: 'Essential Home & Ceiling Balloon Package',
    image: '/images/birthday-celebration.jpg',
    basePrice: 1500,
    priceNote: 'Budget-friendly home ceiling & ribbon balloon celebration setup',
    shortSummary: '50+ vibrant multicolored helium-look ceiling balloons with long curling ribbons—perfect for living rooms and surprise home wakes.',
    fullDescription:
      'Our classic affordable birthday balloon ceiling package ideal for quick bedroom surprises, home living room celebrations, and office desk makeovers across Navi Mumbai. Includes assorted glossy latex ceiling balloons in jewel tones of teal, magenta, sunny yellow, sky blue, and orange paired with flowing curling ribbons, Happy Birthday banner, and table centerpiece styling.',
    includedItems: [
      '50 assorted colorful glossy ceiling balloons with flowing satin curling ribbons',
      'Printed/cardstock "Happy Birthday" wall banner & matching ribbon streamers',
      'Cake table decorative styling & full on-site home installation',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-1', 'addon-2', 'addon-3', 'addon-4'],
  },

  // =========================================================================
  // 6. SUCCESS PARTY (3 images)
  // =========================================================================
  {
    id: 'succ-1',
    categoryId: 'success-party',
    categoryTitle: 'Success Party',
    title: 'Executive Milestone Banquet & Floral Table',
    image: '/images/success-party-1.jpg',
    basePrice: 9500,
    priceNote: 'Includes table styling, florals & fine dining centerpiece setup',
    shortSummary: 'Sophisticated success dinner table dressed in fine crystal glassware, bright saffron-rose & pink-lily floral centerpiece and crisp white napkins.',
    fullDescription:
      'A refined celebration dining arrangement crafted for business breakthroughs, promotions, graduation dinners, and VIP success luncheons. Polished long wooden tables are styled with lush vibrant centerpieces of sunny yellow roses, coral dahlias, and pink lilies woven alongside fresh greenery runners, fine crystal stemware, crisp white folded napkins, and gleaming tableware for an upscale toast experience.',
    includedItems: [
      'Fresh vibrant floral table runners featuring yellow roses, lilies & exotic seasonal stems',
      'Crisp fine dining place settings with white cloth napkins, glassware & cutlery arrangement',
      'Upholstered velvet-and-gold banquet dining chairs styling',
      'Dedicated welcome & cake/award display table accent',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-20', 'addon-22', 'addon-17', 'addon-5'],
  },
  {
    id: 'succ-2',
    categoryId: 'success-party',
    categoryTitle: 'Success Party',
    title: 'Grand Confetti Finale & Spotlit Achievement Stage',
    image: '/images/success-party-2.jpg',
    basePrice: 16500,
    priceNote: 'Includes stage lighting rig, atmospheric fog & silver confetti cannons',
    shortSummary: 'High-impact celebratory evening stage with dramatic blinding array spotlights, dense silver confetti blizzards & dual projection side framing.',
    fullDescription:
      'Built for major company milestones, annual award nights, product launches, and championship victory celebrations. High-powered synchronized stage backlights slice through theatrical haze while electric multi-shot silver metallic confetti cannons rain shimmer over cheering attendees, supported by coordinated truss audio/visual framing.',
    includedItems: [
      'Overhead truss concert-style warm & cool array stage lighting rig',
      'High-output electric silver metallic confetti cannons for the milestone reveal moment',
      'Atmospheric stage hazer/fog effect for sharp light-beam definition',
      'Side visual/branding frame mounts & celebration sound sync coordination',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-21', 'addon-20', 'addon-19', 'addon-5'],
  },
  {
    id: 'succ-3',
    categoryId: 'success-party',
    categoryTitle: 'Success Party',
    title: 'Electric Blue & Gold Celebration Confetti Gala',
    image: '/images/success-party-3.jpg',
    basePrice: 14500,
    priceNote: 'Includes cold lighting wash, high-altitude confetti blast & stage effects',
    shortSummary: 'Cool cyan & deep-navy celebration beam washes paired with sweeping mid-air ticker-tape confetti showers and celebratory crowd lighting.',
    fullDescription:
      'An exhilarating celebratory atmosphere crafted for youth victory bashes, startup launches, and milestone achievement parties. Sweeping cobalt and icy cyan intelligent beam fixtures illuminate a dense canopy of fluttering metallic and paper confetti sheets cascading from upper stage blowers across the entire dance and awards floor.',
    includedItems: [
      'Programmable cyan, royal blue & gold intelligent beam uplighting wash',
      'High-capacity continuous confetti blower machines releasing gold & silver streamers',
      'Stage truss rigging and milestone backdrop spotlighting',
      'Optional cold pyro sparkler cues for award/trophy handover',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-21', 'addon-20', 'addon-5', 'addon-17'],
  },

  // =========================================================================
  // 7. GENDER REVEAL (7 uploaded images only)
  // =========================================================================
  {
    id: 'gr-1',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Illuminated "Boy or Girl" Marquee Question Stage',
    image: '/images/gender-reveal-marquee-question.jpg',
    basePrice: 11500,
    priceNote: 'Includes backlit "?" marquee, lit BOY/GIRL letters & 4 floral plinths',
    shortSummary: 'Split powder-blue & pastel-pink sheer curtains with fairy lights, giant lit "?" marquee, glowing "BOY" & "GIRL" letters & 4 floral pedestals.',
    fullDescription:
      'A dazzling indoor Gender Reveal centerpiece featuring crisp split-color sheer drapery—icy powder blue on the left and warm rose pink on the right—backlit by vertical fairy light curtains and topped with a personalized "Gender Reveal" heart banner. Centered stands a towering warm-bulb illuminated marquee "?" question mark flanked by blue-lit "BOY" and pink-lit "GIRL" floor marquee letters, four white square floral pedestals with pastel rose bowls, twin heart-topped balloon columns, and helium side bouquets.',
    includedItems: [
      'Split blue & pink sheer chiffon curtain wall with vertical warm fairy light curtains',
      'Top personalized "Gender Reveal" calligraphy banner with heart motifs',
      'Giant 5ft warm-lit "?" question mark marquee centered behind white "BOY" (blue) & "GIRL" (pink) lit letters',
      '4 staggered white square pedestals crowned with pastel rose-and-hydrangea arrangements',
      'Twin blue & pink balloon columns crowned with white/blush heart foil balloons + 2 side helium clusters',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-5', 'addon-1', 'addon-19', 'addon-21'],
  },
  {
    id: 'gr-2',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Garden Gold Hoop Neon "Boy or Girl?" & Teddy Bears',
    image: '/images/gender-reveal-boy-girl-neon-garden.jpg',
    basePrice: 10500,
    priceNote: 'Includes gold hoop, glowing footprint neon signs & twin plush bears',
    shortSummary: 'Lush outdoor circular gold arch with blue, pink & chrome gold balloons, "Boy or Girl?" neon sign with lit footprints, 2 giant teddies & lanterns.',
    fullDescription:
      'An enchanting twilight garden Gender Reveal backdrop framed by a large circular golden arch dressed along the upper crest with pink-and-cream floral sprays and sweeping left down through an organic balloon garland of baby blue, pastel pink, crisp white, and shiny chrome-gold balloons. Inside glows a bright "Boy or Girl?" neon sign underlined by twin neon blue and pink baby footprint lights, framed below by a fluffy cream shag rug, two sitting giant teddy bears wearing blue & pink satin bows, rustic white crates, and glowing gold candle lanterns.',
    includedItems: [
      'Oversized circular gold metal arch frame with top peach/pink floral swag',
      'Organic left-sweeping balloon garland in baby blue, pastel pink, white & chrome gold',
      'Glowing cursive "Boy or Girl?" neon sign paired with blue & pink neon baby footprints',
      '2 oversized sitting plush teddy bears wearing blue and pink satin bow ties',
      'Cream faux-fur area rug, white wooden display crates & 4 golden glass pillar-candle lanterns',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-5', 'addon-22', 'addon-19', 'addon-21'],
  },
  {
    id: 'gr-3',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Outdoor Sheer Curtain, Paper Fans & Cake Table Reveal',
    image: '/images/gender-reveal-cake-table-arch.jpg',
    basePrice: 9500,
    priceNote: 'Includes circular hoop, marble cake table, fans & crate lanterns',
    shortSummary: 'Circular gold frame over backlit white sheer drapes with pastel blue/pink/gold balloons, paper fans, acrylic gold lettering & two-tone reveal cake.',
    fullDescription:
      'A charming garden daytime Gender Reveal setup featuring a large gold hoop draped with sheer white fairy-lit curtains, accented along the sides with clusters of pastel pink, powder blue, pearl white, and metallic gold balloons plus blush floral greenery. In the center hangs golden script "Boy or Girl?" lettering flanked by blue and pink baby footprint decals, scalloped paper rosettes, and a white marble-top wire-gold cake table displaying a pastel pink-and-blue ombre reveal cake flanked by rustic crates and candle lanterns.',
    includedItems: [
      'Large gold hoop backdrop with sheer white fairy-light curtain & floral corner garland',
      'Left blue/gold & right pink/gold organic balloon arches on the circular frame',
      'Gold acrylic "Boy or Girl?" backdrop script with pink & blue footprint decals & paper fans',
      'Gold wire geometric pedestal table with marble top, scalloped gold cake stand & dessert vases',
      '2 rustic wooden crates holding glass lanterns, woven floor rug & fresh mixed floral vases',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-5', 'addon-1', 'addon-8', 'addon-22'],
  },
  {
    id: 'gr-4',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Split Drape Arch, Lit "BABY" Blocks & Plush Bears',
    image: '/images/gender-reveal-teddy-baby-blocks.jpg',
    basePrice: 8800,
    priceNote: 'Complete indoor setup with 4 illuminated BABY blocks & twin bears',
    shortSummary: 'Sky-blue & blush-pink fabric arch over fairy-lit curtain with circular "Boy or Girl?" footprint disc, pink/blue/gold balloon column, 2 teddies & lit BABY boxes.',
    fullDescription:
      'An adorable indoor Gender Reveal photo corner combining sweeping sky-blue and rose-pink chiffon fabric drapes across a gold arch frame filled with warm fairy light curtains and a right-side pastel rose floral swag. At center hangs a round "Boy or Girl?" disc printed with blue and pink footprints, anchored at floor level by 4 illuminated square white "BABY" letter cubes, a left column of pink, blue, and chrome-gold balloons, and two giant cuddly teddy bears wearing matching blue and pink ribbon bows.',
    includedItems: [
      'Arched sky-blue & blush-pink chiffon canopy drapes over warm beige fairy-light curtains',
      'Right-arch fresh rose & baby’s breath floral spray + left vertical pink, blue & chrome-gold balloon pillar',
      'Central round "Boy or Girl?" board featuring pink & blue baby footprint artwork',
      '4 glowing illuminated "B-A-B-Y" transparent display cube blocks',
      '2 giant plush teddy bears seated on either side with blue & pink satin ribbon bows',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-1', 'addon-5', 'addon-19', 'addon-3'],
  },
  {
    id: 'gr-5',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Garden Balloon Hoop & Pop-Question Reveal Stage',
    image: '/images/gender-reveal-neon-balloon-hoop.jpg',
    basePrice: 8500,
    priceNote: 'Includes 3ft black "?" confetti reveal balloon & lit BABY stack',
    shortSummary: 'Open-air split blue & pink balloon circular hoop with glowing "Gender Reveal" neon sign, giant black "?" pop balloon, stacked BABY boxes & teddy.',
    fullDescription:
      'Built around the exciting pin-pop reveal moment, this outdoor lawn hoop frames a split sky-blue and bubblegum-pink balloon arch anchored by a giant 3-foot matte-black "?" question-mark reveal balloon ready to burst with pink or blue confetti! Inside glows a bright "Gender Reveal" neon sign above a plush white teddy bear, a tall gold centerpiece floral vase, and a stacked column of illuminated transparent "B-A-B-Y" boxes filled with blue and pink mini balloons.',
    includedItems: [
      'Full circular outdoor hoop dressed half in sky-blue & half in pastel-pink balloons',
      'Glowing cursive "Gender Reveal" neon sign with twin neon heart icons',
      'Giant matte-black 3ft "?" confetti-filled pin-pop reveal balloon',
      'Stacked tower of 4 illuminated transparent "BABY" cube boxes filled with pink & blue balloons',
      'Sitting white teddy bear, tall brushed-gold trumpet vase with roses & side flower basket',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-5', 'addon-1', 'addon-21', 'addon-19'],
  },
  {
    id: 'gr-6',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Hot Air Balloon & Illuminated Cloud Dream Reveal',
    image: '/images/gender-reveal-hot-air-balloon.jpg',
    basePrice: 13500,
    priceNote: 'Signature indoor 3D hot air balloon centerpiece & glowing clouds',
    shortSummary: 'Split blue-pink-white sculptural hot air balloon suspended above wicker basket, glowing 3D floor clouds, "Boy" & "Girl" cloud boards & balloon clusters.',
    fullDescription:
      'A whimsical "Up & Away" storybook Gender Reveal installation featuring a tall pastel pink, powder blue, and white striped hot air balloon centerpiece linked by glowing fairy light ropes to a rustic woven passenger basket. Floating on both sides are matte cloud-shaped balloon clusters and miniature striped balloon accents, while the floor showcases oversized illuminated glowing 3D clouds framing "Boy" (blue footprint) and "Girl" (pink footprint) cloud standee boards.',
    includedItems: [
      'Large 3D striped pastel blue, pink & ivory hot air balloon prop with woven wicker basket',
      'Warm fairy light rope rigging illuminating the basket & balloon rig + secondary mini hot-air accent',
      '4 matte white & powder-blue organic cloud balloon clusters suspended on left and right',
      '4 sculptural warm-illuminated 3D floor cloud lamps',
      'Twin die-cut cloud standee signs reading "Boy" (blue footprint) & "Girl" (pink footprint)',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-5', 'addon-19', 'addon-21', 'addon-1'],
  },
  {
    id: 'gr-7',
    categoryId: 'gender-reveal',
    categoryTitle: 'Gender Reveal',
    title: 'Twin Baby Elephants & Wooden Hoop Garden Reveal',
    image: '/images/gender-reveal-elephant-wood-arch.jpg',
    basePrice: 9200,
    priceNote: 'Includes rustic wood "Boy or Girl?" medallion, 2 elephant cutouts & lanterns',
    shortSummary: 'Lush rustic patio blue & pink balloon hoop over wood-slat wall with carved wooden "Boy or Girl?" sign, 2 cute elephant standees & candle lanterns.',
    fullDescription:
      'An irresistible storybook animal-theme Gender Reveal backdrop staged against rustic timber fencing and greenery. A round frame combines puffy sky-blue and petal-pink organic balloons laced with delicate floral stems around a custom round wood-grain "Boy or Girl?" medallion. Standing neatly at the base are two life-sized cute baby elephant wooden cutouts—one wearing a blue bow and bow-tie, the other wearing a pink bow-tie—framed on a stone floor by vintage wooden candle lanterns nestled in foliage.',
    includedItems: [
      'Golden circular frame half-dressed in powder blue & pastel pink balloons with floral accents',
      'Rustic round timber-look center disc hand-lettered with "Boy or Girl?" typography',
      '2 custom life-sized cute grey baby elephant wooden cutouts (blue bow boy & pink bow girl)',
      '4 vintage cream wooden & brass candle lanterns arranged with fresh greenery clusters',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-22', 'addon-5', 'addon-1', 'addon-17'],
  },

  // =========================================================================
  // 8. FAMILY FUNCTIONS (3 images)
  // =========================================================================
  {
    id: 'fam-1',
    categoryId: 'family-functions',
    categoryTitle: 'Family Functions',
    title: 'Grand Milestone Anniversary & Banquet Gala',
    image: '/images/family-functions-2.jpg',
    basePrice: 26000,
    priceNote: 'Full hall banquet floral stage, tall orchid centerpieces & Chiavari seating',
    shortSummary: 'Ballroom milestone celebration with tall glass orchid & hydrangea table centerpieces, warm candlelight, gold Chiavari chairs & draped floral stage.',
    fullDescription:
      'Tailored for silver and golden wedding anniversaries, 50th/60th birthday family banquets, and formal family reunions. Guests gather around crisp ivory round banquet tables adorned with towering flared glass centerpieces overflowing with white Phalaenopsis orchids, hydrangeas, blush roses, and eucalyptus alongside golden charger plates, gold Chiavari chairs, and glowing votive candles, facing a champagne-draped illuminated floral stage.',
    includedItems: [
      'Tall luxury flared crystal-vase floral centerpieces (white orchids, hydrangeas & blush roses)',
      'Golden charger plates, ivory satin tablecloths, linen napkins & gold Chiavari dining chairs',
      'Assorted warm votive glass candle holders lighting every guest table',
      'Main draped champagne curtain stage with fairy lights, dual floral arches & milestone sign',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-22', 'addon-17', 'addon-19'],
  },
  {
    id: 'fam-2',
    categoryId: 'family-functions',
    categoryTitle: 'Family Functions',
    title: 'Intimate Family Dining & Floral Table Setup',
    image: '/images/family-functions.jpg',
    basePrice: 5500,
    priceNote: 'Home or private restaurant family gathering table decor',
    shortSummary: 'Refined family celebration dining table with fresh yellow-rose, coral & pink-lily centerpiece arrangement, crystal stemware & gold banquet seating.',
    fullDescription:
      'Warm and inviting family table styling suited for Griha Pravesh feasts, intimate family anniversaries, retirement lunches, or Namkaran gatherings. Features a lively low centerpiece brimming with sunny yellow roses, pink lilies, red blooms, and lush greens running down the center of the table, accented with crystal goblets, clean white folded napkins, and upholstered formal chairs.',
    includedItems: [
      'Low lush floral table centerpiece of yellow roses, lilies, vibrant accents & ferns',
      'Coordinated crisp table place settings with crystal water/beverage stemware & folded napkins',
      'Up to 10-12 family dining table seat settings arranged cleanly',
    ],
    addonCategoryFocus: 'flowers',
    recommendedAddonIds: ['addon-8', 'addon-17', 'addon-22', 'addon-9'],
  },
  {
    id: 'fam-3',
    categoryId: 'family-functions',
    categoryTitle: 'Family Functions',
    title: 'Heritage Village Courtyard Celebration',
    image: '/images/hero-village-theme.jpg',
    basePrice: 19500,
    priceNote: 'Authentic traditional village courtyard & marigold pavilion styling',
    shortSummary: 'Carved wooden pavilion dressed in marigold & temple bell festoons, painted clay pots, brass lotus urli, hanging lanterns & colorful gadda lounge.',
    fullDescription:
      'A rich cultural village-theme courtyard setup bringing authentic Indian warmth to Griha Pravesh ceremonies, Poojas, Haldi, or heritage family milestones. A carved heritage wooden pavilion is hung with layered yellow-and-orange marigold swags and brass temple bells, framed by suspended wrought-iron lanterns, a grand hammered brass lotus urli overflowing with pink lotuses, painted terracotta pots, brass oil lamps, and a colorful floor gadda lounge with embroidered ethnic bolsters.',
    includedItems: [
      'Heritage pavilion canopy draped with heavy yellow & saffron marigold garlands and brass bells',
      '1 large hammered brass urli brimming with pink lotuses, marigolds & floating rose petals',
      'Traditional colorful gadda floor seating lounge with ethnic mirror-work cushions & bolsters',
      'Hand-painted terracotta kalash pots, standing brass oil lamps & suspended antique lanterns',
      'Carved wooden seating chairs & ceremonial floor mats',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-10', 'addon-7', 'addon-18', 'addon-14'],
  },

  // =========================================================================
  // 9. PRIVATE FUNCTIONS (8 images)
  // =========================================================================
  {
    id: 'priv-1',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Illuminated Crescent Moon Floral Arch',
    image: '/images/private-crescent-moon-floral.jpg',
    basePrice: 9500,
    priceNote: 'Magical outdoor night lawn romantic photo & proposal centerpiece',
    shortSummary: 'Glowing lattice crescent moon arch adorned with pink hydrangeas, blush roses & fairy lights, flanked by white floral ladder & glass candles.',
    fullDescription:
      'An unforgettable fairytale evening installation in a private garden lawn—perfect for surprise proposals, milestone birthdays, or romantic anniversaries. A giant sculpted crescent moon wired with shimmering warm fairy lights blooms up its curve with lush pink hydrangeas, cream dahlias, and blush roses. Set beneath fairy-lit garden trees, the lawn features clear glass hurricane pillar candles, clustered rose beds, and a crisp white wooden ladder topped with a fresh floral arrangement.',
    includedItems: [
      '7ft sculptural crescent moon arch interwoven with glowing warm-white LED fairy light lattice',
      'Abundant cascading pastel pink, coral & white floral arrangement along the crescent curve',
      'White wooden display ladder topped with a fresh rose & hydrangea bouquet',
      '6+ glass hurricane candle holders with warm LED pillar candles + matching lawn flower clusters',
      'Overhead tree fairy light string wraps for cozy garden ambience',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-22', 'addon-13', 'addon-11', 'addon-19'],
  },
  {
    id: 'priv-2',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: '"Better Together" Crimson & Gold Balloon Ring',
    image: '/images/private-better-together-arch.jpg',
    basePrice: 7800,
    priceNote: 'Includes circular balloon arch, glowing "Better Together" neon & lanterns',
    shortSummary: 'Outdoor circular arch of crimson, pearl-white, chrome-silver & gold heart balloons over fairy-lit drapes, "Better Together" neon & filigree lanterns.',
    fullDescription:
      'A bold, romantic night lawn setup celebrating couples, anniversaries, and engagement toasts. A full circular frame explodes in layered red, pearl white, metallic silver, and chrome-gold heart foil balloons flecked with white daisies. Through parted ivory sheer curtains glows a vibrant "Better Together" neon sign with a pink heart over fairy light curtains, flanked on the grass by gold geometric floral stands, white Moroccan candle lanterns, hurricane candles, and a soft faux-fur rug.',
    includedItems: [
      '7ft circular balloon arch in deep crimson red, pearl white, chrome silver & gold heart foils',
      'Sheer white backdrop drapes with vertical warm-white fairy light string curtain',
      'Glowing warm-white "Better Together" neon script with pink neon heart emblem',
      '2 tall gold wire pedestal stands displaying lush red-and-white rose bouquets',
      '4 white Moroccan filigree & glass pillar candle lanterns + soft white faux-fur photo rug',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-13', 'addon-22', 'addon-5', 'addon-11'],
  },
  {
    id: 'priv-3',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Intimate Indoor Anniversary Floral Ring Lounge',
    image: '/images/private-anniversary-floral-ring.jpg',
    basePrice: 8200,
    priceNote: 'Indoor apartment / villa living room full anniversary makeover',
    shortSummary: 'Red & ivory floral ring arch framing "Happy Anniversary" neon, crimson quilted loveseat, rose-petal candle table & wooden photo memory easel.',
    fullDescription:
      'Designed specifically to transform a private living room or boutique villa suite into a romantic anniversary sanctuary. A thick circular arch of deep red roses and white chrysanthemums frames a glowing "Happy Anniversary" heart neon over fairy-lit sheer beige curtains. Below sits a crimson velvet-quilted seating bench facing a wire-gold coffee table sparkling with glass pillar candles and dense scattered red rose petals, alongside red-and-white helium balloons and a wooden photo-memory easel board.',
    includedItems: [
      'Large indoor circular ring tightly arranged with crimson roses, white blooms & greenery',
      'Glowing "Happy Anniversary ❤️" neon sign over beige sheer fairy-light curtain backdrop',
      'Crimson quilted bench styling with matching velvet cushions & rose petal scatter on floor',
      'Gold wire-cage coffee table dressed with cylinder candles & fresh floral centerpiece',
      'Wooden tripod easel photo-memory gallery board wrapped in fairy lights + helium balloon clusters',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-11', 'addon-17', 'addon-22', 'addon-19'],
  },
  {
    id: 'priv-4',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Twilight Terrace Half-Red & Ivory Heart Balloon Arch',
    image: '/images/private-heart-balloon-terrace.jpg',
    basePrice: 7500,
    priceNote: 'Split heart balloon arch over sunset terrace with floral sprays & neon',
    shortSummary: 'Giant split white-and-crimson heart balloon arch with red foil hearts, fresh rose sprays, custom neon sign & white Moroccan terrace lanterns.',
    fullDescription:
      'A breathtaking rooftop terrace or mountain-deck celebration backdrop overlooking the evening sky. Crafted as a giant heart silhouette split cleanly between glowing pearl-white balloons and glossy burgundy-crimson balloons dotted with chrome red heart foils and two rich bouquets of red roses and white lilies. Centered inside glows a floating neon message ("Happy Birthday" or custom anniversary/proposal neon) over vertical fairy lights, flanked by white candle lanterns and brass rose urns.',
    includedItems: [
      'Monumental split pearl-white & deep-red heart-shaped balloon arch with red heart foil balloons',
      '2 asymmetrical corner sprays of fresh crimson roses & crisp white lilies',
      'Suspended warm fairy light curtain framing custom neon signage ("Happy Birthday" / Custom)',
      'Gold console corner stand with birdcage decor + 3 white Moroccan candle lanterns & rose urns',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-4', 'addon-13', 'addon-22', 'addon-11'],
  },
  {
    id: 'priv-5',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Red Carpet Canopy, Balloon Heart & Personalized Marquee',
    image: '/images/private-red-carpet-marquee.jpg',
    basePrice: 9800,
    priceNote: 'Includes full canopy tent, custom lit name letters & balloon heart',
    shortSummary: 'Fairy-lit white canopy tent over red carpet with giant red balloon heart wall, neon sign, fluted cake plinths & lit custom name/number marquee.',
    fullDescription:
      'A VIP private courtyard party pavilion combining dramatic red carpet styling with glowing evening lights. Twin white sheer canopy drapes lined with hanging photo memories and cascading fairy light curtains frame a focal backdrop featuring a full heart wall of scarlet balloons centered with glowing neon signage. At the center stand three white fluted pedestals displaying the cake and rose candles alongside custom lit marquee age numbers and bold illuminated name letters framed by golden birdcage lanterns.',
    includedItems: [
      'Canopy tent dressed in sheer white drapes, corner red/gold balloon clusters & vertical fairy light curtains',
      'Full 6ft matte-scarlet heart balloon wall centerpiece with glowing cursive neon sign',
      '3 graduated white fluted plinth pedestals for cake & candles on a rich red carpet runner',
      'Personalized illuminated marquee name letters & age number lights + hanging polaroid photo drops',
      '2 ornate golden birdcage candle props framing the centerpiece',
    ],
    addonCategoryFocus: 'balloons',
    recommendedAddonIds: ['addon-3', 'addon-2', 'addon-4', 'addon-21'],
  },
  {
    id: 'priv-6',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Coastal Sunset Pergola Candlelit Dinner',
    image: '/images/hero-private-functions.jpg',
    basePrice: 12000,
    priceNote: 'Luxury pergola dining for two or an intimate small group',
    shortSummary: 'Open wooden pergola with flowing cream drapes, Edison drop bulbs, pastel rose header & oak candlelit dinner table with hurricane candles.',
    fullDescription:
      'An intimate open-air sunset dining experience styled beneath a warm cedar pergola framed with flowing ivory tie-back curtains and fairy light strings. Hanging warm filament Edison bulbs illuminate a lush overhead rose garland directly above a rustic oak dining table laid with linen runner, tall hurricane cylinder candles, pastel blush-and-peach rose centerpieces, fine wine glasses, and rattan floor lanterns.',
    includedItems: [
      'Wooden pergola framing with 4 flowing cream sheer tie-back corner drapes',
      'Overhead mixed pastel rose & greenery beam garland with warm dangling Edison bulbs',
      'Styled oak dinner table with linen runner, 6+ tall glass cylinder pillar candles & glassware',
      '2 fresh blush & peach rose table centerpieces + cushioned wooden armchairs & rattan lanterns',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-22', 'addon-11', 'addon-19', 'addon-8'],
  },
  {
    id: 'priv-7',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Glasshouse Conservatory Candlelit Private Banquet',
    image: '/images/private-functions-2.jpg',
    basePrice: 16000,
    priceNote: 'Evening botanical glasshouse long-table banquet for private groups',
    shortSummary: 'Candlelit wooden banquet table inside a fairy-lit glasshouse featuring lush white rose & eucalyptus runner, Edison cluster chandelier & pillar candles.',
    fullDescription:
      'An intimate fine-dining experience crafted inside a twilight botanical conservatory. Overhead hang fairy light webs and a cluster of warm Edison filament bulbs suspended inside a lush greenery chandelier above a long timber dining table. Running the full length of the table sits a continuous dense bed of creamy white ranunculus, roses, and silver eucalyptus alternating with glowing hurricane pillar candles, linen-draped fine plate settings, and crystal stemware.',
    includedItems: [
      'Full-length fresh eucalyptus, white rose & ranunculus table centerpiece garland',
      'Suspended botanical floral & Edison filament bulb cluster chandelier + ceiling fairy lights',
      '20+ glowing tall glass cylinder pillar candles & mercury glass votives down the center',
      'Formal timber dining table place settings with linen napkins, gold flatware & crystal goblets',
    ],
    addonCategoryFocus: 'lighting',
    recommendedAddonIds: ['addon-22', 'addon-8', 'addon-19', 'addon-20'],
  },
  {
    id: 'priv-8',
    categoryId: 'private-functions',
    categoryTitle: 'Private Functions',
    title: 'Cliffside "MARRY ME" Neon & Rose Petal Proposal',
    image: '/images/private-functions.jpg',
    basePrice: 8500,
    priceNote: 'Confidential private proposal setup with heart neon & petal aisle',
    shortSummary: 'Glowing heart "MARRY ME" neon framed by tall red & pearl-white balloon towers, red rose petal pathway bordered by cylinder candles & intimate table for 2.',
    fullDescription:
      'Crafted exclusively for surprise romantic proposals and intimate vows for two. A shimmering pathway scattered thickly with fresh crimson rose petals and lined symmetrically by dozens of glowing glass cylinder candles leads guests onto an area rug topped with a round white tablecloth setting for two—complete with red roses, wine glasses, and dark velvet armchairs. Behind stands a glowing warm-white heart "MARRY ME" neon frame flanked symmetrically by twin floating bouquets of chrome-red and pearl-white helium balloons under overhead café string lights.',
    includedItems: [
      'Glowing warm-white heart frame containing "MARRY ME" neon signage',
      '2 tall helium-look floating balloon towers in metallic crimson red & pearl white',
      'Fresh red rose petal runway bordered by 24+ glowing glass cylinder pillar candles',
      'Intimate round table for two with white linen, red rose bouquet & 2 plush velvet armchairs',
      'Overhead warm café festoon string lights framing the celebration deck',
    ],
    addonCategoryFocus: 'props',
    recommendedAddonIds: ['addon-13', 'addon-11', 'addon-22', 'addon-21'],
  },
];

export function getCategoryPamphlets(categoryId: string): DecorationPamphlet[] {
  return DECORATION_PAMPHLETS.filter((item) => item.categoryId === categoryId);
}

export function getCategoryImages(categoryId: ServiceCategoryId): string[] {
  return DECORATION_PAMPHLETS.filter((item) => item.categoryId === categoryId).map((item) => item.image);
}

export function findPamphletByImageUrl(imageUrl: string): DecorationPamphlet | undefined {
  return DECORATION_PAMPHLETS.find((item) => item.image === imageUrl);
}

export interface CategorySummaryCard {
  categoryId: ServiceCategoryId;
  galleryKey: string;
  title: string;
  tagline: string;
  coverImage: string;
  count: number;
  startingPrice: number;
}

const SERVICE_TO_GALLERY_KEY: Record<ServiceCategoryId, string> = {
  'ring-ceremony': 'engagement',
  'haldi-ceremony': 'haldi',
  'mandap-decoration': 'mandap',
  'wedding-decoration': 'wedding',
  'birthday-celebration': 'birthday',
  'success-party': 'success',
  'gender-reveal': 'gender-reveal',
  'family-functions': 'family',
  'private-functions': 'private',
};

export function getAllCategorySummaries(): CategorySummaryCard[] {
  return (Object.keys(CATEGORY_METADATA) as ServiceCategoryId[]).map((catId) => {
    const meta = CATEGORY_METADATA[catId];
    const items = getCategoryPamphlets(catId);
    const minPrice = items.length > 0 ? Math.min(...items.map((i) => i.basePrice)) : 0;
    return {
      categoryId: catId,
      galleryKey: SERVICE_TO_GALLERY_KEY[catId],
      title: meta.title,
      tagline: meta.tagline,
      coverImage: items[0]?.image || '',
      count: items.length,
      startingPrice: minPrice,
    };
  });
}
