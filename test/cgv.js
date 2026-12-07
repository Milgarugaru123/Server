import http from "node:http";

// ticket?age=[adult, teen, senior]&count=[1~10]&time=[normal, morning]
// snack?popcorn=[salt, caramel, onion]&beverage=[coke, americano, ade]
// adult[10000], teen[7000], senior[8000]
// morning -> 20% disc.
// salt[5000], caramel[5500], onion[6000]
// coke[3000], americano[3500], ade[4000]

const tickets = {
  age: {
    adult: 10000,
    teen: 7000,
    senior: 8000,
  },
};
const snacks = {
  popcorn: {
    salt: 5000,
    caramel: 5500,
    onion: 6000,
  },
  beverage: {
    coke: 3000,
    americano: 3500,
    ade: 4000,
  },
};

const hello = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, `http://localhost`);
  const ticketparams = new URL(req.url, `http://localhost/ticket`).searchParams;
  const age = ticketparams.get(`age`);
  const count = +ticketparams.get(`count`);
  const time = ticketparams.get(`time`);
  const snackparams = new URL(req.url, `http://localhost/snack`).searchParams;
  const popcorn = snackparams.get(`popcorn`);
  const beverage = snackparams.get(`beverage`);

  res.setHeader(`content-type`, `text/plain; charset=utf-8;`);
  if (pathname == `/`) res.end(`home -> /ticket or /snack`);
  else if (pathname == `/ticket`) {
    if (count <= 0) res.end(`안 볼 거면 꺼지슈.`);
    else if (count > 10) res.end(`10인 이상은 분할 예매 부탁드립니다.`);
    else
      res.end(
        `영화 티켓표: ${tickets.age[age] * count * (time == `morning` ? 0.8 : time == `normal` ? 1 : NaN)}원`,
      );
  } else if (pathname == `/snack`) {
    res.end(
      `간식 비용: ${snacks.popcorn[popcorn] + snacks.beverage[beverage]}원`,
    );
  } else res.end(`여기가 어디오?`);
});

hello.listen(3000, () => {
  console.log(`서버 대기중!`);
});
