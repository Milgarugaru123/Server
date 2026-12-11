import express from "express";
import { bodyChk, b, c } from "./middleware/func";

const app = express();

app.use(bodyChk);
app.use(b);
app.use(c);
app.get(`/`, (req, res) => {
  res.send(`test`);
});

app.listen(4000, () => {
  console.log(`middleware check`);
});
