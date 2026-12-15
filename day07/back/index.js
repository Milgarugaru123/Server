import { db } from "./database.js";
import express from "express";
import joi from "joi";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: `http://localhost:3000` }));

app.get(`/donchicken`, async (req, res) => {
  const [menus] = await db.query(`select * from donchicken`);
  res.json({ data: menus, meta: { message: `돈치킨 메뉴`, success: true } });
});

app.post(`/users`, async (req, res) => {
  const { id, pass, email } = req.body;
  if (id && pass && email) {
    await db.query(
      `insert into users (userId, password, email) values (?, ?, ?)`,
      [id, pass, email],
    );
    res.json({
      data: `유저 생성 완료`,
      meta: { message: `유저 생성 완료`, success: true },
    });
  } else {
    res.json({
      data: `유저 생성 실패`,
      meta: { message: `유저 생성 실패`, success: false },
    });
  }
});

app.post(`/login`, async (req, res) => {
  const { id, pass } = req.body;
  if (!id && !pass)
    res.json({
      data: {},
      meta: { message: `인증 실패`, success: true },
    });
  const [authChk] = await db.query(
    `select * from users where userId = ? and password = ?`,
    [id, pass],
  );
  if (authChk.length !== 0) {
    res.cookie(`sisa`, `it`, {
      maxAge: 1000 * 60,
      httpOnly: true,
      sameSite: `none`,
    });
    res.json({
      data: { id, pass },
      meta: { message: `인증 완료`, success: true },
    });
  } else
    res.json({
      data: {},
      meta: { message: `인증 실패`, success: true },
    });
});

app.get(`/me`, async (req, res) => {
  const sisa = req.cookies.sisa;
  console.log({ sisa });
  res.json({
    data: `로그인 성공`,
    meta: { message: `로그인 성공`, success: true },
  });
});

app.listen(3001, (req, res) => {
  console.log(`돈치킨 메뉴`);
});
