import { EventById } from "./event-by-id";

describe("EventById", () => {
  it("returns null when event is not found", async () => {
    const eventRepository = { findById: jest.fn().mockResolvedValue(null) };
    const reserveRepository = { findByEventId: jest.fn() };
    const useCase = EventById({ eventRepository: eventRepository as any, reserveRepository: reserveRepository as any });

    await expect(useCase("e1")).resolves.toBeNull();
    expect(reserveRepository.findByEventId).not.toHaveBeenCalled();
  });

  it("returns event DTO with reservedSeats flattened", async () => {
    const eventRepository = {
      findById: jest.fn().mockResolvedValue({ id: "e1", name: "Concert", date: "2026-01-01", price: 150 }),
    };
    const reserveRepository = {
      findByEventId: jest.fn().mockResolvedValue([
        { id: "r1", eventId: "e1", seats: [1, 2] },
        { id: "r2", eventId: "e1", seats: [2, 3] },
      ]),
    };
    const useCase = EventById({ eventRepository: eventRepository as any, reserveRepository: reserveRepository as any });

    await expect(useCase("e1")).resolves.toEqual({
      id: "e1",
      name: "Concert",
      date: "2026-01-01",
      price: 150,
      reservedSeats: [1, 2, 2, 3],
    });
  });
});

