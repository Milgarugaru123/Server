import express from "express";

const app = express();

app.get(`/`, (req, res) => {
  res.send(`한국어 안 깨짐 개꿀쌉야르~`);
});

app.get(`/obj`, (req, res) => {
  res.send({ name: `name` });
});

app.get(`/html`, (req, res) => {
  res.send(`<h1>메인 타이틀</h1>`);
});

app.listen(3000, () => {
  console.log(`express test`);
});
