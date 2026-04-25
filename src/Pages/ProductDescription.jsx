import "../Style/ProductDescription.css";
import Carousal from "../components/Carousal/Carousal";
import ProductPrice from "../components/ProductCard/ProductPrice";
import ProductDesc from "../components/ProductDescription/ProductionDesc";
import Products from "./Products";
const ProductDescription = () => {
  return (
    <div className="product-detail-desc">
      <Carousal />
      <ProductDesc />
      <Products />
      <ProductPrice />
    </div>
  );
};

export default ProductDescription;
