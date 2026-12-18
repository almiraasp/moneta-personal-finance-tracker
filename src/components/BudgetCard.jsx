function BudgetCard({ budget, monthlyExpense, month }) {
  const limit = budget?.limit || 0;
  const remaining = limit - monthlyExpense;
  const percentage = limit > 0 ? (monthlyExpense / limit) * 100 : 0;
  const progressWidth = Math.min(percentage, 100);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);

  const monthLabel = new Date(`${month}-01T00:00:00`).toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  let status = "Aman";
  let statusClass = "safe";

  if (limit === 0) {
    status = "Belum diatur";
    statusClass = "neutral";
  } else if (percentage >= 100) {
    status = "Melewati anggaran";
    statusClass = "danger";
  } else if (percentage >= 80) {
    status = "Mendekati batas";
    statusClass = "warning";
  }

  return (
    <section className="panel budget-card">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">MONTHLY BUDGET</span>
          <h2>Anggaran Bulanan</h2>
          <p>{monthLabel}</p>
        </div>
        <span className={`budget-status ${statusClass}`}>{status}</span>
      </div>

      <div className="budget-main">
        <span>Total Anggaran</span>
        <strong>{formatCurrency(limit)}</strong>
      </div>

      <div className="budget-progress-info">
        <span>Pengeluaran: {formatCurrency(monthlyExpense)}</span>
        <strong>{percentage.toFixed(1)}%</strong>
      </div>

      <div className="budget-progress" role="progressbar" aria-valuenow={Math.min(percentage, 100)} aria-valuemin="0" aria-valuemax="100" aria-label="Persentase penggunaan anggaran">
        <div className={`budget-progress-fill ${statusClass}`} style={{ width: `${progressWidth}%` }} />
      </div>

      <div className="budget-remaining">
        <span>Sisa Anggaran</span>
        <strong className={remaining < 0 ? "negative" : ""}>{formatCurrency(remaining)}</strong>
      </div>

      {limit === 0 && <p className="budget-hint">Atur batas anggaran untuk mulai memantau pengeluaranmu.</p>}
    </section>
  );
}

export default BudgetCard;
