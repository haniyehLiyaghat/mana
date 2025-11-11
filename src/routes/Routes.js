import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "../Component/Home/Home";
import NoPage from "../Component/404/NoPage";

function LayOutRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}
export default LayOutRoutes;
