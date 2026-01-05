let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = localStorage.getItem("budget") || 0;

const budgetInput = document.getElementById("budgetInput");
const setBudgetBtn = document.getElementById("setBudgetBtn");

const budgetAmount = document.getElementById("budgetAmount");
const totalExpense = document.getElementById("totalExpense");
const remainingBalance = document.getElementById("remainingBalance");

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const date = document.getElementById("date");

const addExpenseBtn = document.getElementById("addExpenseBtn");
const expenseTable = document.getElementById("expenseTable");

const filterCategory = document.getElementById("filterCategory");

renderSummary();
renderTable(expenses);


setBudgetBtn.addEventListener("click", () => {
  if (!budgetInput.value) return alert("Enter budget amount");

  budget = budgetInput.value;
  localStorage.setItem("budget", budget);

  renderSummary();
  budgetInput.value = "";
});


addExpenseBtn.addEventListener("click", () => {
  if (!title.value || !amount.value || !category.value || !date.value)
    return alert("Please fill all fields");

  let expense = {
    id: Date.now(),
    title: title.value,
    amount: Number(amount.value),
    category: category.value,
    date: date.value,
  };

  expenses.push(expense);
  saveData();
  clearInputs();
  renderTable(expenses);
  renderSummary();
});

function clearInputs() {
  title.value = "";
  amount.value = "";
  category.value = "";
  date.value = "";
}


function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}


function renderTable(data) {
  expenseTable.innerHTML = "";

  data.forEach((exp) => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${exp.title}</td>
      <td>₹${exp.amount}</td>
      <td>${exp.category}</td>
      <td>${exp.date}</td>
      <td>
        <button class="action-btn edit" onclick="editExpense(${exp.id})">Edit</button>
        <button class="action-btn delete" onclick="deleteExpense(${exp.id})">Delete</button>
      </td>
    `;

    expenseTable.appendChild(row);
  });
}


function editExpense(id) {
  let exp = expenses.find((e) => e.id === id);

  title.value = exp.title;
  amount.value = exp.amount;
  category.value = exp.category;
  date.value = exp.date;

  expenses = expenses.filter((e) => e.id !== id);
  saveData();
  renderTable(expenses);
}


function deleteExpense(id) {
  expenses = expenses.filter((e) => e.id !== id);
  saveData();
  renderTable(expenses);
  renderSummary();
}


function renderSummary() {
  let total = expenses.reduce((sum, e) => sum + e.amount, 0);

  budgetAmount.textContent = `₹${budget}`;
  totalExpense.textContent = `₹${total}`;
  remainingBalance.textContent = `₹${budget - total}`;
}


filterCategory.addEventListener("change", () => {
  let value = filterCategory.value;

  if (value === "All") renderTable(expenses);
  else renderTable(expenses.filter((e) => e.category === value));
});
