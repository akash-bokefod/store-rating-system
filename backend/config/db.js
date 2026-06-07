import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user:  process.env.DB_USER,
  password: process.env.PASSWORD,
  database:  process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

const testDB = async () => {
  try {
    await db.query("SELECT 1");
    console.log("Database Connected Successfully");
  } catch (err) {
    console.log("DB Connection Failed:", err);
  }
};

testDB();

export default db;