import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Layout from "./layout/Layout";
import Casino from "./Pages/Casino";
import DealAnimation from "./components/Shaking/DealAnimation";
import Sports from "./Pages/Sports";
import ProductDescription from "./Pages/ProductDescription";
import ContactPage from "./Pages/ContactPage";

function App() {
  return (
    <div>
    
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>   
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="Services" element={<Casino />} />
            <Route path="del" element={<DealAnimation />} />
            <Route path="Sports" element={<Sports />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="productdescription" element={<ProductDescription />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
