import BaseRepository from "./BaseRepository.js";
import pool from "./db.js";

class UserRepository extends BaseRepository {
  async create(data) {
    const client = await pool.connect();

    const query = `
    INSERT INTO users (name, email, password_hash) values ($1, $2, $3) 
    RETURNING  id ,name, email, created_at, updated_at`;

    const values = [data.name, data.email, data.passwordHash];

    const result = await client.query(query, values);

    return result.rows;
  }

  async findById(id) {
    const client = await pool.connect();

    const query =
      "SELECT  id ,name, email, created_at, updated_at FROM users WHERE id = $1";

    const result = await client.query(query, id);

    return result.rows;
  }

  async findByEmail(email) {
    const client = await pool.connect();

    const query = `SELECT id, name, email, password_hash FROM users WHERE email = $1`;

    const values = [email];
    const result = await client.query(query, values);

    return result.rows[0] || null;
  }
}

export default UserRepository;
