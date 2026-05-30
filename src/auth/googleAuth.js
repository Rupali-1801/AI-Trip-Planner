import { auth, googleProvider } from "../firebase";
import { signInWithPopup, signOut } from "firebase/auth";

// ✅ SAME NAME use everywhere
export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
};

export const logout = async () => {
  await signOut(auth);
};