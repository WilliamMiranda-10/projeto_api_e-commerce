import BaseRepository from "./BaseRepository.js";
import pool from "./db.js";

class UserRepository extends BaseRepository {
  async create(data) {
    const query = `
    INSERT INTO users (name, email, password_hash) values ($1, $2, $3) 
    RETURNING  id ,name, email, created_at, updated_at`;

    const values = [data.name, data.email, data.passwordHash];

    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async findByEmail(email) {
    const query = `SELECT id, name, email, password_hash FROM users WHERE email = $1`;

    const values = [email];
    const result = await pool.query(query, values);

    return result.rows[0] || null;
  }

  async findById(id) {
    const query =
      "SELECT  id ,name, email, created_at, updated_at FROM users WHERE id = $1";

    const result = await pool.query(query, [id]);

    return result.rows[0] || null;
  }

  async update(id, data) {
    const columnMap = {
      name: "name",
      email: "email",
      passwordHash: "password_hash",
    };

    const columns = Object.keys(data).map((key) => columnMap[key]);
    const values = Object.values(data);

    const setQuery = columns
      .map((col, index) => `${col} = $${index + 1}`)
      .join(", ");

    const query = `UPDATE users SET ${setQuery}, updated_at = NOW() WHERE id = $${
      columns.length + 1
    } RETURNING id ,name, email, created_at, updated_at`;

    values.push(id);

    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async delete(id) {
    const query = "DELETE FROM users WHERE id = $1";

    await pool.query(query, [id]);
  }
}

export default UserRepository;
