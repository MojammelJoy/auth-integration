// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjUcVeKSn2H-6T5Y9_kzlpewMqXlMLMtk",
  authDomain: "auth-integration-b15de.firebaseapp.com",
  projectId: "auth-integration-b15de",
  storageBucket: "auth-integration-b15de.firebasestorage.app",
  messagingSenderId: "475492137879",
  appId: "1:475492137879:web:b75a59e926014d78db22d2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);