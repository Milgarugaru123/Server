export const certChk = (req, res, next) => {
  const { cert } = req.body;
  console.log(cert);
  if (cert && (cert == `true` || cert === 1)) {
    console.log(`바리스타 자격증 보유중`);
    next();
  } else return res.status(400).send(`바리스타 자격증도 없는 게 까불어!`);
};

const beansList = [`에티오피아`, `베트남`];

export const beansChk = (req, res, next) => {
  const { beans } = req.body;
  if (beans && beansList.find((x) => x == beans)) {
    console.log(`${beans}산 원두 사용`);
    next();
  } else return res.status(400).send(`저희 가게에는 없는 원두입니다.`);
};

export const baseChk = (req, res, next) => {
  const { water, milk } = req.body;
  if (water && milk)
    return res.status(400).send(`물이랑 우유 중 하나만 골라주세요.`);
  else if (water) {
    if (+water > 0 && +water <= 200) {
      console.log(`진하게 한 잔`);
      req.body.strength = "strong";
      next();
    } else if (+water > 200) {
      console.log(`연하게 한 잔`);
      req.body.strength = `weak`;
      next();
    } else return res.status(400).send(`손님, 수학 못 해요?`);
  } else if (milk) {
    if (+milk > 0 && +milk <= 300) {
      console.log(`진하게 한 잔`);
      req.body.strength = `strong`;
      next();
    } else if (+milk > 300) {
      console.log(`연하게 한 잔`);
      req.body.strength = `weak`;
      next();
    } else return res.status(400).send(`손님, 수학 못 해요?`);
  } else return res.status(400).send(`원두만 먹게요?`);
};
