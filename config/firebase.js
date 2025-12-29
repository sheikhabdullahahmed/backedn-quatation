import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read JSON file
const serviceAccount = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../firebase-service-account.json'), 'utf-8')
);

export function initializeFirebase() {
  try {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });

      const db = admin.firestore();
      return db;
    } else {
      console.warn('Firebase service account already initialized');
      return admin.firestore(); // return existing db
    }
  } catch (error) {
    console.error('Firebase initialization failed:', error.message);
  }
}
