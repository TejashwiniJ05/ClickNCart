import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "../styles/orderSuccess.css";

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const orderId = location.state?.orderId;
  const totalAmount = location.state?.totalAmount; // <-- read totalAmount

  useEffect(() => {
    if (!orderId) {
      // Redirect to home if no orderId is provided
      navigate("/");
    }
  }, [orderId, navigate]);

  return (
    <div className="success-page">
      <div className="success-card">
        
        <div className="checkmark-circle">
          <span className="checkmark">✓</span>
        </div>

        <h2>Order Placed Successfully!</h2>

        <p className="success-message">
          Thank you for shopping with us.
        </p>

        <p className="order-id">
          Your Order ID: <span>{orderId}</span>
        </p>

        {/* Show Total Bill Amount */}
        {totalAmount != null && (
          <p className="order-total">
            Total Bill: <span>₹{totalAmount}</span>
          </p>
        )}

        <div className="success-buttons">
          <button onClick={() => navigate("/")}>
            Go to Home
          </button>
        </div>

      </div>
    </div>
  );
}

export default OrderSuccess;