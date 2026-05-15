import express from "express";
import cors from "cors";
import { eventList } from "./feature/event-list";
import { eventById } from "./feature/event-by-id";
import { reserveById } from "./feature/reserve-by-id";
import { reserveByEventId } from "./feature/reserve-by-event-id";
import { reserveSave } from "./feature/reserve-save";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
  })
);

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Strict-Transport-Security", "max-age=31536000");
  next();
});

app.get("/", function (req, res) {
  res.send("Hello World");
});

app.get("/events", function (req, res, next) {
  eventList()
    .then((events) => res.send(events))
    .catch(next);
});

app.get("/events/:id", function (req, res, next) {
  eventById(req.params.id)
    .then((response) => {
      if (response == null) {
        res.status(404).send("Event not found");
      } else {
        res.send(response);
      }
    })
    .catch(next);
});

app.get("/events/:id/reserves", function (req, res, next) {
  reserveByEventId(req.params.id)
    .then((response) => {
      res.send(response);
    })
    .catch(next);
});

app.get("/reserve/:id", function (req, res, next) {
  reserveById(req.params.id)
    .then((response) => {
      if (response == null) {
        res.status(404).send("Reserve not found");
      } else {
        res.send(response);
      }
    })
    .catch(next);
});

app.post("/reserve", function (req, res, next) {
  const { eventId, seats } = req.body;

  if (!eventId || !Array.isArray(seats) || seats.length === 0) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  reserveSave(req.body)
    .then((response) => {
      res.json(response);
    })
    .catch(next);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
