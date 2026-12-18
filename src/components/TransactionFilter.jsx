const categories = ["Gaji", "Uang Saku", "Bonus", "Hadiah", "Makanan", "Transportasi", "Belanja", "Pendidikan", "Tagihan", "Hiburan", "Kesehatan", "Lainnya"];

function TransactionFilter({ filters, onFilterChange }) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 7 }, (_, index) => currentYear - 3 + index);

  function updateFilter(name, value) {
    onFilterChange({ ...filters, [name]: value });
  }

  return (
    <div className="filter-grid">
      <div className="form-group">
        <label>Jenis</label>
        <select value={filters.type} onChange={(e) => updateFilter("type", e.target.value)}>
          <option value="all">Semua Jenis</option>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
        </select>
      </div>

      <div className="form-group">
        <label>Kategori</label>
        <select value={filters.category} onChange={(e) => updateFilter("category", e.target.value)}>
          <option value="all">Semua Kategori</option>
          {categories.map((category) => (
            <option value={category} key={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Bulan</label>
        <select value={filters.month} onChange={(e) => updateFilter("month", e.target.value)}>
          <option value="all">Semua Bulan</option>
          {Array.from({ length: 12 }, (_, index) => (
            <option key={index + 1} value={String(index + 1).padStart(2, "0")}>
              {new Date(2026, index).toLocaleDateString("id-ID", { month: "long" })}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Tahun</label>
        <select value={filters.year} onChange={(e) => updateFilter("year", e.target.value)}>
          <option value="all">Semua Tahun</option>
          {years.map((year) => (
            <option value={String(year)} key={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Urutkan</label>
        <select value={filters.sort} onChange={(e) => updateFilter("sort", e.target.value)}>
          <option value="newest">Tanggal Terbaru</option>
          <option value="oldest">Tanggal Terlama</option>
        </select>
      </div>
    </div>
  );
}

export default TransactionFilter;
