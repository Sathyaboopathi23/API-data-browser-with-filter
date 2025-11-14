const FilterBar = ({ setSearchParams }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      <h4>Filter by Category:</h4>
      <button onClick={() => setSearchParams({ category: "tech" })}>Tech</button>
      <button onClick={() => setSearchParams({ category: "sports" })}>Sports</button>
      <br /><br />
      <h4>Sort:</h4>
      <button onClick={() => setSearchParams({ sort: "date" })}>By Date</button>
    </div>
  );
};

export default FilterBar;
