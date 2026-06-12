const db = require("../db/pool");

class CategoryModel {
  static async getAll() {
    const result = await db.query(`
      SELECT c.*, COUNT(i.id)::int AS item_count
      FROM categories c LEFT JOIN items i ON i.category_id = c.id
      GROUP BY c.id ORDER BY c.name
    `);
    return result.rows;
  }

  static async getById(id) {
    const cat = await db.query("SELECT * FROM categories WHERE id=$1", [id]);
    return cat.rows[0];
  }

  static async create(name, description, image_url) {
    const r = await db.query(
      "INSERT INTO categories (name,description,image_url) VALUES ($1,$2,$3) RETURNING *",
      [name, description || null, image_url || null]
    );
    return r.rows[0];
  }

  static async update(id, name, description, image_url) {
    const r = await db.query(
      "UPDATE categories SET name=$1,description=$2,image_url=$3 WHERE id=$4 RETURNING *",
      [name, description || null, image_url || null, id]
    );
    return r.rows[0];
  }

  static async delete(id) {
    await db.query("DELETE FROM categories WHERE id=$1", [id]);
  }
}

module.exports = CategoryModel;
