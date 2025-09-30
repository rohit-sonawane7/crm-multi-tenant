import { Global, Module } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore';

const firestoreProvider = {
  provide: Firestore,
  useFactory: (): Firestore => {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
      });
    }
    return admin.firestore();
  },
};

@Global()
@Module({
  providers: [firestoreProvider],
  exports: [firestoreProvider],
})
export class FirestoreModule { }
