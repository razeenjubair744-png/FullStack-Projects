const CategoryModel = require("../models/categoryModel");
const ItemModel = require("../models/itemModel");

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "gearvault2024";

exports.getCategories = async (req, res) => {
  try {
    const categories = await CategoryModel.getAll();
    res.json(categories);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const cat = await CategoryModel.getById(req.params.id);
    if (!cat) return res.status(404).json({ error: "Not found" });
    const items = await ItemModel.getByCategoryId(req.params.id);
    res.json({ ...cat, items });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.createCategory = async (req, res) => {
  const { name, description, image_url } = req.body;
  if (!name?.trim()) return res.status(400).json({ error: "Name is required." });
  try {
    const newCat = await CategoryModel.create(name.trim(), description, image_url);
    res.status(201).json(newCat);
  } catch (e) {
    if (e.code === "23505") return res.status(400).json({ error: "Category name already exists." });
    res.status(500).json({ error: e.message });
  }
};

exports.updateCategory = async (req, res) => {
  const { name, description, image_url, admin_password } = req.body;
  if (admin_password !== ADMIN_PASSWORD) return res.status(403).json({ error: "Incorrect admin password." });
  if (!name?.trim()) return res.status(400).json({ error: "Name is required." });
  try {
    const updatedCat = await CategoryModel.update(req.params.id, name.trim(), description, image_url);
    if (!updatedCat) return res.status(404).json({ error: "Not found" });
    res.json(updatedCat);
  } catch (e) {
    if (e.code === "23505") return res.status(400).json({ error: "Category name already exists." });
    res.status(500).json({ error: e.message });
  }
};

exports.deleteCategory = async (req, res) => {
  const { admin_password } = req.body;
  if (admin_password !== ADMIN_PASSWORD) return res.status(403).json({ error: "Incorrect admin password." });
  try {
    await CategoryModel.delete(req.params.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
