// CRUD for the Items collection, with server-side validation and owner checks.
import Item, { ITEM_CONDITIONS } from '../models/Item.js';
import Category from '../models/Category.js';
import RentalRequest from '../models/RentalRequest.js';
import { refreshCategoryCount } from './categoryController.js';

// Checks the data sent by the browser and builds a clean item object.
// Returns { errors, data }. If errors is not empty, nothing should be saved.
export function validateItemData(body) {
  const errors = [];

  const name = (body.name || '').trim();
  const description = (body.description || '').trim();
  const category = (body.category || '').trim();
  const locationName = (body.locationName || '').trim();
  const pricePerDay = Number(body.pricePerDay);

  if (name.length < 2) errors.push('Item name must be at least 2 characters.');
  if (!description) errors.push('Description is required.');
  if (!category) errors.push('Category is required.');
  if (!locationName) errors.push('Location is required.');
  if (!(pricePerDay > 0)) errors.push('Price per day must be a number greater than 0.');
  if (!ITEM_CONDITIONS.includes(body.condition)) {
    errors.push(`Condition must be one of: ${ITEM_CONDITIONS.join(', ')}.`);
  }

  // Coordinates are optional, but if sent they must be real latitude/longitude values.
  let latitude = null;
  let longitude = null;
  const hasCoordinates = body.latitude !== null && body.latitude !== undefined && body.latitude !== '';
  if (hasCoordinates) {
    latitude = Number(body.latitude);
    longitude = Number(body.longitude);
    const valid = latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
    if (!valid) errors.push('The location coordinates are not valid.');
  }

  const data = {
    name,
    description,
    category,
    pricePerDay,
    condition: body.condition,
    isAvailable: body.isAvailable !== false, // default true
    imageUrl: (body.imageUrl || '').trim(),
    locationName,
    latitude,
    longitude,
  };

  return { errors, data };
}

// Makes sure the category exists and is active.
async function checkCategory(categoryName) {
  const category = await Category.findOne({ name: categoryName, isActive: true });
  return category ? null : 'Please choose a valid category.';
}

// GET /api/items  (optional ?limit=6 for the home page)
export async function getItems(req, res) {
  const limit = Number(req.query.limit) || 0; // 0 means "no limit" in MongoDB
  const items = await Item.find()
    .populate('ownerId', 'name')
    .sort({ createdAt: -1 })
    .limit(limit);
  res.json(items);
}

// GET /api/items/mine  (logged-in user's own listings)
export async function getMyItems(req, res) {
  const items = await Item.find({ ownerId: req.user.id }).sort({ createdAt: -1 });
  res.json(items);
}

// GET /api/items/:id
export async function getItemById(req, res) {
  const item = await Item.findById(req.params.id).populate('ownerId', 'name');
  if (!item) {
    return res.status(404).json({ message: 'Item not found.' });
  }
  res.json(item);
}

// POST /api/items
export async function createItem(req, res) {
  const { errors, data } = validateItemData(req.body);
  if (errors.length === 0) {
    const categoryError = await checkCategory(data.category);
    if (categoryError) errors.push(categoryError);
  }
  if (errors.length > 0) {
    return res.status(400).json({ message: errors[0], errors });
  }

  // The owner is ALWAYS the logged-in user, never a value sent by the browser.
  const item = await Item.create({ ...data, ownerId: req.user.id });
  await refreshCategoryCount(item.category);
  res.status(201).json(item);
}

// Loads an item and checks the logged-in user owns it.
// Sends the error response itself and returns null if not allowed.
async function findOwnItem(req, res) {
  const item = await Item.findById(req.params.id);
  if (!item) {
    res.status(404).json({ message: 'Item not found.' });
    return null;
  }
  if (item.ownerId.toString() !== req.user.id) {
    res.status(403).json({ message: 'You can only change your own listings.' });
    return null;
  }
  return item;
}

// PUT /api/items/:id
export async function updateItem(req, res) {
  const item = await findOwnItem(req, res);
  if (!item) return;

  const { errors, data } = validateItemData(req.body);
  if (errors.length === 0) {
    const categoryError = await checkCategory(data.category);
    if (categoryError) errors.push(categoryError);
  }
  if (errors.length > 0) {
    return res.status(400).json({ message: errors[0], errors });
  }

  const oldCategory = item.category;
  Object.assign(item, data);
  await item.save();

  await refreshCategoryCount(item.category);
  if (oldCategory !== item.category) await refreshCategoryCount(oldCategory);
  res.json(item);
}

// DELETE /api/items/:id  (also removes the item's rental requests)
export async function deleteItem(req, res) {
  const item = await findOwnItem(req, res);
  if (!item) return;

  await RentalRequest.deleteMany({ itemId: item._id });
  await item.deleteOne();
  await refreshCategoryCount(item.category);
  res.json({ message: 'Item deleted.' });
}
