import React, { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
} from "firebase/firestore";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "../styles/AdminOrders.css";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [editOrderId, setEditOrderId] = useState(null);
  const [updatedStatus, setUpdatedStatus] = useState("");
  const [updatedPayment, setUpdatedPayment] = useState("");

  const statuses = ["Pending", "Dispatched", "Out for Delivery", "Delivered"];
  const paymentStatuses = ["Pending", "Paid", "Failed"];

  // ---------------- FETCH SALES ORDERS ONLY ----------------
  useEffect(() => {
    const q = query(collection(db, "orders"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userOrders = snapshot.docs.map((doc) => {
        const data = doc.data();
        const salesCart = (data.cart || []).filter(
          (item) => item.type === "sale"
        );
        return {
          id: doc.id,
          ...data,
          cart: salesCart,
        };
      });
      setOrders(userOrders);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // ---------------- ORDER TRACKING BAR ----------------
  const renderStatusBar = (status) => (
    <div className="order-status-bar">
      {statuses.map((s, i) => (
        <div
          key={i}
          className={`status-step ${
            statuses.indexOf(status) >= i ? "active" : ""
          } ${statuses.indexOf(status) === i ? "current" : ""}`}
        >
          {s}
        </div>
      ))}
    </div>
  );

  // ---------------- UPDATE ORDER STATUS/PAYMENT ----------------
  const handleUpdateOrder = async (order) => {
    if (!updatedStatus && !updatedPayment) return;

    const updatedData = {
      status: updatedStatus || order.status,
      paymentStatus: updatedPayment || order.paymentStatus,
    };

    try {
      await updateDoc(doc(db, "orders", order.id), updatedData);
      alert("Order updated successfully!");
      setEditOrderId(null);
      setUpdatedStatus("");
      setUpdatedPayment("");
    } catch (err) {
      console.error("Error updating order:", err);
      alert("Failed to update order. Check console.");
    }
  };

  // ---------------- DOWNLOAD INVOICE ----------------
  const downloadInvoice = (order) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const img = new Image();
    img.src = logo;

    img.onload = () => {
      doc.addImage(img, "PNG", 20, 15, 25, 25);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("JERAPHIC TECHNOLOGIES", pageWidth / 2, 22, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(
        " HRBR Layout, Kalyan Nagar, Bengaluru, Karnataka-560043",
        pageWidth / 2,
        28,
        { align: "center" }
      );
      doc.text(
        "Phone: 9901450558 | Email:technologiesjeraphic@gmail.com",
        pageWidth / 2,
        33,
        { align: "center" }
      );
      doc.line(20, 42, pageWidth - 20, 42);

      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("INVOICE", pageWidth / 2, 55, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text(`Order ID: ${order.orderId}`, 20, 70);
      doc.text(`${new Date().toLocaleDateString()}`, pageWidth - 20, 70, {
        align: "right",
      });

      doc.setFont("helvetica", "bold");
      doc.text("Bill To:", 20, 85);
      doc.setFont("helvetica", "normal");
      doc.text(order.deliveryDetails?.name || "", 20, 92);
      doc.text(order.deliveryDetails?.phone || "", 20, 99);
      const addressLine = `${order.deliveryDetails?.address}, ${order.deliveryDetails?.city}, ${order.deliveryDetails?.state} - ${order.deliveryDetails?.pincode}`;
      doc.text(doc.splitTextToSize(addressLine, 170), 20, 106);

      let y = 125;
      const colNo = 20;
      const colProduct = 40;
      const colQty = 130;
      const colPrice = 155;
      const colTotal = 185;

      doc.setFont("helvetica", "bold");
      doc.text("No", colNo, y);
      doc.text("Product", colProduct, y);
      doc.text("Qty", colQty, y, { align: "right" });
      doc.text("Price", colPrice, y, { align: "right" });
      doc.text("Total", colTotal, y, { align: "right" });
      doc.line(20, y + 3, pageWidth - 20, y + 3);
      y += 12;

      doc.setFont("helvetica", "normal");
      let subtotal = 0;

      order.cart?.forEach((prod, index) => {
        const total = prod.price * prod.quantity;
        subtotal += total;
        doc.text(String(index + 1), colNo, y);
        doc.text(prod.name, colProduct, y);
        doc.text(String(prod.quantity), colQty, y, { align: "right" });
        doc.text(`Rs. ${prod.price.toFixed(2)}`, colPrice, y, { align: "right" });
        doc.text(`Rs. ${total.toFixed(2)}`, colTotal, y, { align: "right" });
        y += 10;
      });

      doc.line(20, y, pageWidth - 20, y);
      y += 15;
      const gst = subtotal * 0.18;
      const grandTotal = subtotal + gst;

      doc.setFont("helvetica", "bold");
      doc.text("Subtotal:", colPrice, y, { align: "right" });
      doc.text(`Rs. ${subtotal.toFixed(2)}`, colTotal, y, { align: "right" });

      y += 8;
      doc.text("GST (18%):", colPrice, y, { align: "right" });
      doc.text(`Rs. ${gst.toFixed(2)}`, colTotal, y, { align: "right" });

      y += 8;
      doc.setFontSize(12);
      doc.text("Grand Total:", colPrice, y, { align: "right" });
      doc.text(`Rs. ${grandTotal.toFixed(2)}`, colTotal, y, { align: "right" });

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("Thank you for shopping with us!", pageWidth / 2, y + 20, {
        align: "center",
      });

      doc.save(`Invoice_${order.orderId}.pdf`);
    };
  };

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Loading orders...
      </p>
    );
  if (!orders.length)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>No sales orders yet.</p>
    );

  return (
    <div className="orders-container">
      <button
        className="admin-back-btn"
        style={{
          backgroundColor: "#1e3a8a",
          color: "white",
          padding: "10px 18px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "none",
          marginBottom: "20px",
          cursor: "pointer",
        }}
        onClick={() => window.history.back()}
      >
        ← Back to Manage Orders
      </button>

      <h2>All Sales Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <p>
              <strong>Order ID:</strong> {order.orderId}
            </p>

            <h4>Delivery Details:</h4>
            <p>{order.deliveryDetails?.name}</p>
            <p>{order.deliveryDetails?.phone}</p>
            <p>
              {order.deliveryDetails?.address}, {order.deliveryDetails?.city},{" "}
              {order.deliveryDetails?.state} - {order.deliveryDetails?.pincode}
            </p>

            <p>
              <strong>Payment Status:</strong> {order.paymentStatus || "Pending"}
            </p>
            <p>
              <strong>Order Status:</strong> {order.status || "Pending"}
            </p>
          </div>

          <div className="order-products">
            {order.cart?.map((prod) => (
              <div key={prod.id} className="product-row">
                <div className="product-left">
                  <div className="product-image">
                    <img src={prod.image} alt={prod.name} />
                  </div>

                  <div className="product-details">
                    <p>
                      <strong>{prod.name}</strong>
                    </p>
                    <p>Quantity: {prod.quantity}</p>
                  </div>
                </div>

                <div className="product-total">
                  <strong>Rs. {(prod.price * prod.quantity).toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="order-actions">
            {editOrderId === order.id ? (
              <>
                <select
                  value={updatedStatus}
                  onChange={(e) => setUpdatedStatus(e.target.value)}
                >
                  <option value="">Select Order Status</option>
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  value={updatedPayment}
                  onChange={(e) => setUpdatedPayment(e.target.value)}
                >
                  <option value="">Select Payment Status</option>
                  {paymentStatuses.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>

                <button onClick={() => handleUpdateOrder(order)}>Save</button>
                <button onClick={() => setEditOrderId(null)}>Cancel</button>
              </>
            ) : (
              <button onClick={() => setEditOrderId(order.id)}>Edit Status</button>
            )}

            <button
              onClick={() =>
                setTrackingOrder(trackingOrder?.id === order.id ? null : order)
              }
            >
              Track Order
            </button>

            <button onClick={() => downloadInvoice(order)}>Download Invoice</button>

            {/* New Payment Tracking Button */}
            <button
              className="payment-btn"
              onClick={() =>
                alert(
                  `Payment Method: ${order.paymentMethod || "COD"}\nPayment Status: ${order.paymentStatus || "Pending"}`
                )
              }
            >
              Payment Tracking
            </button>
          </div>

          {trackingOrder?.id === order.id && renderStatusBar(order.status)}
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;