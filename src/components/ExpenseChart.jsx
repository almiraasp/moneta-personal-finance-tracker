
function ExpenseChart({ transactions, selectedMonth }) {
  const monthlyTransactions = transactions.filter((item) =>
    String(item.date || "").startsWith(selectedMonth)
  );

  const income = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const expense = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const categoryTotals = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((result, item) => {
      const category = item.category || "Lainnya";
      result[category] =
        (result[category] || 0) + Number(item.amount || 0);

      return result;
    }, {});

  const categories = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  );

  const maxCategory = Math.max(
    ...categories.map((item) => item[1]),
    0
  );

  const maxComparison = Math.max(income, expense, 1);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">SPENDING INSIGHTS</span>
          <h2>Visualisasi Keuangan</h2>
          <p>Perbandingan pemasukan dan pengeluaran.</p>
        </div>
      </div>

      <div className="chart-comparison">
        <div className="chart-row">
          <div className="chart-label">
            <span>Pemasukan</span>
            <strong>{formatCurrency(income)}</strong>
          </div>

          <div className="chart-track">
            <div
              className="chart-bar income-bar"
              style={{
                width: `${(income / maxComparison) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="chart-row">
          <div className="chart-label">
            <span>Pengeluaran</span>
            <strong>{formatCurrency(expense)}</strong>
          </div>

          <div className="chart-track">
            <div
              className="chart-bar expense-bar"
              style={{
                width: `${(expense / maxComparison) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="chart-divider" />

      <h3 className="chart-subtitle">
        Pengeluaran per Kategori
      </h3>

      {categories.length === 0 ? (
        <div className="empty-inline">
          Belum ada pengeluaran pada periode ini.
        </div>
      ) : (
        <div className="category-chart">
          {categories.map(([category, amount]) => (
            <div className="category-chart-row" key={category}>
              <div className="category-chart-label">
                <span>{category}</span>
                <strong>{formatCurrency(amount)}</strong>
              </div>

              <div className="chart-track">
                <div
                  className="chart-bar category-bar"
                  style={{
                    width: `${
                      maxCategory > 0
                        ? (amount / maxCategory) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExpenseChart;
