import { db } from "../firebase/firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

export const getUserByCustomId = async (customId) => {
  const userRef = doc(db, "users", customId);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    throw new Error("User not found");
  }

  return { id: snap.id, ...snap.data() };
};

export const getAllUsers = async () => {
  const usersCol = collection(db, "users");
  const snap = await getDocs(usersCol);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};