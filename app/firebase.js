import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBirs2V1AilzHoFQgkQWMEMUEodn0n8gLs",
  authDomain: "my-app-e412b.firebaseapp.com",
  projectId: "my-app-e412b",
  storageBucket: "my-app-e412b.firebasestorage.app",
  messagingSenderId: "863107431960",
  appId: "1:863107431960:web:60012828220bf66f7d8d6d",
  measurementId: "G-MW2WT3GSLS"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
