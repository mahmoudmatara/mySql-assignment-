import { Router } from "express";
import { managerPermissions } from "./admin.controller.js";

const adminRouter = Router();

adminRouter.post("/setup-permissions", managerPermissions);

export default adminRouter;
