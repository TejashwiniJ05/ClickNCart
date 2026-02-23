import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../assets/logo.png";
import { FaShoppingCart, FaSearch, FaUserCircle } from "react-icons/fa";
import { logoutUser } from "../services/authServices";
import { auth } from "../firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useCart } from "../context/CartContext";


function Navbar({ onSearchSubmit }) {
  const navigate = useNavigate();
  const { cartItems } = useCart();


  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);


  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = (e) => {
  e.preventDefault();
  onSearchSubmit(searchTerm);
};

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login/user");
      setOpen(false);
    } catch (error) {
      alert(error.message);
    }
  };


  return (
    <header className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <img src={logo} alt="Jeraphic Logo" className="nav-logo" />
        <div className="brand-text">
          <span className="nav-title">Jeraphic Technologies</span>
          <span className="nav-tagline">Smart IT Solutions</span>
        </div>
      </div>


      {/* CENTER */}
      <div className="nav-center">
        <form className="nav-search" onSubmit={handleSubmit}>
  <input
    type="text"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  <button type="submit">
    <FaSearch />
  </button>
</form>


        {/* Cart */}
        <Link to="/cart" className="nav-cart-wrapper">
          <FaShoppingCart className="nav-cart-icon" />
          {cartItems.length > 0 && (
            <span className="cart-badge">{cartItems.length}</span>
          )}
        </Link>


        {/* Hamburger */}
        <div
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>


      {/* MOBILE MENU */}
      {open && (
        <div className="menu">


          <Link to="/" onClick={() => setOpen(false)}>Home</Link>


          {/* Raise Service Only */}
          <Link to="/raise-service" onClick={() => setOpen(false)}>
            Raise Service
          </Link>


          {/* LOGIN / ACCOUNT */}
          {!user ? (
            <>
              <div
                className="dropdown-title"
                onClick={() => setLoginOpen(!loginOpen)}
              >
                Login / Register
                <span className={`arrow ${loginOpen ? "rotate" : ""}`}>▾</span>
              </div>


              {loginOpen && (
                <div className="submenu">
                  <Link to="/login/user" onClick={() => setOpen(false)}>
                    User Login
                  </Link>
                  <Link to="/login/admin" onClick={() => setOpen(false)}>
                    Admin Login
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)}>
                    Register
                  </Link>
                </div>
              )}
            </>
          ) : (
            <>
              {/* My Account (No Navigation) */}
              <div className="dropdown-title">
                <FaUserCircle style={{ marginRight: "8px" }} />
                My Account
              </div>


              {/* Only Logout */}
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}


          {/* OTHER LINKS */}
          <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link to="/faq" onClick={() => setOpen(false)}>FAQ</Link>


        </div>
      )}
    </header>
  );
}


export default Navbar;
