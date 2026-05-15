import { Event } from "./types";

const API_URL = "http://localhost:3000";

export const service = {
  async getEventById(id: string): Promise<Event> {
    const response = await fetch(`${API_URL}/events/${id}`);
    const event = await response.json();

    const reservesResponse = await fetch(`${API_URL}/events/${id}/reserves`);
    const reserves = reservesResponse.ok ? await reservesResponse.json() : [];

    const reservedSeats = reserves.reduce((acc: number[], reserve: any) => [
      ...acc,
      ...reserve.seats,
    ], []);

    return {
      ...event,
      reservedSeats,
    };
  },

  async book(props: {
    eventId: string;
    selectedSeats: number[];
  }): Promise<{ reserveId: string }> {
    const response = await fetch(`${API_URL}/reserve`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventId: props.eventId,
        seats: props.selectedSeats,
      }),
    });

    const data = await response.json();
    return { reserveId: data.id };
  },
};
