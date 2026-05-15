import { Reserve } from "./types";

const API_URL = "http://localhost:3000";

export const service = {
  async getReserveById(id: string): Promise<Reserve> {
    const response = await fetch(`${API_URL}/reserve/${id}`);
    const data = await response.json();
    return {
      id: data.id,
      seats: data.seats,
      event: {
        name: data.event.name,
        date: data.event.date,
      },
    };
  },
};
