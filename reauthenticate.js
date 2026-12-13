import {
    getAuth,
    EmailAuthProvider,
    reauthenticateWithCredential,
    deleteUser
} from "./firebaseConfig.js";

const auth = getAuth();

let passwordInp = document.querySelector("#password-inp");

let confirmPassword = async () => {
    try {
        let user = auth.currentUser;

        if (!user) return;

        let credential = EmailAuthProvider.credential(
            user.email,
            passwordInp.value
        );

        await reauthenticateWithCredential(user, credential);

        await deleteUser(user);

        window.location.replace("register.html");

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};

document.querySelector("#confirm-btn").addEventListener("click", () => {
    confirmPassword();
});