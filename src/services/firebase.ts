import { initializeApp, getApp, getApps } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword as fbSignInWithEmailAndPassword,
  createUserWithEmailAndPassword as fbCreateUserWithEmailAndPassword,
  signInAnonymously as fbSignInAnonymously,
  signOut as fbSignOut,
  onAuthStateChanged as fbOnAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  getDocFromServer,
  getDocs,
  query,
  where,
  updateDoc,
  deleteDoc
} from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";
import { UserProfile, UserRole } from "../types";

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

// 1. Detect if Firebase is fully provisioned/configured
export const isFirebaseConfigured = 
  firebaseConfig && 
  firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== "PLACEHOLDER_API_KEY" && 
  !firebaseConfig.apiKey.startsWith("MY_GEMINI_API");

let firebaseApp;
let firebaseAuth: any = null;
let firebaseDb: any = null;

if (isFirebaseConfigured) {
  try {
    firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    firebaseAuth = getAuth(firebaseApp);
    firebaseDb = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);

    // Connection testing per guidelines
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(firebaseDb, 'test', 'connection'));
        console.log("Firebase connection tested successfully.");
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration: Client appears offline.");
        }
      }
    };
    testConnection();
  } catch (error) {
    console.error("Failed to initialize active Firebase client: ", error);
  }
} else {
  console.log("Firebase is not fully configured yet. Dynamic mock-persistence loaded as a safe fallback.");
}

export const auth = firebaseAuth;
export const db = firebaseDb;

