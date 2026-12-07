import http from "node:http";

const hello = http.createServer((req, res) => {
  res.setHeader(`content-type`, `text/plain; charset=utf-8;`);
  res.end(`이것은 한글 지문입니다.`);
});

hello.listen(3000, () => {
  console.log(`서버 대기중!`);
});
