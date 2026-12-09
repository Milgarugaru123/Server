import http from "node:http";
import mysql from "mysql2/promise";
import { isInt16Array } from "node:util/types";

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
      if (id !== null && id !== `` && Number.isInteger(+id) && +id >= 1) {
        const [menu] = await db.query(
          `select name, kcal from menu where id = ?`,
          +id,
        );
        res.end(JSON.stringify(menu));
      } else {
        const [menu] = await db.query(`select * from menu`);
        res.end(JSON.stringify(menu));
      }
    } else if (method == `POST`) {
      const name = params.get(`name`);
      const kcal = params.get(`kcal`);
      if (name && kcal !== null && kcal !== `` && !isNaN(+kcal) && +kcal >= 0) {
        await db.query(`insert into menu (name, kcal) values (?, ?)`, [
          name,
          +kcal,
        ]);
        res.end(`request post`);
      } else res.end(`request post failed`);
    } else if (method == `DELETE`) {
      if (id !== null && id !== `` && Number.isInteger(+id) && +id >= 1) {
        await db.query(`delete from menu where id = ?`, +id);
        res.end(`request delete`);
      } else res.end(`request delete failed`);
    } else {
      res.end(`unknown request`);
    }
  })
  .listen(3000, () => {
    console.log(`http request`);
  });
