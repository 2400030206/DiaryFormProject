const express = require("express");
const { Pool } = require("pg");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",          // change if different
  host: "localhost",
  database: "dairyshop",     // database you created
  password: "yourpassword",  // the password you set in pgAdmin
  port: 5432
});

// ✅ Get products
app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update stock (Admin use)
app.post("/update-stock", async (req, res) => {
  try {
    const { id, stock } = req.body;
    await pool.query("UPDATE products SET stock=$1 WHERE id=$2", [stock, id]);
    res.json({ success: true, message: "Stock updated!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Place order (stock reduces automatically)
app.post("/order", async (req, res) => {
  try {
    const { user_id, items, total, slot, payment_method } = req.body;

    // Store order
    await pool.query(
      "INSERT INTO orders (user_id, items, total, slot, payment_method) VALUES ($1,$2,$3,$4,$5)",
      [user_id, items, total, slot, payment_method]
    );

    // Reduce stock for each item
    for (let i of items) {
      await pool.query(
        "UPDATE products SET stock = stock - $1 WHERE name=$2",
        [i.qty, i.name]
      );
    }

    res.json({ success: true, message: "Order placed & stock updated!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
