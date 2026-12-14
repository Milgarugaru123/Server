import express from "express";
// import joi from "joi";
import mysql from "mysql2/promise";
import cors from "cors";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `boards`,
});

const app = express();
app.use(cors({ origin: `http://localhost:3000` }));
app.use(express.json());

app.get(`/`, async (req, res) => {
  const [boards] = await db.query(`select * from board`);
  res.set(`content-type`, `application/json; charset=utf-8`);
  res.send(JSON.stringify(boards));
});

app.post(`/addBoard`, async (req, res) => {
  res.set(`content-type`, `text/plain; charset=utf-8`);
  const { name, title, plot } = req.body;
  if (name && title && plot) {
    await db.query(`insert into board (title, plot, writer) values (?, ?, ?)`, [
      title,
      plot,
      name,
    ]);
    res.send({ success: true, message: `방명록 생성됨` });
  } else res.status(400).send({ success: false, message: `에러다요.` });
});

app.listen(3001, () => {
  console.log(`board backend opened`);
});
