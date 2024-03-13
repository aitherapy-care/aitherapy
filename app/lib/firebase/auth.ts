import {
  createUserWithEmailAndPassword,
  NextOrObserver,
  onAuthStateChanged as _onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

import { auth, db } from './firebase';

export function onAuthStateChanged(cb: NextOrObserver<User>) {
  return _onAuthStateChanged(auth, cb);
}

export async function signUpUserWithEmailAndPassword(
  email: string,
  password: string,
) {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", email), {
      email,
      signupDate: Date.now(),
      lastLogin: Date.now(),
    });
  } catch (error) {
    console.error('Error creating user with email and password', error);
  }
}

export async function signInUserWithEmailAndPassword(
  email: string,
  password: string,
) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    const userRef = doc(db, "users", email);
    setDoc(userRef, {
      lastLogin: Date.now(),
    }, { merge: true });
  } catch (error) {
    console.error('Error signing in with email and password', error);
  }
}

export async function signOutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out', error);
  }
}
