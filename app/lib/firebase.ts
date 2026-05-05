import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCbChb4Dtvb-2iWkSwLxuiE_lEfRjZYdzg",
  authDomain: "taybat-comments.firebaseapp.com",
  projectId: "taybat-comments",
  storageBucket: "taybat-comments.firebasestorage.app",
  messagingSenderId: "48019667549",
  appId: "1:48019667549:web:87007856291eee07a76bb4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
