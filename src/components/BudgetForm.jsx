import { useEffect, useState } from "react";

function BudgetForm({ month, currentLimit, onSaveBudget }) {
  const [limit, setLimit] = useState(currentLimit ? String(currentLimit) : "");
  const [error, setError] = useState("");

  useEffect(() => {
    setLimit(currentLimit ? String(currentLimit) : "");
    setError("");
  }, [month, currentLimit]);

  function handleSubmit(event) {
    event.preventDefault();

    const numericLimit = Number(limit);

    if (!limit.trim() || !Number.isFinite(numericLimit) || numericLimit <= 0) {
      setError("Anggaran harus berupa angka lebih besar dari nol.");
      return;
    }

    onSaveBudget({
      id: month,
      month,
      limit: numericLimit,
    });

    setError("");
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">BUDGET SETTINGS</span>
          <h2>Atur Anggaran</h2>
          <p>Tentukan batas pengeluaran untuk bulan pilihanmu.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="budget-form">
        <div className="form-group">
          <label>Periode Anggaran</label>
          <input type="month" value={month} disabled />
        </div>

        <div className="form-group">
          <label>Batas Anggaran (Rp)</label>
          <input type="number" min="1" step="1" value={limit} onChange={(e) => setLimit(e.target.value)} placeholder="Contoh: 1000000" />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="button button-primary">
          Simpan Anggaran
        </button>
      </form>
    </section>
  );
}

export default BudgetForm;
