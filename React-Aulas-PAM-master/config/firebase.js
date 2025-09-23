// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCXyEP6L2Tz6nStzVnh2l9HY2jQnA_x4g8",
  authDomain: "jquery-3c3b1.firebaseapp.com",
  databaseURL: "https://jquery-3c3b1-default-rtdb.firebaseio.com",
  projectId: "jquery-3c3b1",
  storageBucket: "jquery-3c3b1.firebasestorage.app",
  messagingSenderId: "1034998874458",
  appId: "1:1034998874458:web:7afb058a1d4d5077d9b363",
  measurementId: "G-WEHW8KB266"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export const db = getDatabase(app);