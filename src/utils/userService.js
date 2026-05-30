import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/firebase";

// Save user first time
export const saveUser = async (user) => {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      name: user.displayName,
      email: user.email,
      phone: "",
    });
  }
};

// Get phone
export const getUserPhone = async (uid) => {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);

  return snap.exists() ? snap.data().phone : "";
};

// Update phone
export const updateUserPhone = async (uid, phone) => {
  const ref = doc(db, "users", uid);
  await updateDoc(ref, { phone });
};