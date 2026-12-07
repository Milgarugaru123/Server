import http from "node:http";

// coffee?size=[s,m,l]&shots=[1,2,3]
// s[1000], m[1500], l[2000]
// 1[500], 2[1000], 3[1500]

const hello = http.createServer((req, res) => {
  const { pathname, search, searchParams } = new URL(
    req.url,
    `http://localhost`,
  );
  const size = searchParams.get(`size`);
  const shots = +searchParams.get(`shots`);

  const total =
    shots * 500 +
    (size == `s` ? 1000 : size == `m` ? 1500 : size == `l` ? 2000 : NaN);

  res.setHeader(`content-type`, `text/plain; charset=utf-8;`);
  if (shots <= 0) res.end(`혹시 그냥 물을 마시고 싶으신 건가요?`);
  else if (shots > 10) res.end(`그러다 죽어요.`);
  else
    res.end(
      `${total ? `커피 가격: ` + total : `사이즈는 "s, m, l" 중에서 선택`}`,
    );
});

hello.listen(3000, () => {
  console.log(`서버 대기중!`);
});
