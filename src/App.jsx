import { useEffect, useMemo, useState } from "react";
import "./App.css";

import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import TransactionHistory from "./components/TransactionHistory";
import FinancialSummary from "./components/FinancialSummary";
import ExpenseChart from "./components/ExpenseChart";
import BudgetCard from "./components/BudgetCard";
import BudgetForm from "./components/BudgetForm";

const TRANSACTION_KEY = "moneta-transactions";
const BUDGET_KEY = "moneta-budgets";

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function readStorage(key) {
  try {
    const savedData = localStorage.getItem(key);
    const parsedData = savedData ? JSON.parse(savedData) : [];
    return Array.isArray(parsedData) ? parsedData : [];
  } catch {
    return [];
  }
}

function App() {
  const [transactions, setTransactions] = useState(() => readStorage(TRANSACTION_KEY));

  const [budgets, setBudgets] = useState(() => readStorage(BUDGET_KEY));

  const [editingTransaction, setEditingTransaction] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [notification, setNotification] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(TRANSACTION_KEY, JSON.stringify(transactions));
    } catch {
      setNotification("Data transaksi gagal disimpan di browser.");
    }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(BUDGET_KEY, JSON.stringify(budgets));
    } catch {
      setNotification("Data anggaran gagal disimpan di browser.");
    }
  }, [budgets]);

  function showNotification(message) {
    setNotification(message);
  }

  function handleAddTransaction(newTransaction) {
    setTransactions((previous) => {
      let uniqueId = newTransaction.id;

      while (previous.some((item) => item.id === uniqueId)) {
        uniqueId += 1;
      }

      return [...previous, { ...newTransaction, id: uniqueId }];
    });

    showNotification("Transaksi berhasil ditambahkan.");
  }

  function handleUpdateTransaction(updatedTransaction) {
    setTransactions((previous) => previous.map((item) => (item.id === updatedTransaction.id ? updatedTransaction : item)));

    setEditingTransaction(null);
    showNotification("Transaksi berhasil diperbarui.");
  }

  function handleDeleteTransaction(id) {
    const confirmed = window.confirm("Apakah kamu yakin ingin menghapus transaksi ini?");

    if (!confirmed) return;

    setTransactions((previous) => previous.filter((item) => item.id !== id));

    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }

    showNotification("Transaksi berhasil dihapus.");
  }

  function handleEditTransaction(transaction) {
    setEditingTransaction(transaction);

    document.getElementById("transaction-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleSaveBudget(newBudget) {
    setBudgets((previous) => {
      const exists = previous.some((item) => item.month === newBudget.month);

      if (exists) {
        return previous.map((item) => (item.month === newBudget.month ? newBudget : item));
      }

      return [...previous, newBudget];
    });

    showNotification("Anggaran berhasil disimpan.");
  }

  const monthlyBudget = budgets.find((item) => item.month === selectedMonth);

  const monthlyExpense = useMemo(() => {
    return transactions.filter((item) => item.type === "expense" && item.date.startsWith(selectedMonth)).reduce((total, item) => total + item.amount, 0);
  }, [transactions, selectedMonth]);

  const recentTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 5);
  }, [transactions]);

  useEffect(() => {
    if (!notification) return;

    const timeout = window.setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [notification]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <a className="brand" href="#home">
            <span className="brand-icon">M</span>
            <span>
              <strong>moneta</strong>
              <small>Personal Finance Tracker</small>
            </span>
          </a>

          <nav className="main-nav" aria-label="Navigasi utama">
            <a href="#home">Beranda</a>
            <a href="#transaction-form">Transaksi</a>
            <a href="#history">Riwayat</a>
            <a href="#analysis">Analisis</a>
            <a href="#budget">Anggaran</a>
          </nav>
        </div>
      </header>

      <main className="main-content" id="home">
        <section className="welcome-section">
          <div>
            <span className="eyebrow">YOUR MONEY, YOUR CONTROL.</span>
            <h1>
              Kelola uangmu,
              <br />
              dengan lebih tenang.
            </h1>
            <p>Catat, pantau, dan pahami keuangan pribadimu dalam satu tempat.</p>
          </div>
          <div className="welcome-decoration" aria-hidden="true">
            ✳
          </div>
        </section>

        {notification && (
          <div className="notification" role="status">
            <span>✓</span> {notification}
            <button type="button" aria-label="Tutup notifikasi" onClick={() => setNotification("")}>
              ×
            </button>
          </div>
        )}

        <Dashboard transactions={transactions} />

        <div className="content-grid">
          <TransactionForm onAddTransaction={handleAddTransaction} onUpdateTransaction={handleUpdateTransaction} editingTransaction={editingTransaction} onCancelEdit={() => setEditingTransaction(null)} />

          <TransactionList transactions={recentTransactions} onEdit={handleEditTransaction} onDelete={handleDeleteTransaction} />
        </div>

        <div id="history" className="section-anchor">
          <TransactionHistory transactions={transactions} onEdit={handleEditTransaction} onDelete={handleDeleteTransaction} />
        </div>

        <div id="analysis" className="analysis-grid section-anchor">
          <FinancialSummary transactions={transactions} selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />

          <ExpenseChart transactions={transactions} selectedMonth={selectedMonth} />
        </div>

        <div id="budget" className="budget-grid section-anchor">
          <BudgetCard budget={monthlyBudget} monthlyExpense={monthlyExpense} month={selectedMonth} />

          <BudgetForm month={selectedMonth} currentLimit={monthlyBudget?.limit || 0} onSaveBudget={handleSaveBudget} />
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-brand">
          moneta<span>.</span>
        </div>
        <p>Your Money, Your Control.</p>
        <small>© {new Date().getFullYear()} Moneta Personal Finance Tracker</small>
      </footer>
    </div>
  );
}

export default App;
