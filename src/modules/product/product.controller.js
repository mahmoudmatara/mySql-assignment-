import { db } from "../../db/db.js";

export async function createProduct(req, res) {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;
    const addProductQuery = `INSERT INTO Products ( ProductName, Price, StockQuantity, SupplierID) values (?,?,?,?)`;
    const [result] = await db.query(addProductQuery, [
      ProductName,
      Price,
      StockQuantity,
      SupplierID || null,
    ]);
    res.status(201).json({
      message: "Product created successfully",
      productId: result.insertId,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating product", error: error.message });
  }
}

export async function getAllProducts(req, res) {
  try {
    const getAllProductsQuery = `SELECT * FROM products`;
    const [products] = await db.query(getAllProductsQuery);
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching products", error: error.message });
  }
}

export async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const getAllProductsIdQuery = `SELECT * FROM products WHERE ProductID=?`;
    const [products] = await db.query(getAllProductsIdQuery, [id]);
    if (products.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(products[0]);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching product", error: error.message });
  }
}

export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;
    const updateProductQuery = `UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?`;
    const [result] = await db.query(updateProductQuery, [
      ProductName,
      Price,
      StockQuantity,
      SupplierID || null,
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product updated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating product", error: error.message });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const deleteProductQuery = `DELETE FROM Products WHERE ProductID=?`;
    const [result] = await db.query(deleteProductQuery, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleted product", error: error.message });
  }
}

//7. Create an API endpoint to update the price of 'Bread' to 25.00. (0.5 Grade)
export async function updateBreadPrice(req, res) {
  try {
    const updateBreadQuery = `UPDATE Products SET Price = ? WHERE ProductName = ?`;
    const [result] = await db.query(updateBreadQuery, [25.0, "Bread"]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Bread' not found" });
    }

    res
      .status(200)
      .json({ message: "Bread price updated to 25.00 successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating Bread price", error: error.message });
  }
}

//8. Create an API endpoint to delete the product 'Eggs'. (0.5 Grade)
export async function deleteEggsProduct(req, res) {
  try {
    const deleteEggsQuery = `DELETE FROM Products WHERE ProductName = ?`;
    const [result] = await db.query(deleteEggsQuery, ["Eggs"]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Eggs' not found" });
    }

    res.status(200).json({
      message: "Product 'Eggs' deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting Eggs product",
      error: error.message,
    });
  }
}

//10. Create a reporting endpoint to retrieve the product with the highest stock quantity.
export async function getHighestStockProduct(req, res) {
  try {
    const query = `
      SELECT * FROM Products 
      WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products)
    `;
    const [products] = await db.query(query);

    if (products.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    res.status(200).json(products[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

//12. Create a reporting endpoint to retrieve all products that have never been sold.
export async function getUnsoldProducts(req, res) {
  try {
    const query = `
      SELECT Products.* 
      FROM Products 
      LEFT JOIN Sales ON Products.ProductID = Sales.ProductID 
      WHERE Sales.ProductID IS NULL
    `;

    const [products] = await db.query(query);

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
