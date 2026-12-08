import http from "node:http";
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: `localhost`,
  port: 3306,
  user: `root`,
  password: `1234`,
  database: `game`,
});

const gameServer = http
  .createServer(async (req, res) => {
    const { pathname } = new URL(req.url, `http://localhost:3000`);
    const params = new URL(req.url, `http://localhost:3000`).searchParams;
    const jobs = [`warrior`, `mage`, `archer`, `healer`, `thief`];

    if (pathname == `/`) {
      res.setHeader(`content-type`, `text/plain; charset=utf-8`);
      res.end(`home -> /characters`);
    } else if (pathname == `/characters`) {
      res.setHeader(`content-type`, `application/json; charset=utf-8`);
      const job = params.get(`job`);
      const minLevel = params.get(`minLevel`);
      const maxLevel = params.get(`maxLevel`);
      const qJob = job !== null && jobs.find((x) => x == job) ? job : jobs;
      const [characters] = await db.query(
        `select name, job, level, hp, attack from characters where job in (?) and (level >= ? and level <= ?)`,
        [
          qJob,
          minLevel && !isNaN(minLevel) ? +minLevel : 1,
          maxLevel && !isNaN(maxLevel) ? +maxLevel : 99,
        ],
      );
      res.end(JSON.stringify(characters));
    } else {
      res.setHeader(`content-type`, `text/plain; charset=utf-8`);
      res.end(`여기가 어디오?`);
    }
  })
  .listen(3000, () => {
    console.log(`game start`);
  });
