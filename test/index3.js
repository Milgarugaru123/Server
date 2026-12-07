import http from "node:http";

const hello = http.createServer((req, res) => {
  const { pathname, search, searchParams } = new URL(
    req.url,
    `http://localhost`,
  );
  // const population = searchParams.get(`population`);
  const a = searchParams.get(`test`);
  const b = searchParams.get(`milk`);
  console.log({ pathname, search, a, b });
  res.setHeader(`content-type`, `text/plain; charset=utf-8;`);

  res.end(`end`);
});

hello.listen(3000, () => {
  console.log(`서버 대기중!`);
});
