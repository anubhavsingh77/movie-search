// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';// import { getAnalytics } from "firebase/analytics";
import {getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAJNQBFbB0M-tsO3CRCRy5XVhfUTw3WzvI",
  authDomain: "movie-search-app-39f20.firebaseapp.com",
  databaseURL: "https://movie-search-app-39f20-default-rtdb.firebaseio.com",
  projectId: "movie-search-app-39f20",
  storageBucket: "movie-search-app-39f20.firebasestorage.app",
  messagingSenderId: "928882392556",
  appId: "1:928882392556:web:315cdbb17aec3ac42194c9",
  measurementId: "G-MQ85Q2BP1P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// const analytics = getAnalytics(app);
export const db = getFirestore(app);