// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBWpc44g651NAXCkU_YzdLe-K2L8yFb8LI",
  authDomain: "farmshare-fe415.firebaseapp.com",
  projectId: "farmshare-fe415",
  storageBucket: "farmshare-fe415.firebasestorage.app",
  messagingSenderId: "306912435501",
  appId: "1:306912435501:web:00043e9bc987a2acd2c7a4",
  measurementId: "G-MQC6TPSY0V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);