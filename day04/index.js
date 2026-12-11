import express from "express";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `afterschool`,
});

const seatAlpha = [`A`, `B`, `C`, `D`, `E`];
// const isBool = [`true`, `false`];

const app = express();
app.use(express.json()); // req.body 쓰게 해주는 녀석

app.get(`/`, (req, res) => {
  res.send(`<h1>메인 타이틀</h1>`);
});

app.get(`/seats`, async (req, res) => {
  const params = new URL(req.url, `http://localhost:3000/seats`).searchParams;
  const alphabet = params.get(`alphabet`);
  const isAvail = params.get(`isAvail`);
  const qAlpha =
    alphabet && seatAlpha.find((x) => x == alphabet.toUpperCase())
      ? [alphabet.toUpperCase() + `%`]
      : seatAlpha.map((x) => x + `%`);
  const qIsAvail = isAvail ? (isAvail == `true` ? 1 : 0) : [0, 1];
  const seats = new Promise((x) => {
    return qAlpha.map(async (x) => {
      const [seats] = await db.query(
        `select seat_num, is_avail from seats where seat_num like ? and is_avail in (?)`,
        [x, qIsAvail],
      );
      console.log([...seats]);
      return [...seats];
    });
  });
  seats.then((val) => console.log(val));
  res.set(`content-type`, `application/json; charset=utf-8`);
  res.send(1 ?? JSON.stringify(seats));
});

app.get(`/seats/:id`, async (req, res) => {
  res.set(`content-type`, `text/plain; charset=utf-8`);
  const { id } = req.params;
  if (id && Number.isInteger(+id) && +id >= 1) {
    const [seats] = await db.query(`select * from seats where id = ?`, +id);
    if (seats[0])
      res.send(
        `좌석 번호: ${seats[0].seat_num} (자리 예약 ${seats[0].is_avail ? `` : `불`}가능)`,
      );
    else res.status(400).send(`없는 좌석입니다.`);
  } else res.status(404).send(`뭐라는 기고`);
});

app.get(`/users`, async (req, res) => {
  res.set(`content-type`, `application/json; charset=utf-8`);
  const [users] = await db.query(`select * from users`);
  res.send(JSON.stringify(users));
});

app.post(`/users`, async (req, res) => {
  const { name, phone } = req.body;
  res.set(`content-type`, `text/plain; charset=utf-8`);
  if (!name || !phone)
    return res.status(400).send(`이름(name)과 전화번호(phone)은 필수입니다.`);
  else if (name.length <= 0 || name.length > 20)
    return res.status(400).send(`이름의 길이는 1~20자 사이로 입력해주세요.`);
  else if (/^010[ -]?\d{4}[ -]?\d{4}&/.test(phone))
    return res
      .status(400)
      .send(`전화번호 형식 (010-####-####)에 맞춰주세요. (연결자는 생략 가능)`);
  else {
    await db.query(`insert into users (name, phone) values (?, ?)`, [
      name,
      phone.split(` ` || `-`).reduce((a, c) => a + c, ``),
    ]);
    return res.status(201).send(`사용자 생성 완료!`);
  }
});

app.delete(`/users`, async (req, res) => {
  res.set(`content-type`, `text/plain; charset=utf-8`);
  const { id } = req.body;
  if (id && Number.isInteger(+id) && +id >= 1) {
    await db.query(`delete from users where id = ?`, +id);
    res.send(`사용자 데이터 삭제 완료!`);
  } else res.status(404).send(`누구요?`);
});

app.get(`/users/:id`, async (req, res) => {
  res.set(`content-type`, `text/plain; charset=utf-8`);
  const { id } = req.params;
  if (id && Number.isInteger(+id) && +id >= 1) {
    const [users] = await db.query(`select * from users where id = ?`, +id);
    if (users[0]) res.send(JSON.stringify(users));
    else res.status(400).send(`없는 사람입니다.`);
  } else res.status(404).send(`누구세요?`);
});

app.get(`/reservation`, async (req, res) => {
  res.set(`content-type`, `application/json; charset=utf-8`);
  const [reservations] = await db.query(`select * from reservation`);
  return res.send(reservations);
});

app.post(`/reservation`, async (req, res) => {
  const { userId, seatId, startTime, endTime } = req.body;
  console.log(userId, seatId, startTime, endTime);
  await db.query(
    `insert into reservation (user_id, seat_id, start, end) values (?, ?, ?, ?)`,
    [userId, seatId, startTime, endTime],
  );
  res.set(`content-type`, `text/plain; charset=utf-8`);
  res.send(`좌석 예약 완료!`);
});

app.listen(3000, () => {
  console.log(`express start`);
});
