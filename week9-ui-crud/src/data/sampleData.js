// Sample data for Week 9.
// There is no backend yet, so the website starts with this data.
// In Week 11 this will come from Express + MongoDB instead.

export const CATEGORIES = ['Cameras', 'Bicycles', 'Tools', 'Furniture', 'Camping', 'Electronics'];

export const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];

export const sampleItems = [
  {
    id: '1', name: 'Canon EOS 250D Camera', description: 'DSLR camera with an 18-55mm lens, charger and bag.',
    category: 'Cameras', pricePerDay: 8, condition: 'Like New', isAvailable: true,
    imageUrl: '/images/camera.jpg', locationName: 'Al Khuwair, Muscat', owner: 'Khalid',
  },
  {
    id: '2', name: 'Mountain Bike', description: '21-speed mountain bike with helmet included.',
    category: 'Bicycles', pricePerDay: 4, condition: 'Good', isAvailable: true,
    imageUrl: '/images/bike.jpg', locationName: 'Qurum, Muscat', owner: 'Yahya',
  },
  {
    id: '3', name: 'Electric Drill Set', description: 'Cordless drill with two batteries and 30 drill bits.',
    category: 'Tools', pricePerDay: 3, condition: 'Good', isAvailable: true,
    imageUrl: '/images/drill.jpg', locationName: 'Al Seeb, Muscat', owner: 'Khalid',
  },
  {
    id: '4', name: 'Folding Tables (set of 4)', description: 'Plastic folding tables, good for parties and events.',
    category: 'Furniture', pricePerDay: 6, condition: 'Fair', isAvailable: true,
    imageUrl: '/images/tables.jpg', locationName: 'Ruwi, Muscat', owner: 'Yahya',
  },
  {
    id: '5', name: '4-Person Camping Tent', description: 'Waterproof tent, easy to set up in 10 minutes.',
    category: 'Camping', pricePerDay: 5, condition: 'Like New', isAvailable: true,
    imageUrl: '/images/tent.jpg', locationName: 'Al Amerat, Muscat', owner: 'Khalid',
  },
  {
    id: '6', name: 'HD Projector', description: 'Full HD projector with HDMI cable and a 100 inch screen.',
    category: 'Electronics', pricePerDay: 7, condition: 'Good', isAvailable: true,
    imageUrl: '/images/projector.jpg', locationName: 'Al Khoudh, Muscat', owner: 'Yahya',
  },
  {
    id: '7', name: 'Camera Tripod', description: 'Aluminium tripod, 160 cm, works with phones and cameras.',
    category: 'Cameras', pricePerDay: 1.5, condition: 'New', isAvailable: true,
    imageUrl: '/images/tripod.jpg', locationName: 'Bausher, Muscat', owner: 'Yahya',
  },
  {
    id: '8', name: 'Aluminium Step Ladder', description: 'Aluminium step ladder with 5 steps. Currently being repaired.',
    category: 'Tools', pricePerDay: 2, condition: 'Fair', isAvailable: false,
    imageUrl: '/images/ladder.jpg', locationName: 'Nizwa', owner: 'Khalid',
  },
];

export const sampleRequests = [
  {
    id: 'r1', itemId: '1', itemName: 'Canon EOS 250D Camera', renter: 'Yahya', owner: 'Khalid',
    startDate: '2026-11-20', endDate: '2026-11-23', totalPrice: 24, status: 'pending',
  },
  {
    id: 'r2', itemId: '2', itemName: 'Mountain Bike', renter: 'Khalid', owner: 'Yahya',
    startDate: '2026-11-18', endDate: '2026-11-20', totalPrice: 8, status: 'pending',
  },
  {
    id: 'r3', itemId: '6', itemName: 'HD Projector', renter: 'Khalid', owner: 'Yahya',
    startDate: '2026-11-25', endDate: '2026-11-26', totalPrice: 7, status: 'accepted',
  },
];
