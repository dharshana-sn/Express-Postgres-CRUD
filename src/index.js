import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middleware/errorHandler.js";
import creatUserTable from "./data/createUserTable.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

app.use("/api", userRoutes);
app.use(errorHandling)

//create table before starting server
creatUserTable();

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT current_database()");
    res.send(`The database name is: ${result.rows[0].current_database}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Database error",error);
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
