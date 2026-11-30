require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./src/config/db");

const app = express();

// Middleware
app.use(cors());          
app.use(express.json());  


app.get("/", (req, res) => {
  res.send("API is running");
});


// Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  try {
    await db.query("SELECT 1");
    console.log("MySQL connected");
  } catch (error) {
    console.log("MySQL connection failed:", error.message);
  }
  console.log(`Server running on http://localhost:${PORT}`);
});