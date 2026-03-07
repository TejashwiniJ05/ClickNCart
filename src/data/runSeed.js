import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { laptops } from "./seedProducts";


export const seedFirestore = async () => {
  try {
    for (const laptop of laptops) {
      // SALE ENTRY
      await addDoc(collection(db, "products"), {
        name: laptop.name,
        brand: laptop.brand,
        specs: laptop.specs,
        imgUrl: laptop.imgUrl || laptop.image || "",
        category: "laptop",
        type: "sale",
        price: laptop.salePrice || 0,
        stock: laptop.stock || 0,
        createdAt: new Date()
      });


      // RENT ENTRY
      await addDoc(collection(db, "products"), {
        name: laptop.name,
        brand: laptop.brand,
        specs: laptop.specs,
        imgUrl: laptop.imgUrl || laptop.image || "",
        category: "laptop",
        type: "rent",
        rentPrice: laptop.rentPrice || 0,
        stock: laptop.stock || 0,
        createdAt: new Date()
      });
    }


    console.log("🔥 LAPTOPS ADDED FOR SALE + RENT SUCCESSFULLY");
  } catch (error) {
    console.error("❌ SEED ERROR:", error);
  }
};