// ─── Navigation ─────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Lawn Care", href: "/services/lawn-care" },
      { label: "Tree Trimming", href: "/services/tree-trimming" },
      { label: "Garden Design", href: "/services/garden-design" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// ─── Services ────────────────────────────────────────────────
export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export const SERVICES: Service[] = [
  {
    icon: "🌿",
    title: "Landscape Service",
    description:
      "Transform your outdoor space with professional landscape design, and ongoing maintenance services tailored to your property's unique needs.",
    features: ["Custom landscape design", "Lawn installation & care", "Seasonal cleanups", "Irrigation systems"],
  },
  {
    icon: "🌳",
    title: "Gardening",
    description:
      "Comprehensive gardening services including plant health assessment, seasonal planting, and expert care for vibrant, healthy growth all year round.",
    features: ["Health diagnosis & care", "Seasonal planting", "Fertilization plans", "Pest & disease treatment"],
  },
  {
    icon: "🍃",
    title: "Vertical Garden",
    description:
      "Bring greenery to your walls with custom vertical garden installation and maintenance for indoor and outdoor spaces, maximizing your growing area.",
    features: ["Custom vertical design", "Plant selection", "Irrigation setup", "Regular maintenance"],
  },
];

// ─── Stats ────────────────────────────────────────────────────
export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: "56+", label: "Years Experience" },
  { value: "2.5K+", label: "Happy Customers" },
  { value: "98%", label: "Satisfaction Rate" },
];

// ─── Team ─────────────────────────────────────────────────────
export interface TeamMember {
  name: string;
  role: string;
  image: string;
  rating: number;
  reviews: number;
}

export const TEAM: TeamMember[] = [
  {
    name: "Tom Garcia",
    role: "Lead Gardener",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    reviews: 127,
  },
  {
    name: "Lena Wright",
    role: "Plant Specialist",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    reviews: 98,
  },
  {
    name: "Mark Brown",
    role: "Landscape Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    rating: 4,
    reviews: 84,
  },
  {
    name: "Alice Scott",
    role: "Tree Surgeon",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    reviews: 113,
  },
];

// ─── Projects / Gallery ───────────────────────────────────────
export interface Project {
  title: string;
  category: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Backyard Oasis",
    category: "Garden Design",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop",
  },
  {
    title: "Rose Garden",
    category: "Planting",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  },
  {
    title: "Garden Design",
    category: "Landscaping",
    image:
      "https://images.unsplash.com/photo-1599685315640-4a3e7e35b2e1?w=600&h=400&fit=crop",
  },
  {
    title: "Lawn Mowing",
    category: "Maintenance",
    image:
      "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600&h=400&fit=crop",
  },
  {
    title: "Plant Nursery",
    category: "Plant Care",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop",
  },
  {
    title: "Bush Shaping",
    category: "Pruning",
    image:
      "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=600&h=400&fit=crop",
  },
];

// ─── Products ────────────────────────────────────────────────
export interface Product {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    name: "Organic Fertiliser Mix",
    description: "Premium blend for vibrant plant growth all season long.",
    price: 24.99,
    originalPrice: 32.99,
    rating: 5,
    reviews: 48,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
    badge: "Best Seller",
  },
  {
    name: "Garden Tool Set",
    description: "Ergonomic 5-piece set for everyday garden maintenance.",
    price: 49.99,
    rating: 4,
    reviews: 32,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
  },
  {
    name: "Seedling Starter Kit",
    description: "Everything you need to start your own garden from seed.",
    price: 19.99,
    rating: 5,
    reviews: 61,
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&h=300&fit=crop",
    badge: "New",
  },
  {
    name: "Pruning Shears Pro",
    description: "Precision-crafted blades for clean, effortless cuts.",
    price: 34.99,
    rating: 4,
    reviews: 27,
    image:
      "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=300&h=300&fit=crop",
  },
];

// ─── Testimonials ──────────────────────────────────────────────
export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Katherine S. Jensen",
    role: "Home Owner",
    avatar:
      "https://randomuser.me/api/portraits/women/44.jpg",
    content:
      "Gardena transformed our overgrown backyard into a stunning outdoor retreat. Their team was professional, punctual and genuinely passionate about their craft. We couldn't be happier with the results.",
    rating: 5,
  },
  {
    name: "Michael R. Torres",
    role: "Restaurant Owner",
    avatar:
      "https://randomuser.me/api/portraits/men/32.jpg",
    content:
      "We hired Gardena to maintain the landscaping at our venue and they've been exceptional. Our guests always comment on how beautiful the grounds look. Highly recommend their seasonal packages.",
    rating: 5,
  },
];

// ─── Blog Posts ───────────────────────────────────────────────
export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  author: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "Reasons to Look for Ingredients in Your Important Steps Needed",
    excerpt:
      "Discover the essential ingredients and steps for a thriving garden this season.",
    date: "March 12, 2025",
    category: "Gardening Tips",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop",
    author: "Tom Garcia",
  },
  {
    title: "How to Care for Succulents in Low Light Conditions at Your House",
    excerpt:
      "A practical guide to keeping your indoor succulents healthy and beautiful year-round.",
    date: "March 5, 2025",
    category: "Plant Care",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=400&fit=crop",
    author: "Lena Wright",
  },
];

// ─── How It Works ────────────────────────────────────────────
export interface Step {
  number: string;
  title: string;
  description: string;
}

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "We start with a free on-site visit to assess your garden and understand your vision.",
  },
  {
    number: "02",
    title: "Custom Planning",
    description:
      "Our experts create a personalised care plan tailored to your garden's unique needs.",
  },
  {
    number: "03",
    title: "Expert Execution",
    description:
      "Our skilled team carries out the work with precision, using eco-friendly methods.",
  },
  {
    number: "04",
    title: "Ongoing Support",
    description:
      "We provide continuous maintenance and support to keep your garden thriving.",
  },
];
