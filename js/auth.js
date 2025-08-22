// auth.js
import { auth, db } from "../js/firebas-config.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js";
import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/11.7.3/firebase-firestore.js"

document.addEventListener('DOMContentLoaded', () => {
  const loginbutton = document.getElementById("login-btn");
  const signupbutton = document.getElementById("signup-btn");
  const logoutbutton = document.getElementById("logout-btn");

  if (loginbutton) {
    loginbutton.addEventListener('click', async () => {
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        localStorage.setItem("uid", userCredential.user.uid); // store UID for later
        window.open('dashboard.html', '_blank');
      } catch (error) {
        document.getElementById('login-message').innerText = error.message;
      }
    });
  }

  if (signupbutton) {
    signupbutton.addEventListener('click', async () => {
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;

      try {
        const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", userCredentials.user.uid), {
          email
        });
        alert("Account created! Please log in.");
        window.location.href = "login.html";
      } catch (error) {
        document.getElementById('signup-message').innerText = "This email is already registered. Please log in instead.";
      }
    });
  }

  if (logoutbutton) {
    logoutbutton.addEventListener('click', async () => {
      await signOut(auth);
      localStorage.clear(); // clear UID
      window.location.href = 'login.html';
    });
  }
});
