import { db } from "../../db/db.js";

export async function initializeStoreData(req, res) {
  try {
    const insertSupplierQuery = `INSERT INTO Suppliers (SupplierName,ContactNumber) VALUES (?,?)`;
    const [result] = await db.query(insertSupplierQuery, [
      "FreshFoods",
      "01001234567",
    ]);
    const supplierId = result.insertId;

    const insertProductQuery = `INSERT INTO Products (ProductName,PRICE,StockQuantity,SupplierID) VALUES (?,?,?,?)`;
    const [milkResult] = await db.query(insertProductQuery, [
      "Milk",
      15.0,
      50,
      supplierId,
    ]);
    const milkId = milkResult.insertId;

    const [BreadResult] = await db.query(insertProductQuery, [
      "Bread",
      10.0,
      30,
      supplierId,
    ]);
    const BreadId = BreadResult.insertId;

    const [EggsResult] = await db.query(insertProductQuery, [
      "Eggs",
      20.0,
      40,
      supplierId,
    ]);
    const EggsId = EggsResult.insertId;

    const insertSalesQuery = `INSERT INTO Sales (ProductID,QuantitySold,SaleDate) VALUES (?,?,?)`;
    const [resultInsertSales] = await db.query(insertSalesQuery, [
      milkId,
      2,
      "2025-05-20",
    ]);

    res
      .status(201)
      .json({ message: "Initial store data populated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error initializing store data", error: error.message });
  }
}
