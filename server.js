const express = require("express");

const dotenv = require("dotenv");

const connectDB = require("./config/db");

const demoRoutes = require("./routes/demo.route");

dotenv.config();

const app = express();

app.use(express.json());

// =====================================
// CONNECT DATABASE
// =====================================

connectDB();

// =====================================
// ROUTES
// =====================================

app.use("/api", demoRoutes);

// =====================================
// SERVER
// =====================================

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
