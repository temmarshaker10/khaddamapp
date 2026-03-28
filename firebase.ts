import { initializeApp, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  Auth, 
  User as FirebaseUser,
  signInWithEmailAndPassword as fbSignInWithEmailAndPassword,
  createUserWithEmailAndPassword as fbCreateUserWithEmailAndPassword,
  signInWithPopup as fbSignInWithPopup,
  onAuthStateChanged as fbOnAuthStateChanged,
  signOut as fbSignOut,
  sendPasswordResetEmail as fbSendPasswordResetEmail
} from 'firebase/auth';
import { 
  getFirestore, 
  Firestore,
  doc as fbDoc,
  getDoc as fbGetDoc,
  setDoc as fbSetDoc,
  serverTimestamp as fbServerTimestamp,
  collection as fbCollection,
  query as fbQuery,
  where as fbWhere,
  onSnapshot as fbOnSnapshot,
  getDocs as fbGetDocs,
  updateDoc as fbUpdateDoc,
  deleteDoc as fbDeleteDoc
} from 'firebase/firestore';
import { 
  getStorage, 
  FirebaseStorage,
  ref as fbRef,
  uploadBytes as fbUploadBytes,
  getDownloadURL as fbGetDownloadURL
} from 'firebase/storage';
import firebaseConfig from './firebase-applet-config.json';

// Check if the config is valid (not placeholders)
const isConfigValid = firebaseConfig && 
  firebaseConfig.apiKey && 
  !firebaseConfig.apiKey.includes('remixed-api-key') &&
  !firebaseConfig.apiKey.includes('TODO');

let app: FirebaseApp | undefined;
let db: any;
let auth: any;
let storage: any;
let googleProvider: any;

const isMock = !isConfigValid;

if (isConfigValid) {
  try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    auth = getAuth(app);
    storage = getStorage(app);
    googleProvider = new GoogleAuthProvider();
  } catch (error) {
    console.error("Firebase initialization failed, falling back to mock:", error);
  }
}

// --- Auth Functions ---
export const signInWithEmailAndPassword = isMock 
  ? async (auth: any, email: string, pass: string) => {
      const user = { uid: 'mock-user-123', email, displayName: 'Demo User' };
      localStorage.setItem('mock_user', JSON.stringify(user));
      window.location.reload();
      return { user };
    }
  : fbSignInWithEmailAndPassword;

export const createUserWithEmailAndPassword = isMock
  ? async (auth: any, email: string, pass: string) => {
      const user = { uid: 'mock-user-123', email, displayName: 'Demo User' };
      localStorage.setItem('mock_user', JSON.stringify(user));
      window.location.reload();
      return { user };
    }
  : fbCreateUserWithEmailAndPassword;

export const signInWithPopup = isMock
  ? async () => {
      const user = { uid: 'mock-user-123', email: 'demo@example.com', displayName: 'Demo User' };
      localStorage.setItem('mock_user', JSON.stringify(user));
      window.location.reload();
      return { user };
    }
  : fbSignInWithPopup;

export const onAuthStateChanged = isMock
  ? (auth: any, callback: (user: any) => void) => {
      const savedUser = localStorage.getItem('mock_user');
      const user = savedUser ? JSON.parse(savedUser) : null;
      setTimeout(() => callback(user), 500);
      return () => {};
    }
  : fbOnAuthStateChanged;

export const signOut = isMock
  ? async () => {
      localStorage.removeItem('mock_user');
      window.location.reload();
    }
  : fbSignOut;

export const sendPasswordResetEmail = isMock
  ? async () => { console.log("Mock password reset sent"); }
  : fbSendPasswordResetEmail;

// --- Firestore Functions ---
export const doc = isMock ? (db: any, coll: string, id: string) => ({ coll, id } as any) : fbDoc;
export const collection = isMock ? (db: any, path: string) => ({ path } as any) : fbCollection;
export const query = isMock ? (coll: any, ...constraints: any[]) => ({ coll, constraints } as any) : fbQuery;
export const where = isMock ? (field: string, op: string, val: any) => ({ field, op, val } as any) : fbWhere;

export const getDoc = isMock
  ? async (docRef: any) => {
      const data = localStorage.getItem(`mock_db_${docRef.coll}_${docRef.id}`);
      return { exists: () => !!data, data: () => data ? JSON.parse(data) : null } as any;
    }
  : fbGetDoc;

export const setDoc = isMock
  ? async (docRef: any, data: any) => {
      localStorage.setItem(`mock_db_${docRef.coll}_${docRef.id}`, JSON.stringify(data));
    }
  : fbSetDoc;

export const updateDoc = isMock
  ? async (docRef: any, data: any) => {
      const existing = localStorage.getItem(`mock_db_${docRef.coll}_${docRef.id}`);
      const updated = { ...(existing ? JSON.parse(existing) : {}), ...data };
      localStorage.setItem(`mock_db_${docRef.coll}_${docRef.id}`, JSON.stringify(updated));
    }
  : fbUpdateDoc;

export const deleteDoc = isMock
  ? async (docRef: any) => {
      localStorage.removeItem(`mock_db_${docRef.coll}_${docRef.id}`);
    }
  : fbDeleteDoc;

export const getDocs = isMock
  ? async (query: any) => {
      const path = query.coll ? query.coll.path : query.path;
      const results: any[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith(`mock_db_${path}_`)) {
          const data = JSON.parse(localStorage.getItem(key)!);
          results.push({ id: key.replace(`mock_db_${path}_`, ''), data: () => data });
        }
      }
      return { docs: results } as any;
    }
  : fbGetDocs;

export const onSnapshot = isMock
  ? (ref: any, callback: (snapshot: any) => void) => {
      // Simple mock: just call once
      getDocs(ref).then(callback);
      return () => {};
    }
  : fbOnSnapshot;

export const serverTimestamp = isMock ? () => new Date().toISOString() as any : fbServerTimestamp;

// --- Storage Functions ---
export const ref = isMock ? (storage: any, path: string) => ({ path } as any) : fbRef;
export const uploadBytes = isMock ? async () => ({}) as any : fbUploadBytes;
export const getDownloadURL = isMock ? async () => "https://picsum.photos/200" as any : fbGetDownloadURL;

// --- Auth & DB Instances ---
if (isMock) {
  auth = { currentUser: JSON.parse(localStorage.getItem('mock_user') || 'null') };
  db = { _isMock: true };
  storage = { _isMock: true };
  googleProvider = {};
}

export { app, db, auth, storage, googleProvider };
