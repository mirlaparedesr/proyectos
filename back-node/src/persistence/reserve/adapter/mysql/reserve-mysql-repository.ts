import { ReserveEntity } from "../../reserve-entity";
import { ReserveRepository } from "../../reserve-repository";
import pool from "../../../../db/connection";

export class ReserveMysqlRepository implements ReserveRepository {
  async save(reserve: ReserveEntity): Promise<void> {
    const connection = await pool.getConnection();
    try {
      await connection.query(
        "INSERT INTO reserves (id, eventId, seats) VALUES (?, ?, ?)",
        [reserve.id, reserve.eventId, JSON.stringify(reserve.seats)]
      );
    } finally {
      connection.release();
    }
  }

  private parseSeats(seats: unknown): number[] {
    if (Array.isArray(seats)) return seats as number[];
    if (typeof seats === "string") return JSON.parse(seats) as number[];
    return [];
  }

  async findById(id: string): Promise<ReserveEntity | null> {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query("SELECT * FROM reserves WHERE id = ?", [id]);
      const result = rows as any[];
      if (result.length === 0) return null;
      return {
        id: result[0].id,
        eventId: result[0].eventId,
        seats: this.parseSeats(result[0].seats),
      };
    } finally {
      connection.release();
    }
  }

  async findByEventId(eventId: string): Promise<ReserveEntity[]> {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.query("SELECT * FROM reserves WHERE eventId = ?", [eventId]);
      return (rows as any[]).map((row) => ({
        id: row.id,
        eventId: row.eventId,
        seats: this.parseSeats(row.seats),
      }));
    } finally {
      connection.release();
    }
  }
}
