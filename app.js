/* ==========================================================================
   STAYORA — JavaScript Application Controller
   Vanilla JS logic for:
   - Stay property dataset (25 Iconic Indian Architectural Destinations & Luxury Resorts)
   - Interactive category filtering
   - Destination & date/guest search filter (Robust Date Calculation)
   - Wishlist saved items state + Interactive Wishlist Drawer
   - Interactive Stay Inspector Modal with live Price Breakdown Calculator
   - Auth Modal (Log In & Sign Up demo state)
   - Mobile navigation drawer toggle
   - Konami Code & Logo Click Easter Egg (Bonus Round)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Force Light Theme permanently on HTML root
  document.documentElement.setAttribute('data-theme', 'light');

  // --------------------------------------------------------------------------
  // 1. Believable Demo Property Dataset (25 Indian Architectural Stays & Luxury Resorts)
  // --------------------------------------------------------------------------
  const staysData = [
    {
      id: 'stay-in-1',
      title: 'Solang Valley Pine Log Cabin',
      category: 'cabins',
      location: 'Manali, Himachal Pradesh',
      rating: 4.98,
      reviewsCount: 48,
      pricePerNight: 175,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      badge: 'Himalayan Sanctuary',
      featured: true,
      description: 'Hand-milled cedar log cabin surrounded by pine forests with stone fireplace and snow-peak views.',
      amenities: ['Wood Sauna', 'Starlink Wi-Fi', 'Stone Fireplace', 'Heated Floors'],
      hostName: 'Dev & Sunaina',
      hostAvatar: '🏔️'
    },
    {
      id: 'stay-in-2',
      title: 'Anamudi Tea Estate Canopy Lodge',
      category: 'cabins',
      location: 'Munnar, Kerala',
      rating: 4.96,
      reviewsCount: 52,
      pricePerNight: 155,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80',
      badge: 'Organic Tea Garden',
      featured: true,
      description: 'Timber lodge nestled amidst 40 acres of rolling green tea plantations with misty morning valley views.',
      amenities: ['Tea Tasting Room', 'Organic Garden', 'Fire Pit', 'Verandah'],
      hostName: 'Rohan & Ananya',
      hostAvatar: '🍃'
    },
    {
      id: 'stay-in-3',
      title: 'Taj Lake Horizon Heritage Villa',
      category: 'villas',
      location: 'Udaipur, Rajasthan',
      rating: 4.99,
      reviewsCount: 71,
      pricePerNight: 460,
      beds: 4,
      guests: 8,
      baths: 4,
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      badge: 'Royal Heritage Estate',
      featured: true,
      description: 'Restored 18th-century Rajputana stone villa overlooking Lake Pichola with private marble plunge pool.',
      amenities: ['Private Plunge Pool', 'Jharokha Balcony', 'Personal Butler', 'Sunset Boat Ride'],
      hostName: 'Rana Vikram Singh',
      hostAvatar: '👑'
    },
    {
      id: 'stay-in-4',
      title: 'Brahmagiri Canopy Bamboo Treehouse',
      category: 'treehouses',
      location: 'Coorg, Karnataka',
      rating: 4.95,
      reviewsCount: 39,
      pricePerNight: 200,
      beds: 1,
      guests: 2,
      baths: 1,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
      badge: 'Coffee Estate Sanctuary',
      featured: true,
      description: 'Suspended 14 meters high over an organic Arabica coffee estate with private open-air hinoki tub.',
      amenities: ['Hinoki Bath', 'Coffee Plantation Tour', 'Telescope Deck'],
      hostName: 'Bopanna & Family',
      hostAvatar: '☕'
    },
    {
      id: 'stay-in-5',
      title: 'Palolem Cliffside Ocean Glass Villa',
      category: 'beach',
      location: 'South Goa, Goa',
      rating: 4.94,
      reviewsCount: 63,
      pricePerNight: 265,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
      badge: 'Private Cove Access',
      featured: true,
      description: 'Contemporary minimalist glass villa perched above a secluded Arabian Sea cove with private infinity pool.',
      amenities: ['Infinity Ocean Pool', 'Direct Cove Access', 'Chef on Call', 'Sunset Terrace'],
      hostName: 'Natasha M.',
      hostAvatar: '🌊'
    },
    {
      id: 'stay-in-6',
      title: 'Ganga View Himalayan Alpine Lodge',
      category: 'cabins',
      location: 'Rishikesh, Uttarakhand',
      rating: 4.97,
      reviewsCount: 44,
      pricePerNight: 180,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      badge: 'Wellness & Yoga Haven',
      featured: false,
      description: 'Peaceful timber sanctuary with private yoga pavilion overlooking the Ganges River.',
      amenities: ['Yoga Deck', 'Ayurvedic Spa Menu', 'River View', 'Organic Orchard'],
      hostName: 'Swami Anand',
      hostAvatar: '🧘'
    },
    {
      id: 'stay-in-7',
      title: 'Thar Golden Stargazer Luxury Dome',
      category: 'glamping',
      location: 'Jaisalmer, Rajasthan',
      rating: 4.93,
      reviewsCount: 55,
      pricePerNight: 220,
      beds: 1,
      guests: 2,
      baths: 1,
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
      badge: 'Desert Glamping Oasis',
      featured: true,
      description: 'Climate-controlled geodesic dome located deep in Sam Sand Dunes with skylight observatory roof.',
      amenities: ['Skylight Observatory', 'Ensuite Brass Bath', 'Camel Safari'],
      hostName: 'Fateh Khan',
      hostAvatar: '⛺'
    },
    {
      id: 'stay-in-8',
      title: 'Chembra Peak Rainforest Treehouse',
      category: 'treehouses',
      location: 'Wayanad, Kerala',
      rating: 4.92,
      reviewsCount: 36,
      pricePerNight: 170,
      beds: 2,
      guests: 4,
      baths: 1,
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
      badge: 'Rainforest Immersion',
      featured: false,
      description: 'Teakwood treehouse suspended over Western Ghats jungle with natural spring waterfall bath.',
      amenities: ['Spring Waterfall Bath', 'Canopy Bridge', 'Guided Jungle Trek'],
      hostName: 'Dr. Madhavan',
      hostAvatar: '🌿'
    },
    {
      id: 'stay-in-9',
      title: 'Sahyadri Cloud Cliff Glass Villa',
      category: 'villas',
      location: 'Lonavala, Maharashtra',
      rating: 4.91,
      reviewsCount: 49,
      pricePerNight: 315,
      beds: 4,
      guests: 8,
      baths: 4,
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      badge: 'Monsoon Mist Deck',
      featured: false,
      description: 'Cantilevered glass villa built into Pawna cliff edge with heated infinity plunge pool.',
      amenities: ['Heated Infinity Pool', 'Cantilevered Deck', 'BBQ Grill'],
      hostName: 'Aditya & Riya',
      hostAvatar: '☁️'
    },
    {
      id: 'stay-in-10',
      title: 'Deodar Forest Heritage Cottage',
      category: 'cabins',
      location: 'Shimla, Himachal Pradesh',
      rating: 4.96,
      reviewsCount: 41,
      pricePerNight: 160,
      beds: 3,
      guests: 6,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
      badge: 'Colonial Architecture',
      featured: false,
      description: 'Restored stone cottage in Mashobra with original wooden beams and private apple orchard.',
      amenities: ['Apple Orchard', 'Fireplace', 'High Tea Verandah'],
      hostName: 'Capt. Harish',
      hostAvatar: '🌲'
    },
    {
      id: 'stay-in-11',
      title: 'Punnamada Backwater Floating Villa',
      category: 'villas',
      location: 'Alleppey, Kerala',
      rating: 4.98,
      reviewsCount: 68,
      pricePerNight: 290,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      badge: 'Floating Eco Estate',
      featured: false,
      description: 'Solar-powered eco-luxury floating teak villa anchored in Vembanad Lake with private deck.',
      amenities: ['Lake View Deck', 'Solar Cruiser', 'Ayurvedic Massage'],
      hostName: 'Unnikrishnan Master',
      hostAvatar: '🛶'
    },
    {
      id: 'stay-in-12',
      title: 'Kudle Cliffside Sunset Pavilion',
      category: 'beach',
      location: 'Gokarna, Karnataka',
      rating: 4.93,
      reviewsCount: 33,
      pricePerNight: 210,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      badge: 'Coastal Cliff Haven',
      featured: false,
      description: 'Wooden coastal villa atop Kudle Beach cliffs with hammock decks and sea breeze architecture.',
      amenities: ['Private Beach Stairs', 'Hammock Terrace', 'Fresh Seafood Grill'],
      hostName: 'Ganesh & Priya',
      hostAvatar: '🌅'
    },
    {
      id: 'stay-in-13',
      title: 'Nilgiri Mist Colonial Tea Villa',
      category: 'villas',
      location: 'Ooty, Tamil Nadu',
      rating: 4.95,
      reviewsCount: 38,
      pricePerNight: 230,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      badge: 'Heritage Tea Estate',
      featured: false,
      description: 'Charming stone villa built on 19th-century estate grounds with rose gardens and mountain views.',
      amenities: ['Rose Garden', 'Fireplace Room', 'Tea Walk'],
      hostName: 'Edward & Shalini',
      hostAvatar: '🌹'
    },
    {
      id: 'stay-in-14',
      title: 'Pangong Stargazer Geodesic Eco Dome',
      category: 'glamping',
      location: 'Leh Ladakh',
      rating: 4.97,
      reviewsCount: 46,
      pricePerNight: 250,
      beds: 1,
      guests: 2,
      baths: 1,
      image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=800&q=80',
      badge: 'High-Altitude Frontier',
      featured: false,
      description: 'Insulated luxury dome at 14,000 feet on the banks of Pangong Tso with telescope observatory roof.',
      amenities: ['Clear Telescope Roof', 'Oxygen Concentrator', 'Heated Bed'],
      hostName: 'Tashi Namgyal',
      hostAvatar: '🏔️'
    },
    {
      id: 'stay-in-15',
      title: 'Mullayanagiri Coffee Estate Sanctuary',
      category: 'cabins',
      location: 'Chikmagalur, Karnataka',
      rating: 4.94,
      reviewsCount: 31,
      pricePerNight: 190,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6726a?auto=format&fit=crop&w=800&q=80',
      badge: 'Mountain Coffee Estate',
      featured: false,
      description: 'Secluded timber cabin surrounded by silver oak trees and coffee blossoms at Karnataka highest peak.',
      amenities: ['Estate Coffee Bar', 'Stream Access', 'Bonfire Pit'],
      hostName: 'Karthik Gowda',
      hostAvatar: '☕'
    },
    {
      id: 'stay-in-16',
      title: 'Tiger Hill Mist Tea Planter Bungalow',
      category: 'cabins',
      location: 'Darjeeling, West Bengal',
      rating: 4.96,
      reviewsCount: 37,
      pricePerNight: 215,
      beds: 3,
      guests: 6,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      badge: 'Kanchenjunga View',
      featured: false,
      description: 'Colonial tea planter bungalow with unobstructed views of Mt. Kanchenjunga sunrise and fireplace.',
      amenities: ['Kanchenjunga Sunrise View', 'Fireplace', 'First-Flush Tea Tasting'],
      hostName: 'Prabal & Sunita',
      hostAvatar: '🍵'
    },
    {
      id: 'stay-in-17',
      title: 'Cloud End Pine Glass House',
      category: 'cabins',
      location: 'Mussoorie, Uttarakhand',
      rating: 4.93,
      reviewsCount: 29,
      pricePerNight: 185,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      badge: 'Doon Valley Panorama',
      featured: false,
      description: 'Glass-walled pine cottage perched at the western edge of Mussoorie overlooking winter line sunsets.',
      amenities: ['Winter Line Deck', 'Starlink', 'Floor Heating'],
      hostName: 'Capt. Rawat',
      hostAvatar: '🏔️'
    },
    {
      id: 'stay-in-18',
      title: 'French Quarter Colonial Heritage Villa',
      category: 'villas',
      location: 'Pondicherry, Tamil Nadu',
      rating: 4.95,
      reviewsCount: 58,
      pricePerNight: 240,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      badge: 'French Quarter Heritage',
      featured: false,
      description: 'Mustard-yellow French colonial courtyard villa with bougainvillea garden and private plunge pool.',
      amenities: ['Courtyard Pool', 'Bougainvillea Garden', 'French Bakery Delivery'],
      hostName: 'Jean-Luc & Meera',
      hostAvatar: '🥐'
    },
    {
      id: 'stay-in-19',
      title: 'Orchid Jungle Canopy Treehouse',
      category: 'treehouses',
      location: 'Kaziranga, Assam',
      rating: 4.94,
      reviewsCount: 33,
      pricePerNight: 195,
      beds: 2,
      guests: 4,
      baths: 1,
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      badge: 'Wilderness Boundary',
      featured: false,
      description: 'Elevated bamboo treehouse overlooking Brahmaputra floodplain reserve with wildlife spotting deck.',
      amenities: ['Wildlife Telescope', 'Bamboo Dining', 'Safari Booking Desk'],
      hostName: 'Bhaskar Gogoi',
      hostAvatar: '🦏'
    },
    {
      id: 'stay-in-20',
      title: 'Royal Desert Rose Safari Glamping Dome',
      category: 'glamping',
      location: 'Pushkar, Rajasthan',
      rating: 4.92,
      reviewsCount: 40,
      pricePerNight: 205,
      beds: 1,
      guests: 2,
      baths: 1,
      image: 'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&w=800&q=80',
      badge: 'Sacred Lake Oasis',
      featured: false,
      description: 'Luxury bohemian desert dome set amidst rose farms with open sky hot tub and traditional sitar nights.',
      amenities: ['Sky Hot Tub', 'Rose Farm Walk', 'Sitar Evening'],
      hostName: 'Chandraveer Singh',
      hostAvatar: '🥀'
    },
    {
      id: 'stay-in-21',
      title: 'Awas Beachfront Coconut Grove Villa',
      category: 'beach',
      location: 'Alibaug, Maharashtra',
      rating: 4.91,
      reviewsCount: 45,
      pricePerNight: 280,
      beds: 4,
      guests: 8,
      baths: 4,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      badge: 'Private Beach Lawn',
      featured: false,
      description: 'Sprawling coastal villa with lush coconut lawns, private swimming pool, and direct path to Awas Beach.',
      amenities: ['Private Pool', 'Coconut Lawn', 'Speedboat Transfer Access'],
      hostName: 'Vikram & Shruti',
      hostAvatar: '🌴'
    },
    {
      id: 'stay-in-22',
      title: 'Pillar Rocks Mist Cliffside Sanctuary',
      category: 'cabins',
      location: 'Kodaikanal, Tamil Nadu',
      rating: 4.96,
      reviewsCount: 35,
      pricePerNight: 175,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
      badge: 'Pine Forest Retreat',
      featured: false,
      description: 'Stone and glass cottage built into Palani hill slopes with eucalyptus scented air and mist deck.',
      amenities: ['Eucalyptus Garden', 'Fireplace', 'Valley Deck'],
      hostName: 'Dr. Subramanian',
      hostAvatar: '🌲'
    },
    {
      id: 'stay-in-23',
      title: 'Apharwat Peak Alpine Ski Chalet',
      category: 'cabins',
      location: 'Gulmarg, Jammu & Kashmir',
      rating: 4.99,
      reviewsCount: 62,
      pricePerNight: 350,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      badge: 'Ski-In Ski-Out Chalet',
      featured: true,
      description: 'Luxury Kashmiri pine ski chalet with heated floors, Kashmiri kehwa tea bar, and gondola access.',
      amenities: ['Ski Storage', 'Kashmiri Kehwa Bar', 'Heated Stone Floors'],
      hostName: 'Tariq & Bilal',
      hostAvatar: '❄️'
    },
    {
      id: 'stay-in-24',
      title: 'Nakki Lake Marble Heritage Pavilion',
      category: 'villas',
      location: 'Mount Abu, Rajasthan',
      rating: 4.93,
      reviewsCount: 28,
      pricePerNight: 210,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      badge: 'Hill Station Royal Retreat',
      featured: false,
      description: 'Charming marble pavilion set atop Aravali granite hills with private garden and sunset view terrace.',
      amenities: ['Aravali Sunset Deck', 'Marble Courtyard', 'Heritage Dining'],
      hostName: 'Thakur Mahendra',
      hostAvatar: '🏰'
    },
    {
      id: 'stay-in-25',
      title: 'Black Sand Cliff Edge Bamboo Villa',
      category: 'beach',
      location: 'Varkala, Kerala',
      rating: 4.97,
      reviewsCount: 51,
      pricePerNight: 225,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
      badge: 'Red Cliff Ocean Panorama',
      featured: true,
      description: 'Eco-architectural bamboo villa set right at the edge of Varkala red cliffs with mineral spring access.',
      amenities: ['Cliff Sunset Deck', 'Mineral Spring Path', 'Ayurvedic Breakfast'],
      hostName: 'Sujith & Linnea',
      hostAvatar: '🌊'
    },
    {
      id: 'stay-res-1',
      title: 'Kumarakom Backwater Palace Resort',
      category: 'resorts',
      location: 'Kumarakom, Kerala',
      rating: 4.98,
      reviewsCount: 68,
      pricePerNight: 320,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      badge: 'Backwater Luxury Resort',
      featured: true,
      description: '5-star lakeside luxury resort spread across coconut palm islands with private pool villas and lagoon cruises.',
      amenities: ['Lagoon Infinity Pool', 'Ayurvedic Spa Centre', 'Houseboat Dining'],
      hostName: 'Kuriakose & Family',
      hostAvatar: '🌴'
    },
    {
      id: 'stay-res-2',
      title: 'Coorg Wilderness Spa & Golf Resort',
      category: 'resorts',
      location: 'Coorg, Karnataka',
      rating: 4.97,
      reviewsCount: 54,
      pricePerNight: 285,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      badge: 'Rainforest Spa Resort',
      featured: true,
      description: 'Luxury eco-resort nestled deep inside rainforest hills with heated infinity pool overlooking valley mists.',
      amenities: ['Heated Valley Pool', 'Rainforest Spa', 'Organic Estate Dining'],
      hostName: 'Muthappa & Coorg Team',
      hostAvatar: '🍃'
    },
    {
      id: 'stay-res-3',
      title: 'Rishikesh Ganga Wellness & Spa Resort',
      category: 'resorts',
      location: 'Rishikesh, Uttarakhand',
      rating: 4.96,
      reviewsCount: 49,
      pricePerNight: 260,
      beds: 2,
      guests: 4,
      baths: 2,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      badge: 'Himalayan Wellness Resort',
      featured: false,
      description: 'Holistic riverfront luxury wellness resort with daily hydrotherapy, private yoga pavilion, and Ganges view suites.',
      amenities: ['Hydrotherapy Pool', 'Ganga Aarti Deck', 'Sattvic Gourmet Restaurant'],
      hostName: 'Dr. Radheshyam',
      hostAvatar: '🧘'
    },
    {
      id: 'stay-res-4',
      title: 'Wildflower Hall Alpine Forest Resort',
      category: 'resorts',
      location: 'Shimla, Himachal Pradesh',
      rating: 4.99,
      reviewsCount: 82,
      pricePerNight: 420,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      badge: 'High Alpine Castle Resort',
      featured: true,
      description: 'Iconic mountain luxury resort set at 8,250 ft amongst pine forests with heated outdoor whirlpool facing snow peaks.',
      amenities: ['Heated Outdoor Whirlpool', 'Cedar Spa', 'Himalayan View Bar'],
      hostName: 'Oberoi Hospitality Team',
      hostAvatar: '🏔️'
    },
    {
      id: 'stay-res-5',
      title: 'Zuri White Sands Beach & Golf Resort',
      category: 'resorts',
      location: 'South Goa, Goa',
      rating: 4.95,
      reviewsCount: 61,
      pricePerNight: 310,
      beds: 3,
      guests: 6,
      baths: 3,
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
      badge: 'Beachfront Lagoon Resort',
      featured: false,
      description: 'Sprawling 38-acre beachfront luxury resort on Varca Beach featuring Goa largest meandering lagoon pool.',
      amenities: ['Lagoon Pool Complex', 'Private Beach Lounge', 'Casino & Golf Access'],
      hostName: 'Varca Beach Resort Team',
      hostAvatar: '🏖️'
    }
  ];

  // Application State
  let currentCategory = 'all';
  let selectedLocation = 'all';
  let selectedGuests = 2;
  let stayNights = 4;
  let wishlist = JSON.parse(localStorage.getItem('stayora_wishlist') || '[]');
  let currentUser = JSON.parse(localStorage.getItem('stayora_user') || 'null');

  // DOM Elements
  const staysGrid = document.getElementById('stays-grid');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const navWishlistBtn = document.getElementById('nav-wishlist-btn');
  const wishlistCountBadge = document.getElementById('wishlist-count');

  // Wishlist Drawer Elements
  const wishlistDrawerBackdrop = document.getElementById('wishlist-drawer-backdrop');
  const wishlistDrawerClose = document.getElementById('wishlist-drawer-close');
  const wishlistDrawerBody = document.getElementById('wishlist-drawer-body');
  const wishlistDrawerCount = document.getElementById('wishlist-drawer-count');

  // Auth Elements
  const authNavContainer = document.getElementById('auth-nav-container');
  const navLoginBtn = document.getElementById('nav-login-btn');
  const navSignupBtn = document.getElementById('nav-signup-btn');
  const drawerLoginBtn = document.getElementById('drawer-login-btn');
  const drawerSignupBtn = document.getElementById('drawer-signup-btn');
  const authModalBackdrop = document.getElementById('auth-modal-backdrop');
  const authModalClose = document.getElementById('auth-modal-close');
  const tabLoginBtn = document.getElementById('tab-login-btn');
  const tabSignupBtn = document.getElementById('tab-signup-btn');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  // Search Elements
  const locationSelect = document.getElementById('location-select');
  const guestsSelect = document.getElementById('guests-select');
  const dateFieldTrigger = document.getElementById('date-field-trigger');
  const selectedDatesText = document.getElementById('selected-dates-text');
  const searchBtn = document.getElementById('search-btn');
  const datePopover = document.getElementById('date-popover');
  const popoverClose = document.getElementById('popover-close');
  const popoverApplyBtn = document.getElementById('popover-apply-btn');
  const checkInInput = document.getElementById('check-in-date');
  const checkOutInput = document.getElementById('check-out-date');
  const popoverNightsText = document.getElementById('popover-nights-count');

  const filterSummaryBar = document.getElementById('filter-summary-bar');
  const filterSummaryText = document.getElementById('filter-summary-text');
  const resetFilterBtn = document.getElementById('reset-filter-btn');
  const emptyState = document.getElementById('empty-state');
  const emptyResetBtn = document.getElementById('empty-reset-btn');

  // Modal Elements
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalContent = document.getElementById('modal-content');

  // Mobile Drawer Elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  // Easter Egg Elements
  const vipModalBackdrop = document.getElementById('vip-modal-backdrop');
  const vipCloseBtn = document.getElementById('vip-close-btn');
  const vipClaimBtn = document.getElementById('vip-claim-btn');
  const brandLogo = document.querySelector('.brand-logo');

  // --------------------------------------------------------------------------
  // 2. Render Functions
  // --------------------------------------------------------------------------
  function renderStaysGrid() {
    const filtered = staysData.filter(stay => {
      const matchCategory = currentCategory === 'all' || stay.category === currentCategory;
      const matchLocation = selectedLocation === 'all' || stay.location.toLowerCase().includes(selectedLocation.toLowerCase());
      const matchGuests = stay.guests >= selectedGuests;
      return matchCategory && matchLocation && matchGuests;
    });

    const isFiltered = currentCategory !== 'all' || selectedLocation !== 'all' || selectedGuests > 1;
    if (isFiltered) {
      filterSummaryBar.classList.remove('hidden');
      let text = `Showing ${filtered.length} stay${filtered.length === 1 ? '' : 's'}`;
      if (currentCategory !== 'all') text += ` in ${currentCategory.toUpperCase()}`;
      if (selectedLocation !== 'all') text += ` matching "${selectedLocation}"`;
      if (selectedGuests > 1) text += ` for ${selectedGuests}+ guests`;
      filterSummaryText.textContent = text;
    } else {
      filterSummaryBar.classList.add('hidden');
    }

    if (filtered.length === 0) {
      staysGrid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    } else {
      emptyState.classList.add('hidden');
    }

    staysGrid.innerHTML = filtered.map(stay => {
      const isLiked = wishlist.includes(stay.id);
      return `
        <article class="property-card" data-id="${stay.id}">
          <div class="card-img-wrap">
            <img src="${stay.image}" alt="${stay.title}" class="card-img" loading="lazy">
            <span class="card-badge">${stay.badge}</span>
            <button class="card-like-btn ${isLiked ? 'liked' : ''}" data-id="${stay.id}" aria-label="Save to wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
          <div class="card-content">
            <div class="card-header-row">
              <span class="card-location">📍 ${stay.location}</span>
              <div class="card-rating">
                <span class="rating-star">★</span>
                <span>${stay.rating.toFixed(2)} (${stay.reviewsCount})</span>
              </div>
            </div>
            <h3 class="card-title">${stay.title}</h3>
            <div class="card-specs">
              <span class="spec-item">👥 ${stay.guests} guests</span>
              <span class="spec-item">🛏️ ${stay.beds} beds</span>
              <span class="spec-item">🚿 ${stay.baths} baths</span>
            </div>
            <div class="card-footer-row">
              <div class="card-price-wrap">
                <span class="price-amount">$${stay.pricePerNight}</span>
                <span class="price-period">per night</span>
              </div>
              <button class="btn btn-secondary btn-sm btn-inspect">Inspect Stay</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    document.querySelectorAll('.property-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-like-btn')) return;
        const stayId = card.getAttribute('data-id');
        openStayModal(stayId);
      });
    });

    document.querySelectorAll('.card-like-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stayId = btn.getAttribute('data-id');
        toggleWishlist(stayId, btn);
      });
    });
  }

  function updateWishlistBadge() {
    wishlistCountBadge.textContent = wishlist.length;
  }

  function toggleWishlist(stayId, buttonEl) {
    if (wishlist.includes(stayId)) {
      wishlist = wishlist.filter(id => id !== stayId);
      if (buttonEl) buttonEl.classList.remove('liked');
    } else {
      wishlist.push(stayId);
      if (buttonEl) buttonEl.classList.add('liked');
    }
    localStorage.setItem('stayora_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    renderStaysGrid();
    if (!wishlistDrawerBackdrop.classList.contains('hidden')) {
      renderWishlistDrawerContent();
    }
  }

  // Wishlist Side Drawer Controllers
  function openWishlistDrawer() {
    renderWishlistDrawerContent();
    wishlistDrawerBackdrop.classList.remove('hidden');
  }

  function closeWishlistDrawer() {
    wishlistDrawerBackdrop.classList.add('hidden');
  }

  function renderWishlistDrawerContent() {
    const savedStays = staysData.filter(stay => wishlist.includes(stay.id));
    wishlistDrawerCount.textContent = savedStays.length;

    if (savedStays.length === 0) {
      wishlistDrawerBody.innerHTML = `
        <div class="wishlist-empty-box">
          <div class="wishlist-empty-icon">🤍</div>
          <h4 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 6px;">Your Wishlist is Empty</h4>
          <p style="font-size: 0.88rem; color: var(--text-secondary);">Tap the heart icon (♥) on any property card to save your favorite architectural sanctuaries here.</p>
        </div>
      `;
      return;
    }

    wishlistDrawerBody.innerHTML = savedStays.map(stay => `
      <div class="wishlist-item" data-id="${stay.id}">
        <img src="${stay.image}" alt="${stay.title}" class="wishlist-item-img">
        <div class="wishlist-item-info">
          <span class="wishlist-item-loc">📍 ${stay.location}</span>
          <h4 class="wishlist-item-title">${stay.title}</h4>
          <span class="wishlist-item-price">$${stay.pricePerNight} / night</span>
        </div>
        <button class="wishlist-remove-btn" data-id="${stay.id}" title="Remove from wishlist">&times;</button>
      </div>
    `).join('');

    document.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stayId = btn.getAttribute('data-id');
        toggleWishlist(stayId, null);
      });
    });
  }

  navWishlistBtn.addEventListener('click', openWishlistDrawer);
  wishlistDrawerClose.addEventListener('click', closeWishlistDrawer);
  wishlistDrawerBackdrop.addEventListener('click', (e) => {
    if (e.target === wishlistDrawerBackdrop) closeWishlistDrawer();
  });

  // User Auth State Manager
  function renderUserAuthState() {
    if (currentUser) {
      authNavContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 0.88rem; font-weight: 700; color: var(--text-primary);">👤 ${currentUser.name.split(' ')[0]}</span>
          <button class="btn btn-secondary btn-sm" id="logout-btn">Log Out</button>
        </div>
      `;
      document.getElementById('logout-btn').addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('stayora_user');
        renderUserAuthState();
      });
    } else {
      authNavContainer.innerHTML = `
        <button class="btn btn-secondary btn-sm" id="nav-login-btn">Log In</button>
        <button class="btn btn-primary btn-sm" id="nav-signup-btn">Sign Up</button>
      `;
      document.getElementById('nav-login-btn').addEventListener('click', () => openAuthModal('login'));
      document.getElementById('nav-signup-btn').addEventListener('click', () => openAuthModal('signup'));
    }
  }

  // --------------------------------------------------------------------------
  // 3. Search & Interactive Date Picker Controllers
  // --------------------------------------------------------------------------
  function calculateNights() {
    const cIn = new Date(checkInInput.value);
    const cOut = new Date(checkOutInput.value);
    if (!isNaN(cIn) && !isNaN(cOut) && cOut > cIn) {
      const diffTime = Math.abs(cOut - cIn);
      stayNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    } else {
      stayNights = 1;
    }

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const inStr = !isNaN(cIn) ? `${months[cIn.getMonth()]} ${cIn.getDate()}` : 'Sep 10';
    const outStr = !isNaN(cOut) ? `${months[cOut.getMonth()]} ${cOut.getDate()}` : 'Sep 14';

    selectedDatesText.textContent = `${stayNights} Night${stayNights === 1 ? '' : 's'} (${inStr} – ${outStr})`;
    popoverNightsText.textContent = `Selected: ${stayNights} Night${stayNights === 1 ? '' : 's'} (${inStr} – ${outStr})`;
  }

  dateFieldTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    datePopover.classList.toggle('open');
  });

  popoverClose.addEventListener('click', () => datePopover.classList.remove('open'));
  popoverApplyBtn.addEventListener('click', () => datePopover.classList.remove('open'));

  checkInInput.addEventListener('change', () => {
    if (new Date(checkOutInput.value) <= new Date(checkInInput.value)) {
      const nextDay = new Date(checkInInput.value);
      nextDay.setDate(nextDay.getDate() + 1);
      checkOutInput.value = nextDay.toISOString().split('T')[0];
    }
    calculateNights();
  });

  checkOutInput.addEventListener('change', calculateNights);

  document.addEventListener('click', (e) => {
    if (!datePopover.contains(e.target) && !dateFieldTrigger.contains(e.target)) {
      datePopover.classList.remove('open');
    }
  });

  searchBtn.addEventListener('click', () => {
    selectedLocation = locationSelect.value;
    selectedGuests = parseInt(guestsSelect.value, 10);
    renderStaysGrid();
    document.getElementById('featured-stays').scrollIntoView({ behavior: 'smooth' });
  });

  function resetAllFilters() {
    currentCategory = 'all';
    selectedLocation = 'all';
    selectedGuests = 1;
    locationSelect.value = 'all';
    guestsSelect.value = '1';
    categoryTabs.forEach(t => t.classList.remove('active'));
    document.querySelector('.category-tab[data-category="all"]').classList.add('active');
    renderStaysGrid();
  }

  resetFilterBtn.addEventListener('click', resetAllFilters);
  emptyResetBtn.addEventListener('click', resetAllFilters);

  // --------------------------------------------------------------------------
  // 4. Category Filter Logic
  // --------------------------------------------------------------------------
  const allCategoryTabs = document.querySelectorAll('.category-tab, .category-nav-link');
  allCategoryTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      allCategoryTabs.forEach(t => t.classList.remove('active'));
      const cat = tab.getAttribute('data-category');
      document.querySelectorAll(`[data-category="${cat}"]`).forEach(t => t.classList.add('active'));
      currentCategory = cat;
      renderStaysGrid();
      if (tab.classList.contains('category-nav-link')) {
        document.getElementById('featured-stays').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. Auth Modal Controllers
  // --------------------------------------------------------------------------
  function openAuthModal(mode = 'login') {
    authModalBackdrop.classList.remove('hidden');
    switchAuthTab(mode);
  }

  function switchAuthTab(mode) {
    if (mode === 'login') {
      tabLoginBtn.classList.add('active');
      tabSignupBtn.classList.remove('active');
      loginForm.classList.remove('hidden');
      signupForm.classList.add('hidden');
    } else {
      tabSignupBtn.classList.add('active');
      tabLoginBtn.classList.remove('active');
      signupForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
    }
  }

  tabLoginBtn.addEventListener('click', () => switchAuthTab('login'));
  tabSignupBtn.addEventListener('click', () => switchAuthTab('signup'));
  authModalClose.addEventListener('click', () => authModalBackdrop.classList.add('hidden'));

  drawerLoginBtn.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    openAuthModal('login');
  });

  drawerSignupBtn.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    openAuthModal('signup');
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    currentUser = { name: email.split('@')[0], email: email };
    localStorage.setItem('stayora_user', JSON.stringify(currentUser));
    authModalBackdrop.classList.add('hidden');
    renderUserAuthState();
  });

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    currentUser = { name: name, email: email };
    localStorage.setItem('stayora_user', JSON.stringify(currentUser));
    authModalBackdrop.classList.add('hidden');
    renderUserAuthState();
  });

  authModalBackdrop.addEventListener('click', (e) => {
    if (e.target === authModalBackdrop) authModalBackdrop.classList.add('hidden');
  });

  // --------------------------------------------------------------------------
  // 6. Inspector Detail Modal System
  // --------------------------------------------------------------------------
  function openStayModal(stayId) {
    const stay = staysData.find(s => s.id === stayId);
    if (!stay) return;

    let modalNights = stayNights || 4;

    function renderModalBody() {
      const nightlyTotal = stay.pricePerNight * modalNights;
      const cleaningFee = 60;
      const serviceFee = 45;
      const total = nightlyTotal + cleaningFee + serviceFee;

      modalContent.innerHTML = `
        <div class="modal-gallery-side">
          <img src="${stay.image}" alt="${stay.title}" class="modal-main-img">
        </div>
        
        <div class="modal-info-side">
          <span class="card-badge" style="position: static; display: inline-block; margin-bottom: 12px; width: fit-content;">${stay.badge}</span>
          <h2 class="modal-stay-title">${stay.title}</h2>
          <p class="modal-stay-loc">📍 ${stay.location}</p>
          
          <div class="card-specs" style="margin-bottom: 20px;">
            <span class="spec-item">👥 ${stay.guests} Guests</span>
            <span class="spec-item">🛏️ ${stay.beds} Beds</span>
            <span class="spec-item">🚿 ${stay.baths} Baths</span>
            <span class="spec-item">★ ${stay.rating.toFixed(2)} (${stay.reviewsCount})</span>
          </div>

          <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 20px;">
            ${stay.description}
          </p>

          <div class="modal-amenities-wrap">
            ${stay.amenities.map(a => `<span class="amenity-chip">✓ ${a}</span>`).join('')}
          </div>

          <!-- Price Calculator -->
          <div class="modal-calculator-box">
            <h4 class="calc-title">Stay Duration Calculator</h4>
            
            <div class="calc-counter-row">
              <span style="font-size: 0.9rem; font-weight: 700;">Nights Duration:</span>
              <div class="calc-counter-ctrl">
                <button class="ctrl-btn" id="night-minus">-</button>
                <span style="font-weight: 800; font-size: 1rem; width: 24px; text-align: center;">${modalNights}</span>
                <button class="ctrl-btn" id="night-plus">+</button>
              </div>
            </div>

            <div class="calc-breakdown-row">
              <span>$${stay.pricePerNight} x ${modalNights} nights</span>
              <span>$${nightlyTotal}</span>
            </div>
            <div class="calc-breakdown-row">
              <span>Cleaning & Sanitation Fee</span>
              <span>$${cleaningFee}</span>
            </div>
            <div class="calc-breakdown-row">
              <span>Stayora Audit & Service Fee</span>
              <span>$${serviceFee}</span>
            </div>

            <div class="calc-total-row">
              <span>Total Stay Preview</span>
              <span style="color: var(--accent-primary);">$${total}</span>
            </div>

            <button class="btn btn-primary btn-reserve" id="demo-reserve-btn">
              <span>Reserve Request (Demo)</span>
            </button>
            <div id="reserve-status" class="hidden" style="margin-top: 10px; font-size: 0.85rem; color: #10B981; font-weight: 700; text-align: center;">
              ✓ Demo Reservation Requested!
            </div>
          </div>
        </div>
      `;

      document.getElementById('night-minus').addEventListener('click', () => {
        if (modalNights > 1) { modalNights--; renderModalBody(); }
      });
      document.getElementById('night-plus').addEventListener('click', () => {
        modalNights++; renderModalBody();
      });
      document.getElementById('demo-reserve-btn').addEventListener('click', () => {
        document.getElementById('reserve-status').classList.remove('hidden');
      });
    }

    renderModalBody();
    modalBackdrop.classList.remove('hidden');
  }

  modalCloseBtn.addEventListener('click', () => modalBackdrop.classList.add('hidden'));
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add('hidden');
  });

  // --------------------------------------------------------------------------
  // 7. Mobile Menu & Drawer
  // --------------------------------------------------------------------------
  mobileMenuBtn.addEventListener('click', () => mobileDrawer.classList.add('open'));
  drawerCloseBtn.addEventListener('click', () => mobileDrawer.classList.remove('open'));
  drawerLinks.forEach(link => link.addEventListener('click', () => mobileDrawer.classList.remove('open')));

  // --------------------------------------------------------------------------
  // 8. Konami Code & Easter Egg VIP Pass
  // --------------------------------------------------------------------------
  const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiSequence[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiSequence.length) {
        unlockVipModal();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  let logoClickCount = 0;
  let logoClickTimer = null;
  brandLogo.addEventListener('click', (e) => {
    e.preventDefault();
    logoClickCount++;
    clearTimeout(logoClickTimer);
    if (logoClickCount >= 3) {
      unlockVipModal();
      logoClickCount = 0;
    } else {
      logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 1000);
    }
  });

  function unlockVipModal() {
    vipModalBackdrop.classList.remove('hidden');
  }

  vipCloseBtn.addEventListener('click', () => { vipModalBackdrop.classList.add('hidden'); });
  vipClaimBtn.addEventListener('click', () => { vipModalBackdrop.classList.add('hidden'); });

  // Scroll-activated Glass to Solid White Navbar
  const navbarEl = document.getElementById('navbar');
  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbarEl.classList.add('scrolled');
    } else {
      navbarEl.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll);



  // --------------------------------------------------------------------------
  // 9. Premium Feature Carousel Controller (Auto-sliding, Infinite Loop & Touch Swipe)
  // --------------------------------------------------------------------------
  const carouselTrack = document.getElementById('carousel-track');
  const carouselPrevBtn = document.getElementById('carousel-prev');
  const carouselNextBtn = document.getElementById('carousel-next');
  const carouselDotsContainer = document.getElementById('carousel-dots');
  const carouselWrapper = document.getElementById('carousel-wrapper');

  if (carouselTrack && carouselDotsContainer) {
    const cards = carouselTrack.querySelectorAll('.carousel-card');
    const totalCards = cards.length;
    let currentIndex = 0;
    let carouselInterval = null;

    function updateCarousel() {
      carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
      
      const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % totalCards;
      updateCarousel();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + totalCards) % totalCards;
      updateCarousel();
    }

    function startAutoSlide() {
      stopAutoSlide();
      carouselInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoSlide() {
      if (carouselInterval) clearInterval(carouselInterval);
    }

    if (carouselNextBtn) {
      carouselNextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoSlide();
      });
    }

    if (carouselPrevBtn) {
      carouselPrevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoSlide();
      });
    }

    const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'), 10);
        if (!isNaN(index)) {
          currentIndex = index;
          updateCarousel();
          startAutoSlide();
        }
      });
    });

    if (carouselWrapper) {
      carouselWrapper.addEventListener('mouseenter', stopAutoSlide);
      carouselWrapper.addEventListener('mouseleave', startAutoSlide);

      // Touch Swipe Support for Mobile
      let touchStartX = 0;
      let touchEndX = 0;

      carouselWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      carouselWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });

      function handleSwipe() {
        const threshold = 40;
        if (touchEndX < touchStartX - threshold) {
          nextSlide();
          startAutoSlide();
        } else if (touchEndX > touchStartX + threshold) {
          prevSlide();
          startAutoSlide();
        }
      }
    }

    window.addEventListener('resize', updateCarousel);
    startAutoSlide();
  }

  // Footer Interactive Actions (Language, Currency, Legal Modals)
  const langBtn = document.getElementById('footer-lang-btn');
  const currencyBtn = document.getElementById('footer-currency-btn');
  const privacyBtn = document.getElementById('footer-privacy-btn');
  const termsBtn = document.getElementById('footer-terms-btn');
  const companyBtn = document.getElementById('footer-company-btn');

  const langModalBackdrop = document.getElementById('lang-modal-backdrop');
  const langModalClose = document.getElementById('lang-modal-close');
  const currentLangText = document.getElementById('current-lang-text');

  const currencyModalBackdrop = document.getElementById('currency-modal-backdrop');
  const currencyModalClose = document.getElementById('currency-modal-close');
  const currentCurrencySymbol = document.getElementById('current-currency-symbol');
  const currentCurrencyCode = document.getElementById('current-currency-code');

  if (langBtn) {
    langBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (langModalBackdrop) langModalBackdrop.classList.remove('hidden');
    });
  }

  if (langModalClose) {
    langModalClose.addEventListener('click', () => langModalBackdrop.classList.add('hidden'));
  }

  if (langModalBackdrop) {
    langModalBackdrop.addEventListener('click', (e) => {
      if (e.target === langModalBackdrop) langModalBackdrop.classList.add('hidden');
    });
  }

  document.querySelectorAll('#lang-modal .picker-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#lang-modal .picker-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const chosenLang = card.getAttribute('data-lang');
      if (currentLangText) currentLangText.textContent = chosenLang;
      langModalBackdrop.classList.add('hidden');
    });
  });

  if (currencyBtn) {
    currencyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (currencyModalBackdrop) currencyModalBackdrop.classList.remove('hidden');
    });
  }

  if (currencyModalClose) {
    currencyModalClose.addEventListener('click', () => currencyModalBackdrop.classList.add('hidden'));
  }

  if (currencyModalBackdrop) {
    currencyModalBackdrop.addEventListener('click', (e) => {
      if (e.target === currencyModalBackdrop) currencyModalBackdrop.classList.add('hidden');
    });
  }

  document.querySelectorAll('#currency-modal .picker-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#currency-modal .picker-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const symbol = card.getAttribute('data-symbol');
      const code = card.getAttribute('data-code');
      if (currentCurrencySymbol) currentCurrencySymbol.textContent = symbol;
      if (currentCurrencyCode) currentCurrencyCode.textContent = code;
      currencyModalBackdrop.classList.add('hidden');
    });
  });

  // Footer Category Link Handler
  document.querySelectorAll('.footer-category-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = link.getAttribute('data-category');
      allCategoryTabs.forEach(t => t.classList.remove('active'));
      document.querySelectorAll(`[data-category="${cat}"]`).forEach(t => t.classList.add('active'));
      currentCategory = cat;
      renderStaysGrid();
      document.getElementById('featured-stays').scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (privacyBtn) {
    privacyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('🔒 Stayora Privacy Policy:\n\nWe respect your privacy and protect your personal data with 256-bit encryption. No data is sold to third parties.');
    });
  }

  if (termsBtn) {
    termsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('📜 Stayora Terms of Service:\n\nAll bookings are backed by our 100% Verified Stay Guarantee & transparent cancellation policies.');
    });
  }

  if (companyBtn) {
    companyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('🏢 Stayora Inc. Company Details:\n\nStayora Hospitality Network Pvt Ltd\nCIN: U74999KA2026PTC109821\nBangalore & Gurgaon, India');
    });
  }

  // Init App
  handleNavbarScroll();
  calculateNights();
  updateWishlistBadge();
  renderUserAuthState();
  renderStaysGrid();
});
