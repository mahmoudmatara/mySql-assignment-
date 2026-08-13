import { db } from "../../db/db.js";

export async function createSupplier(req, res) {
  try {
    const { SupplierName, ContactNumber } = req.body;
    const createSupplierQuery = `INSERT INTO Suppliers ( SupplierName, ContactNumber) values (?,?)`;
    const [result] = await db.query(createSupplierQuery, [
      SupplierName,
      ContactNumber,
    ]);
    res.status(201).json({
      message: "Supplier created successfully",
      SupplierID: result.insertId,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating Supplier", error: error.message });
  }
}

export async function getAllSuppliers(req, res) {
  try {
    const getAllSuppliersQuery = `SELECT * FROM Suppliers`;
    const [Suppliers] = await db.query(getAllSuppliersQuery);
    res.status(200).json(Suppliers);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching Suppliers", error: error.message });
  }
}

export async function updateSupplier(req, res) {
  try {
    const { id } = req.params;
    const { SupplierName, ContactNumber } = req.body;
    const updateSupplierQuery = `UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?`;
    const [result] = await db.query(updateSupplierQuery, [
      SupplierName,
      ContactNumber,
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }
    res.status(200).json({ message: "Supplier updated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating Supplier", error: error.message });
  }
}

export async function deleteSupplier(req, res) {
  try {
    const { id } = req.params;
    const deleteSupplierQuery = `DELETE FROM Suppliers WHERE SupplierID=?`;
    const [result] = await db.query(deleteSupplierQuery, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }
    res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleted Supplier", error: error.message });
  }
}

//11. Create a reporting endpoint to retrieve suppliers whose names start with 'F'.
export async function getSuppliersStartingF(req, res) {
  try {
    const query = `SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'`;
    const [suppliers] = await db.query(query);

    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
