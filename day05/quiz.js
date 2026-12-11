import express from "express";
import {
  goToAirport,
  ticket,
  secureChk,
  //   goToJAGate,
  //   goToUSGate,
} from "./middleware/func.js";
import { jpnRouter, usaRouter } from "./routes/worldRouter.js";

const app = express();
app.use(express.json());

app.use(goToAirport);
app.use(ticket);
app.use(secureChk);

app.use(`/japan`, jpnRouter);

app.use(`/usa`, usaRouter);

// app.post(`/japan`, goToJAGate, (req, res) => {
//   console.log(1);
//   res.send(`일본행 게이트`);
// });

// app.post(`/usa`, goToUSGate, (req, res) => {
//   console.log(2);
//   res.send(`미국행 게이트`);
// });

app.listen(4000, () => {
  console.log(`해외 여행 라우팅`);
});
