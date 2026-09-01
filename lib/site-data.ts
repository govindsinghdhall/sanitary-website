export const businessInfo = {
  name: 'One Click Enterprises',
  tagline: 'Premium Tiles & Sanitaryware at the Right Price',
  description:
    'Discover a wide range of tiles, sanitaryware, granite and home finishing products at One Click Enterprises, Jabalpur. Quality products, attractive designs and competitive prices for homes, offices and commercial spaces.',
  shortDescription:
    'Tiles • Sanitaryware • Granite • Home Finishing Products',
  address: {
    line1: '1405/C, Behind Sangam Book Depot',
    line2: 'In Front of Kotak Mahindra Bank',
    line3: 'Gorakhpur, Jabalpur',
    line4: 'Madhya Pradesh 482001',
    full: '1405/C, Behind Sangam Book Depot, In Front of Kotak Mahindra Bank, Gorakhpur, Jabalpur, Madhya Pradesh 482001, India',
    city: 'Jabalpur',
    state: 'Madhya Pradesh',
    pincode: '482001',
    country: 'India',
  },
  phone: '+91 93033 03909',
  phoneRaw: '+919303303909',
  whatsapp: '919303303909',
  whatsappMessage:
    'Hello One Click Enterprises, I would like to enquire about your tiles and sanitaryware products.',
  mapsQuery: 'One Click Enterprises, Gorakhpur, Jabalpur, Madhya Pradesh 482001',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=One+Click+Enterprises+Gorakhpur+Jabalpur+Madhya+Pradesh+482001',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=One+Click+Enterprises+Gorakhpur+Jabalpur+Madhya+Pradesh+482001',
  url: 'https://oneclickenterprises.com',
  email: '',
  established: '',
};

