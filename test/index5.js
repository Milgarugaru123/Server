import http from "node:http";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `cafe`,
});

http
  .createServer(async (req, res) => {
    const { pathname } = new URL(req.url, `http://localhost`);
    const params = new URL(req.url, `http://localhost`).searchParams;
    try {
      if (pathname == `/`) {
        res.setHeader(`content-type`, `text/plain; charset=utf-8`);
        res.end(`home -> /menus or /staffs`);
      } else if (pathname == `/menus`) {
        const name = params.get(`name`);
        if (name === null) {
          res.setHeader(`content-type`, `application/json; charset=utf-8`);
          const [menus] = await db.query(
            `select name, price, shots from menus`,
          );
          res.end(JSON.stringify(menus));
        } else {
          res.setHeader(`content-type`, `text/plain; charset=utf-8`);
          const hasShot = params.get(`hasShot`);
          const [rows] = await db.query(
            `select price, shots from menus where name=?`,
            name,
          );
          if (!rows.length) res.end(`${name}은 없는 메뉴입니다.`);
          else
            res.end(
              `coffee price: ${rows[0].price + (hasShot == `true` ? rows[0].shots * 500 : 0)}원${hasShot == `false` || hasShot == `true` ? `` : ` (hasShot 기본값은 "false")`}`,
            );
        }
      } else if (pathname == `/staffs`) {
        const gender = params.get(`gender`);
        const pos = params.get(`position`);
        if (gender === null && pos === null) {
          res.setHeader(`content-type`, `application/json; charset=utf-8`);
          const [staffs] = await db.query(
            `select name, gender, position from staffs`,
          );
          res.end(JSON.stringify(staffs));
        } else {
          res.setHeader(`content-type`, `application/json; charset=utf-8`);
          const qGender = gender ?? [`male`, `female`];
          const qPos = pos ?? [`parttime`, `manager`, `leader`];
          const [names] = await db.query(
            `select name from staffs where gender in (?) and position in (?)`,
            [qGender, qPos],
          );
          res.end(JSON.stringify(names));
        }
      } else {
        res.setHeader(`content-type`, `text/plain; charset=utf-8`);
        res.end(`404 없는 페이지`);
      }
    } catch (error) {
      res.setHeader(`content-type`, `text/plain; charset=utf-8`);
      res.end(`아무튼 서버 살려잇 (DB 에러)`);
    }
  })
  .listen(3000, () => {
    console.log(`카페 DB`);
  });
