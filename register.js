import {
    getAuth,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    addDoc,
    collection,
    db,
    signInWithPopup,
    GoogleAuthProvider
} from "./firebaseConfig.js";

const auth = getAuth()
const googleProvider = new GoogleAuthProvider();

let isRegisterState = false;

onAuthStateChanged(auth, (user) => {
    if (user) {
        if (!isRegisterState) {
            window.location.replace("dashboard.html");
        }
    } else {
        console.log("User is not logged in");
    }
});

let emailInp = document.querySelector("#email-inp");
let passwordInp = document.querySelector("#password-inp");


let registerUser = async () => {

    isRegisterState = true;
    try {

    let email = emailInp.value;
    let password = passwordInp.value;

    let userCredential = await createUserWithEmailAndPassword(auth, email, password);

    let user = userCredential.user;

        await addDoc(collection(db, "users"), {
            displayName: user?.displayName || null,
            email: user?.email,
            contact: user?.phoneNumber,
            user_id: user?.uid
        });

    console.log("User successfully created", user);
    isRegisterState = false;
    window.location.replace("dashboard.html");

    } catch (error) {
        isRegisterState = false;
        console.error(error);

}
}
document.querySelector("#register-btn").addEventListener("click", (e) => {
    e.preventDefault();
    registerUser();
});

let signUpWithGoogle = async () => {
    try {
        let userCredential = await signInWithPopup(auth, googleProvider);
        let user = userCredential.user;

        console.log("Google signup successful", user);

        window.location.replace("dashboard.html");

    } catch (error) {
        console.error(error);
    }
};

document.querySelector("#signup-google-btn").addEventListener("click", () => {
    signUpWithGoogle();
});