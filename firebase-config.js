// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyARgCBR_bShlaSC8Kjn90WhZL5wQCvbOIY",
  authDomain: "generusbtp2-f61db.firebaseapp.com",
  projectId: "generusbtp2-f61db",
  storageBucket: "generusbtp2-f61db.firebasestorage.app",
  messagingSenderId: "631074667881",
  appId: "1:631074667881:web:92597cd5c36a235c6e51f8",
  measurementId: "G-T4XDRYW0S6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);