/* ==========================================================================
   seize — Firebase Authentication (Google Email Sign-In Gate)
   Project: seize-security
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

const isFirebaseWebAppHost = window.location.hostname === "seize-security.web.app";

const firebaseConfig = {
  apiKey: "AIzaSyBQXnynXbr1A-ITL8slnxlGlEXShnSxPh0",
  authDomain: isFirebaseWebAppHost ? "seize-security.web.app" : "seize-security.firebaseapp.com",
  projectId: "seize-security",
  storageBucket: "seize-security.firebasestorage.app",
  messagingSenderId: "258904091446",
  appId: "1:258904091446:web:0fbe245c906de328ea6197",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.useDeviceLanguage();

const provider = new GoogleAuthProvider();
provider.addScope("email");
provider.addScope("profile");
provider.setCustomParameters({ prompt: "select_account" });

let currentUser = null;
let authReady = false;
const listeners = new Set();

function toSafeUser(u) {
  if (!u || !u.email) return null;
  return {
    uid: String(u.uid || ""),
    email: String(u.email || ""),
    displayName: String(u.displayName || ""),
    emailVerified: Boolean(u.emailVerified),
  };
}

function notify() {
  const snapshot = currentUser ? { ...currentUser } : null;
  listeners.forEach((fn) => {
    try {
      fn(snapshot, authReady);
    } catch (_) {}
  });
}

onAuthStateChanged(auth, (user) => {
  currentUser = toSafeUser(user);
  authReady = true;
  notify();
});

getRedirectResult(auth)
  .then((result) => {
    if (result && result.user) {
      currentUser = toSafeUser(result.user);
      authReady = true;
      notify();
      if (typeof window.__seizeOnGoogleAuthSuccess === "function") {
        window.__seizeOnGoogleAuthSuccess(currentUser);
      }
    }
  })
  .catch((err) => {
    if (typeof window.__seizeOnGoogleAuthError === "function") {
      window.__seizeOnGoogleAuthError(err);
    }
  });

async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, provider);
    currentUser = toSafeUser(result.user);
    authReady = true;
    notify();
    return currentUser;
  } catch (err) {
    const code = err && err.code ? String(err.code) : "";
    if (
      code === "auth/popup-blocked" ||
      code === "auth/operation-not-supported-in-this-environment"
    ) {
      await signInWithRedirect(auth, provider);
      return null;
    }
    throw err;
  }
}

async function getIdToken(forceRefresh = false) {
  const u = auth.currentUser;
  if (!u) return null;
  return u.getIdToken(Boolean(forceRefresh));
}

async function signOutUser() {
  await signOut(auth);
  currentUser = null;
  notify();
}

window.SeizeAuth = {
  isReady: () => authReady,
  isSignedIn: () => Boolean(currentUser && currentUser.email),
  getUser: () => (currentUser ? { ...currentUser } : null),
  getIdToken,
  subscribe: (fn) => {
    if (typeof fn !== "function") return () => {};
    listeners.add(fn);
    if (authReady) {
      try {
        fn(currentUser ? { ...currentUser } : null, true);
      } catch (_) {}
    }
    return () => listeners.delete(fn);
  },
  signInWithGoogle,
  signOut: signOutUser,
};

window.dispatchEvent(new CustomEvent("seize-auth-loaded"));
