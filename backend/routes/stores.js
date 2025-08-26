const express = require("express");
const db = require("../db");
const router = express.Router();

// Create store
router.post("/", async (req, res) => {
  const { name, email, address } = req.body;

  try {
    await db.query(
      "INSERT INTO stores (name, email, address) VALUES (?, ?, ?)",
      [name, email, address]
    );
    res.status(201).json({ message: "Store created successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create store" });
  }
});

// Get all stores
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM stores");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
