import express from "express";
import joi from "joi";

const app = express();
app.use(express.json());

const ticketSchema = joi.object({
  name: joi.string().min(2).max(20).required(),
  passport: joi.string().alphanum().length(18).required(),
  flight: joi.string().pattern(new RegExp("^(KO|JA)7\\d{2}$")).required(),
  from: joi.string().valid(`incheon`, `gimpo`, `jeju`).required(),
  to: joi.string().valid(`tokyo`, `osaka`, `fukuoka`, `sapporo`).required(),
  gate: joi.number().integer().min(1).max(20).required(),
  seat: joi
    .string()
    .pattern(new RegExp("^([1-9]|[1-4]\\d|50)/[A-F]$"))
    .required(),
  boarding: joi
    .string()
    .pattern(new RegExp("^([01]\\d|2[0-3]):[0-5][05]$"))
    .required(),
});

const validChk = (req, res, next) => {
  const { error, value } = ticketSchema.validate(req.body);
  if (error) return res.status(400).send({ message: error.message });
  next();
};

app.post(`/ticket`, validChk, (req, res) => {
  const { name, passport, flight, from, to, gate, seat, boarding } = req.body;
  res.send(`비행기표 예약 완료!`);
});

app.listen(3000, () => {
  console.log(`비행기표 예약`);
});
