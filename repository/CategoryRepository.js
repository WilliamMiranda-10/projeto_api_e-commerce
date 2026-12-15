import pool from "./db.js";

class CategoryRepository {
  async create(data) {
    const query =
      "INSERT INTO categories (name, description) values ($1, $2) RETURNING *";

    const values = [data.name, data.description];

    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async findByName(name) {
    const query =
      "SELECT id, name, description FROM categories WHERE name = $1";

    const values = [name];
    const result = await pool.query(query, values);

    return result.rows[0] || null;
  }

  async findAllCategory() {
    const query = "SELECT id, name, description FROM categories";

    const result = await pool.query(query);

    return result.rows;
  }

  async findById(id) {
    const query = "SELECT id, name, description FROM categories WHERE id = $1";

    const result = await pool.query(query, [id]);

    return result.rows[0] || null;
  }
}

export default CategoryRepository;
