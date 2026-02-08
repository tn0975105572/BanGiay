import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCXA80lJVHJOrlzILVrg9FTeYowQAnFroA",
  authDomain: "shoesshop-4ff16.firebaseapp.com",
  projectId: "shoesshop-4ff16",
  storageBucket: "shoesshop-4ff16.firebasestorage.app",
  messagingSenderId: "838168705133",
  appId: "1:838168705133:web:01a000ad9eb267e9102764",
  measurementId: "G-EL9F75KTHV",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };
