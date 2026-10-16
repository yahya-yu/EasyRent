// Fills MongoDB with sample data.  Run:  npm run seed   (inside the backend folder)
// WARNING: it deletes the existing EasyRent data first.
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import User from '../models/User.js';
import Item from '../models/Item.js';
import Category from '../models/Category.js';
import RentalRequest from '../models/RentalRequest.js';
import { calculateTotalPrice } from '../utils/rentalPrice.js';

// Returns the date that is `days` days from today, at midnight UTC.
function daysFromToday(days) {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + days));
}

const categoryData = [
  { name: 'Cameras', description: 'Cameras, lenses and tripods' },
  { name: 'Bicycles', description: 'Bikes for the city and mountains' },
  { name: 'Tools', description: 'Drills, ladders and garden tools' },
  { name: 'Furniture', description: 'Tables, chairs and event furniture' },
  { name: 'Camping', description: 'Tents, sleeping bags and outdoor gear' },
  { name: 'Electronics', description: 'Projectors, speakers and consoles' },
];

async function seed() {
  await connectDatabase();

  console.log('Removing old data...');
  await Promise.all([
    User.deleteMany({}),
    Item.deleteMany({}),
    Category.deleteMany({}),
    RentalRequest.deleteMany({}),
  ]);

  console.log('Creating users...');
  const passwordHash = await bcrypt.hash('password123', 10);
  const [admin, sara, ali] = await User.create([
    { name: 'Admin', email: 'admin@easyrent.com', passwordHash, role: 'admin' },
    { name: 'Sara Al-Harthi', email: 'sara@easyrent.com', passwordHash },
    { name: 'Ali Al-Balushi', email: 'ali@easyrent.com', passwordHash },
  ]);

  console.log('Creating categories...');
  await Category.create(categoryData);

  console.log('Creating items...');
  // Sample coordinates are real places in Muscat, Oman.
  const items = await Item.create([
    {
      name: 'Canon EOS 250D Camera', description: 'DSLR camera with an 18-55mm lens, charger and bag.',
      category: 'Cameras', pricePerDay: 8, condition: 'Like New', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/camera/600/400',
      locationName: 'Al Khuwair, Muscat', latitude: 23.5957, longitude: 58.4209, ownerId: sara._id,
    },
    {
      name: 'Mountain Bike', description: '21-speed mountain bike with helmet included.',
      category: 'Bicycles', pricePerDay: 4, condition: 'Good', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/bike/600/400',
      locationName: 'Qurum, Muscat', latitude: 23.6139, longitude: 58.4795, ownerId: ali._id,
    },
    {
      name: 'Electric Drill Set', description: 'Cordless drill with two batteries and 30 drill bits.',
      category: 'Tools', pricePerDay: 3, condition: 'Good', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/drill/600/400',
      locationName: 'Al Seeb, Muscat', latitude: 23.6703, longitude: 58.1891, ownerId: sara._id,
    },
    {
      name: 'Folding Tables (set of 4)', description: 'Plastic folding tables, good for parties and events.',
      category: 'Furniture', pricePerDay: 6, condition: 'Fair', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/tables/600/400',
      locationName: 'Ruwi, Muscat', latitude: 23.5880, longitude: 58.5450, ownerId: ali._id,
    },
    {
      name: '4-Person Camping Tent', description: 'Waterproof tent, easy to set up in 10 minutes.',
      category: 'Camping', pricePerDay: 5, condition: 'Like New', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/tent/600/400',
      locationName: 'Al Amerat, Muscat', latitude: 23.5280, longitude: 58.4980, ownerId: sara._id,
    },
    {
      name: 'HD Projector', description: 'Full HD projector with HDMI cable and a 100 inch screen.',
      category: 'Electronics', pricePerDay: 7, condition: 'Good', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/projector/600/400',
      locationName: 'Al Khoudh, Muscat', latitude: 23.6033, longitude: 58.1680, ownerId: ali._id,
    },
    {
      name: 'Camera Tripod', description: 'Aluminium tripod, 160 cm, works with phones and cameras.',
      category: 'Cameras', pricePerDay: 1.5, condition: 'New', isAvailable: true,
      imageUrl: 'https://picsum.photos/seed/tripod/600/400',
      locationName: 'Bausher, Muscat', latitude: 23.5770, longitude: 58.3990, ownerId: ali._id,
    },
    {
      name: 'Aluminium Ladder', description: '3 metre ladder. Currently being repaired.',
      category: 'Tools', pricePerDay: 2, condition: 'Fair', isAvailable: false,
      imageUrl: 'https://picsum.photos/seed/ladder/600/400',
      locationName: 'Nizwa', latitude: 22.9333, longitude: 57.5333, ownerId: sara._id,
    },
  ]);

  // Make itemCount match the real number of items in each category.
  for (const category of categoryData) {
    const count = items.filter((item) => item.category === category.name).length;
    await Category.updateOne({ name: category.name }, { itemCount: count });
  }

  console.log('Creating rental requests...');
  const [camera, bike, drill, tables, tent, projector] = items;
  // [item, renter, start offset in days, end offset in days, status]
  const requestPlan = [
    [camera, ali, 3, 6, 'accepted'],
    [bike, sara, 2, 4, 'pending'],
    [drill, ali, 5, 7, 'rejected'],
    [tables, sara, 10, 11, 'accepted'],
    [tent, ali, 14, 18, 'pending'],
    [projector, sara, 7, 8, 'pending'],
  ];

  await RentalRequest.create(
    requestPlan.map(([item, renter, startOffset, endOffset, status]) => {
      const startDate = daysFromToday(startOffset);
      const endDate = daysFromToday(endOffset);
      return {
        itemId: item._id,
        renterId: renter._id,
        ownerId: item.ownerId,
        startDate,
        endDate,
        totalPrice: calculateTotalPrice(item.pricePerDay, startDate, endDate),
        status,
      };
    })
  );

  console.log('\nDone! Document counts:');
  console.log('  items:          ', await Item.countDocuments());
  console.log('  categories:     ', await Category.countDocuments());
  console.log('  rentalrequests: ', await RentalRequest.countDocuments());
  console.log('  users:          ', await User.countDocuments());
  console.log('\nLogin with any of these (password: password123):');
  console.log(`  ${admin.email} (admin), ${sara.email}, ${ali.email}`);

  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
