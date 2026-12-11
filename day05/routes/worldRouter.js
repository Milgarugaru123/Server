import express from "express";
import { goToJAGate, goToUSGate } from "../middleware/func.js";

export const jpnRouter = express.Router();

jpnRouter.post(`/`, goToJAGate, (req, res) => {
  console.log(1);
  res.send(`일본행 게이트`);
});

export const usaRouter = express.Router();

usaRouter.post(`/`, goToUSGate, (req, res) => {
  console.log(2);
  res.send(`미국행 게이트`);
});
