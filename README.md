# Smart Expense Tracker API

A RESTful expense management application built with **Node.js, Express.js, and MongoDB** for tracking personal expenses. The application provides a simple web interface and REST APIs to create, view, filter, summarize, and delete expenses. It also includes automated testing and Swagger API documentation.

---

## Features

- Add a new expense with title, amount, category, and date.
- View all recorded expenses.
- Filter expenses by category.
- Calculate total expenses overall and by category.
- View monthly expense summaries.
- Delete expenses by ID.
- Interactive API documentation using Swagger UI.
- Responsive web dashboard with Dark/Light mode.
- Automated API testing with Jest and Supertest.

---

## Tech Stack

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### API Documentation

- Swagger UI
- OpenAPI 3.0

### Testing

- Jest
- Supertest

### Tools

- Git
- GitHub
- Postman

---

## Project Structure

```text
smart-expense-tracker/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── src/
│   ├── models/
│   │   └── Expense.js
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── expenses.test.js
│
├── swagger.yaml
├── docker-compose.yml
├── package.json
├── package-lock.json
├── README.md
└── AI_NOTES.md
```

---

## Prerequisites

Before running the project, make sure the following are installed:

- Node.js (v18+)
- npm
- MongoDB

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Veda-Shiva-Prasad/Smart-Expense-Tracker.git
```

Move into the project directory:

```bash
cd Smart-Expense-Tracker
```

Install project dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/smart_expense_tracker
```

---

## Running the Application

Start the server:

```bash
npm start
```

The application will be available at:

### Web Dashboard

```
http://localhost:3000
```

### Swagger Documentation

```
http://localhost:3000/api-docs
```

---

## Running Tests

Execute the automated test suite:

```bash
npm test
```

The test suite covers:

- Create Expense
- Retrieve Expenses
- Filter by Category
- Calculate Expense Totals
- Delete Expense

---

## Available API Endpoints

| Method | Endpoint                    | Description                          |
| ------ | --------------------------- | ------------------------------------ |
| POST   | `/expenses`                 | Create a new expense                 |
| GET    | `/expenses`                 | Retrieve all expenses                |
| GET    | `/expenses?category=Food`   | Filter expenses by category          |
| GET    | `/expenses/total`           | Get overall and category-wise totals |
| GET    | `/expenses/monthly-summary` | Get monthly expense summary          |
| DELETE | `/expenses/:id`             | Delete an expense                    |

Detailed request and response examples are available through the Swagger documentation.

---

## Design Decisions

Although the assignment allowed storing data in memory or a local JSON file, this implementation uses **MongoDB with Mongoose** to demonstrate persistent storage, schema validation, and a production-oriented backend architecture.

---

## Future Improvements

- Update existing expenses
- User authentication and authorization
- Search using multiple filters
- Export expenses to CSV/PDF
- Pagination for large datasets
- Cloud deployment

---

## Author

**Veda Shiva Prasad**

---

## Assignment Notes

This project was developed as part of the **Diligent Software Engineering Apprenticeship** take-home assignment.

In addition to the required functionality, the following enhancements were implemented:

- Responsive web dashboard
- Monthly expense summary
- Swagger/OpenAPI documentation
- Automated API testing
- Dark/Light theme

These additions were made to demonstrate clean API design, testing practices, documentation, and production-oriented development.
