// Categories collection (required collection 2): groups such as "Cameras" or "Tools".
import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },  // text
  description: { type: String, default: '' },                        // text
  // Number of items in this category. The server updates it automatically.
  itemCount: { type: Number, default: 0 },                           // number
  isActive: { type: Boolean, default: true },                        // boolean
  createdAt: { type: Date, default: Date.now },                      // date
});

export default mongoose.model('Category', categorySchema);
