import {
    getAuth,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    onAuthStateChanged
} from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("User is logged in:", user.uid);
        window.location.replace("dashboard.html");
    } else {
        console.log("User is not logged in");
    }
});

let emailInp = document.querySelector("#email-inp");
let passwordInp = document.querySelector("#password-inp");

let signInUser = async () => {

    try {
        let email = emailInp.value;
        let password = passwordInp.value;

        let userCredential = await signInWithEmailAndPassword(auth, email, password);

        let user = userCredential.user;

        console.log("User successfully logged in", user);

        window.location.replace("dashboard.html");

    } catch (error) {
        console.error(error);
    }
};

const googleProvider = new GoogleAuthProvider();

let signInGoogle = async () => {

    try {
        let userCredential = await signInWithPopup(auth, googleProvider);

        let user = userCredential.user;

        console.log("Google login successful", user);

        window.location.replace("dashboard.html");

    } catch (error) {
        console.error(error);
    }
};

document.querySelector("#siginUser-btn").addEventListener("click", () => {
    signInUser();
});

document.querySelector("#siginGoogle-btn").addEventListener("click", () => {
    signInGoogle();
});