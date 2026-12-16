import { db } from "./database.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: `http://localhost:3000`, credentials: true }));

const isLogin = async (req, res, next) => {
  console.log(req.headers.cookie);
  const { cookie } = req.headers;
  if (!cookie)
    return res.json({
      data: `쿠키 없음`,
      meta: { message: `쿠키 없음`, success: false },
    });
  if (!cookie.startWith(`lockerId`))
    return res.json({
      data: `데이터 형식에 어긋남`,
      meta: { message: `데이터 형식에 어긋남`, success: false },
    });
  const [_, lockerId] = cookie.split(`=`);
  const [lockerChk1] = await db.query(`select * from locker where id = ?`, [
    lockerId,
  ]);
  if (lockerChk1.length === 0)
    return res.json({
      data: `회원이 아님`,
      meta: { message: `회원이 아님`, success: false },
    });
  const [lockerChk2] = await db.query(
    `select * from locker where userId = ? and expiresAt > NOW()`,
    [lockerId],
  );
  if (lockerChk2.length === 0)
    return res.json({
      data: `유효기간 만료`,
      meta: { message: `유효기간 만료`, success: false },
    });

  res.json(`쿠키 굽기`);
  return res.json({ data: `인증`, meta: { message: `인증`, success: true } });
};

app.get(`/donchicken`, isLogin, async (req, res) => {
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
  if (!id || !pass)
    return res.json({
      data: {},
      meta: { message: `입력값 부족`, success: false },
    });
  const [lockerId] = await db.query(`select count(*) as cnt from locker`);
  console.log(lockerId[0].cnt);
  const [authChk] = await db.query(
    `select * from users where userId = ? and password = ?`,
    [id, pass],
  );
  if (authChk.length !== 0) {
    res.cookie(`lockerId`, lockerId[0].cnt + 1, {
      maxAge: 1000 * 30,
      httpOnly: true,
      sameSite: `lax`,
    });
    await db.query(
      `insert into locker (id, userId, expiresAt) values (?, ?, ?)`,
      [lockerId[0].cnt + 1, id, new Date(Date.now() + 1000 * 60)],
    );
    res.json({
      data: { id },
      meta: { message: `인증 완료`, success: true },
    });
  } else
    res.json({
      data: {},
      meta: { message: `인증 실패`, success: false },
    });
});

app.get(`/me`, async (req, res) => {
  console.log(req.headers.cookie);
  const { cookie } = req.headers;
  if (!cookie)
    return res.json({
      data: `쿠키 없음`,
      meta: { message: `쿠키 없음`, success: false },
    });
  if (!cookie.startWith(`lockerId`))
    return res.json({
      data: `데이터 형식에 어긋남`,
      meta: { message: `데이터 형식에 어긋남`, success: false },
    });
  const [_, lockerId] = cookie.split(`=`);
  const [lockerChk1] = await db.query(`select * from locker where id = ?`, [
    lockerId,
  ]);
  if (lockerChk1.length === 0)
    return res.json({
      data: `회원이 아님`,
      meta: { message: `회원이 아님`, success: false },
    });
  const [lockerChk2] = await db.query(
    `select * from locker where userId = ? and expiresAt > NOW()`,
    [lockerId],
  );
  if (lockerChk2.length === 0)
    return res.json({
      data: `유효기간 만료`,
      meta: { message: `유효기간 만료`, success: false },
    });

  res.json(`쿠키 굽기`);
  return res.json({ data: `인증`, meta: { message: `인증`, success: true } });
  // const sisa = req.cookies.sisa;
  // console.log({ sisa });
  // if (sisa == `it`)
  //   res.json({
  //     data: `로그인 성공`,
  //     meta: { message: `로그인 성공`, success: true },
  //   });
  // else
  //   res.json({
  //     data: `로그인 실패`,
  //     meta: { message: `로그인 실패`, success: false },
  //   });
});

app.listen(3001, (req, res) => {
  console.log(`돈치킨 메뉴`);
});
