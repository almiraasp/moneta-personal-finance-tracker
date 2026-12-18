function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-wrapper">
      <label htmlFor="transaction-search">Cari Transaksi</label>

      <input id="transaction-search" type="search" value={searchTerm} onChange={(event) => onSearch(event.target.value)} placeholder="Cari nama transaksi atau catatan..." aria-label="Cari transaksi berdasarkan nama atau catatan" />
    </div>
  );
}

export default SearchBar;
