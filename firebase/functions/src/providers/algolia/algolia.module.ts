import { Module, Global } from '@nestjs/common';
import { algoliasearch } from 'algoliasearch';
import { ALGOLIA_CLIENT } from './algolia.constants';

@Global()
@Module({
  providers: [
    {
      provide: ALGOLIA_CLIENT,
      useFactory: () => {
        const appId = process.env.ALGOLIA_APP_ID;
        const apiKey = process.env.ALGOLIA_API_KEY;
        if (!appId || !apiKey) {
          throw new Error('Algolia credentials are missing from .env');
        }
        return algoliasearch(appId, apiKey);
      },
    },
  ],
  exports: [ALGOLIA_CLIENT],
})
export class AlgoliaModule {}
