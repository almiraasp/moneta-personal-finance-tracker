function TransactionItem({ transaction, onEdit, onDelete }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formattedDate = new Date(`${transaction.date}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="transaction-item">
      <div className={`transaction-icon ${transaction.type}`}>{transaction.type === "income" ? "↗" : "↘"}</div>

      <div className="transaction-info">
        <h3>{transaction.title}</h3>
        <p>
          {transaction.category} · {formattedDate}
        </p>
        {transaction.note && <span className="transaction-note">{transaction.note}</span>}
      </div>

      <div className="transaction-right">
        <strong className={transaction.type}>
          {transaction.type === "income" ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </strong>

        <div className="transaction-actions">
          <button type="button" onClick={() => onEdit(transaction)}>
            Edit
          </button>
          <button type="button" className="delete-action" onClick={() => onDelete(transaction.id)}>
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}

export default TransactionItem;
