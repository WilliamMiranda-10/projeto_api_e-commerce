import BaseRepository from "./BaseRepository.js";
import pool from "./db.js";

class UserRepository extends BaseRepository {
  async create(data) {
    const client = await pool.connect();

    const queryText = `
    INSERT INTO users (name, email, password_hash) values ($1, $2, $3) 
    RETURNING  id ,name, email, created_at, updated_at`;

    const values = [data.name, data.email, data.passwordHash];

    const result = await client.query(queryText, values);

    return result.rows;
  }

  async findAll() {}

  async getAll() {
    const result = await super.getAll("users", [
      "id",
      "name",
      "surname",
      "email",
    ]);
    return result;
  }

  async getById(id) {
    const result = await super.getById(
      "users",
      ["id", "name", "surname", "email"],
      id
    );
    return result;
  }

  async insertInto(valuesArray) {
    const result = await super.insertInto(
      "users",
      ["name", "surname", "email", "password"],
      valuesArray,
      ["id", "name", "surname", "email"]
    );
    return result;
  }

  async update(body, id) {
    const result = await super.update("users", body, id, [
      "id",
      "name",
      "surname",
      "email",
    ]);
    return result;
  }

  async delete(id) {
    const result = await super.delete("users", id);
    return result;
  }
}

export default UserRepository;
