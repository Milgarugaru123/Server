import http from "node:http";

const hello = http.createServer((req, res) => {
  const { url } = req;
  res.setHeader(`content-type`, `text/plain; charset=utf-8;`);

  if (url == `/`) {
    res.end(`home`);
  } else if (url == `/coke`) {
    res.end(`coke`);
  } else if (url == `/milk`) {
    res.end(`milk`);
  } else if (url == `/water`) {
    res.end(`water`);
  } else res.end(`error`);
  res.end(`이것은 한글 지문입니다.`);
});

hello.listen(3000, () => {
  console.log(`서버 대기중!`);
});
