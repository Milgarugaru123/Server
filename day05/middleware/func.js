export const bodyChk = (req, res, next) => {
  const { id } = req.body;
  if (!id) res.send(`어림 없는 소리`);
  next();
};

export const b = (req, res, next) => {
  const { id } = req.body;
  const intId = Number(id);
  next(intId);
};

export const c = (req, res, next) => {
  console.log(`1번`);
  next();
};

// worldRouter
export const goToAirport = (req, res, next) => {
  console.log(`공항으로 출발`);
  next();
};

export const ticket = (req, res, next) => {
  console.log(`티켓팅 확인 및 짐 붙히는 중`);
  next();
};

export const secureChk = (req, res, next) => {
  const { passportId } = req.body;
  console.log(`` + passportId);
  if (passportId && /^\d{4}$/.test(`` + passportId)) {
    console.log(`보안 검색 통과`);
    next();
  } else return res.status(400).send(`위조 여권으로 확인됨`);
};

export const goToJAGate = (req, res, next) => {
  const { gate } = req.body;
  if (gate && /^JA[1-9]$/.test(gate)) {
    console.log(`게이트 확인`);
    next();
  } else return res.status(400).send(`일본 게이트 아님`);
};

export const goToUSGate = (req, res, next) => {
  const { gate } = req.body;
  if (!gate || !/^US[1-9]$/.test(gate)) {
    console.log(`게이트 확인`);
    next();
  } else return res.status(400).send(`미국 게이트 아님`);
};
