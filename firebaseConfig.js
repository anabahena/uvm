import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAATMXI76fHWA6DpyGHnAZ92Vdy17hRIsE",
  authDomain: "proyecto-universidad-6c9ef.firebaseapp.com",
  projectId: "proyecto-universidad-6c9ef",
  storageBucket: "proyecto-universidad-6c9ef.firebasestorage.app",
  messagingSenderId: "277563785107",
  appId: "1:277563785107:web:7b94c555691cb95263f266",
  measurementId: "G-2CX6CTY8BD"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
