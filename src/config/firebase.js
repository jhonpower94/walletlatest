import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  setPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Set up Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDtbngECkhb_6Na3xI7n-y_tuTPwD4kcUI",
  authDomain: "apexwallet-47c8f.firebaseapp.com",
  projectId: "apexwallet-47c8f",
  storageBucket: "apexwallet-47c8f.firebasestorage.app",
  messagingSenderId: "462553088974",
  appId: "1:462553088974:web:3d2a6696ab24661297219f"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth();
const db = getFirestore(app);

const storage = getStorage(app);

// Listen only for logged in state

export {
  app,
  auth,
  db,
  storage,
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  browserSessionPersistence,
  setPersistence,
};
