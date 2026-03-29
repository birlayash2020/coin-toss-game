// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDtljoAaez5UEmpndiyWY2lE3jKFe5kcms", //process.env.NEXT_PUBLIC_FIREBASE_API_KEY
  authDomain: "coin-toss-yash.firebaseapp.com", //process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
  projectId: "coin-toss-yash",
  databaseURL: "https://coin-toss-yash-default-rtdb.asia-southeast1.firebasedatabase.app/",
  storageBucket: "coin-toss-yash.firebasestorage.app",
  messagingSenderId: "849979983057",
  appId: "1:849979983057:web:49d5290639e3714785f1f0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };