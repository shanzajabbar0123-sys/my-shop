// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDBlpUEFVir67kwXNQLQjt0kQBmwws_zSY",
  authDomain: "my-shop-994d4.firebaseapp.com",
  projectId: "my-shop-994d4",
  storageBucket: "my-shop-994d4.firebasestorage.app",
  messagingSenderId: "19903731244",
  appId: "1:19903731244:web:b22c165d1154e276bea389",
  measurementId: "G-4SZBJLZ2K3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);