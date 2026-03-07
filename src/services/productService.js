import { db } from "../firebase/firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

/* -------------------- COLLECTION REFERENCE -------------------- */
const productsRef = collection(db, "products");

/* -------------------- ADD PRODUCT -------------------- */
export const addProduct = async (product) => {
  if (!product) {
    throw new Error("Product data is required");
  }

  const result = await addDoc(productsRef, product);
  return result;
};

/* -------------------- GET ALL PRODUCTS -------------------- */
export const getProducts = async () => {
  const snapshot = await getDocs(productsRef);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

/* -------------------- UPDATE PRODUCT -------------------- */
export const updateProduct = async (id, updatedProduct) => {
  if (!id) {
    throw new Error("Product ID is required");
  }

  const productDoc = doc(db, "products", id);
  await updateDoc(productDoc, updatedProduct);
};

/* -------------------- DELETE PRODUCT -------------------- */
export const deleteProduct = async (id) => {
  if (!id) {
    throw new Error("Product ID is required");
  }

  const productDoc = doc(db, "products", id);
  await deleteDoc(productDoc);
};