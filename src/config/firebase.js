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
  apiKey: "AIzaSyD1Ycnz5xCAizUxEBkxD0wdQeWKVXU8hZs",
  authDomain: "fcvault-f9d16.firebaseapp.com",
  projectId: "fcvault-f9d16",
  storageBucket: "fcvault-f9d16.firebasestorage.app",
  messagingSenderId: "11143999921",
  appId: "1:11143999921:web:5361cf17415c83e93c4d90"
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
