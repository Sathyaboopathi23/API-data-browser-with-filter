import { useSearchParams, Link } from "react-router-dom";
import { articles } from "./data";
import FilterBar from "./FilterBar";

const ArticleBrowser = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";

  let filtered = articles;
  if (category) {
    filtered = filtered.filter((a) => a.category === category);
  }

  if (sort === "date") {
    filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  const clearFilters = () => setSearchParams({});

  return (
    <div style={{ padding: "20px" }}>
      <h2>Article Browser</h2>
      <FilterBar setSearchParams={setSearchParams} />

      <button onClick={clearFilters} style={{ marginTop: "10px" }}>
        Clear Filters
      </button>

      <h3 style={{ marginTop: "20px" }}>
        Showing: {category || "All"} {sort && `(Sorted by ${sort})`}
      </h3>

      <ul>
        {filtered.map((article) => (
          <li key={article.id}>
            <Link to={`/article/${article.id}`}>{article.title}</Link> ({article.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ArticleBrowser;
