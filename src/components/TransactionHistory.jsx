import { useMemo, useState } from "react";
import SearchBar from "./SearchBar";
import TransactionFilter from "./TransactionFilter";
import TransactionList from "./TransactionList";

function TransactionHistory({ transactions, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
    month: "all",
    year: "all",
    sort: "newest",
  });

  const filteredTransactions = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return [...transactions]
      .filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(keyword) || (item.note || "").toLowerCase().includes(keyword);

        const matchesType = filters.type === "all" || item.type === filters.type;

        const matchesCategory = filters.category === "all" || item.category === filters.category;

        const [year, month] = item.date.split("-");

        const matchesMonth = filters.month === "all" || month === filters.month;

        const matchesYear = filters.year === "all" || year === filters.year;

        return matchesSearch && matchesType && matchesCategory && matchesMonth && matchesYear;
      })
      .sort((a, b) => (filters.sort === "newest" ? b.date.localeCompare(a.date) || b.id - a.id : a.date.localeCompare(b.date) || a.id - b.id));
  }, [transactions, searchTerm, filters]);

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

        <TransactionFilter filters={filters} onFilterChange={setFilters} />

        <div className="filter-result">
          Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
        </div>

        <TransactionList transactions={filteredTransactions} onEdit={onEdit} onDelete={onDelete} />
      </div>
    </section>
  );
}

export default TransactionHistory;
