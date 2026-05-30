import { initializeApp,getApps,getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyDdrCECBrqEVhnrWlzosu0uQFL2i44bSto",
  authDomain: "meta-gateway-474314-a9.firebaseapp.com",
  projectId: "meta-gateway-474314-a9",
  storageBucket: "meta-gateway-474314-a9.firebasestorage.app",
  messagingSenderId: "1070966382183",
  appId: "1:1070966382183:web:acab53f5a68cfed265bec2",
  measurementId: "G-WHGGN5RH1R"
};

//export const app = initializeApp(firebaseConfig);

export const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

//export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
