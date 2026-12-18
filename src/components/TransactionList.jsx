import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">LATEST ACTIVITY</span>
          <h2>Transaksi Terbaru</h2>
          <p>Daftar transaksi yang sudah kamu catat.</p>
        </div>
        <span className="count-badge">{transactions.length} transaksi</span>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">♡</span>
          <h3>Belum ada transaksi</h3>
          <p>Transaksi yang kamu tambahkan akan muncul di sini.</p>
        </div>
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default TransactionList;
