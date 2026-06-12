const db = require("../db/pool");

class ItemModel {
  static async getAll() {
    const result = await db.query(`
      SELECT i.*, c.name AS category_name FROM items i
      LEFT JOIN categories c ON c.id=i.category_id ORDER BY i.name
    `);
    return result.rows;
  }

  static async getById(id) {
    const r = await db.query(`
      SELECT i.*, c.name AS category_name FROM items i
      LEFT JOIN categories c ON c.id=i.category_id WHERE i.id=$1
    `, [id]);
    return r.rows[0];
  }

  static async getByCategoryId(categoryId) {
    const items = await db.query("SELECT * FROM items WHERE category_id=$1 ORDER BY name", [categoryId]);
    return items.rows;
  }

  static async create(name, description, price, stock, brand, sku, image_url, category_id) {
    const r = await db.query(
      `INSERT INTO items (name,description,price,stock,brand,sku,image_url,category_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [name, description || null, price, stock, brand || null, sku || null, image_url || null, category_id || null]
    );
    return r.rows[0];
  }

  static async update(id, name, description, price, stock, brand, sku, image_url, category_id) {
    const r = await db.query(
      `UPDATE items SET name=$1,description=$2,price=$3,stock=$4,brand=$5,sku=$6,image_url=$7,category_id=$8
       WHERE id=$9 RETURNING *`,
      [name, description || null, price, stock, brand || null, sku || null, image_url || null, category_id || null, id]
    );
    return r.rows[0];
  }

  static async delete(id) {
    await db.query("DELETE FROM items WHERE id=$1", [id]);
  }
}

module.exports = ItemModel;
