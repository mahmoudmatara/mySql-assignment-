import { db } from "../../db/db.js";

export async function recordSale(req, res) {
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body;
    const recordSaleQuery = `INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)`;
    const [result] = await db.query(recordSaleQuery, [
      ProductID,
      QuantitySold,
      SaleDate,
    ]);

    res.status(201).json({
      message: "Sale recorded successfully",
      SaleID: result.insertId,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error recording sale", error: error.message });
  }
}

export async function getAllSales(req, res) {
  try {
    const getAllSalesQuery = `SELECT * FROM Sales`;
    const [sales] = await db.query(getAllSalesQuery);

    res.status(200).json(sales);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching sales", error: error.message });
  }
}

export async function getSalesByProduct(req, res) {
  try {
    const { productId } = req.params;
    const getSalesByProductQuery = `SELECT * FROM Sales WHERE ProductID = ?`;
    const [sales] = await db.query(getSalesByProductQuery, [productId]);

    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching sales for product",
      error: error.message,
    });
  }
}

export async function getQuantitySolid(req, res) {
  try {
    const getQuantitySolidQuary = `SELECT Products.ProductName,SUM(Sales.QuantitySold) AS TotalQuantitySold FROM Products join Sales ON Products.ProductID =Sales.ProductID GROUP BY Products.ProductID`;
    const [report] = await db.query(getQuantitySolidQuary);
    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

//13. Create a reporting endpoint to retrieve all sales including.
export async function getAllSalesDetails(req, res) {
  try {
    const query = `
      SELECT 
        Products.ProductName,
        Sales.QuantitySold,
        Sales.SaleDate
      FROM Sales
      JOIN Products ON Sales.ProductID = Products.ProductID
    `;

    const [salesDetails] = await db.query(query);

    res.status(200).json(salesDetails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
