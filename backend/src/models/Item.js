// Items collection (required collection 1): things people list for rent.
import mongoose from 'mongoose';

export const ITEM_CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },                // text
  description: { type: String, required: true, trim: true },         // text
  category: { type: String, required: true },                        // text (category name)
  pricePerDay: { type: Number, required: true, min: 0.1 },           // number
  condition: { type: String, enum: ITEM_CONDITIONS, required: true },
  isAvailable: { type: Boolean, default: true },                     // boolean
  imageUrl: { type: String, default: '' },
  locationName: { type: String, required: true, trim: true },
  // Real GPS coordinates. They stay null if the owner did not share a location.
  latitude: { type: Number, default: null },
  longitude: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },                      // date
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.model('Item', itemSchema);
