//Part 3: (Using Node.js and MySQL) Answer the Questions below based on the given Scenario

import { db, connectionDb } from "./src/db/db.js";
import express from "express";
import cors from "cors";
import { createTables } from "./src/db/initDb.js";
import globalRouter from "./src/app.routes.js";
const port = 3000;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res, next) => {
  return res.json({ message: `Welcome To be API 😍` });
});

app.use(globalRouter);

app.all("{/*dummy}", (req, res, next) => {
  return res.status(404).json({ message: `Invalid Application routing` });
});

async function startServer() {
  const isConnection = await connectionDb();
  if (isConnection) {
    await createTables();
    app.listen(port, () => console.log(`App listening on port ${port} 🚀`));
  } else {
    console.error("Server startup aborted due to DB connection failure.");
    process.exit(1);
  }
}
startServer();
