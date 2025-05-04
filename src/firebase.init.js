// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

// Danger
const firebaseConfig = {
  apiKey: "AIzaSyAc5SFuhnFV90opUg8vE3nyoHSiLhsqzU8",
  authDomain: "auth-integation.firebaseapp.com",
  projectId: "auth-integation",
  storageBucket: "auth-integation.firebasestorage.app",
  messagingSenderId: "614154871243",
  appId: "1:614154871243:web:442bf6dfa0ce3e372cd64e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service 
export const auth = getAuth(app);