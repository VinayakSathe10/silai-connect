export const DESIGN_LIST = [
  {
    id: 1,
    title: "Elegant Boat Neck Blouse with Pearl Work",
    category: "Bridal / Formal",
    rating: 4.9,
    reviewCount: 3,  // Changed from 'reviews' to 'reviewCount' (number)
    designer: "Anjali Tailors",
    description: "A sophisticated boat neck blouse featuring hand-stitched pearl work along the neckline and sleeves. Perfect for weddings, receptions, and formal events. The classic silhouette flatters all body types.",
    price: 950,
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=300&fit=crop", // Added for card display
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=400&fit=crop",
    ],
    orders: 104, // Added for card display
    specifications: {
      neck: "Boat Neck",
      sleeve: "3/4 Sleeve",
      fabric: "Silk"
    },
    includes: [
      "Hand-stitched pearl work",
      "Boat neck design",
      "3/4 sleeve with pearl border",
      "Concealed back hook",
      "Lining included"
    ],
    tailors: [
      {
        id: 1,
        name: "Priya Fashions",
        rating: 4.7,
        reviews: 89,
        location: "Koramangala, Bangalore",
        deliveryTime: "4–6 days",
        scores: [80, 85, 78, 82, 90],
        capacity: "3/5 capacity used",
        specialties: ["Puff Sleeve", "Casual", "Modern"]
      },
      {
        id: 2,
        name: "Meera Stitching",
        rating: 4.8,
        reviews: 128,
        location: "HSR Layout, Bangalore",
        deliveryTime: "5–7 days",
        scores: [72, 80, 82, 70, 85],
        capacity: "4/5 capacity used",
        specialties: ["Traditional", "Round Neck", "Party"]
      }
    ],
    reviewList: [  // Changed from 'reviews' to 'reviewList' to avoid conflict
      {
        id: 1,
        name: "Meera P.",
        verified: true,
        comment: "Absolutely stunning! The pearl work was exactly as described.",
        date: "May 10"
      },
      {
        id: 2,
        name: "Lakshmi R.",
        verified: true,
        comment: "Perfect fit and delivered on time for my wedding!",
        date: "Apr 28"
      }
    ]
  },
  {
    id: 2,
    title: "Puff Sleeve Blouse",
    category: "Trending",
    rating: 4.7,
    reviewCount: 52,  // Changed from 'reviews' to 'reviewCount'
    designer: "Priya Fashions",
    description: "A trendy puff sleeve blouse that adds volume and style to any outfit. Perfect for casual wear and festive occasions.",
    price: 800,
    image: "https://images.unsplash.com/photo-1583744946564-b52d01e7f922?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583744946564-b52d01e7f922?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=400&fit=crop",
    ],
    orders: 104,
    specifications: {
      neck: "Round Neck",
      sleeve: "Puff Sleeve",
      fabric: "Cotton Silk"
    },
    includes: [
      "Puff sleeves with elastic",
      "Round neck design",
      "Lightweight fabric",
      "Easy to style"
    ],
    tailors: [
      {
        id: 3,
        name: "Divya Designs",
        rating: 4.8,
        reviews: 41,
        location: "Indiranagar, Bangalore",
        deliveryTime: "3–5 days",
        scores: [85, 82, 78, 88, 90],
        capacity: "2/5 capacity used",
        specialties: ["Puff Sleeve", "Casual", "Modern"]
      }
    ],
    reviewList: [  // Changed from 'reviews' to 'reviewList'
      {
        id: 3,
        name: "Sneha K.",
        verified: true,
        comment: "Love the puff sleeves! Very comfortable and stylish.",
        date: "Jun 15"
      }
    ]
  },
  {
    id: 3,
    title: "Traditional Round Neck Blouse",
    category: "Daily Wear",
    rating: 4.6,
    reviewCount: 38,  // Changed from 'reviews' to 'reviewCount'
    designer: "Saranya Stitching",
    description: "A classic round neck blouse that never goes out of style. Perfect for daily wear and casual occasions.",
    price: 750,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=400&fit=crop",
    ],
    orders: 37,
    specifications: {
      neck: "Round Neck",
      sleeve: "Short Sleeve",
      fabric: "Cotton"
    },
    includes: [
      "Classic round neck",
      "Short sleeves",
      "Breathable fabric",
      "Perfect for daily wear"
    ],
    tailors: [
      {
        id: 4,
        name: "Kavya Tailors",
        rating: 4.7,
        reviews: 33,
        location: "Whitefield, Bangalore",
        deliveryTime: "4–6 days",
        scores: [78, 85, 82, 75, 88],
        capacity: "3/5 capacity used",
        specialties: ["Round Neck", "Casual", "Daily Wear"]
      }
    ],
    reviewList: [  // Changed from 'reviews' to 'reviewList'
      {
        id: 4,
        name: "Priya S.",
        verified: true,
        comment: "Very comfortable and fits perfectly!",
        date: "May 20"
      }
    ]
  },
  {
    id: 4,
    title: "Modern Square Neck Blouse",
    category: "Party Wear",
    rating: 4.9,
    reviewCount: 52,  // Changed from 'reviews' to 'reviewCount'
    designer: "Lakshmi Tailors",
    description: "A modern square neck blouse with puff sleeves. Perfect for parties and special occasions.",
    price: 1100,
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=400&fit=crop",
    ],
    orders: 73,
    specifications: {
      neck: "Square Neck",
      sleeve: "Puff Sleeve",
      fabric: "Silk"
    },
    includes: [
      "Square neck design",
      "Puff sleeves",
      "Premium silk fabric",
      "Perfect for parties"
    ],
    tailors: [
      {
        id: 5,
        name: "Radha Couture",
        rating: 5.0,
        reviews: 89,
        location: "Koramangala, Bangalore",
        deliveryTime: "5–7 days",
        scores: [90, 88, 85, 92, 95],
        capacity: "4/5 capacity used",
        specialties: ["Square Neck", "Party Wear", "Premium"]
      }
    ],
    reviewList: [  // Changed from 'reviews' to 'reviewList'
      {
        id: 5,
        name: "Ananya R.",
        verified: true,
        comment: "Gorgeous design! Received so many compliments.",
        date: "Jul 1"
      }
    ]
  }
];

// Helper function to get design by ID
export const getDesignById = (id) => {
  return DESIGN_LIST.find(design => design.id === parseInt(id));
};