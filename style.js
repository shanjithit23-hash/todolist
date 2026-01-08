const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("transaction-list");
const form = document.getElementById("transaction-form");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save to localStorage
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add transaction
function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Date.now(),
    text: textInput.value.trim(),
    amount: Math.abs(+amountInput.value),
    type: typeInput.value
  };

  transactions.push(transaction);
  updateLocalStorage();
  renderTransactions();

  textInput.value = "";
  amountInput.value = "";
}

// Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  renderTransactions();
}

// Render transactions
function renderTransactions() {
  listEl.innerHTML = "";

  transactions.forEach(transaction => {
    const li = document.createElement("li");
    li.classList.add(transaction.type);

    const sign = transaction.type === "expense" ? "-" : "+";

    li.innerHTML = `
      <span>${transaction.text}</span>
      <span>
        ${sign}$${transaction.amount.toFixed(2)}
        <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">✖</button>
      </span>
    `;

    listEl.appendChild(li);
  });

  updateSummary();
}

// Update balance, income, expense
function updateSummary() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  incomeEl.textContent = `$${income.toFixed(2)}`;
  expenseEl.textContent = `$${expense.toFixed(2)}`;
  balanceEl.textContent = `$${balance.toFixed(2)}`;
}

// Event listeners
form.addEventListener("submit", addTransaction);

// Initial render
renderTransactions();