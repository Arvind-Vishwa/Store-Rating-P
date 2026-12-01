require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./src/config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./src/routes/authRoute"));
app.use("/api/admin", require("./src/routes/adminRoute.js"));  
app.use("/api/auth", require("./src/routes/authRoute"));
app.use("/api/admin", require("./src/routes/adminRoute"));
app.use("/api/stores", require("./src/routes/userRoute"));
app.use("/api/owner", require("./src/routes/ownerRoute"));    

app.get("/", (req, res) => {
  res.send("API is running");
});

// Routes
app.use("/api/auth", require("./src/routes/authRoute"));

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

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