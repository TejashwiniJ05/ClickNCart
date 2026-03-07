import React, { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import "../styles/AdminOrders.css"; // Use same CSS as AdminOrders for uniformity


function AdminRentals() {
  const navigate = useNavigate();


  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackingRental, setTrackingRental] = useState(null);
  const [editRentalId, setEditRentalId] = useState(null);
  const [updatedStatus, setUpdatedStatus] = useState("");
  const [updatedPayment, setUpdatedPayment] = useState("");


  const statuses = ["Pending", "Active", "Completed", "Cancelled"];
  const paymentStatuses = ["Pending", "Paid", "Failed"];


  // ---------------- FETCH RENTALS ----------------
  useEffect(() => {
    const q = query(collection(db, "rentals"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allRentals = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRentals(allRentals);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);


  // ---------------- RENTAL TRACKING BAR ----------------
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


  // ---------------- UPDATE RENTAL STATUS/PAYMENT ----------------
  const handleUpdateRental = async (rental) => {
    if (!updatedStatus && !updatedPayment) return;


    const updatedData = {
      status: updatedStatus || rental.status,
      paymentStatus: updatedPayment || rental.paymentStatus,
    };


    try {
      await updateDoc(doc(db, "rentals", rental.id), updatedData);
      alert("Rental updated successfully!");
      setEditRentalId(null);
      setUpdatedStatus("");
      setUpdatedPayment("");
    } catch (err) {
      console.error("Error updating rental:", err);
      alert("Failed to update rental. Check console.");
    }
  };


  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading rentals...</p>;
  if (!rentals.length)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No rentals yet.</p>;


  return (
    <AdminLayout>
      <div className="orders-container">


        {/* Back To Manage Orders */}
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
          ← Back To Manage Orders
        </button>


        <h2>All Rentals</h2>


        {rentals.map((rental) => (
          <div key={rental.id} className="order-card">
            <div className="order-header">
              <p><strong>Rental ID:</strong> {rental.id}</p>


              <h4>Customer Details:</h4>
              <p>{rental.customer}</p>
              <p><strong>Item:</strong> {rental.item}</p>
              <p><strong>Duration:</strong> {rental.duration}</p>
              <p>
                <strong>Dates:</strong> {rental.startDate} → {rental.endDate}
              </p>
              <p><strong>Payment Status:</strong> {rental.paymentStatus || "Pending"}</p>
              <p><strong>Rental Status:</strong> {rental.status || "Pending"}</p>
            </div>


            <div className="order-actions">
              {editRentalId === rental.id ? (
                <>
                  <select
                    value={updatedStatus}
                    onChange={(e) => setUpdatedStatus(e.target.value)}
                  >
                    <option value="">Select Rental Status</option>
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>


                  <select
                    value={updatedPayment}
                    onChange={(e) => setUpdatedPayment(e.target.value)}
                  >
                    <option value="">Select Payment Status</option>
                    {paymentStatuses.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>


                  <button onClick={() => handleUpdateRental(rental)}>Save</button>
                  <button onClick={() => setEditRentalId(null)}>Cancel</button>
                </>
              ) : (
                <button onClick={() => setEditRentalId(rental.id)}>
                  Edit Status
                </button>
              )}


              <button
                onClick={() =>
                  setTrackingRental(trackingRental?.id === rental.id ? null : rental)
                }
              >
                Track Rental
              </button>
            </div>


            {trackingRental?.id === rental.id && renderStatusBar(rental.status)}
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
export default AdminRentals;

