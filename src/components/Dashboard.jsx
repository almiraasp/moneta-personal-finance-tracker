function Dashboard({ transactions }) {
  const totalIncome = transactions.filter((item) => item.type === "income").reduce((total, item) => total + item.amount, 0);

  const totalExpense = transactions.filter((item) => item.type === "expense").reduce((total, item) => total + item.amount, 0);

  const balance = totalIncome - totalExpense;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);

  const summaries = [
    {
      label: "Total Saldo",
      value: balance,
      icon: "◈",
      className: "balance-card",
      description: "Saldo keseluruhan",
    },
    {
      label: "Total Pemasukan",
      value: totalIncome,
      icon: "↗",
      className: "income-card",
      description: "Akumulasi pemasukan",
    },
    {
      label: "Total Pengeluaran",
      value: totalExpense,
      icon: "↘",
      className: "expense-card",
      description: "Akumulasi pengeluaran",
    },
  ];

  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <span className="eyebrow">FINANCIAL OVERVIEW</span>
        <h2>Ringkasan Keuangan</h2>
        <p>Pantau kondisi keuanganmu dalam satu tempat.</p>
      </div>

      <div className="summary-grid">
        {summaries.map((item) => (
          <article className={`summary-card ${item.className}`} key={item.label}>
            <div className="summary-card-top">
              <span>{item.label}</span>
              <span className="summary-icon">{item.icon}</span>
            </div>
            <h3>{formatCurrency(item.value)}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