export const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(businessInfo.whatsappMessage)}`;
export const telUrl = `tel:${businessInfo.phoneRaw}`;
export const mapsUrl = businessInfo.mapsUrl;
export const mapsDirectionsUrl = businessInfo.mapsDirectionsUrl;

export const productCategories = [
  {
    slug: 'floor-tiles',
    title: 'Floor Tiles',
    shortDesc: 'Durable and stylish floor tiles for every room.',
    description:
      'From marble finishes to stone textures, our floor tiles combine durability with elegant design for living rooms, kitchens, bathrooms and commercial spaces.',
    image:
      'https://images.pexels.com/photos/1652544/pexels-photo-1652544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Grid3x3',
  },
  {
    slug: 'wall-tiles',
    title: 'Wall Tiles',
    shortDesc: 'Transform your walls with premium finishes.',
    description:
      'Elevate your interiors with wall tiles designed for kitchens, bathrooms and living spaces — available in matt, glossy and textured finishes.',
    image:
      'https://images.pexels.com/photos/6436786/pexels-photo-6436786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'LayoutPanelTop',
  },
  {
    slug: 'bathroom-tiles',
    title: 'Bathroom Tiles',
    shortDesc: 'Anti-slip and moisture-resistant options.',
    description:
      'Create a serene bathroom retreat with our range of anti-slip, matt and glossy bathroom tiles designed for wet environments.',
    image:
      'https://images.pexels.com/photos/6587852/pexels-photo-6587852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Bath',
  },
  {
    slug: 'sanitaryware',
    title: 'Sanitaryware',
    shortDesc: 'Modern bathroom fixtures and accessories.',
    description:
      'Complete your bathroom with quality sanitaryware including wash basins, toilets, fixtures and accessories from trusted collections.',
    image:
      'https://images.pexels.com/photos/7031566/pexels-photo-7031566.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'ShowerHead',
  },
  {
    slug: 'granite',
    title: 'Granite',
    shortDesc: 'Natural granite for countertops and surfaces.',
    description:
      'Premium granite for kitchen countertops, stairs, flooring and architectural surfaces — combining natural beauty with lasting strength.',
    image:
      'https://images.pexels.com/photos/12700512/pexels-photo-12700512.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Mountain',
  },
  {
    slug: 'tile-adhesives',
    title: 'Tile Adhesives',
    shortDesc: 'Strong bonding solutions for installation.',
    description:
      'Reliable tile adhesives and bonding solutions that ensure long-lasting installation for both residential and commercial projects.',
    image:
      'https://images.pexels.com/photos/4249687/pexels-photo-4249687.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Layers',
  },
  {
    slug: 'metal-doors',
    title: 'Metal Doors',
    shortDesc: 'Secure and stylish metal door options.',
    description:
      'Durable metal doors that combine security with modern design — suitable for residential, office and commercial entrances.',
    image:
      'https://images.pexels.com/photos/194096/pexels-photo-194096.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'DoorOpen',
  },
];

export const tileFinishes = [
  {
    title: 'Marble Finish',
    description: 'Timeless elegance with natural veining patterns.',
    image:
      'https://images.pexels.com/photos/4705853/pexels-photo-4705853.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Matt Finish',
    description: 'Subtle, sophisticated surfaces with low reflectivity.',
    image:
      'https://images.pexels.com/photos/10410101/pexels-photo-10410101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Glossy Finish',
    description: 'Bright, reflective surfaces that amplify light.',
    image:
      'https://images.pexels.com/photos/15156178/pexels-photo-15156178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Wooden Finish',
    description: 'Warm wood aesthetics with tile durability.',
    image:
      'https://images.pexels.com/photos/368754/pexels-photo-368754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Stone Finish',
    description: 'Natural stone texture for a rugged appeal.',
    image:
      'https://images.pexels.com/photos/194096/pexels-photo-194096.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Large Format',
    description: 'Seamless, expansive surfaces with minimal grout lines.',
    image:
      'https://images.pexels.com/photos/15273824/pexels-photo-15273824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Bathroom',
    description: 'Moisture-resistant tiles for wet environments.',
    image:
      'https://images.pexels.com/photos/7195883/pexels-photo-7195883.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Kitchen',
    description: 'Stylish and practical tiles for kitchen walls and floors.',
    image:
      'https://images.pexels.com/photos/7173661/pexels-photo-7173661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Outdoor',
    description: 'Weather-resistant tiles for balconies and exteriors.',
    image:
      'https://images.pexels.com/photos/6956617/pexels-photo-6956617.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const spaceInspirations = [
  {
    title: 'Living Room',
    image:
      'https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Bedroom',
    image:
      'https://images.pexels.com/photos/6903157/pexels-photo-6903157.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Kitchen',
    image:
      'https://images.pexels.com/photos/10855206/pexels-photo-10855206.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Bathroom',
    image:
      'https://images.pexels.com/photos/7214163/pexels-photo-7214163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Balcony',
    image:
      'https://images.pexels.com/photos/6956615/pexels-photo-6956615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Office',
    image:
      'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Retail',
    image:
      'https://images.pexels.com/photos/27164969/pexels-photo-27164969.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Commercial',
    image:
      'https://images.pexels.com/photos/7511755/pexels-photo-7511755.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Outdoor',
    image:
      'https://images.pexels.com/photos/7587473/pexels-photo-7587473.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/7214163/pexels-photo-7214163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Modern bathroom with marble tiles and freestanding bathtub',
    category: 'Bathrooms',
  },
  {
    src: 'https://images.pexels.com/photos/1652544/pexels-photo-1652544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Geometric marble tile pattern with natural texture',
    category: 'Tiles',
  },
  {
    src: 'https://images.pexels.com/photos/12700512/pexels-photo-12700512.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Kitchen with granite countertops and wooden cabinets',
    category: 'Granite',
  },
  {
    src: 'https://images.pexels.com/photos/7031566/pexels-photo-7031566.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'White ceramic sinks and chrome faucets in modern bathroom',
    category: 'Sanitaryware',
  },
  {
    src: 'https://images.pexels.com/photos/6436786/pexels-photo-6436786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Kitchen with ornamental wall tiles and white cabinets',
    category: 'Interiors',
  },
  {
    src: 'https://images.pexels.com/photos/4249687/pexels-photo-4249687.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Assorted marble and ceramic tile samples on display',
    category: 'Showroom',
  },
  {
    src: 'https://images.pexels.com/photos/6587852/pexels-photo-6587852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Contemporary bathroom with marble walls and shower cabin',
    category: 'Bathrooms',
  },
  {
    src: 'https://images.pexels.com/photos/8082195/pexels-photo-8082195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Elegant bathroom with marble tiles and large mirror',
    category: 'Bathrooms',
  },
  {
    src: 'https://images.pexels.com/photos/15156178/pexels-photo-15156178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Marble tiles in geometric 3D star pattern',
    category: 'Tiles',
  },
  {
    src: 'https://images.pexels.com/photos/8583895/pexels-photo-8583895.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Sleek kitchen with dark cabinets and granite countertops',
    category: 'Granite',
  },
  {
    src: 'https://images.pexels.com/photos/6908568/pexels-photo-6908568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Contemporary bathroom with white sanitaryware and patterned tiles',
    category: 'Sanitaryware',
  },
  {
    src: 'https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Contemporary living room with tile flooring',
    category: 'Interiors',
  },
  {
    src: 'https://images.pexels.com/photos/7505568/pexels-photo-7505568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Customer browsing tile and material samples in showroom',
    category: 'Showroom',
  },
  {
    src: 'https://images.pexels.com/photos/7173661/pexels-photo-7173661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Kitchen with colorful tile backsplash and modern faucet',
    category: 'Interiors',
  },
  {
    src: 'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bathroom with marble wall, glass shower and stylish bathtub',
    category: 'Bathrooms',
  },
  {
    src: 'https://images.pexels.com/photos/3990599/pexels-photo-3990599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright kitchen with granite countertops and wooden cabinets',
    category: 'Granite',
  },
  {
    src: 'https://images.pexels.com/photos/6653889/pexels-photo-6653889.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bathroom with ceramic sink, bathtub and modern fixtures',
    category: 'Sanitaryware',
  },
  {
    src: 'https://images.pexels.com/photos/15273824/pexels-photo-15273824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Top view of geometric marble tiles with luxury patterns',
    category: 'Tiles',
  },
];

export const whyChooseUs = [
  {
    title: 'Competitive Pricing',
    description: 'Quality products at fair, transparent prices for projects of every scale.',
    icon: 'Tag',
  },
  {
    title: 'Wide Selection',
    description: 'An extensive range of tiles, sanitaryware, granite and finishing products under one roof.',
    icon: 'LayoutGrid',
  },
  {
    title: 'Quality Products',
    description: 'Carefully sourced materials built to perform and last in real-world conditions.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Helpful Guidance',
    description: 'Friendly, knowledgeable staff to help you choose the right products for your space.',
    icon: 'HelpCircle',
  },
  {
    title: 'Jabalpur Showroom',
    description: 'A conveniently located showroom in Gorakhpur, Jabalpur — visit and explore in person.',
    icon: 'MapPin',
  },
  {
    title: 'Customer-Focused Service',
    description: 'We take pride in attentive service for homeowners, contractors and businesses alike.',
    icon: 'HeartHandshake',
  },
];

export const trustIndicators = [
  'Highly Rated',
  'Wide Product Selection',
  'Competitive Pricing',
  'Local Jabalpur Showroom',
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Tiles', href: '/tiles' },
  { label: 'Sanitaryware', href: '/sanitaryware' },
  { label: 'Granite', href: '/granite' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Tiles', href: '/tiles' },
  { label: 'Floor Tiles', href: '/floor-tiles' },
  { label: 'Wall Tiles', href: '/wall-tiles' },
  { label: 'Bathroom Tiles', href: '/bathroom-tiles' },
  { label: 'Sanitaryware', href: '/sanitaryware' },
  { label: 'Granite', href: '/granite' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
];

export const faqs = [
  {
    question: 'Where is One Click Enterprises located in Jabalpur?',
    answer:
      'One Click Enterprises is located at 1405/C, Behind Sangam Book Depot, In Front of Kotak Mahindra Bank, Gorakhpur, Jabalpur, Madhya Pradesh 482001. You can visit our showroom to explore our full range of products in person.',
  },
  {
    question: 'What types of tiles does One Click Enterprises sell?',
    answer:
      'We offer a wide range of tiles including floor tiles, wall tiles, bathroom tiles, kitchen tiles, large format tiles, marble finish tiles, wooden finish tiles, stone finish tiles, matt finish tiles and glossy tiles for residential and commercial spaces.',
  },
  {
    question: 'Does One Click Enterprises offer wholesale tile pricing?',
    answer:
      'Yes, we cater to wholesale requirements for tiles, sanitaryware and home finishing products. Please contact us directly or visit our showroom to discuss your project needs and pricing.',
  },
  {
    question: 'Where can I buy bathroom tiles in Jabalpur?',
    answer:
      'You can buy bathroom tiles at One Click Enterprises in Gorakhpur, Jabalpur. We carry anti-slip, matt finish and glossy finish bathroom tiles suitable for walls and floors in modern bathrooms.',
  },
  {
    question: 'Where can I buy sanitaryware in Jabalpur?',
    answer:
      'One Click Enterprises offers sanitaryware including wash basins, toilets, bathroom fixtures and bathroom accessories at our Gorakhpur showroom in Jabalpur. Visit us or contact us for current availability.',
  },
  {
    question: 'Does One Click Enterprises sell granite?',
    answer:
      'Yes, we supply granite for kitchen countertops, stairs, flooring and architectural surfaces. Visit our showroom or contact us to learn more about our granite options.',
  },
  {
    question: 'How can I contact One Click Enterprises?',
    answer:
      'You can reach us by phone at +91 93033 03909, via WhatsApp, or by visiting our showroom at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur, Madhya Pradesh 482001. You can also use the contact form on our website.',
  },
];

export const productNavItems = [
  { label: 'Floor Tiles', href: '/floor-tiles' },
  { label: 'Wall Tiles', href: '/wall-tiles' },
  { label: 'Bathroom Tiles', href: '/bathroom-tiles' },
  { label: 'Sanitaryware', href: '/sanitaryware' },
  { label: 'Granite', href: '/granite' },
];

export const allProductItems = [
  { label: 'Floor Tiles', href: '/floor-tiles', description: 'Marble, stone, wooden, matt and glossy finishes.' },
  { label: 'Wall Tiles', href: '/wall-tiles', description: 'Kitchen, bathroom and living space wall tiles.' },
  { label: 'Bathroom Tiles', href: '/bathroom-tiles', description: 'Anti-slip, matt and glossy bathroom tiles.' },
  { label: 'Kitchen Tiles', href: '/products', description: 'Practical and stylish tiles for kitchen spaces.' },
  { label: 'Large Format Tiles', href: '/products', description: 'Seamless surfaces with minimal grout lines.' },
  { label: 'Decorative Tiles', href: '/products', description: 'Statement tiles for feature walls and accents.' },
  { label: 'Sanitaryware', href: '/sanitaryware', description: 'Wash basins, toilets, fixtures and accessories.' },
  { label: 'Granite', href: '/granite', description: 'Natural granite for countertops and surfaces.' },
  { label: 'Tile Adhesives', href: '/products', description: 'Strong bonding solutions for installation.' },
  { label: 'Metal Doors', href: '/products', description: 'Secure and stylish metal door options.' },
];
