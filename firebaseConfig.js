import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCAwL1WeDU4E4Lygy0Z6gTywxWLm___M2s",
  authDomain: "smartbudget-8a536.firebaseapp.com",
  projectId: "smartbudget-8a536",
  storageBucket: "smartbudget-8a536.appspot.com",
  messagingSenderId: "751747184846",
  appId: "1:751747184846:web:276edcf87198e58792389f",
  measurementId: "G-DMK65CXGPE"
};


export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
export const FIREBASE_DB = getFirestore(FIREBASE_APP);
