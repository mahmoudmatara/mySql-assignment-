import { Router } from "express";
import {
  createSupplier,
  deleteSupplier,
  getAllSuppliers,
  getSuppliersStartingF,
  updateSupplier,
} from "./supplier.controller.js";

const SupplierRouter = Router();

SupplierRouter.post("/", createSupplier);
SupplierRouter.get("/", getAllSuppliers);
SupplierRouter.get("/reports/Startsf", getSuppliersStartingF);
SupplierRouter.put("/:id", updateSupplier);
SupplierRouter.delete("/:id", deleteSupplier);

export default SupplierRouter;
