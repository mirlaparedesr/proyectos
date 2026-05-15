import { ReserveRepository } from "../../persistence/reserve";
import { EventRepository } from "../../persistence/event";

type Response = {
  id: string;
  seats: number[];
  event: {
    id: string;
    name: string;
    date: string;
  };
};

export function ReserveById(props?: { reserveRepository: ReserveRepository; eventRepository: EventRepository }) {
  return async (id: string): Promise<Response | null> => {
    if (!props) {
      throw new Error("ReserveById requires repositories");
    }

    const reserve = await props.reserveRepository.findById(id);
    if (!reserve) {
      return null;
    }

    const event = await props.eventRepository.findById(reserve.eventId);
    if (!event) {
      return null;
    }

    return {
      id: reserve.id,
      seats: reserve.seats,
      event: {
        id: event.id,
        name: event.name,
        date: event.date,
      },
    };
  };
}
