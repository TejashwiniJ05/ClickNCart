import { auth, db } from "../firebase/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";
import { collection, doc, getDocs, setDoc, serverTimestamp, query, where } from "firebase/firestore";

/* ---------- REGISTER USER ---------- */
export const registerUser = async (formData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
    const uid = userCredential.user.uid;

    const usersRef = collection(db, "users");
    const snapshot = await getDocs(usersRef);
    const userCount = snapshot.size + 1;
    const customId = "U026" + String(userCount).padStart(4, "0");

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName || "",
      email: formData.email,
      mobile: formData.mobile,
      authUid: uid,
      role: "customer",
      customId,
      createdAt: serverTimestamp(),
    };

    await setDoc(doc(db, "users", customId), payload);
    await signOut(auth);

    return { customId, role: "customer", ...userCredential.user };
  } catch (error) {
    throw new Error(error?.message || "Registration failed. Please try again.");
  }
};

/* ---------- LOGIN USER ---------- */
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    const usersRef = collection(db, "users");
    const q = query(usersRef, where("authUid", "==", uid));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      await signOut(auth);
      const err = new Error("Invalid credentials. Please try again.");
      err.code = "wrong-credentials";
      throw err;
    }

    const userDoc = snapshot.docs[0].data();

    // Block admin from logging in from user panel
    if (userDoc.role === "admin") {
      await signOut(auth);
      const err = new Error("Admin cannot login from user panel.");
      err.code = "admin-login-blocked";
      throw err;
    }

    return { ...userCredential.user, customId: userDoc.customId, role: userDoc.role };
  } catch (error) {
    if (
      error.code === "auth/user-not-found" ||
      error.code === "auth/wrong-password" ||
      error.code === "auth/invalid-email"
    ) {
      const err = new Error("Invalid credentials. Please try again.");
      err.code = "wrong-credentials";
      throw err;
    }
    throw error;
  }
};

/* ---------- LOGIN ADMIN ---------- */
export const loginAdmin = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    const usersRef = collection(db, "users");
    const q = query(usersRef, where("authUid", "==", uid));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      await signOut(auth);
      const err = new Error("Invalid credentials. Please try again.");
      err.code = "wrong-credentials";
      throw err;
    }

    const userDoc = snapshot.docs[0].data();

    if (userDoc.role !== "admin") {
      await signOut(auth);
      const err = new Error("You are not an admin.");
      err.code = "not-admin";
      throw err;
    }

    return { ...userCredential.user, customId: userDoc.customId, role: userDoc.role };
  } catch (error) {
    if (
      error.code === "auth/user-not-found" ||
      error.code === "auth/wrong-password" ||
      error.code === "auth/invalid-email"
    ) {
      const err = new Error("Invalid credentials. Please try again.");
      err.code = "wrong-credentials";
      throw err;
    }
    throw error;
  }
};

/* ---------- GOOGLE LOGIN ---------- */
export const googleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const usersRef = collection(db, "users");
    const q = query(usersRef, where("authUid", "==", user.uid));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      await signOut(auth);
      const error = new Error("Invalid credentials. Please try again.");
      error.code = "wrong-credentials";
      throw error;
    }

    const userDoc = snapshot.docs[0].data();

    if (userDoc.role === "admin") {
      await signOut(auth);
      const error = new Error("Admin cannot login from user panel.");
      error.code = "admin-login-blocked";
      throw error;
    }

    return { ...user, customId: userDoc.customId, role: userDoc.role };
  } catch (error) {
    throw new Error(error.message || "Google login failed. Please try again.");
  }
};

/* ---------- LOGOUT USER ---------- */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    const err = new Error("Logout failed. Please try again.");
    err.code = "logout-failed";
    throw err;
  }
};

/* ---------- FORGOT PASSWORD ---------- */
export const forgotPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return true;
  } catch (error) {
    const err = new Error("Failed to send reset email. Please try again.");
    err.code = "forgot-password-failed";
    throw err;
  }
};