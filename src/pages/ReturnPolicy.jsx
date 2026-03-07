import React from "react";
import "../styles/returnpolicy.css";

const ReturnPolicy = () => {
  return (
    <div className="return-container">
      <h1>Return Policy</h1>
      <h2>Jeraphic Technologies</h2>

      <h3>1. No Order Cancellation</h3>
      <p>
        Once an order is confirmed, cancellation is not allowed. Customers are
        advised to carefully review product details before placing an order.
      </p>

      <h3>2. Payment Terms</h3>
      <p>
        Payment is collected at the time of delivery through Cash on Delivery
        (COD) or UPI. Customers must complete payment upon receiving the
        product.
      </p>

      <h3>3. Returns for Sales Products</h3>
      <p>
        Since we deal in refurbished laptops and printers, returns are only
        accepted in case of major functional issues identified at the time of
        delivery.
      </p>
      <ul>
        <li>Product must be checked at the time of delivery.</li>
        <li>Issues must be reported immediately.</li>
        <li>Return requests after successful delivery confirmation may not be accepted.</li>
      </ul>

      <h3>4. Rental Products</h3>
      <ul>
        <li>Rental charges are calculated on a monthly basis only.</li>
        <li>No security deposit is required.</li>
        <li>
          Rental products must be returned in proper working condition at the
          end of the rental period.
        </li>
        <li>
          Any major physical damage during rental may result in additional
          charges.
        </li>
      </ul>

      <h3>5. Service Support</h3>
      <p>
        Customers facing technical issues can raise a service request. Our team
        will evaluate the issue and provide suitable support based on
        availability.
      </p>

      <h3>6. Contact Information</h3>
      <p>
        Jeraphic Technologies <br />
        742 A, 2nd A Cross Rd, PNS Layout, HRBR Layout, <br />
        Kalyan Nagar, Bengaluru, Karnataka 560043 <br />
        Phone: +91 9901450558 <br />
        Email: technologiesjeraphic@gmail.com
      </p>
    </div>
  );
};

export default ReturnPolicy;