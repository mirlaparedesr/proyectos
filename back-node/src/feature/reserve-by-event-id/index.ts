import { ReserveByEventId } from "./reserve-by-event-id";
import { reserveMysqlRepository } from "../../persistence/reserve/adapter/mysql";

export const reserveByEventId = ReserveByEventId({
  reserveRepository: reserveMysqlRepository,
});
