// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // <-- add this

const firebaseConfig = {
  apiKey: "AIzaSyDdrCECBrqEVhnrWlzosu0uQFL2i44bSto",
  authDomain: "meta-gateway-474314-a9.firebaseapp.com",
  projectId: "meta-gateway-474314-a9",
  appId: "1:1070966382183:web:acab53f5a68cfed265bec2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app); // <-- add this
