import http from "node:http";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `diseases`,
});

http
  .createServer(async (req, res) => {
    try {
      res.setHeader(`content-type`, `application/json; charset=utf-8`);
      const [virus] = await db.query(`select * from virus`);
      res.end(JSON.stringify(virus));
    } catch (error) {
      res.setHeader(`content-type`, `text/plain; charset=utf-8`);
      res.end(`아무튼 서버 살려잇 (DB 에러)`);
    }
  })
  .listen(3000, () => {
    console.log(`바이러스 목록`);
  });
