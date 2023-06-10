import AddPage from "./pages/AddPage";
import ProductListPage from "./pages/ProductListPage";
import Footer from "./pages/components/Footer";
import {  Routes , Route } from "react-router-dom"

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<ProductListPage/>} />
        <Route path="/add-product" element={<AddPage/>} />
      </Routes>
      <Footer  />
    </div>
  );
}

export default App;
