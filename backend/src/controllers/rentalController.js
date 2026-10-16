// Rental requests: create, list, accept/reject, cancel.
// All prices and date rules are checked here on the server.
import mongoose from 'mongoose';
import Item from '../models/Item.js';
import RentalRequest from '../models/RentalRequest.js';
import {
  calculateTotalPrice,
  datesOverlap,
  toDateOnly,
  validateRentalDates,
} from '../utils/rentalPrice.js';

// Finds an ACCEPTED request for the same item whose dates overlap the given dates.
async function findOverlappingAcceptedRequest(itemId, startDate, endDate, ignoreId = null) {
  const accepted = await RentalRequest.find({ itemId, status: 'accepted' });
  return accepted.find(
    (request) =>
      String(request._id) !== String(ignoreId) &&
      datesOverlap(request.startDate, request.endDate, startDate, endDate)
  );
}

// POST /api/rentals   body: { itemId, startDate, endDate }
export async function createRentalRequest(req, res) {
  const { itemId, startDate, endDate } = req.body;

  // 1. The item must exist.
  if (!mongoose.isValidObjectId(itemId)) {
    return res.status(400).json({ message: 'Invalid item.' });
  }
  const item = await Item.findById(itemId);
  if (!item) {
    return res.status(404).json({ message: 'This item does not exist.' });
  }

  // 2. You cannot rent your own item, and the item must be available.
  if (item.ownerId.toString() === req.user.id) {
    return res.status(400).json({ message: 'You cannot rent your own item.' });
  }
  if (!item.isAvailable) {
    return res.status(400).json({ message: 'This item is not available for rent right now.' });
  }

  // 3. Dates: valid, not in the past, start before end.
  const dateError = validateRentalDates(startDate, endDate);
  if (dateError) {
    return res.status(400).json({ message: dateError });
  }

  // 4. No overlap with a rental the owner already accepted.
  const overlap = await findOverlappingAcceptedRequest(item._id, startDate, endDate);
  if (overlap) {
    return res.status(400).json({ message: 'The item is already booked for some of these dates.' });
  }

  // 5. The server calculates the price from the database price, not from the browser.
  const totalPrice = calculateTotalPrice(item.pricePerDay, startDate, endDate);

  const request = await RentalRequest.create({
    itemId: item._id,
    renterId: req.user.id,
    ownerId: item.ownerId,
    startDate: toDateOnly(startDate),
    endDate: toDateOnly(endDate),
    totalPrice,
    status: 'pending',
  });

  res.status(201).json(request);
}

// GET /api/rentals/mine  (requests I sent as a renter)
export async function getMyRequests(req, res) {
  const requests = await RentalRequest.find({ renterId: req.user.id })
    .populate('itemId', 'name pricePerDay')
    .populate('ownerId', 'name')
    .sort({ createdAt: -1 });
  res.json(requests);
}

// GET /api/rentals/incoming  (requests other people sent for MY items)
export async function getIncomingRequests(req, res) {
  const requests = await RentalRequest.find({ ownerId: req.user.id })
    .populate('itemId', 'name pricePerDay')
    .populate('renterId', 'name email')
    .sort({ createdAt: -1 });
  res.json(requests);
}

// PATCH /api/rentals/:id/status   body: { status: "accepted" | "rejected" }
export async function updateRequestStatus(req, res) {
  const { status } = req.body;
  if (!['accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'Status must be "accepted" or "rejected".' });
  }

  const request = await RentalRequest.findById(req.params.id);
  if (!request) {
    return res.status(404).json({ message: 'Rental request not found.' });
  }

  // Only the owner of the item may answer the request.
  if (request.ownerId.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Only the item owner can accept or reject this request.' });
  }
  if (request.status !== 'pending') {
    return res.status(400).json({ message: `This request was already ${request.status}.` });
  }

  // Before accepting, make sure the dates do not clash with another accepted rental.
  if (status === 'accepted') {
    const overlap = await findOverlappingAcceptedRequest(
      request.itemId, request.startDate, request.endDate, request._id
    );
    if (overlap) {
      return res.status(400).json({ message: 'You already accepted another rental for these dates.' });
    }
  }

  request.status = status;
  await request.save();
  res.json(request);
}

// DELETE /api/rentals/:id  (the renter cancels their own pending request)
export async function cancelRequest(req, res) {
  const request = await RentalRequest.findById(req.params.id);
  if (!request) {
    return res.status(404).json({ message: 'Rental request not found.' });
  }
  if (request.renterId.toString() !== req.user.id) {
    return res.status(403).json({ message: 'You can only cancel your own requests.' });
  }
  if (request.status !== 'pending') {
    return res.status(400).json({ message: 'Only pending requests can be cancelled.' });
  }

  await request.deleteOne();
  res.json({ message: 'Request cancelled.' });
}
