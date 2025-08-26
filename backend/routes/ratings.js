const express = require("express");
const db = require("../db");
const router = express.Router();

// Add rating
router.post("/", async (req, res) => {
  const { user_id, store_id, rating } = req.body;

  try {
    await db.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
      [user_id, store_id, rating]
    );
    res.status(201).json({ message: "Rating added successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add ratings" });
  }
});

// Get ratings for a store
router.get("/:store_id", async (req, res) => {
  const { store_id } = req.params;

  try {
    const [rows] = await db.query(
      "SELECT r.id, r.rating, u.name AS user FROM ratings r JOIN users u ON r.user_id = u.id WHERE r.store_id = ?",
      [store_id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
