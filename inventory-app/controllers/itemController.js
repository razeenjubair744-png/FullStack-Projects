const ItemModel = require("../models/itemModel");

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "gearvault2024";

exports.getItems = async (req, res) => {
  try {
    const items = await ItemModel.getAll();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    const item = await ItemModel.getById(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.createItem = async (req, res) => {
  const { name, description, price, stock, brand, sku, image_url, category_id } = req.body;
  if (!name?.trim()) return res.status(400).json({ error: "Name is required." });
  if (price == null || isNaN(price) || price < 0) return res.status(400).json({ error: "Valid price required." });
  try {
    const newItem = await ItemModel.create(name.trim(), description, +price, +(stock || 0), brand, sku, image_url, category_id);
    res.status(201).json(newItem);
  } catch (e) {
    if (e.code === "23505") return res.status(400).json({ error: "SKU already exists." });
    res.status(500).json({ error: e.message });
  }
};

exports.updateItem = async (req, res) => {
  const { name, description, price, stock, brand, sku, image_url, category_id, admin_password } = req.body;
  if (admin_password !== ADMIN_PASSWORD) return res.status(403).json({ error: "Incorrect admin password." });
  if (!name?.trim()) return res.status(400).json({ error: "Name is required." });
  if (price == null || isNaN(price) || price < 0) return res.status(400).json({ error: "Valid price required." });
  try {
    const updatedItem = await ItemModel.update(req.params.id, name.trim(), description, +price, +(stock || 0), brand, sku, image_url, category_id);
    if (!updatedItem) return res.status(404).json({ error: "Not found" });
    res.json(updatedItem);
  } catch (e) {
    if (e.code === "23505") return res.status(400).json({ error: "SKU already exists." });
    res.status(500).json({ error: e.message });
  }
};

exports.deleteItem = async (req, res) => {
  const { admin_password } = req.body;
  if (admin_password !== ADMIN_PASSWORD) return res.status(403).json({ error: "Incorrect admin password." });
  try {
    await ItemModel.delete(req.params.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
