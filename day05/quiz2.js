import express from "express";
import { beansChk, certChk, baseChk } from "./middleware/func2.js";

/* 
beans - 원두: 에티오피아, 베트남
cert - 바리스타 자격 유무: 없으면 아예 못 만듦
water/milk - 물(200ml 이하 => 진함, 아니면 연함) or 우유(300ml 이하 => 진함, 아니면 연함)
*/

const app = express();
app.use(express.json());

app.use(certChk);
app.use(beansChk);

app.post(`/americano`, baseChk, (req, res) => {
  const { strength } = req.body;
  if (strength && (strength == `strong` || strength == `weak`))
    res.send({
      message: `${strength == `strong` ? `진한` : `연한`} 아메리카노`,
    });
  else res.status(400).send(`뭔가의 오류`);
});

app.post(`/latte`, baseChk, (req, res) => {
  const { strength } = req.body;
  if (strength && (strength == `strong` || strength == `weak`))
    res.send({
      message: `${strength == `strong` ? `진한` : `연한`} 라떼`,
    });
  else res.status(400).send(`뭔가의 오류`);
});

app.listen(3000, () => {
  console.log(`cafe open`);
});
