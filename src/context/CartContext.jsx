import React, { createContext, useContext, useState, useEffect } from "react";
import { db } from "../firebase/firebase";
import {
  collection,
  doc,
  setDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";


const CartContext = createContext();
export const useCart = () => useContext(CartContext);


export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [userDocId, setUserDocId] = useState(null);
  const auth = getAuth();


  // 🔎 Find user document using authUid
  const findUserDoc = async (uid) => {
    const q = query(
      collection(db, "users"),
      where("authUid", "==", uid)
    );


    const snapshot = await getDocs(q);


    if (!snapshot.empty) {
      const docId = snapshot.docs[0].id;
      setUserDocId(docId);
      return docId;
    }


    return null;
  };


  // ➕ Add To Cart
  const addToCart = async (product) => {
    if (!auth.currentUser) {
      alert("Please login first");
      return;
    }


    let docId = userDocId;
    if (!docId) {
      docId = await findUserDoc(auth.currentUser.uid);
    }


    const productRef = doc(db, "users", docId, "cart", product.id);


    const existingItem = cartItems.find((item) => item.id === product.id);


    if (existingItem) {
      await updateDoc(productRef, {
        quantity: existingItem.quantity + 1,
      });
    } else {
      await setDoc(productRef, {
        name: product.name,
        price: product.price,
        image: product.image || product.imgUrl || "",
        quantity: 1,
      });
    }
  };


  const removeFromCart = async (id) => {
    if (!userDocId) return;
    await deleteDoc(doc(db, "users", userDocId, "cart", id));
  };


  const increaseQty = async (id) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;


    await updateDoc(doc(db, "users", userDocId, "cart", id), {
      quantity: item.quantity + 1,
    });
  };


  const decreaseQty = async (id) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;


    if (item.quantity <= 1) {
      await deleteDoc(doc(db, "users", userDocId, "cart", id));
    } else {
      await updateDoc(doc(db, "users", userDocId, "cart", id), {
        quantity: item.quantity - 1,
      });
    }
  };


  const getTotal = () => {
    return cartItems.reduce(
      (total, item) => total + Number(item.price) * item.quantity,
      0
    );
  };


  useEffect(() => {
    let unsubscribeCart = null;


    const unsubscribeAuth = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        setCartItems([]);
        setUserDocId(null);
        return;
      }


      const docId = await findUserDoc(user.uid);
      if (!docId) return;


      // 🔴 REAL-TIME LISTENER
      const cartRef = collection(db, "users", docId, "cart");
      unsubscribeCart = onSnapshot(cartRef, (snapshot) => {
        const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setCartItems(items); // automatically updates cart in real-time
      });
    });


    return () => {
      unsubscribeAuth();
      if (unsubscribeCart) unsubscribeCart();
    };
  }, []);


  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
