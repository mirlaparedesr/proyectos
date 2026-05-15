import { Event } from "./types";

const API_URL = "http://localhost:3000";

export const service = {
  getEvents: async (): Promise<Event[]> => {
    const response = await fetch(`${API_URL}/events`);
    const events = await response.json();
    return events.map((event: any) => ({
      ...event,
      reservedSeats: [],
    }));
  },
};
