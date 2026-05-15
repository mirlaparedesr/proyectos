import style from "./event-book.module.css";
import { Layout } from "../../components/layout";
import { BookButton, SeatList, SeatListItem, Screen } from "./components";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Event } from "./types";
import { service } from "./service";

export const EventBook = () => {
  const maxSeats = 32;
  const navigate = useNavigate();
  const { eventId } = useParams<"eventId">();
  const [event, setEvent] = useState<Event | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  useEffect(() => {
    if (!eventId) {
      return;
    }

    service.getEventById(eventId).then((event) => {
      setEvent(event);
    });
  }, [eventId]);

  const toggleSeat = (seatNumber: number) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else if (selectedSeats.length < 4) {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const submit = () => {
    if (!eventId) {
      return;
    }

    service
      .book({
        eventId: eventId,
        selectedSeats: selectedSeats,
      })
      .then(({ reserveId }) => {
        navigate(`/reserve/${reserveId}`);
      });
  };

  const computeAmount = () => {
    return event ? selectedSeats.length * event.price : 0;
  };

  if (!event) {
    return <Layout><p>Cargando evento...</p></Layout>;
  }

  return (
    <Layout>
      <Link className={style.back} to="..">
        Atrás
      </Link>

      <h1 className={style.title}>{event.name}</h1>
      <p className={style.date}>
        {new Date(event.date).toLocaleDateString("es-ES", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <Screen />
      <SeatList>
        {Array.from({ length: maxSeats }, (_, idx) => idx + 1).map((number) => {
          const isReserved = event.reservedSeats.indexOf(number) !== -1;
          const isSelected = selectedSeats.includes(number);

          return (
            <SeatListItem
              key={number}
              number={number}
              isReserved={isReserved}
              isSelected={isSelected}
              onClick={() => !isReserved && toggleSeat(number)}
            />
          );
        })}
      </SeatList>
      <BookButton amount={computeAmount().toString()} onClick={submit} disabled={selectedSeats.length === 0} />
    </Layout>
  );
};
