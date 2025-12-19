// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9fVLsg9bP-wWG5v6zokjUHAYhIkQkC0w",
  authDomain: "pawsh-petcare.firebaseapp.com",
  projectId: "pawsh-petcare",
  storageBucket: "pawsh-petcare.firebasestorage.app",
  messagingSenderId: "582152676180",
  appId: "1:582152676180:web:9bc5d754559e46cb371ec1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;