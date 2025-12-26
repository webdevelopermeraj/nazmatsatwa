import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-storage.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBzQB8XEUHtqH0SfDuQH_4nBDOl0nYW76A",
  authDomain: "orderwala-8d746.firebaseapp.com",
  projectId: "orderwala-8d746",
  storageBucket: "orderwala-8d746.appspot.com",
  messagingSenderId: "440762738682",
  appId: "1:440762738682:web:26fc7ab8c321739e3c2643",
  measurementId: "G-8E4EQXF267"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export modules
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const realtimeDb = getDatabase(app);
export default app;
