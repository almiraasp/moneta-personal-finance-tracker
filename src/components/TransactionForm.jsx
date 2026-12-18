import { useEffect, useState } from "react";

const incomeCategories = ["Gaji", "Uang Saku", "Bonus", "Hadiah", "Lainnya"];

const expenseCategories = ["Makanan", "Transportasi", "Belanja", "Pendidikan", "Tagihan", "Hiburan", "Kesehatan", "Lainnya"];

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function TransactionForm({ onAddTransaction, onUpdateTransaction, editingTransaction, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(getToday());
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const categories = type === "income" ? incomeCategories : expenseCategories;

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setType(editingTransaction.type);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setNote(editingTransaction.note || "");
    } else {
      resetForm();
    }
  }, [editingTransaction]);

  function resetForm() {
    setTitle("");
    setType("expense");
    setAmount("");
    setCategory("");
    setDate(getToday());
    setNote("");
    setError("");
  }

  function handleTypeChange(value) {
    setType(value);
    setCategory("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!title.trim()) {
      setError("Nama transaksi wajib diisi.");
      return;
    }

    if (!amount.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Nominal harus berupa angka lebih besar dari nol.");
      return;
    }

    if (!["income", "expense"].includes(type)) {
      setError("Pilih jenis transaksi yang valid.");
      return;
    }

    if (!categories.includes(category)) {
      setError("Silakan pilih kategori transaksi.");
      return;
    }

    if (!date) {
      setError("Tanggal transaksi wajib diisi.");
      return;
    }

    const transactionData = {
      title: title.trim(),
      type,
      amount: numericAmount,
      category,
      date,
      note: note.trim(),
    };

    if (editingTransaction) {
      onUpdateTransaction({
        ...editingTransaction,
        ...transactionData,
      });
    } else {
      onAddTransaction({
        id: Date.now(),
        ...transactionData,
        createdAt: new Date().toISOString(),
      });
    }

    resetForm();
  }

  return (
    <section className="panel form-panel" id="transaction-form">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">TRANSACTION</span>
          <h2>{editingTransaction ? "Edit Transaksi" : "Tambah Transaksi"}</h2>
          <p>Catat setiap pemasukan dan pengeluaranmu.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-group">
          <label>Nama Transaksi</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Makan siang" maxLength={100} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Jenis Transaksi</label>
            <select value={type} onChange={(e) => handleTypeChange(e.target.value)}>
              <option value="expense">Pengeluaran</option>
              <option value="income">Pemasukan</option>
            </select>
          </div>

          <div className="form-group">
            <label>Nominal (Rp)</label>
            <input type="number" min="1" step="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Contoh: 25000" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Kategori</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Pilih kategori</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Tanggal</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <div className="form-group">
          <label>Catatan (Opsional)</label>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Tambahkan catatan jika diperlukan..." rows="3" />
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="button button-primary">
            {editingTransaction ? "Simpan Perubahan" : "Tambah Transaksi"}
          </button>

          {editingTransaction && (
            <button type="button" className="button button-secondary" onClick={onCancelEdit}>
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TransactionForm;
