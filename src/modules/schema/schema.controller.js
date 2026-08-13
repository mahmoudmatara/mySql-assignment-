import { db } from "../../db/db.js";

export async function addCategoryColumn(req, res) {
  try {
    const addColumnQuery = `ALTER TABLE Products ADD COLUMN Category VARCHAR(100) NULL`;
    await db.query(addColumnQuery);
    res.status(200).json({ message: `Category column added successfully` });
  } catch (error) {
    res
      .status(500)
      .json({ message: `Error adding Category column`, error: error.message });
  }
}

export async function removeCategoryColumn(req, res) {
  try {
    const removeColumnQuery = `ALTER TABLE Products DROP COLUMN Category`;
    await db.query(removeColumnQuery);
    res.status(200).json({ message: `Category column removed successfully` });
  } catch (error) {
    res.status(500).json({
      message: `Error removing Category column`,
      error: error.message,
    });
  }
}

export async function updateCategoryColumn(req, res) {
  try {
    const updateColumnQuery = `ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)`;
    await db.query(updateColumnQuery);
    res
      .status(200)
      .json({ message: `ContactNumber modified to VARCHAR(15) successfully` });
  } catch (error) {
    res.status(500).json({
      message: `Error modifying ContactNumber column`,
      error: error.message,
    });
  }
}

export async function addNotNullProductName(req, res) {
  try {
    const addNotNullProductNameQuery = `ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL`;
    await db.query(addNotNullProductNameQuery);
    res.status(200).json({
      message: `NOT NULL constraint added to ProductName successfully`,
    });
  } catch (error) {
    res.status(500).json({
      message: `Error adding NOT NULL constraint to ProductName`,
      error: error.message,
    });
  }
}
