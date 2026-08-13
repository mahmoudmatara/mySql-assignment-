import { Router } from "express";
import { initializeStoreData } from "./seeder.controller.js";

const seederRouter = Router();

seederRouter.post("/seed", initializeStoreData);

export default seederRouter;
