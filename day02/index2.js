import http from "node:http";
import fs from "node:fs/promises";

const menuList = http
  .createServer(async (req, res) => {
    const { pathname } = new URL(req.url, `http://localhost:3000`);
    res.setHeader(`content-type`, `text/plain; charset=utf-8`);

    if (pathname == `/`) {
      //   res.setHeader(`content-type`, `text/plain; charset=utf-8`);
      res.end(`home -> /bum or /damwon or /donchicken`);
    } else if (pathname == `/bum`) {
      res.setHeader(
        `content-disposition`,
        `attachment; filename*=UTF-8''${encodeURIComponent(`범수산.txt`)}`,
      );
      res.end(file);
      //   const menu = await fs.readFile(`범수산.txt`, `utf-8`);
      //   res.end(menu);
    } else if (pathname == `/damwon`) {
      const menu = await fs.readFile(`담원순대.txt`, `utf-8`);
      res.end(menu);
    } else if (pathname == `/donchicken`) {
      const menu = await fs.readFile(`돈치킨 메뉴.txt`, `utf-8`);
      res.end(menu);
    } else {
      //   res.setHeader(`content-type`, `text/plain; charset=utf-8`);
      res.end(`존재하지 않는 가게입니다.`);
    }
  })
  .listen(3000, () => {
    console.log(`Menu List`);
  });
