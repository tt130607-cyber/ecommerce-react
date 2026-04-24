import { useState } from "react";

export default function ProductCard({ product }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [count, setCount] = useState(0);

  const images = product.images;

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="card">
      {/* ИЗОБРАЖЕНИЕ */}
      <div className="card-image">
        <img src={images[currentImage]} alt={product.model} />

        {/* СТРЕЛКИ */}
        {images.length > 1 && (
          <>
            <button className="arrow left" onClick={prevImage}>
              ‹
            </button>
            <button className="arrow right" onClick={nextImage}>
              ›
            </button>
          </>
        )}

        {/* ТОЧКИ */}
        {images.length > 1 && (
          <div className="dots">
            {images.map((_, index) => (
              <span
                key={index}
                className={index === currentImage ? "dot active" : "dot"}
              />
            ))}
          </div>
        )}

        {/* SPECIAL OFFER */}
        {product.isSpecialOffer && (
          <div className="badge">Special Offer</div>
        )}

        {/* ИЗБРАННОЕ */}
        <button
          className="favorite"
          onClick={() => setIsFavorite(!isFavorite)}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      {/* ИНФОРМАЦИЯ */}
      <div className="card-body">
        <p className="brand">{product.make}</p>
        <h4 className="model">{product.model}</h4>
        <p className="price">
          ${product.price.toLocaleString()}
        </p>

        {/* КОРЗИНА */}
        {count === 0 ? (
          <button
            className="add-btn"
            onClick={() => setCount(1)}
          >
            Add to Cart
          </button>
        ) : (
          <div className="cart-controls">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span>{count} in cart</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
