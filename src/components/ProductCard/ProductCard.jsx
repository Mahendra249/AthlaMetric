import "./ProductCard.css";

const ProductCard = ({ name, desc, bgImage, ApiLink, price, id }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img className="tokenImage" src={bgImage} alt={name} />
      </div>

      <div className="product-content">
        <h2 className="product-title">{name}</h2>
        <p className="product-desc">{desc}</p>

        <div>
          <div className="product-info">
            <p className="product-price">
              Starting From{" "}
              <span>
                ${price}
                {id === 10 ? "/quarter" : "/month"}
              </span>
            </p>
            <p className="setup-time">Quick onboarding</p>
          </div>

          <div className="btn-container">
            <div className="powered-by">
              <p>
                <span className="powered-text">Built by</span>{" "}
                <span className="brand-name">AthlaMetric</span>
              </p>
            </div>
            <a href={ApiLink} target="_blank" rel="noopener noreferrer">
              <button className="buy-now-btn">Request Details</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
