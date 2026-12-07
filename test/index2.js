import http from "node:http";

const hello = http.createServer((req, res) => {
  const { url, query } = req;
  const { population } = query;
  console.log({ url, population });

  res.setHeader(`content-type`, `text/plain; charset=utf-8;`);

  res.end(`end`);
});

hello.listen(3000, () => {
  console.log(`서버 대기중!`);
});
