import React from "react";
import AdminLayout from "../components/AdminLayout";
import "../styles/manageOrders.css";
import { useNavigate } from "react-router-dom";


function ManageOrders() {
  const navigate = useNavigate();


  return (
    <AdminLayout>
      <div className="manage-orders-page">


        <button
          className="back-btn"
          onClick={() => navigate("/dashboard/admin")}
        >
          ← Back to Dashboard
        </button>


        <h2 className="page-title">Manage Orders</h2>


        <div className="orders-grid">
          <div
            className="order-card"
            onClick={() => navigate("/admin/orders")}
          >
            <div className="order-icon sales">🛒</div>
            <h3>Sales Orders</h3>
            <p>View all product sale orders</p>
          </div>


          <div
            className="order-card"
            onClick={() => navigate("/admin/rentals")}
          >
            <div className="order-icon rent">📅</div>
            <h3>Rental Orders</h3>
            <p>View all rental product orders</p>
          </div>
        </div>


      </div>
    </AdminLayout>
  );
}


export default ManageOrders;