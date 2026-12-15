const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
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

// create table
app.get("/createTable", async (req, res) => {
  try {
    let createTableQuery = `CREATE TABLE IF NOT EXISTS userInfo(
    user_id int auto_increment,
    user_first_name varchar(255) null,
    user_last_name varchar(255) null,
    user_email varchar(255) not null,
    user_batch varchar(255) not null,
    user_group varchar(255) not null,
    user_course varchar(255) not null,
    PRIMARY KEY(user_id)
)`;

    let [result] = await dbconnection.query(createTableQuery);
    res.send("table created successfully");
    console.log(result);
  } catch (error) {
    console.log(error);
  }
});
// step 8

app.post("/createUser", async (req, res) => {
  try {
    const { firstname, lastname, email, batch, group, course } = req.body;
    console.log(req.body);
    let insertQuery = `
    INSERT INTO userInfo(
        user_first_name,
        user_last_name,
        user_email,
        user_batch,
        user_group,
        user_course
    )
    VALUES (?, ?, ?, ?, ?, ?)
`;
    let [result] = await dbconnection.query(insertQuery, [
      firstname,
      lastname,
      email,
      batch,
      group,
      course,
    ]);

    res.send("user inserted successfully");
    console.log(result);
  } catch (error) {
    console.log(error);
  }
});
// anpothe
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
