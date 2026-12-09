import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import {initializeAppCheck,ReCaptchaEnterpriseProvider} from 'firebase/app-check';

const env = import.meta.env;

export const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY || 'local-demo-no-firebase-key',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'demo-cvmatch.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'demo-cvmatch',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID
});

const appCheckSiteKey = env.VITE_FIREBASE_APP_CHECK_SITE_KEY;
if (appCheckSiteKey && typeof window !== 'undefined' &&
    !['localhost', '127.0.0.1'].includes(window.location.hostname)) {
  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
    isTokenAutoRefreshEnabled: true
  });
}

export const auth=getAuth(app);
export const db=getFirestore(app);
