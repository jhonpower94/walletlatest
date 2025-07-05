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
  apiKey: "AIzaSyAgkSr3F7s0-aPkWiz8eYZ8WQRxtNMcHsM",
  authDomain: "financecryptovault-7186f.firebaseapp.com",
  projectId: "financecryptovault-7186f",
  storageBucket: "financecryptovault-7186f.firebasestorage.app",
  messagingSenderId: "222200278219",
  appId: "1:222200278219:web:953673f6f9427ece5d7f4e"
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
