import React from "react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    const itemToAdd = {
      id: product.id,
      name: product.name,
      image: product.imgUrl || product.image || "/images/no-image.png", // ✅ FIXED
      specs: product.specs || "",
      type: product.type,
      category: product.category,

      price: parseFloat(
        product.type === "rent"
          ? product.rentPrice
          : product.price
      ) || 0,

      quantity: 1,
    };

    console.log("Adding to cart:", itemToAdd); // Debug

    addToCart(itemToAdd);
  };

  return (
    <div className="product-card">
      <img
        src={product.imgUrl || product.image || "/images/no-image.png"}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p className="specs">{product.specs}</p>

      <p className="price">
        ₹
        {product.type === "rent"
          ? product.rentPrice || 0
          : product.price || 0}
        {product.type === "rent" && <span> /month</span>}
      </p>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;