// Firestore secure error handler per system skill
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const currentUser = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo: currentUser?.providerData?.map((provider: any) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Mock Database for Local Fallback Storage
const LOCAL_USERS_KEY = "investment_sim_local_users";
const LOCAL_CURRENT_USER_KEY = "investment_sim_current_user";

function getLocalUsers(): Record<string, any> {
  const data = localStorage.getItem(LOCAL_USERS_KEY);
  return data ? JSON.parse(data) : {};
}

function saveLocalUser(uid: string, profile: any) {
  const users = getLocalUsers();
  users[uid] = profile;
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

// Global interface for custom authentication state
export interface AuthState {
  uid: string;
  email: string;
  role: UserRole;
  displayName: string;
  isAnonymous: boolean;
  createdAt: any;
}

// Reusable functions for Authentication & Firestore Ops
export const api = {
  // Authentication Actions
  onAuthStateChanged: (callback: (user: any) => void) => {
    if (isFirebaseConfigured && auth) {
      return fbOnAuthStateChanged(auth, async (fbUser) => {
        if (fbUser) {
          // Fetch additional profile data from Firestore
          const profile = await api.getUserProfile(fbUser.uid);
          if (profile) {
            callback({
              ...fbUser,
              role: profile.role,
              displayName: profile.displayName || fbUser.displayName || "",
              isAnonymous: fbUser.isAnonymous,
            });
          } else {
            // Default student fallback if profile doc isn't created yet
            callback({
              ...fbUser,
              role: "student",
              isAnonymous: fbUser.isAnonymous,
            });
          }
        } else {
          callback(null);
        }
      });
    } else {
      // Offline fallback state management
      const checkState = () => {
        const stored = localStorage.getItem(LOCAL_CURRENT_USER_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          callback(parsed);
        } else {
          callback(null);
        }
      };
      checkState();
      
      // Return unsubscriber
      window.addEventListener("local-auth-change", checkState);
      return () => {
        window.removeEventListener("local-auth-change", checkState);
      };
    }
  },

  registerUser: async (email: string, password: string, role: UserRole): Promise<any> => {
    if (isFirebaseConfigured && auth && db) {
      try {
        const userCredential = await fbCreateUserWithEmailAndPassword(auth, email, password);
        const uid = userCredential.user.uid;
        
        // Write user doc to users collection
        const profile: UserProfile = {
          uid,
          email,
          role,
          displayName: email.split("@")[0],
          isAnonymous: false,
          createdAt: new Date().toISOString()
        };

        const path = `users/${uid}`;
        try {
          await setDoc(doc(db, "users", uid), profile);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }

        return { ...userCredential.user, role };
      } catch (error) {
        console.error("Auth register error: ", error);
        throw error;
      }
    } else {
      // Mock user registration
      const users = getLocalUsers();
      if (users[email]) {
        throw new Error("อีเมลนี้ถูกใช้งานแล้ว");
      }
      
      const uid = "mock-user-" + Math.random().toString(36).substr(2, 9);
      const profile: UserProfile = {
        uid,
        email,
        role,
        displayName: email.split("@")[0],
        isAnonymous: false,
        createdAt: new Date().toISOString()
      };
      
      saveLocalUser(uid, profile);
      localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(profile));
      window.dispatchEvent(new Event("local-auth-change"));
      return profile;
    }
  },

  loginUser: async (email: string, password: string): Promise<any> => {
    if (isFirebaseConfigured && auth && db) {
      try {
        const userCredential = await fbSignInWithEmailAndPassword(auth, email, password);
        const uid = userCredential.user.uid;
        const profile = await api.getUserProfile(uid);
        return { ...userCredential.user, role: profile?.role || "student" };
      } catch (error) {
        console.error("Auth login error: ", error);
        throw error;
      }
    } else {
      // Mock login
      const users = getLocalUsers();
      const user = Object.values(users).find(u => u.email === email);
      if (!user) {
        throw new Error("ไม่พบข้อมูลผู้ใช้นี้ หรือรหัสผ่านไม่ถูกต้อง");
      }
      localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(user));
      window.dispatchEvent(new Event("local-auth-change"));
      return user;
    }
  },

  loginAnonymously: async (): Promise<any> => {
    if (isFirebaseConfigured && auth && db) {
      try {
        const userCredential = await fbSignInAnonymously(auth);
        const uid = userCredential.user.uid;
        
        // Save anonymous profile
        const profile: UserProfile = {
          uid,
          email: "Guest (Anonymous)",
          role: "student",
          displayName: "ผู้เยี่ยมชม",
          isAnonymous: true,
          createdAt: new Date().toISOString()
        };

        const path = `users/${uid}`;
        try {
          await setDoc(doc(db, "users", uid), profile);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }

        return { ...userCredential.user, role: "student" };
      } catch (error) {
        console.error("Auth anonymous error: ", error);
        throw error;
      }
    } else {
      // Mock anonymous login
      const uid = "mock-anon-" + Math.random().toString(36).substr(2, 9);
      const profile: UserProfile = {
        uid,
        email: "Guest (Backup Mode)",
        role: "student",
        displayName: "ผู้เยี่ยมชม (ระบบสำรอง)",
        isAnonymous: true,
        createdAt: new Date().toISOString()
      };
      
      saveLocalUser(uid, profile);
      localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(profile));
      window.dispatchEvent(new Event("local-auth-change"));
      return profile;
    }
  },

  logout: async (): Promise<void> => {
    if (isFirebaseConfigured && auth) {
      await fbSignOut(auth);
    } else {
      localStorage.removeItem(LOCAL_CURRENT_USER_KEY);
      window.dispatchEvent(new Event("local-auth-change"));
    }
  },

  getUserProfile: async (uid: string): Promise<UserProfile | null> => {
    if (isFirebaseConfigured && db) {
      const path = `users/${uid}`;
      try {
        const snapshot = await getDoc(doc(db, "users", uid));
        if (snapshot.exists()) {
          return snapshot.data() as UserProfile;
        }
        return null;
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, path);
        return null;
      }
    } else {
      const users = getLocalUsers();
      return users[uid] || null;
    }
  },

  // PREPARED REPOSITORIES FOR FUTURE USE (Firestore collections)
  classes: {
    create: async (classData: any) => {
      const path = `classes/${classData.classId}`;
      if (isFirebaseConfigured && db) {
        try {
          await setDoc(doc(db, "classes", classData.classId), classData);
          return classData;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      } else {
        localStorage.setItem(`class_${classData.classId}`, JSON.stringify(classData));
        return classData;
      }
    },
    getByCode: async (code: string) => {
      const path = `classes`;
      if (isFirebaseConfigured && db) {
        try {
          const q = query(collection(db, "classes"), where("code", "==", code));
          const snapshot = await getDocs(q);
          if (!snapshot.empty) {
            return snapshot.docs[0].data();
          }
          return null;
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, path);
        }
      } else {
        // Mock query code
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith("class_")) {
            const cls = JSON.parse(localStorage.getItem(key) || "{}");
            if (cls.code === code) return cls;
          }
        }
        return null;
      }
    },
    joinClass: async (memberData: any) => {
      const path = `classMembers/${memberData.memberId}`;
      if (isFirebaseConfigured && db) {
        try {
          await setDoc(doc(db, "classMembers", memberData.memberId), memberData);
          return memberData;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      } else {
        localStorage.setItem(`member_${memberData.memberId}`, JSON.stringify(memberData));
        return memberData;
      }
    }
  },

  rounds: {
    create: async (roundData: any) => {
      const path = `gameRounds/${roundData.roundId}`;
      if (isFirebaseConfigured && db) {
        try {
          await setDoc(doc(db, "gameRounds", roundData.roundId), roundData);
          return roundData;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      } else {
        localStorage.setItem(`round_${roundData.roundId}`, JSON.stringify(roundData));
        return roundData;
      }
    }
  },

  investments: {
    submit: async (investmentData: any) => {
      const path = `investments/${investmentData.investmentId}`;
      if (isFirebaseConfigured && db) {
        try {
          await setDoc(doc(db, "investments", investmentData.investmentId), investmentData);
          return investmentData;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      } else {
        localStorage.setItem(`invest_${investmentData.investmentId}`, JSON.stringify(investmentData));
        return investmentData;
      }
    }
  },

  rankings: {
    update: async (rankingData: any) => {
      const path = `rankings/${rankingData.rankingId}`;
      if (isFirebaseConfigured && db) {
        try {
          await setDoc(doc(db, "rankings", rankingData.rankingId), rankingData);
          return rankingData;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      } else {
        localStorage.setItem(`ranking_${rankingData.rankingId}`, JSON.stringify(rankingData));
        return rankingData;
      }
    }
  }
};
