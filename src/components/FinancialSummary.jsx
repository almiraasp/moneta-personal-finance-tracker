function FinancialSummary({ transactions, selectedMonth, onMonthChange }) {
  const monthlyTransactions = transactions.filter((item) => item.date.startsWith(selectedMonth));

  const income = monthlyTransactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);

  const expense = monthlyTransactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);

  const monthLabel = new Date(`${selectedMonth}-01T00:00:00`).toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">MONTHLY REPORT</span>
          <h2>Analisis Bulanan</h2>
          <p>Ringkasan kondisi keuangan berdasarkan periode.</p>
        </div>
      </div>

      <div className="form-group month-picker">
        <label>Pilih Bulan</label>
        <input type="month" value={selectedMonth} onChange={(e) => onMonthChange(e.target.value)} />
      </div>

      <p className="selected-month">{monthLabel}</p>

      <div className="financial-summary-grid">
        <div className="financial-summary-item income">
          <span>Pemasukan</span>
          <strong>{formatCurrency(income)}</strong>
        </div>
        <div className="financial-summary-item expense">
          <span>Pengeluaran</span>
          <strong>{formatCurrency(expense)}</strong>
        </div>
        <div className="financial-summary-item">
          <span>Selisih</span>
          <strong>{formatCurrency(income - expense)}</strong>
        </div>
      </div>

      {monthlyTransactions.length === 0 && <div className="empty-inline">Belum ada transaksi pada periode ini.</div>}
    </section>
  );
}

export default FinancialSummary;
