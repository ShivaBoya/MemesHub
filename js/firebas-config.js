
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-firestore.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCLTegZnn2Ukq2YDZ0WGc06s7RVHqoH42I",
    authDomain: "app-meme-30e60.firebaseapp.com",
    projectId: "app-meme-30e60",
    storageBucket: "app-meme-30e60.firebasestorage.app",
    messagingSenderId: "452867559116",
    appId: "1:452867559116:web:29976b5ccda5ebbb5f7c69",
    measurementId: "G-9MMCH3L6MQ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app)
  const db = getFirestore(app)


export { auth, db };
