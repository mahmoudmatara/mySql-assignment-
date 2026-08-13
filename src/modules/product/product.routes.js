import { Router } from "express";
import {
  createProduct,
  deleteEggsProduct,
  deleteProduct,
  getAllProducts,
  getHighestStockProduct,
  getProductById,
  getUnsoldProducts,
  updateBreadPrice,
  updateProduct,
} from "./product.controller.js";

const productRouter = Router();

productRouter.post("/", createProduct);
productRouter.get("/", getAllProducts);
productRouter.patch("/UpdateBreadPrice", updateBreadPrice);
productRouter.delete("/deleteEggs", deleteEggsProduct);
productRouter.get("/reports/highestStock", getHighestStockProduct);
productRouter.get("/reports/unsoldProducts", getUnsoldProducts);

productRouter.get("/:id", getProductById);
productRouter.put("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

export default productRouter;
