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
  apiKey: "AIzaSyBcaUCdoC5nO1XpEVCBkzg19sv2j4tE8mE",
  authDomain: "starwallet-a4678.firebaseapp.com",
  projectId: "starwallet-a4678",
  storageBucket: "starwallet-a4678.firebasestorage.app",
  messagingSenderId: "193946916039",
  appId: "1:193946916039:web:ece67a9e260f0d09685ae2"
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
