
import {
    getAuth,
    onAuthStateChanged,
    signOut,
    deleteUser,
    reauthenticateWithCredential,
    EmailAuthProvider,
    reauthenticateWithPopup,
    GoogleAuthProvider
} from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
    if (user) {
        document.querySelector("#user-email").innerText = user.email;
    } else {
        window.location.replace("index.html");
    }
});

let logoutUser = async () => {
    try {
        await signOut(auth);
        window.location.replace("index.html");
    } catch (error) {
        console.error(error);
    }
};

document.querySelector("#logout-btn").addEventListener("click", () => {
    logoutUser();
});


let deleteAccount = async () => {
    try {
        let user = auth.currentUser;

        let confirmDelete = confirm(
            "Are you sure you want to permanently delete your account?"
        );

        if (!confirmDelete) return;

        await reauthenticateWithPopup(
            user,
            new GoogleAuthProvider()
        );

        await deleteUser(user);

        window.location.replace("register.html");

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};


document.querySelector("#delete-account-btn").addEventListener("click", () => {
    window.location.href = "reauthenticate.html";
});