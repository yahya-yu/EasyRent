// RentalRequests collection (required collection 3): a renter asking to rent an item.
import mongoose from 'mongoose';

export const REQUEST_STATUSES = ['pending', 'accepted', 'rejected'];

const rentalRequestSchema = new mongoose.Schema({
  itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
  renterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date, required: true },                         // date
  endDate: { type: Date, required: true },                           // date
  // Always calculated by the server, never taken from the browser.
  totalPrice: { type: Number, required: true },                      // number
  status: { type: String, enum: REQUEST_STATUSES, default: 'pending' }, // text
  createdAt: { type: Date, default: Date.now },                      // date
});

export default mongoose.model('RentalRequest', rentalRequestSchema);
