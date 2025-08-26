const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");

//  Register (normal user or store owner)
// Do NOT allow 'admin' from signup
router.post("/register", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // only allow 'user' or 'owner' from the client
    const allowedRoles = ["user", "store_owner"];
    const finalRole = allowedRoles.includes(role) ? role : "user";

    // check if email already exists
    const [exists] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (exists.length) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // hash password
    const hashed = await bcrypt.hash(password, 10);

    await db.query(
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
      [username, email, hashed, finalRole]
    );

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error registering user" });
  }
});

//  Login (works for user/owner/admin; same endpoint)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (!rows.length) return res.status(400).json({ message: "User not found" });

    const user = rows[0];

    // compare password with hash
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Invalid password" });

    // never send hashed password to client
    const safeUser = {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
      
    };

    res.json({ message: "Login successful", user: safeUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error logging in" });
  }
});

//  Get all users (no passwords in response)
router.get("/", async (_req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, username, email, role FROM users"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});



module.exports = router;
