import express from "express";
import joi from "joi";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `boards`,
});

const app = express();
app.use(express.json());

app.get(`/`, async (req, res) => {
  const [boards] = await db.query(`select * from board`);
  res.set(`content-type`, `application/json; charset=utf-8`);
  res.send(JSON.stringify(boards));
});

app.post(`/`, async (req, res) => {
  const { title, plot, name } = req.body;
  if (title && plot && name) {
    await db.query(`insert into board (title, plot, writer) values (?, ?, ?)`, [
      title,
      plot,
      name,
    ]);
    res.send(`방명록 추가됨`);
  } else res.status(400).send(`에러다요.`);
});

app.listen(3001, () => {
  console.log(`board backend opened`);
});
