import { ReserveById } from "./reserve-by-id";

describe("ReserveById", () => {
  it("throws if repositories are not provided", async () => {
    const useCase = ReserveById();
    await expect(useCase("x")).rejects.toThrow("ReserveById requires repositories");
  });

  it("returns null when reserve is not found", async () => {
    const reserveRepository = { findById: jest.fn().mockResolvedValue(null) };
    const eventRepository = { findById: jest.fn() };
    const useCase = ReserveById({ reserveRepository: reserveRepository as any, eventRepository: eventRepository as any });

    await expect(useCase("missing")).resolves.toBeNull();
    expect(reserveRepository.findById).toHaveBeenCalledWith("missing");
    expect(eventRepository.findById).not.toHaveBeenCalled();
  });

  it("returns null when event for reserve is not found", async () => {
    const reserveRepository = {
      findById: jest.fn().mockResolvedValue({ id: "r1", eventId: "e1", seats: [1, 2] }),
    };
    const eventRepository = { findById: jest.fn().mockResolvedValue(null) };
    const useCase = ReserveById({ reserveRepository: reserveRepository as any, eventRepository: eventRepository as any });

    await expect(useCase("r1")).resolves.toBeNull();
    expect(eventRepository.findById).toHaveBeenCalledWith("e1");
  });

  it("returns reserve with event DTO", async () => {
    const reserveRepository = {
      findById: jest.fn().mockResolvedValue({ id: "r1", eventId: "e1", seats: [1, 2] }),
    };
    const eventRepository = {
      findById: jest.fn().mockResolvedValue({ id: "e1", name: "Concert", date: "2026-01-01", price: 100 }),
    };
    const useCase = ReserveById({ reserveRepository: reserveRepository as any, eventRepository: eventRepository as any });

    await expect(useCase("r1")).resolves.toEqual({
      id: "r1",
      seats: [1, 2],
      event: { id: "e1", name: "Concert", date: "2026-01-01" },
    });
  });
});

