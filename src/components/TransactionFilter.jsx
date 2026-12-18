const defaultCategories = ["Gaji", "Uang Saku", "Bonus", "Hadiah", "Makanan", "Transportasi", "Belanja", "Pendidikan", "Tagihan", "Hiburan", "Kesehatan", "Lainnya"];

function TransactionFilter({ filters, onFilterChange, transactions = [] }) {
  const transactionCategories = transactions.map((item) => item.category).filter(Boolean);

  const categories = [...new Set([...defaultCategories, ...transactionCategories])];

  const currentYear = new Date().getFullYear();

  const transactionYears = transactions.map((item) => Number(String(item.date || "").split("-")[0])).filter((year) => Number.isInteger(year) && year > 0);

  const years = [...new Set([currentYear, ...transactionYears])].sort((a, b) => b - a);

  function updateFilter(name, value) {
    onFilterChange({
      ...filters,
      [name]: value,
    });
  }

  return (
    <div className="filter-grid">
      <div className="form-group">
        <label htmlFor="filter-type">Jenis</label>
        <select id="filter-type" value={filters.type} onChange={(e) => updateFilter("type", e.target.value)}>
          <option value="all">Semua Jenis</option>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="filter-category">Kategori</label>
        <select id="filter-category" value={filters.category} onChange={(e) => updateFilter("category", e.target.value)}>
          <option value="all">Semua Kategori</option>
          {categories.map((category) => (
            <option value={category} key={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="filter-month">Bulan</label>
        <select id="filter-month" value={filters.month} onChange={(e) => updateFilter("month", e.target.value)}>
          <option value="all">Semua Bulan</option>
          {Array.from({ length: 12 }, (_, index) => (
            <option key={index + 1} value={String(index + 1).padStart(2, "0")}>
              {new Date(2026, index, 1).toLocaleDateString("id-ID", {
                month: "long",
              })}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="filter-year">Tahun</label>
        <select id="filter-year" value={filters.year} onChange={(e) => updateFilter("year", e.target.value)}>
          <option value="all">Semua Tahun</option>
          {years.map((year) => (
            <option value={String(year)} key={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="filter-sort">Urutkan</label>
        <select id="filter-sort" value={filters.sort} onChange={(e) => updateFilter("sort", e.target.value)}>
          <option value="newest">Tanggal Terbaru</option>
          <option value="oldest">Tanggal Terlama</option>
        </select>
      </div>
    </div>
  );
}

export default TransactionFilter;
