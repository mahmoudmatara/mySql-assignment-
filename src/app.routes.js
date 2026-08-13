import { Router } from "express";
import adminRouter from "./modules/admin/admin.routes.js";
import productRouter from "./modules/product/product.routes.js";
import saleRouter from "./modules/sale/sale.routes.js";
import schemaRouter from "./modules/schema/schema.routes.js";
import seederRouter from "./modules/seeder/seeder.routes.js";
import SupplierRouter from "./modules/supplier/supplier.routes.js";

const globalRouter = Router();

globalRouter.use("/products", productRouter);
globalRouter.use("/Suppliers", SupplierRouter);
globalRouter.use("/sales", saleRouter);
globalRouter.use("/schema", schemaRouter);
globalRouter.use("/initData", seederRouter);
globalRouter.use("/admin", adminRouter);

export default globalRouter;
