require("dotenv").config();
const db = require("./db");
const bcrypt = require("bcrypt");

async function createAdmin() {
  const username = "System Admin";
  const email = "admin@gmail.com";   
  const plainPassword = "Admin@123";    
  const role = "admin";

  try {
    const [exists] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (exists.length) {
      console.log(" Admin already exists:", email);
      process.exit(0);
    }

    const hashed = await bcrypt.hash(plainPassword, 10);
    await db.query(
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
      [username, email, hashed, role]
    );

    console.log(" Admin account created:", email);
    process.exit(0);
  } catch (err) {
    console.error(" Error creating admin:", err);
    process.exit(1);
  }
}

createAdmin();