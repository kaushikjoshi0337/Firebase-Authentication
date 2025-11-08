// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9xA9AksArwofCm4UxQCA8z8JCeAeO_l8",
  authDomain: "fir-auth-ae51c.firebaseapp.com",
  projectId: "fir-auth-ae51c",
  storageBucket: "fir-auth-ae51c.firebasestorage.app",
  messagingSenderId: "446573208161",
  appId: "1:446573208161:web:ee89166f27282079c90020"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

