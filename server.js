const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Static folder serve
app.use(express.static("public"));

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Rupam@123",
  database: "portfolio_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// Contact form route
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log(req.body); // Test: dekho data asche kina

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) throw err;
    res.send("✅ Message saved successfully!");
  });
});

// Start server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
