import { EventEntity } from "../../event-entity";
import { EventRepository } from "../../event-repository";
import pool from "../../../../db/connection";

export class EventMysqlRepository implements EventRepository {
  async findAll(): Promise<EventEntity[]> {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query("SELECT * FROM events");
      return rows as EventEntity[];
    } finally {
      connection.release();
    }
  }

  async findById(id: string): Promise<EventEntity | null> {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query("SELECT * FROM events WHERE id = ?", [id]);
      const result = rows as EventEntity[];
      return result.length > 0 ? result[0] : null;
    } finally {
      connection.release();
    }
  }
}
