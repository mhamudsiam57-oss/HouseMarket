export interface Property {
  id: string;
  title: string;
  description: string;
  address: string;
  city: string;
  type: 'House' | 'Apartment' | 'Loft' | 'Villa';
  status: 'For sale' | 'For rent';
  price: number;
  sqft: number;
  bathrooms: number;
  bedrooms: number;
  parking: number;
  image: string;
  interiorImages: string[];
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  email: string;
  phone: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  image?: string;
  author?: {
    name: string;
    avatar: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  avatar: string;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Luxury Loft in San Francisco",
    description: "Experience the epitome of modern luxury in this stunning loft located in the heart of San Francisco. Featuring floor-to-ceiling windows, open-concept living, and top-of-the-line appliances.",
    address: "2238 Stradella Rd",
    city: "San Francisco, CA",
    type: "Loft",
    status: "For rent",
    price: 8500,
    sqft: 2553,
    bathrooms: 3,
    bedrooms: 2,
    parking: 2,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"
    ]
  },
  {
    id: "2",
    title: "Modern Forest Retreat",
    description: "Nestled in serene woodlands, this architectural masterpiece blends nature with contemporary living. Perfect for those seeking tranquility without sacrificing luxury.",
    address: "145 Whisper Pine Way",
    city: "Seattle, WA",
    type: "House",
    status: "For sale",
    price: 1850000,
    sqft: 3420,
    bathrooms: 4,
    bedrooms: 4,
    parking: 3,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-b94bfd0a1b88?w=800&q=80"
    ]
  },
  {
    id: "3",
    title: "Minimalist Mountain House",
    description: "Wake up to breathtaking panoramic views. This custom-built mountain home features premium materials, smart home technology, and expansive outdoor living spaces.",
    address: "882 Alpine Drive",
    city: "Denver, CO",
    type: "House",
    status: "For sale",
    price: 2400000,
    sqft: 4821,
    bathrooms: 5,
    bedrooms: 5,
    parking: 4,
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd394f40?w=800&q=80"
    ]
  },
  {
    id: "4",
    title: "Downtown Penthouse",
    description: "Sleek and sophisticated penthouse offering unmatched city views, high ceilings, and a private rooftop terrace.",
    address: "400 Skyline Blvd, Unit Ph3",
    city: "Los Angeles, CA",
    type: "Apartment",
    status: "For rent",
    price: 12500,
    sqft: 1850,
    bathrooms: 2,
    bedrooms: 2,
    parking: 2,
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
    ]
  },
  {
    id: "5",
    title: "Lakeside Villa",
    description: "A tranquil escape featuring private dock access, expansive glass walls, and lush landscaping.",
    address: "740 Watermark Dr",
    city: "Austin, TX",
    type: "Villa",
    status: "For sale",
    price: 3200000,
    sqft: 5100,
    bathrooms: 6,
    bedrooms: 5,
    parking: 4,
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
    ]
  },
  {
    id: "6",
    title: "Contemporary Suburban Estate",
    description: "Designed for modern family living with open spaces, a gourmet kitchen, and a resort-style backyard.",
    address: "12 Meadow Lane",
    city: "Chicago, IL",
    type: "House",
    status: "For sale",
    price: 1450000,
    sqft: 3800,
    bathrooms: 4,
    bedrooms: 4,
    parking: 3,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600607687644-b94bfd0a1b88?w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80"
    ]
  },
  {
    id: "7",
    title: "Eco-Friendly Cabin",
    description: "Off-grid capable, fully sustainable cabin with spectacular views and premium comfort.",
    address: "420 Pinecrest Road",
    city: "Portland, OR",
    type: "House",
    status: "For rent",
    price: 3500,
    sqft: 1334,
    bathrooms: 1,
    bedrooms: 2,
    parking: 1,
    image: "https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600607688969-a5bfcd394f40?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
    ]
  },
  {
    id: "8",
    title: "Oceanfront Contemporary",
    description: "Wake to the sound of waves. This oceanfront property features seamless indoor/outdoor living.",
    address: "1000 Pacific Coast Hwy",
    city: "Malibu, CA",
    type: "House",
    status: "For sale",
    price: 5900000,
    sqft: 4200,
    bathrooms: 5,
    bedrooms: 4,
    parking: 4,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    interiorImages: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
    ]
  }
];

