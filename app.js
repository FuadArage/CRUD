const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

const dbconnection = mysql.createPool({
  host: "localhost",
  database: "abebe",
  user: "abebe",
  password: "abebe",
  port: 3306,
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
});

app.get("/test", (req, res) => {
  res.send("backend is working");
});

async function startSever() {
  try {
    const connection = await dbconnection.getConnection();
    console.log("db connected successfully");
    connection.release;
    const PORT = 3900;
    app.listen(PORT, () => {
      console.log(`server starts on PORT${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

startSever();
