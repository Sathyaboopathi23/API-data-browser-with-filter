import { useParams } from "react-router-dom";
import { articles } from "./data";

const ArticleDetail = () => {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);

  if (!article) return <h2>Article Not Found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{article.title}</h2>
      <p><b>Category:</b> {article.category}</p>
      <p><b>Date:</b> {article.date}</p>
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum voluptas ab incidunt reiciendis saepe recusandae quo delectus ipsum sunt, vel, facilis aut, cum asperiores placeat dolor veniam? Distinctio, itaque quisquam!</p>
    </div>
  );
};

export default ArticleDetail;
