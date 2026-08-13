import { Router } from "express";
import {
  recordSale,
  getAllSales,
  getSalesByProduct,
  getQuantitySolid,
  getAllSalesDetails,
} from "./sale.controller.js";

const saleRouter = Router();

saleRouter.post("/", recordSale);
saleRouter.get("/", getAllSales);
saleRouter.get("/product/:productId", getSalesByProduct);
saleRouter.get("/reports/totalQuantitySold", getQuantitySolid);
saleRouter.get("/reports/allSalesDetails", getAllSalesDetails);

export default saleRouter;
