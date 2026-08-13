import { db } from "./db.js";

export async function createTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT AUTO_INCREMENT PRIMARY KEY,
      SupplierName VARCHAR(255) NOT NULL,
      ContactNumber VARCHAR(255) NOT NULL
    )
    `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT AUTO_INCREMENT PRIMARY KEY,
      ProductName VARCHAR(255) NOT NULL,
      PRICE DECIMAL(10,2) NOT NULL,
      StockQuantity INT NOT NULL,
      SupplierID INT,
      FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID) ON DELETE SET NULL
    )
    `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT AUTO_INCREMENT PRIMARY KEY,
      ProductID INT,
      QuantitySold INT NOT NULL,
      SaleDate DATE NOT NULL,
      FOREIGN KEY (ProductID) REFERENCES Products (ProductID) ON DELETE SET NULL
    )
    `);
}
