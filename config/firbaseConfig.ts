// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA54iflbbsha8MWvmEAwzlHZz2YjupFps0",
  authDomain: "music-app-1f73d.firebaseapp.com",
  databaseURL: "https://music-app-1f73d.firebaseio.com",
  projectId: "music-app-1f73d",
  storageBucket: "music-app-1f73d.firebasestorage.app",
  messagingSenderId: "504817259279",
  appId: "1:504817259279:web:bcc3aae82ec64c4cb4247a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);