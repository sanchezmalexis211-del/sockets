
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAqKMwRVClX_7sGUCVC2msH6AOyRHF0hrY",
  authDomain: "chat211-522e8.firebaseapp.com",
  projectId: "chat211-522e8",
  storageBucket: "chat211-522e8.appspot.com",
  messagingSenderId: "34025147401",
  appId: "1:34025147401:web:61e4208f4422ebdbc1fcd8",
  measurementId: "G-X0M7LV97LT"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
