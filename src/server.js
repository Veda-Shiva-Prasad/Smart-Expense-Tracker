require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 3000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_expense_tracker";

// connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully!");
    app.listen(PORT, () => {
      console.log(
        `Smart Expense Tracker API running on http://localhost:${PORT}`,
      );
      console.log(
        `Swagger Documentation available at http://localhost:${PORT}/api-docs`,
      );
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
  });
