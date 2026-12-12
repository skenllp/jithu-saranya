// ─────────────────────────────────────────────────────────────
//  Firebase configuration  –  Jithu & Saranya Wishes Wall
//
//  1. Firebase Console → Project settings → "Your apps" → Web app (</>)
//  2. Copy the values it shows you into the placeholders below.
//
//  These web-app values are NOT secrets – they only identify your project.
//  Security comes from firestore.rules (deploy it!) and, optionally,
//  restricting the API key to your domain in Google Cloud Console.
// ─────────────────────────────────────────────────────────────
export const firebaseConfig = {
  apiKey:            'YOUR_FIREBASE_API_KEY',
  authDomain:        'YOUR_PROJECT_ID.firebaseapp.com',
  projectId:         'YOUR_PROJECT_ID',
  storageBucket:     'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId:             'YOUR_APP_ID'
};

// Firestore collection that stores the wishes
export const WISHES_COLLECTION = 'wedding_wishes';
