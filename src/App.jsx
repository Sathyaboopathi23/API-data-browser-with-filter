import { BrowserRouter, Routes, Route } from "react-router-dom";
import ArticleBrowser from "./components/ArticleBrowser";
import ArticleDetail from "./components/ArticleDetail";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ArticleBrowser />} />
        <Route path="/article/:id" element={<ArticleDetail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
