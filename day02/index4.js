import http from "node:http";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `starbuck`,
});

http
  .createServer(async (req, res) => {
    const { method } = req;
    const params = new URL(req.url, `http://localhost:3000`).searchParams;
    const id = params.get(`id`);
    if (method == `GET`) {
      res.setHeader(`content-type`, `application/json; charset=utf-8`);
      const [menu] = await db.query(`select * from menu`);
      res.end(JSON.stringify(menu));
    } else if (method == `POST`) {
      res.end(`request post`);
    } else if (method == `DELETE`) {
      if (id !== null && id >= 1) {
        const menu = await db.query(`select * from menu where id = ?`, id);
        res.end(`request delete`);
      } else res.end(`request delete failed`);
    } else {
      res.end(`end`);
    }
  })
  .listen(3000, () => {
    console.log(`http 요청`);
  });
