import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyD5Lpj0XcW_b8tqwA6t14lqNugXZs3mbMg",
  authDomain: "clone-9d8c1.firebaseapp.com",
  projectId: "clone-9d8c1",
  storageBucket: "clone-9d8c1.appspot.com",
  messagingSenderId: "469896170981",
  appId: "1:469896170981:web:ee9678d4cbb2d85ed8b30c",
  measurementId: "G-89K1V4LL5P",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
