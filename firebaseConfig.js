
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    onAuthStateChanged,
    signOut,
    deleteUser,
    reauthenticateWithCredential,
    EmailAuthProvider,
    reauthenticateWithPopup
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDe5V3F7Lasul7D7Kp0BgxpMB5aahrPuvw",
    authDomain: "fir-authentication-57fa1.firebaseapp.com",
    projectId: "fir-authentication-57fa1",
    storageBucket: "fir-authentication-57fa1.firebasestorage.app",
    messagingSenderId: "824480385436",
    appId: "1:824480385436:web:43510dcdfc9c971173e059",
    measurementId: "G-43TCKSQ299"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {auth, getAuth, createUserWithEmailAndPassword, onAuthStateChanged, db, collection, addDoc, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut, deleteUser, reauthenticateWithCredential, EmailAuthProvider, reauthenticateWithPopup};