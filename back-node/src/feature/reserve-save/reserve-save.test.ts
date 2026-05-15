import { ReserveSave } from "./reserve-save";

jest.mock("uuid", () => ({
  v4: () => "fixed-uuid",
}));

describe("ReserveSave", () => {
  it("persists reserve and returns generated id", async () => {
    const save = jest.fn().mockResolvedValue(undefined);
    const useCase = ReserveSave({ reserveRepository: { save } as any });

    const response = await useCase({ eventId: "1", seats: [1, 2, 3] });

    expect(response).toEqual({ id: "fixed-uuid" });
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith({
      id: "fixed-uuid",
      eventId: "1",
      seats: [1, 2, 3],
    });
  });
});

