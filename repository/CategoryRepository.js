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

  async update(id, data) {
    const columnMap = { name: "name", description: "description" };

    const columns = Object.keys(data).map((key) => columnMap[key]);
    const values = Object.values(data);

    const setQuery = columns
      .map((col, index) => `${col} = $${index + 1}`)
      .join(", ");

    const query = `UPDATE categories SET ${setQuery} WHERE id = $${
      columns.length + 1
    } RETURNING id, name, description`;

    values.push(id);

    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async delete(id) {
    const query = "DELETE FROM categories WHERE id = $1";
    
    await pool.query(query, [id]);
  }
}

export default CategoryRepository;
