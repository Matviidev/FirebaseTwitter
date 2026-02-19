import { Module, Global } from '@nestjs/common';
import { getFirestore } from 'firebase-admin/firestore';
import { FIRESTORE_PROVIDER } from './firestore.constants';

@Global()
@Module({
  providers: [
    {
      provide: FIRESTORE_PROVIDER,
      useFactory: () => {
        const db = getFirestore();
        db.settings({ ignoreUndefinedProperties: true });
        return db;
      },
    },
  ],
  exports: [FIRESTORE_PROVIDER],
})
export class FirestoreModule {}
