// CRUD for the Categories collection.
import Category from '../models/Category.js';
import Item from '../models/Item.js';

// Recounts how many items use a category and saves it in itemCount.
// Called whenever an item is created, edited or deleted.
export async function refreshCategoryCount(categoryName) {
  const count = await Item.countDocuments({ category: categoryName });
  await Category.updateOne({ name: categoryName }, { itemCount: count });
}

// GET /api/categories  (only active ones, unless ?all=true)
export async function getCategories(req, res) {
  const filter = req.query.all === 'true' ? {} : { isActive: true };
  const categories = await Category.find(filter).sort({ name: 1 });
  res.json(categories);
}

// POST /api/categories  (admin only)
export async function createCategory(req, res) {
  const name = (req.body.name || '').trim();
  if (!name) {
    return res.status(400).json({ message: 'Category name is required.' });
  }
  if (await Category.findOne({ name })) {
    return res.status(400).json({ message: 'This category already exists.' });
  }

  const category = await Category.create({
    name,
    description: req.body.description || '',
    isActive: req.body.isActive !== false,
  });
  res.status(201).json(category);
}

// PUT /api/categories/:id  (admin only). The name is not changed because items use it.
export async function updateCategory(req, res) {
  const category = await Category.findById(req.params.id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found.' });
  }

  if (req.body.description !== undefined) category.description = req.body.description;
  if (req.body.isActive !== undefined) category.isActive = Boolean(req.body.isActive);
  await category.save();
  res.json(category);
}

// DELETE /api/categories/:id  (admin only, and only if no items use it)
export async function deleteCategory(req, res) {
  const category = await Category.findById(req.params.id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found.' });
  }

  const itemsUsingIt = await Item.countDocuments({ category: category.name });
  if (itemsUsingIt > 0) {
    return res.status(400).json({ message: 'This category still has items, so it cannot be deleted.' });
  }

  await category.deleteOne();
  res.json({ message: 'Category deleted.' });
}
