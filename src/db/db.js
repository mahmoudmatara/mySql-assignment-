import mySql2 from "mysql2/promise";

export let db = mySql2.createPool({
  host: "127.0.0.1",
  port: "3306",
  user: "root",
  password: "",
  database: "retail_store",
  waitForConnections: true,
  connectionLimit: 4,
  queueLimit: 0,
});

export async function connectionDb() {
  try {
    const checkConnectionDb = await db.getConnection();
    console.log("Database Connection On 🎉");
    checkConnectionDb.release();
    return true;
  } catch (error) {
    console.log("Faild To Connect Of Database 😑", error.message);
    return false;
  }
}
