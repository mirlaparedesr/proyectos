import { ReserveRepository } from "../../persistence/reserve";

export function ReserveByEventId(props: { reserveRepository: ReserveRepository }) {
  return async (eventId: string): Promise<any[]> => {
    const reserves = await props.reserveRepository.findByEventId(eventId);
    return reserves;
  };
}
