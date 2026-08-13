import { Router } from "express";
import {
  addCategoryColumn,
  addNotNullProductName,
  removeCategoryColumn,
  updateCategoryColumn,
} from "./schema.controller.js";

const schemaRouter = Router();
schemaRouter.patch("/addCategory", addCategoryColumn);
schemaRouter.patch("/removeCategory", removeCategoryColumn);
schemaRouter.patch("/modifyContactNumber", updateCategoryColumn);
schemaRouter.patch("/productNameNotNull", addNotNullProductName);

export default schemaRouter;
