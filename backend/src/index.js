require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   1. KẾT NỐI MYSQL (INIT DB)
========================= */
const dbInit = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  multipleStatements: true // QUAN TRỌNG
});

dbInit.connect(err => {
  if (err) {
    console.error("DB Init Error:", err);
  } else {
    console.log("Connected to MySQL");

    const sql = fs.readFileSync(
      path.join(__dirname, "../init.sql"),
      "utf8"
    );

    dbInit.query(sql, (err) => {
      if (err) {
        console.error("Init DB Error:", err);
      } else {
        console.log("Database initialized");
      }
    });
  }
});

/* =========================
   2. KẾT NỐI DB CHÍNH
========================= */
const dbApp = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "restaurant"
});

dbApp.connect(err => {
  if (err) {
    console.error("DB App Error:", err);
  } else {
    console.log("Connected to restaurant DB");
  }
});

/* =========================
   3. API
========================= */

// GET menu
app.get("/api/menu", (req, res) => {
  dbApp.query("SELECT * FROM menu", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// ADD menu
app.post("/api/menu", (req, res) => {
  const { name, price } = req.body;

  dbApp.query(
    "INSERT INTO menu (name, price) VALUES (?, ?)",
    [name, price],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Added successfully" });
    }
  );
});

/* =========================
   4. START SERVER
========================= */
app.listen(5000, () => {
  console.log("Backend running on 5000");
});