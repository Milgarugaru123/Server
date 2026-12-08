import http from "node:http";
import fs from "node:fs/promises";

http
  .createServer(async (req, res) => {
    const { pathname } = new URL(req.url, `http://localhost:3000`);
    if (pathname == `/`) {
      res.setHeader(`content-type`, `text/html; charset=utf-8`);
      const html = await fs.readFile(`test.html`, `utf-8`);
      res.end(html);
    } else if (pathname == `/test.css`) {
      const css = await fs.readFile(`test.css`);
      res.setHeader(`content-type`, `text/css; charset=utf-8`);
      res.end(css);
    } else {
      res.setHeader(`content-type`, `text/html; charset=utf-8`);
      const html = await fs.readFile(`test.html`, `utf-8`);
      res.end(html);
    }
  })
  .listen(3000, () => {
    console.log(`랜더 서버`);
  });
