import { Router } from "express";
import { getUserById } from "../controllers/user.controller.js";
import middleware from "../middleware/auth.middleware.js";

const userRouter = Router();

userRouter.get("/:id", middleware, getUserById)

export default userRouter