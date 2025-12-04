// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRd1wToS6x2-vXtP0F_SC3AcsZRCAtDwQ",
  authDomain: "techedu-firebase-project.firebaseapp.com",
  projectId: "techedu-firebase-project",
  storageBucket: "techedu-firebase-project.firebasestorage.app",
  messagingSenderId: "768866218002",
  appId: "1:768866218002:web:3578449050034a16a7e8cb",
};

const signupbtn = document.getElementById("btn");

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore(app);
if (signupbtn) {
  signupbtn.addEventListener("click", (e) => {
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        // Signed up
        const user = userCredential.user;
        const userdata = {
          uid: user.uid,
          email: user.email,
        };
        await setDoc(doc(db, "user", user.uid), userdata);
        setTimeout(() => {
          window.location.href = "login.html";
        }, 5000);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
      });
  });
}
const signinbtn = document.getElementById("btn");
//login functionality
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in
    const user = userCredential.user;
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
