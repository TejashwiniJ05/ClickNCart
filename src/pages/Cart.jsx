import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    getTotal,
  } = useCart();

  // ✅ NEW: Selected Items State
  const [selectedItems, setSelectedItems] = useState([]);

  // ✅ Handle checkbox selection
  const handleSelect = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((item) => item !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const subtotal = cartItems
    .filter(item => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.price * item.quantity, 0);

  const discount = 0;
  const gst = subtotal * 0.18;
  const totalAmount = subtotal + gst - discount;

  return (
    <div className="cart-page">
      <div className="cart-wrapper">

        {/* LEFT SIDE - PRODUCTS */}
        <div className="cart-left">
          <h2>My Cart ({cartItems.length})</h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">

                {/* ✅ CHECKBOX ADDED */}
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={() => handleSelect(item.id)}
                  style={{ marginRight: "15px" }}
                />

                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.src = "/images/no-image.png";
                  }}
                />

                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="price">₹ {item.price}</p>

                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(item.id)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>
                      +
                    </button>
                  </div>

                  <div className="actions">
                    <button
                      className="remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      REMOVE
                    </button>
                    
                  </div>
                </div>
              </div>
            ))
          )}

          {cartItems.length > 0 && (
            <div className="place-order-box">
              <button
                className="place-order-btn"
                onClick={() =>
                  navigate("/checkout", {
                    state: { selectedItems },
                  })
                }
                disabled={selectedItems.length === 0}
              >
                CHECKOUT
              </button>
            </div>
          )}
        </div>

        {/* RIGHT SIDE - PRICE DETAILS */}
        <div className="cart-right">
          <h3>PRICE DETAILS</h3>

          <div className="price-row">
            <span>Price ({selectedItems.length} items)</span>
            <span>₹ {subtotal.toFixed(2)}</span>
          </div>

          <div className="price-row">
            <span>Discount</span>
            <span className="green">- ₹ {discount}</span>
          </div>

          <div className="price-row">
            <span>GST (18%)</span>
            <span>₹ {gst.toFixed(2)}</span>
          </div>

          <hr />

          <div className="total-row">
            <span>Total Amount</span>
            <span>₹ {totalAmount.toFixed(2)}</span>
          </div>

          <p className="secure-text">
            🔒 Safe and Secure Payments. Easy returns.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;