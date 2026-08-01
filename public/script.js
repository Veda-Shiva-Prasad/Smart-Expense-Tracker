const API_URL = "http://localhost:3000/expenses";

// dom elements
const expenseForm = document.getElementById("expenseForm");
const expenseTableBody = document.getElementById("expenseTableBody");
const totalOverallEl = document.getElementById("totalOverall");
const categorySummaryEl = document.getElementById("categorySummary");
const monthlySummaryEl = document.getElementById("monthlySummary");
const filterCategoryInput = document.getElementById("filterCategory");
const filterBtn = document.getElementById("filterBtn");
const clearFilterBtn = document.getElementById("clearFilterBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");

// set default date today
document.getElementById("date").valueAsDate = new Date();

// --- theme toggle logic ---
themeToggleBtn.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  if (currentTheme === "dark") {
    document.body.removeAttribute("data-theme");
    themeToggleBtn.textContent = "🌙";
  } else {
    document.body.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "☀️";
  }
});

// ---fetch & render expenses ---
async function fetchExpenses(category = "") {
  try {
    const url = category
      ? `${API_URL}?category=${encodeURIComponent(category)}`
      : API_URL;
    const res = await fetch(url);
    const expenses = await res.json();

    renderTable(expenses);
    fetchTotal();
    fetchMonthlySummary();
  } catch (error) {
    console.error("Error fetching expenses:", error);
  }
}

// --- render expenses table ---
function renderTable(expenses) {
  expenseTableBody.innerHTML = "";

  if (!expenses || expenses.length === 0) {
    expenseTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No expenses found.</td></tr>`;
    return;
  }

  expenses.forEach((expense) => {
    const id = expense._id || expense.id;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${expense.title}</td>
      <td>₹${Number(expense.amount).toFixed(2)}</td>
      <td>${expense.category}</td>
      <td>${expense.date}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteExpense('${id}')">Delete</button>
      </td>
    `;
    expenseTableBody.appendChild(tr);
  });
}

// --- fetch & render totals ---
async function fetchTotal() {
  try {
    const res = await fetch(`${API_URL}/total`);
    const data = await res.json();

    totalOverallEl.textContent = `₹${Number(data.totalOverall || 0).toFixed(2)}`;

    categorySummaryEl.innerHTML = "";
    for (const [cat, amt] of Object.entries(data.byCategory || {})) {
      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = `${cat}: ₹${Number(amt).toFixed(2)}`;
      categorySummaryEl.appendChild(badge);
    }
  } catch (error) {
    console.error("Error fetching totals:", error);
  }
}

// --- fetch and render monthly summary ---
async function fetchMonthlySummary() {
  try {
    const res = await fetch(`${API_URL}/monthly-summary`);
    const data = await res.json();

    monthlySummaryEl.innerHTML = "";
    const entries = Object.entries(data || {});

    if (entries.length === 0) {
      monthlySummaryEl.innerHTML = `<span style="font-size: 0.85rem; opacity: 0.8;">No monthly data available.</span>`;
      return;
    }

    for (const [month, amt] of entries) {
      const badge = document.createElement("span");
      badge.className = "month-badge";
      badge.textContent = `${month}: ₹${Number(amt).toFixed(2)}`;
      monthlySummaryEl.appendChild(badge);
    }
  } catch (error) {
    console.error("Error fetching monthly summary:", error);
  }
}

// --- add expense ---
expenseForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newExpense = {
    title: document.getElementById("title").value,
    amount: Number(document.getElementById("amount").value),
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newExpense),
    });

    if (res.ok) {
      expenseForm.reset();
      document.getElementById("date").valueAsDate = new Date();
      fetchExpenses(filterCategoryInput.value.trim());
    }
  } catch (error) {
    console.error("Error adding expense:", error);
  }
});

// --- delete expense ---
async function deleteExpense(id) {
  if (!id) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      fetchExpenses(filterCategoryInput.value.trim());
    } else {
      console.error("Failed to delete expense");
    }
  } catch (error) {
    console.error("Error deleting expense:", error);
  }
}

// --- filtering effect---
filterBtn.addEventListener("click", () => {
  const cat = filterCategoryInput.value.trim();
  fetchExpenses(cat);
});

clearFilterBtn.addEventListener("click", () => {
  filterCategoryInput.value = "";
  fetchExpenses();
});

// initial Load
fetchExpenses();
