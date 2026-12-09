import express from "express";

const menus = [
  {
    id: 1,
    name: "아메리카노",
    category: "coffee",
    price: 4000,
    temperature: "both",
    isBest: true,
    soldOut: false,
  },
  {
    id: 2,
    name: "에스프레소",
    category: "coffee",
    price: 3500,
    temperature: "hot",
    isBest: false,
    soldOut: false,
  },
  {
    id: 3,
    name: "콜드브루",
    category: "coffee",
    price: 4800,
    temperature: "ice",
    isBest: true,
    soldOut: false,
  },
  {
    id: 4,
    name: "헤이즐넛 아메리카노",
    category: "coffee",
    price: 4500,
    temperature: "both",
    isBest: false,
    soldOut: true,
  },
  {
    id: 5,
    name: "카페라떼",
    category: "latte",
    price: 4500,
    temperature: "both",
    isBest: true,
    soldOut: false,
  },
  {
    id: 6,
    name: "바닐라라떼",
    category: "latte",
    price: 5000,
    temperature: "both",
    isBest: true,
    soldOut: false,
  },
  {
    id: 7,
    name: "카라멜 마키아토",
    category: "latte",
    price: 5300,
    temperature: "both",
    isBest: false,
    soldOut: false,
  },
  {
    id: 8,
    name: "카페모카",
    category: "latte",
    price: 5300,
    temperature: "both",
    isBest: false,
    soldOut: false,
  },
  {
    id: 9,
    name: "녹차라떼",
    category: "latte",
    price: 5000,
    temperature: "both",
    isBest: false,
    soldOut: false,
  },
  {
    id: 10,
    name: "고구마라떼",
    category: "latte",
    price: 5000,
    temperature: "hot",
    isBest: false,
    soldOut: true,
  },
  {
    id: 11,
    name: "얼그레이",
    category: "tea",
    price: 4500,
    temperature: "both",
    isBest: false,
    soldOut: false,
  },
  {
    id: 12,
    name: "캐모마일",
    category: "tea",
    price: 4500,
    temperature: "hot",
    isBest: false,
    soldOut: false,
  },
  {
    id: 13,
    name: "유자차",
    category: "tea",
    price: 5000,
    temperature: "both",
    isBest: true,
    soldOut: false,
  },
  {
    id: 14,
    name: "레몬에이드",
    category: "ade",
    price: 5500,
    temperature: "ice",
    isBest: false,
    soldOut: false,
  },
  {
    id: 15,
    name: "자몽에이드",
    category: "ade",
    price: 5500,
    temperature: "ice",
    isBest: true,
    soldOut: false,
  },
];

const isBool = [`true`, `false`];

const staffs = [
  {
    id: 1,
    name: "김민준",
    position: "점장",
    age: 38,
    hireDate: "2019-03-02",
    shift: "morning",
    hourlyWage: null,
    isWorking: true,
  },
  {
    id: 2,
    name: "이서연",
    position: "매니저",
    age: 31,
    hireDate: "2021-06-14",
    shift: "afternoon",
    hourlyWage: null,
    isWorking: true,
  },
  {
    id: 3,
    name: "박지호",
    position: "바리스타",
    age: 27,
    hireDate: "2022-01-10",
    shift: "morning",
    hourlyWage: 12000,
    isWorking: true,
  },
  {
    id: 4,
    name: "최수아",
    position: "바리스타",
    age: 25,
    hireDate: "2023-04-03",
    shift: "afternoon",
    hourlyWage: 11500,
    isWorking: true,
  },
  {
    id: 5,
    name: "정도윤",
    position: "바리스타",
    age: 29,
    hireDate: "2022-09-19",
    shift: "weekend",
    hourlyWage: 12000,
    isWorking: false,
  },
  {
    id: 6,
    name: "강하은",
    position: "파트타이머",
    age: 22,
    hireDate: "2024-07-01",
    shift: "afternoon",
    hourlyWage: 10500,
    isWorking: true,
  },
  {
    id: 7,
    name: "조예준",
    position: "파트타이머",
    age: 21,
    hireDate: "2025-02-17",
    shift: "weekend",
    hourlyWage: 10500,
    isWorking: true,
  },
  {
    id: 8,
    name: "윤지우",
    position: "파트타이머",
    age: 23,
    hireDate: "2025-05-06",
    shift: "morning",
    hourlyWage: 10500,
    isWorking: false,
  },
  {
    id: 9,
    name: "장서준",
    position: "파트타이머",
    age: 20,
    hireDate: "2026-03-04",
    shift: "weekend",
    hourlyWage: 10500,
    isWorking: true,
  },
  {
    id: 10,
    name: "임채원",
    position: "바리스타",
    age: 26,
    hireDate: "2024-11-11",
    shift: "morning",
    hourlyWage: 11500,
    isWorking: true,
  },
];

const app = express();

app.get(`/`, (req, res) => {
  res.send(`시사 it 카페 요우코소~`);
});

app.get(`/menus`, (req, res) => {
  const params = new URL(req.url, `http://localhost:4000`).searchParams;
  // -> const { id } = req.params; 로도 불러올 수 있음
  const id = params.get(`id`);
  // -> `/menus/:id` 형식으로 동적 라우팅으로도 가능
  const soldOut = params.get(`soldOut`);
  if (
    !soldOut &&
    id &&
    !isNaN(+id) &&
    Number.isInteger(+id) &&
    +id >= 1 &&
    +id <= menus.length
  ) {
    res.set(`content-type`, `text/plain; charset=utf-8`);
    res.send(
      `${menus[+id].name}[${menus[+id].temperature}] (${menus[+id].price}원)${menus[+id].soldOut ? ` - Sold Out!` : ``}`,
    );
  } else if (soldOut && isBool.find((x) => x == soldOut)) {
    res.set(`content-type`, `application/json; charset=utf-8`);
    res.send(JSON.stringify(menus.filter((x) => String(x.soldOut) == soldOut)));
  } else {
    res.set(`content-type`, `application/json; charset=utf-8`);
    res.send(JSON.stringify(menus));
  }
});

app.get(`/staffs`, (req, res) => {
  res.set(`content-type`, `application/json; charset=utf-8`);
  res.send(JSON.stringify(staffs));
});

app.get(`/staffs/:id`, (req, res) => {
  const { id } = req.params;
  if (
    id &&
    !isNaN(+id) &&
    Number.isInteger(+id) &&
    +id >= 1 &&
    +id <= staffs.length
  ) {
    res.set(`content-type`, `text/plain; charset=utf-8`);
    res.send(
      `${staffs[+id].name} (${staffs[+id].age}, ${staffs[+id].position}) - since ${staffs[+id].hireDate}\n근무 타임: ${staffs[+id].shift} / 급여: ${staffs[+id].hourlyWage ? `${staffs[+id].hourlyWage}원` : `간부`}\n${staffs[+id].isWorking ? `` : `< 휴가중 >`}`,
    );
  } else {
    res.set(`content-type`, `text/plain; charset=utf-8`);
    res.status(404).send(`누구를 찾으시는지?`);
  }
});

app.listen(4000, () => {
  console.log(`시사 it 카페 오픈`);
});
