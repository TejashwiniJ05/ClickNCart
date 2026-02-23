import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import ProductCard from "../components/ProductCard";
import "../styles/products.css";

function Products() {
  const { type, category } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get("q")?.toLowerCase().trim() || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const snapshot = await getDocs(collection(db, "products"));
        const allProducts = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        let filtered;

        if (searchQuery) {
          const searchWords = searchQuery.split(" ").filter(Boolean);

          filtered = allProducts.filter((p) => {
            const productData = `
              ${p.name || ""} 
              ${p.brand || ""} 
              ${p.specs || ""} 
              ${p.category || ""} 
              ${p.type || ""}
            `.toLowerCase();

            return searchWords.every((word) => productData.includes(word));
          });
        } else {
          // Normal filtering by type/category from URL
          filtered = allProducts.filter((p) => {
            const matchesType = !type || p.type?.toLowerCase() === type.toLowerCase();
            const matchesCategory = !category || p.category?.toLowerCase() === category.toLowerCase();
            return matchesType && matchesCategory;
          });
        }

        setProducts(filtered);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [type, category, location.search]);

  return (
    <div className="products-page">
      <h2 className="products-title">
        {searchQuery
          ? `Search Results for "${searchQuery}"`
          : `${type === "rent" ? "Rental" : "For Sale"} ${category?.toUpperCase()}`}
      </h2>

      {!searchQuery && (
        <div className="toggle-container">
          <button
            className={category === "laptop" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => navigate(`/${type}/laptop`)}
          >
            Laptop
          </button>

          <button
            className={category === "printer" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => navigate(`/${type}/printer`)}
          >
            Printer
          </button>
        </div>
      )}

      {loading ? (
        <p className="loading">Loading products...</p>
      ) : (
        <div className="products-grid">
          {products.length > 0 ? (
            products.map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <p className="no-products">No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Products;