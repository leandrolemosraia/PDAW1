// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDtRfN0ltE-XO-K1i2X79U-kVtj4qjEoDw",
  authDomain: "pdaw1-49beb.firebaseapp.com",
  projectId: "pdaw1-49beb",
  storageBucket: "pdaw1-49beb.firebasestorage.app",
  messagingSenderId: "1008974941882",
  appId: "1:1008974941882:web:e42a367ee169bff8d97c83",
  measurementId: "G-V6SD6LE37Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);