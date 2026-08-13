import { db } from "../../db/db.js";

/*
14. Create a SQL script or secure administrative endpoint to create a MySQL user named store_manager and grant the 
following permissions on all tables: (0.5 Grade)  
● SELECT 
● INSERT 
● UPDATE 
*/
export async function managerPermissions(req, res) {
  try {
    //A- CREATE ADMIN.
    await db.query(
      `CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'password123';`
    );
    //B- Setting permissions.
    await db.query(
      `GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';`
    );
    //15- Revoke the UPDATE permission from “store_manager”.
    await db.query(
      `REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';`
    );
    //16- Grant DELETE permission to “store_manager” only on the Sales table.
    await db.query(
      `GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';`
    );
    await db.query(`FLUSH PRIVILEGES;`);
    res.status(200).json({
      message:
        "User 'store_manager' created and permissions configured successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error configuring store_manager permissions",
      error: error.message,
    });
  }
}
