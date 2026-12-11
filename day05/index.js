import express from "express";
import { cafeRouter } from "./routes/cafeRouter.js";

const app = express();
// app.use(express.json());

app.use(`/cafe`, cafeRouter);

app.listen(4000, () => {
  console.log(`라우터 연습`);
});
