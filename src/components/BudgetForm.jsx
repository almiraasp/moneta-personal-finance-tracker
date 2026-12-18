
import { useEffect, useState } from "react";

function BudgetForm({ month, currentLimit, onSaveBudget }) {
  const [limit, setLimit] = useState(
    currentLimit ? String(currentLimit) : ""
  );

  const [error, setError] = useState("");

  useEffect(() => {
    setLimit(currentLimit ? String(currentLimit) : "");
    setError("");
  }, [month, currentLimit]);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const numericLimit = Number(limit);

    if (
      !limit.trim() ||
      !Number.isFinite(numericLimit) ||
      numericLimit <= 0
    ) {
      setError("Anggaran harus berupa angka lebih besar dari nol.");
      return;
    }

    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      setError("Periode anggaran tidak valid.");
      return;
    }

    try {
      onSaveBudget({
        id: month,
        month,
        limit: numericLimit,
      });
    } catch (err) {
      setError("Anggaran gagal disimpan. Silakan coba kembali.");
    }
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
          <label htmlFor="budget-month">Periode Anggaran</label>
          <input
            id="budget-month"
            type="month"
            value={month}
            disabled
          />
        </div>

        <div className="form-group">
          <label htmlFor="budget-limit">Batas Anggaran (Rp)</label>
          <input
            id="budget-limit"
            type="number"
            min="1"
            step="1"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            placeholder="Contoh: 1000000"
          />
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
