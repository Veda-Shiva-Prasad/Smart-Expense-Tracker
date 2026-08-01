const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const path = require("path");
const Expense = require("./models/Expense");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// serve static frontend files from 'public' folder
app.use(express.static(path.join(__dirname, "../public")));

// load OpenAPI / Swagger specification
try {
  const swaggerDocument = YAML.load(path.join(__dirname, "../swagger.yaml"));
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (error) {
  console.log("Swagger spec pending setup or error loading swagger.yaml.");
}

// helper function to reset state during automated tests
app.resetMemory = async () => {
  if (process.env.NODE_ENV === "test") {
    await Expense.deleteMany({});
  }
};

// 1. POST /expenses - Add a new expense
app.post("/expenses", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || amount === undefined || !category || !date) {
      return res.status(400).json({
        error: "Missing required fields: title, amount, category, date",
      });
    }

    const parsedAmount = Number(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res
        .status(400)
        .json({ error: "Amount must be a positive number" });
    }

    const formattedDate = new Date(date).toISOString().split("T")[0];

    const newExpense = await Expense.create({
      title: String(title).trim(),
      amount: parsedAmount,
      category: String(category).trim(),
      date: formattedDate,
    });

    return res.status(201).json(newExpense);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 2. GET /expenses - View all expenses or filter by category/search
app.get("/expenses", async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category) {
      query.category = { $regex: new RegExp(`^${category}$`, "i") };
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const expenses = await Expense.find(query);
    return res.status(200).json(expenses);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 3. GET /expenses/total - Calculate total expenses (overall & by category)
app.get("/expenses/total", async (req, res) => {
  try {
    const expenses = await Expense.find();

    const totalOverall = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const byCategory = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    return res.status(200).json({
      totalOverall,
      byCategory,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// GET /expenses/monthly-summary - Monthly expense breakdown
app.get("/expenses/monthly-summary", async (req, res) => {
  try {
    const expenses = await Expense.find();

    const summary = expenses.reduce((acc, exp) => {
      const month = exp.date.substring(0, 7); // YYYY-MM
      acc[month] = (acc[month] || 0) + exp.amount;
      return acc;
    }, {});

    return res.status(200).json(summary);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 4. DELETE /expenses/:id - Delete an expense
app.delete("/expenses/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedExpense = await Expense.findByIdAndDelete(id);

    if (!deletedExpense) {
      return res.status(404).json({ error: "Expense not found" });
    }

    return res.status(200).json({
      message: "Expense deleted successfully",
      deleted: deletedExpense,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = app;
