import http from "node:http";
import mysql from "mysql2/promise";

const db = await mysql.createConnection({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `starbuck`,
});

http
  .createServer(async (req, res) => {
    let body = ``;
    const { method } = req;
    if (method == `POST`) {
      for await (const chunk of req) body += chunk;
      console.log(JSON.parse(body));
    }
    res.setHeader(`content-type`, `text/plain; charset=utf-8`);
    res.end(`ok`);
  })
  .listen(3000, () => {
    console.log(`server open`);
  });
