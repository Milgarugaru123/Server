import express from "express";

export const cafeRouter = express.Router();
cafeRouter.use(express.json());

cafeRouter.get(`/`, (req, res) => {
  res.send([{ name: `아메리카노`, price: 1000 }]);
});

cafeRouter.get(`/:id`, (req, res) => {
  const { id } = req.params;
  res.send({ name: `라떼`, price: 1500, id: id });
});

cafeRouter.post(`/`, (req, res) => {
  const { name, price } = req.body;
  res.send({ name, price });
});
