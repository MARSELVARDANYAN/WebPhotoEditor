import express from "express";
import {  facebookAuth, googleAuth, appleAuthMock } from "../controllers/socialAuth.controller.js";
import { Router } from "express";

const socialAuthRouter = Router();

socialAuthRouter.get("/google/callback", googleAuth);
socialAuthRouter.get("/facebook/callback", facebookAuth);
socialAuthRouter.get("/apple/callback", appleAuthMock);

export default socialAuthRouter;