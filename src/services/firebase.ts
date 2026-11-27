import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: "own-sap.firebaseapp.com",
  projectId: "own-sap",
  storageBucket: "own-sap.firebasestorage.app",
  messagingSenderId: "15694363055",
  appId: "1:15694363055:web:074e567ffdb14081bed75a"
});

export const db = getFirestore(app);
export { app };
