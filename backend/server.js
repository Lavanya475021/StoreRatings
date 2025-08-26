require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const app = express();

//  MySQL connection using env variables
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

db.connect((err) => {
  if (err) {
    console.error(" Database connection failed:", err);
  } else {
    console.log(" Connected to MySQL database!");
  }
});


// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Example: get list of stores
app.get("/api/stores", (req, res) => {
  const stores = [
    { id: 1, name: "Shoppers Stop", rating: 4.2 },
    { id: 2, name: "D-Mart", rating: 4.5 },
    { id: 3, name: "Trends", rating: 3.9 },
  ];
  res.json(stores);
});

app.use(express.json());

// connect routes
app.use("/users", require("./routes/users"));
app.use("/stores", require("./routes/stores"));
app.use("/ratings", require("./routes/ratings"));



// Start/Run the server


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