export const agents: Agent[] = [
  {
    id: "john-carter",
    name: "John Carter",
    role: "CEO & Founder",
    image: "/src/assets/agents/john.jpg",
    email: "john@housemarket.com",
    phone: "(123) 456-7890"
  },
  {
    id: "sophie-moore",
    name: "Sophie Moore",
    role: "Agent",
    image: "/src/assets/agents/sophie.jpg",
    email: "sophie@housemarket.com",
    phone: "(123) 456-7891"
  },
  {
    id: "matt-cannon",
    name: "Matt Cannon",
    role: "Agent",
    image: "/src/assets/agents/matt.jpg",
    email: "matt@housemarket.com",
    phone: "(123) 456-7892"
  },
  {
    id: "lilly-woods",
    name: "Lilly Woods",
    role: "Agent",
    image: "/src/assets/agents/lilly.jpg",
    email: "lilly@housemarket.com",
    phone: "(123) 456-7893"
  },
  {
    id: "patrick-meyer",
    name: "Patrick Meyer",
    role: "Agent",
    image: "/src/assets/agents/patrick.jpg",
    email: "patrick@housemarket.com",
    phone: "(123) 456-7894"
  },
  {
    id: "kathie-corl",
    name: "Kathie Corl",
    role: "Agent",
    image: "/src/assets/agents/kathie.jpg",
    email: "kathie@housemarket.com",
    phone: "(123) 456-7895"
  }
];

export const articles: Article[] = [
  {
    id: "1",
    title: "10 ways to increase the value of your property",
    excerpt: "Discover simple yet effective strategies to maximize your home's market value before selling.",
    tag: "Resources",
    date: "Oct 24, 2023",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    author: {
      name: "John Carter",
      avatar: "/src/assets/agents/john.jpg"
    }
  },
  {
    id: "2",
    title: "How to choose the perfect neighborhood for your family",
    excerpt: "A comprehensive guide on evaluating schools, amenities, and community vibe.",
    tag: "Articles",
    date: "Oct 18, 2023",
    image: "https://images.unsplash.com/photo-1517722014278-c256a91a6fba?w=800&q=80",
    author: {
      name: "Sophie Moore",
      avatar: "/src/assets/agents/sophie.jpg"
    }
  },
  {
    id: "3",
    title: "The current state of the real estate market",
    excerpt: "An in-depth look at trends, interest rates, and what buyers can expect this season.",
    tag: "News",
    date: "Oct 12, 2023",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
  },
  {
    id: "4",
    title: "Sustainable living: eco-friendly home upgrades",
    excerpt: "Learn which green home improvements offer the best return on investment.",
    tag: "Resources",
    date: "Oct 5, 2023",
    image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "HouseMarket made finding our dream home an absolute breeze. The agents were incredibly professional and responsive throughout the entire process.",
    name: "Sarah Jenkins",
    location: "Los Angeles, CA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
  },
  {
    id: "2",
    quote: "I sold my property above asking price within a week. Their marketing strategy is top-notch and their dedication is unmatched.",
    name: "Michael Chen",
    location: "San Francisco, CA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
  },
  {
    id: "3",
    quote: "The best real estate experience I've ever had. They truly listen to what you want and don't waste time showing you properties that don't fit.",
    name: "Emily Rodriguez",
    location: "Austin, TX",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
  },
  {
    id: "4",
    quote: "Professionalism from start to finish. They handled all the paperwork and negotiations flawlessly. Highly recommended!",
    name: "David Smith",
    location: "Denver, CO",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
  }
];
