import { Router } from "express";
import removeBg from "../controllers/removeBg.controller.js";

const removeBgRouter = Router();

removeBgRouter.post("/", removeBg);

export default removeBgRouter;
