import { EventList } from "./event-list";

describe("EventList", () => {
  it("returns all events from repository", async () => {
    const findAll = jest.fn().mockResolvedValue([
      { id: "1", name: "A", date: "D1", price: 10 },
      { id: "2", name: "B", date: "D2", price: 20 },
    ]);
    const useCase = EventList({ eventRepository: { findAll } as any });

    await expect(useCase()).resolves.toEqual([
      { id: "1", name: "A", date: "D1", price: 10 },
      { id: "2", name: "B", date: "D2", price: 20 },
    ]);
    expect(findAll).toHaveBeenCalledTimes(1);
  });
});

