import Layout from "../../layout/Layout";
import Details from "../../pages/Details/Details";
import Catalog from "../../pages/Catalog/Catalog";
import NotFound from "../../pages/NotFound/NotFound";
import Home from "../../pages/Home/Home";

import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog/:category" element={<Catalog />} />
        <Route path="meal/:meal" element={<Details />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
