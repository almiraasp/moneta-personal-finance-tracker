import { useMemo, useState } from "react";
import SearchBar from "./SearchBar";
import TransactionFilter from "./TransactionFilter";
import TransactionList from "./TransactionList";

const initialFilters = {
  type: "all",
  category: "all",
  month: "all",
  year: "all",
  sort: "newest",
};

function TransactionHistory({ transactions, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState(initialFilters);

  const filteredTransactions = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return [...transactions]
      .filter((item) => {
        const title = String(item.title || "").toLowerCase();
        const note = String(item.note || "").toLowerCase();

        const matchesSearch = title.includes(keyword) || note.includes(keyword);

        const matchesType = filters.type === "all" || item.type === filters.type;

        const matchesCategory = filters.category === "all" || item.category === filters.category;

        const [year = "", month = ""] = String(item.date || "").split("-");

        const matchesMonth = filters.month === "all" || month === filters.month;

        const matchesYear = filters.year === "all" || year === filters.year;

        return matchesSearch && matchesType && matchesCategory && matchesMonth && matchesYear;
      })
      .sort((a, b) => {
        const comparison = String(a.date || "").localeCompare(String(b.date || ""));

        const result = comparison || Number(a.id || 0) - Number(b.id || 0);

        return filters.sort === "newest" ? -result : result;
      });
  }, [transactions, searchTerm, filters]);

  function resetFilters() {
    setSearchTerm("");
    setFilters({ ...initialFilters });
  }

  return (
    <section className="history-section">
      <div className="panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">TRANSACTION HISTORY</span>
            <h2>Riwayat Transaksi</h2>
            <p>Temukan transaksi berdasarkan kata kunci dan filter.</p>
          </div>
        </div>

        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />

        <TransactionFilter filters={filters} onFilterChange={setFilters} transactions={transactions} />

        <div className="form-actions">
          <button type="button" className="button button-secondary" onClick={resetFilters}>
            Reset Pencarian & Filter
          </button>
        </div>

        <div className="filter-result">
          Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
        </div>

        <TransactionList transactions={filteredTransactions} onEdit={onEdit} onDelete={onDelete} />
      </div>
    </section>
  );
}

export default TransactionHistory;
