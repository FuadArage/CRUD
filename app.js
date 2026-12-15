const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
// middleware
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
// db connection
const dbconnection = mysql.createPool({
  host: process.env.HOST,
  database: process.env.DATABASE,
  user: process.env.USER,
  password: process.env.PASSWORD,
  port: 3306,
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
});
// http verbs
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
///get user data
app.get("/getAllUsers", async (req, res) => {
  try {
    let getAllUsersQuery = `
    SELECT * from userInfo
    `;

    const [result] = await dbconnection.query(getAllUsersQuery);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
});
// update data patch

app.patch("/user/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const { user_group } = req.body;

    let updateQuery = `
    UPDATE userInfo
    SET user_group = ?
    WHERE user_id = ?
`;

    const [result] = await dbconnection.query(updateQuery, [
      user_group,
      user_id,
    ]);
    if (result.affectedRows === 0) {
      res.send("user's not found");
    } else {
      res.send("your group updated successfully!");
    }
  } catch (error) {
    console.log(error);
  }
});
//update path put

// Step 12: To update the whole thing
app.put("/user/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;

    const { firstName, lastName, email, batch, group, course } = req.body;

    let updateQuery = `
      UPDATE userInfo
      SET
        user_first_name = ?,
        user_last_name = ?,
        user_email = ?,
        user_batch = ?,
        user_group = ?,
        user_course = ?
      WHERE user_id = ?
    `;

    let [result] = await dbconnection.query(updateQuery, [
      firstName,
      lastName,
      email,
      batch,
      group,
      course,
      user_id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(400).send("User not found");
    }
    res.send("User updated successfully");
  } catch (error) {
    console.log("Error updating user", error);
  }
});
//delete
app.delete("/user/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    let deleteQuery = `
    DELETE FROM userInfo
    WHERE user_id =?`;
    let [result] = await dbconnection.query(deleteQuery, [user_id]);
    res.send("user deleted successfully");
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
