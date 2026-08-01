const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");

beforeAll(async () => {
  const MONGO_URI =
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/smart_expense_tracker_test";
  await mongoose.connect(MONGO_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Smart Expense Tracker API Tests", () => {
  beforeEach(async () => {
    await app.resetMemory();
  });

  test("POST /expenses should create a new expense", async () => {
    const res = await request(app).post("/expenses").send({
      title: "Groceries",
      amount: 50.5,
      category: "Food",
      date: "2026-08-01",
    });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("_id");
    expect(res.body.title).toBe("Groceries");
  });

  test("GET /expenses should return all expenses", async () => {
    await request(app).post("/expenses").send({
      title: "Book",
      amount: 20,
      category: "Education",
      date: "2026-08-01",
    });

    const res = await request(app).get("/expenses");
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(1);
  });

  test("GET /expenses?category=Food should filter by category", async () => {
    await request(app).post("/expenses").send({
      title: "Lunch",
      amount: 15,
      category: "Food",
      date: "2026-08-01",
    });
    await request(app).post("/expenses").send({
      title: "Bus",
      amount: 5,
      category: "Transport",
      date: "2026-08-01",
    });

    const res = await request(app).get("/expenses?category=Food");
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].category).toBe("Food");
  });

  test("GET /expenses/total should return total overall and by category", async () => {
    await request(app).post("/expenses").send({
      title: "Lunch",
      amount: 15,
      category: "Food",
      date: "2026-08-01",
    });
    await request(app).post("/expenses").send({
      title: "Dinner",
      amount: 25,
      category: "Food",
      date: "2026-08-01",
    });
    await request(app).post("/expenses").send({
      title: "Bus",
      amount: 10,
      category: "Transport",
      date: "2026-08-01",
    });

    const res = await request(app).get("/expenses/total");
    expect(res.statusCode).toEqual(200);
    expect(res.body.totalOverall).toBe(50);
    expect(res.body.byCategory.Food).toBe(40);
    expect(res.body.byCategory.Transport).toBe(10);
  });

  test("DELETE /expenses/:id should remove an expense", async () => {
    const created = await request(app).post("/expenses").send({
      title: "Snack",
      amount: 5,
      category: "Food",
      date: "2026-08-01",
    });
    const id = created.body._id;

    const delRes = await request(app).delete(`/expenses/${id}`);
    expect(delRes.statusCode).toEqual(200);

    const getRes = await request(app).get("/expenses");
    expect(getRes.body.length).toBe(0);
  });
});
