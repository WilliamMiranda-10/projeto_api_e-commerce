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
}

export default UserRepository;
