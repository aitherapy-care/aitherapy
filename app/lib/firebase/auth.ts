// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCP3luGafS6Dq67R-GvmLMXb2AeOtT8w1Q",
  authDomain: "aitherapy-staging.firebaseapp.com",
  projectId: "aitherapy-staging",
  storageBucket: "aitherapy-staging.appspot.com",
  messagingSenderId: "762372011562",
  appId: "1:762372011562:web:aaf4989fffb76624b6f553",
  measurementId: "G-W384N5ZR32"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);