import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
	apiKey: import.meta.env.VITE_API_KEY,
	authDomain: "beginner-social-media.firebaseapp.com",
	projectId: "beginner-social-media",
	storageBucket: "beginner-social-media.firebasestorage.app",
	messagingSenderId: "688262319964",
	appId: import.meta.env.VITE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);
