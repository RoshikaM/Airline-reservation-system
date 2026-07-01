export const INITIAL_FLIGHTS = [
  {
    id: "FL-101",
    airline: "Skyward Airways",
    flightNo: "SA-101",
    source: "New York (JFK)",
    destination: "London (LHR)",
    departureTime: "08:30 AM",
    arrivalTime: "08:45 PM",
    date: "2026-07-10",
    availableSeats: 32,
    price: 499,
    bookedSeats: ["1A", "1B", "5C", "10F", "12D", "15A"],
    baggage: "7kg Cabin + 23kg Check-in",
    class: "Economy",
    cancellationPolicy: "Free cancellation within 24 hours"
  },
  {
    id: "FL-102",
    airline: "Trans-Atlantic Express",
    flightNo: "TA-204",
    source: "New York (JFK)",
    destination: "Paris (CDG)",
    departureTime: "11:15 AM",
    arrivalTime: "11:30 PM",
    date: "2026-07-10",
    availableSeats: 18,
    price: 599,
    bookedSeats: ["2A", "2B", "3D", "4E", "8F", "14A", "14B"],
    baggage: "7kg Cabin + 23kg Check-in",
    class: "Economy",
    cancellationPolicy: "Non-refundable. Rebookable with fee"
  },
  {
    id: "FL-103",
    airline: "Pacific Breeze Airlines",
    flightNo: "PB-305",
    source: "London (LHR)",
    destination: "Tokyo (HND)",
    departureTime: "01:00 PM",
    arrivalTime: "09:45 AM",
    date: "2026-07-12",
    availableSeats: 45,
    price: 899,
    bookedSeats: ["12A", "12B", "15D"],
    baggage: "10kg Cabin + 2x23kg Check-in",
    class: "Premium Economy",
    cancellationPolicy: "Refundable with $100 cancellation fee"
  },
  {
    id: "FL-104",
    airline: "Skyward Airways",
    flightNo: "SA-112",
    source: "Tokyo (HND)",
    destination: "Singapore (SIN)",
    departureTime: "06:15 PM",
    arrivalTime: "11:55 PM",
    date: "2026-07-15",
    availableSeats: 58,
    price: 349,
    bookedSeats: ["1A", "3C", "4D"],
    baggage: "7kg Cabin + 15kg Check-in",
    class: "Economy",
    cancellationPolicy: "Free cancellation within 24 hours"
  },
  {
    id: "FL-105",
    airline: "Emperor Jet",
    flightNo: "EJ-880",
    source: "Paris (CDG)",
    destination: "Maldives (MLE)",
    departureTime: "10:30 PM",
    arrivalTime: "10:15 AM",
    date: "2026-07-20",
    availableSeats: 12,
    price: 1299,
    bookedSeats: ["1A", "1C", "2A", "2C", "2D"],
    baggage: "12kg Cabin + 30kg Check-in",
    class: "Business Class",
    cancellationPolicy: "Fully Refundable, Free changes"
  },
  {
    id: "FL-106",
    airline: "Skyward Airways",
    flightNo: "SA-415",
    source: "New York (JFK)",
    destination: "Singapore (SIN)",
    departureTime: "04:30 AM",
    arrivalTime: "06:30 AM",
    date: "2026-07-15",
    availableSeats: 25,
    price: 1100,
    bookedSeats: ["10A", "10B", "11C"],
    baggage: "7kg Cabin + 23kg Check-in",
    class: "Economy",
    cancellationPolicy: "Refundable with $150 fee"
  },
  {
    id: "FL-107",
    airline: "EuroConnect",
    flightNo: "EC-901",
    source: "London (LHR)",
    destination: "Paris (CDG)",
    departureTime: "03:45 PM",
    arrivalTime: "05:00 PM",
    date: "2026-07-11",
    availableSeats: 70,
    price: 120,
    bookedSeats: ["1A", "12B", "13E", "14F", "18A"],
    baggage: "7kg Cabin only. Add bag for $30",
    class: "Economy",
    cancellationPolicy: "Non-refundable, Non-changeable"
  },
  {
    id: "FL-108",
    airline: "Pacific Breeze Airlines",
    flightNo: "PB-702",
    source: "Tokyo (HND)",
    destination: "New York (JFK)",
    departureTime: "09:00 PM",
    arrivalTime: "08:50 PM",
    date: "2026-07-18",
    availableSeats: 40,
    price: 950,
    bookedSeats: ["4A", "4B", "5A", "5B"],
    baggage: "10kg Cabin + 2x23kg Check-in",
    class: "Premium Economy",
    cancellationPolicy: "Refundable with $50 fee"
  }
];

export const INITIAL_USERS = [
  {
    id: "USR-001",
    name: "John Doe",
    email: "customer@skyfly.com",
    password: "customer123",
    role: "customer",
    passport: "A87654321",
    phone: "+1 (555) 019-2834",
    frequentFlyerNo: "FF-90281-J",
    gender: "Male",
    age: 34
  },
  {
    id: "USR-002",
    name: "Sarah Jenkins",
    email: "admin@skyfly.com",
    password: "admin123",
    role: "admin",
    passport: "A11223344",
    phone: "+1 (555) 014-9988",
    frequentFlyerNo: "FF-00001-A",
    gender: "Female",
    age: 42
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: "BK-8027",
    flightId: "FL-101",
    userId: "USR-001",
    passengerName: "John Doe",
    age: 34,
    gender: "Male",
    passportNumber: "A87654321",
    contactNumber: "+1 (555) 019-2834",
    seatsSelected: ["4C"],
    totalAmount: 499,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    status: "Confirmed",
    bookingDate: "2026-06-25"
  },
  {
    id: "BK-3041",
    flightId: "FL-107",
    userId: "USR-001",
    passengerName: "John Doe",
    age: 34,
    gender: "Male",
    passportNumber: "A87654321",
    contactNumber: "+1 (555) 019-2834",
    seatsSelected: ["14C"],
    totalAmount: 120,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    status: "Cancelled",
    bookingDate: "2026-06-20"
  }
];

export const POPULAR_DESTINATIONS = [
  {
    id: "dest-1",
    name: "Maldives",
    tagline: "Tropical Paradise & Crystal Waters",
    description: "Enjoy luxurious overwater bungalows, vibrant coral reefs, and pristine white-sand beaches. Perfect for honeymooners and diving enthusiasts.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=600",
    startingPrice: 1299
  },
  {
    id: "dest-2",
    name: "Tokyo, Japan",
    tagline: "Ultra-Modern Meets Timeless Tradition",
    description: "Explore dazzling neon skyscrapers, historic temples, and world-renowned street food. A culinary and cultural experience unlike any other.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=600",
    startingPrice: 899
  },
  {
    id: "dest-3",
    name: "Paris, France",
    tagline: "The City of Light, Art, & Romance",
    description: "Stroll along the Seine, visit the iconic Eiffel Tower, and lose yourself in the Louvre. Experience the finest cafes, pastries, and fashion.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600",
    startingPrice: 599
  },
  {
    id: "dest-4",
    name: "New York, USA",
    tagline: "The Concrete Jungle That Never Sleeps",
    description: "Catch a Broadway show, picnic in Central Park, and stand in awe of Times Square. Discover endless culture, design, and diversity.",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=600",
    startingPrice: 499
  }
];
